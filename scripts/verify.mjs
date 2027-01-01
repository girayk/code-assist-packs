import {profile,profiles,target} from "./profiles.mjs";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const read = file => JSON.parse(fs.readFileSync(file));
const run = (bin,args,opts={}) => execFileSync(bin,args,{
  encoding:"utf8",timeout:60000,stdio:["ignore","pipe","pipe"],...opts
}).trim();

export function installPlan(meta, key) {
  const {dir,dependency}=target(key,meta.version);
  const lock = read(dir+"/package-lock.json");
  const entry = lock.packages["node_modules/"+dependency];
  const {version,dist} = meta;
  assert.equal(meta.name,dependency);
  assert.equal(dist.tarball,"https://registry.npmjs.org/"+dependency+"/-/"+dependency.split("/").at(-1)+"-"+version+".tgz");
  assert.match(dist.integrity,/^sha512-[a-zA-Z0-9+/]{86}==$/);
  if (version === entry.version) assert.equal(dist.integrity,entry.integrity);
  assert.deepEqual(meta.dependencies,entry.dependencies);
  assert(!meta.optionalDependencies && !meta.bundleDependencies && !meta.bundledDependencies);
  lock.packages[""].dependencies[dependency] = version;
  Object.assign(entry,{version,resolved:dist.tarball,integrity:dist.integrity});
  return lock;
}

export function checkProof(s,count) {
  assert.equal(s.blocking,count);
  assert.equal(s.pinned,count);
  assert.deepEqual(s.review,[]);
  assert.deepEqual(s.stats,{same:2*count,shifted:0,external:0,changed:0,missing:0});
}

export function release(key,version,ref) {
  const {blocking} = target(key,version);
  assert.match(ref,/^[a-f0-9]{40}$/);
  const pin = url => url.replace(/\/blob\/[a-f0-9]{40}\//,"/blob/"+ref+"/");
  const rules = Object.fromEntries(blocking.map(r=>[r.id,{source:pin(r.source),test:pin(r.test)}]));
  return {version,requires:{},rules};
}

async function json(url) {
  const res = await fetch(url,{signal:AbortSignal.timeout(15000),cache:"no-store",redirect:"error"});
  assert(res.ok);
  return res.json();
}

function offline(tmp,{dir,rules}) {
  fs.copyFileSync(dir+"/verify.cjs",tmp+"/verify.cjs");
  const output = process.env.GITHUB_ACTIONS
    ? run("docker",["run","--rm","--network=none","--read-only","--cap-drop=ALL",
        "--security-opt=no-new-privileges","--pids-limit=32","--memory=256m",
        "--user",String(process.getuid()),"-v",tmp+":/app:ro","-w","/app",
        "node:22-bookworm-slim","node","verify.cjs"])
    : run("unshare",["-Urn","bwrap","--unshare-pid","--unshare-ipc","--ro-bind","/usr","/usr",
        "--symlink","usr/lib","/lib","--symlink","usr/lib64","/lib64","--dev","/dev","--proc","/proc",
        "--ro-bind",process.execPath,"/node","--ro-bind",tmp,"/app","--chdir","/app",
        "--clearenv","/node","verify.cjs"]);
  assert.equal(output,rules.join(",")+" verified");
}

function runFixture(tmp,p,version,lock) {
  const {dependency} = p;
  const app = tmp+"/runtime";
  fs.mkdirSync(app);
  fs.writeFileSync(app+"/package.json",JSON.stringify({private:true,dependencies:{[dependency]:version}}));
  fs.writeFileSync(app+"/package-lock.json",JSON.stringify(lock));
  run("npm",["ci","--ignore-scripts","--no-audit","--no-fund","--cache",tmp+"/npm-cache"],{cwd:app});
  const installed = read(app+"/node_modules/"+dependency+"/package.json");
  assert.equal(installed.version,version);
  assert.equal(installed.name,dependency);
  assert.deepEqual(installed.dependencies,lock.packages["node_modules/"+dependency].dependencies);
  offline(app,p);
}

// Check the reviewed fixture in isolation without granting publication evidence.
function smoke(key) {
  const p=profile(key);
  const lock=read(p.dir+"/package-lock.json");
  const version=lock.packages[""].dependencies[p.dependency];
  target(key,version);
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),"fixture-"));
  try { runFixture(tmp,p,version,lock); }
  finally { fs.rmSync(tmp,{recursive:true,force:true}); }
  console.log("Passed",key,version,p.rules);
}

export async function verify(key,version) {
  const p = target(key,version);
  const {line,base,dependency,tagPrefix,repository,name,rules} = p;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(),"verify-"));
  let stage = "npm integrity or dependency lock";
  try {
    const meta = await json("https://registry.npmjs.org/"+dependency+"/"+version);
    assert.equal(meta.version,version);
    const lock = installPlan(meta,key);
    stage = "immutable upstream release";
    const tag = "refs/tags/"+tagPrefix+version;
    const refs = run("git",["ls-remote",base+".git",tag,tag+"^{}"]).split("\n");
    const ref = refs.at(-1).split("\t")[0];
    const expected = release(key,version,ref);
    if (meta.gitHead) {
      stage = "npm gitHead and upstream tag match";
      assert.equal(meta.gitHead,ref);
      stage = "upstream package identity";
    }
    const upstream = await json("https://raw.githubusercontent.com/"+repository+"/"+ref+"/package.json");
    assert.equal(upstream.version,version);
    assert.equal(upstream.name,dependency);
    stage = "blocking proof remap";
    // Recheck merged files from the reviewed base without overwriting them.
    fs.mkdirSync(tmp+"/"+line,{recursive:true});
    fs.copyFileSync(line+"/pack.json",tmp+"/"+line+"/pack.json");
    run(process.execPath,["scripts/upstream.mjs","candidate","--dir",tmp,"--pack",name,"--dependency",dependency,
      "--version",version,"--ref",ref,"--cache",tmp+"/cache","--summary",tmp+"/summary","--out",tmp+"/release"]);
    checkProof(read(tmp+"/summary"),rules.length);
    assert.deepEqual(read(tmp+"/release"),expected);
    stage = "exact npm install or isolated runtime controls";
    runFixture(tmp,p,version,lock);
    return {key,version,ref,integrity:meta.dist.integrity};
  } catch (err) {
    if (!process.env.GITHUB_ACTIONS) console.error(err.message.slice(-500));
    throw Error(stage+" failed");
  } finally {
    fs.rmSync(tmp,{recursive:true,force:true});
  }
}

// The survey copy is only a hint. The signer compares against verified history.
export async function recheck(index) {
  const pending = [];
  const latest = new Map(index.packs.map(p=>[p.id,p]));
  for (const {key,line} of profiles()) {
    const prior = latest.get(line);
    assert(prior,"Missing signed baseline for "+line);
    if (!fs.existsSync(line+"/releases")) continue;
    for (const f of fs.readdirSync(line+"/releases")) {
      if (prior.files[line+"/releases/"+f]) continue;
      assert(f.endsWith(".json"));
      pending.push({key,version:f.slice(0,-5)});
    }
  }
  if (!pending.length) return;
  assert.equal(pending.length,1);
  const [{key,version}] = pending;
  const evidence = await verify(key,version);
  const bytes = fs.readFileSync(target(key,version).file,"utf8");
  assert.equal(bytes,JSON.stringify(release(key,version,evidence.ref),null,2)+"\n");
  const digest = createHash("sha256").update(bytes).digest("hex");
  console.log("Reverified",key,version,evidence.ref,evidence.integrity,digest);
  if (process.env.GITHUB_OUTPUT)
    fs.appendFileSync(process.env.GITHUB_OUTPUT,"profile="+key+"\nmerged="+version+"\ndigest="+digest+"\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [cmd,key,v,ref] = process.argv.slice(2);
  if (cmd === "fixture") smoke(key);
  else if (cmd === "recheck") await recheck(read(key));
  else if (cmd === "verify") console.log(await verify(key,v));
  else if (cmd === "stage" || cmd === "file") {
    const {line,file}=target(key,v);
    if(cmd==="stage"){
      const data = release(key,v,ref);
      fs.mkdirSync(line+"/releases",{recursive:true});
      fs.writeFileSync(file,JSON.stringify(data,null,2)+"\n",{flag:"wx"});
    }
    console.log(file);
  } else throw Error("Expected fixture, verify, file, stage or recheck");
}
