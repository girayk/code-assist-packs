import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const read = file => JSON.parse(fs.readFileSync(file));
const line = "npm/resend/v6";
const base = "https://github.com/resend/resend-node";
const run = (bin,args,opts={}) => execFileSync(bin,args,{
  encoding:"utf8",timeout:60000,stdio:["ignore","pipe","pipe"],...opts
}).trim();

export function installPlan(meta) {
  const lock = read("scripts/resend/package-lock.json");
  const entry = lock.packages["node_modules/resend"];
  const {version,dist} = meta;
  assert.equal(meta.name,"resend");
  assert.match(version,/^6\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/);
  assert.equal(dist.tarball,"https://registry.npmjs.org/resend/-/resend-"+version+".tgz");
  assert.match(dist.integrity,/^sha512-[a-zA-Z0-9+/]{86}==$/);
  if (version === entry.version) assert.equal(dist.integrity,entry.integrity);
  assert.deepEqual(meta.dependencies,entry.dependencies);
  assert(!meta.optionalDependencies && !meta.bundleDependencies && !meta.bundledDependencies);
  lock.packages[""].dependencies.resend = version;
  Object.assign(entry,{version,resolved:dist.tarball,integrity:dist.integrity});
  return lock;
}

export function checkProof(s) {
  assert.equal(s.blocking,1);
  assert.equal(s.pinned,1);
  assert.deepEqual(s.review,[]);
  assert.deepEqual(s.stats,{same:2,shifted:0,external:0,changed:0,missing:0});
}

function release(version,ref) {
  assert.match(version,/^6\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/);
  assert.match(ref,/^[a-f0-9]{40}$/);
  const src = base + "/blob/" + ref + "/src/webhooks/webhooks";
  return {version,requires:{},rules:{"RESEND-006":{
    source:src+".ts#L130-L137",test:src+".spec.ts#L915-L958"
  }}};
}

async function json(url) {
  const res = await fetch(url,{signal:AbortSignal.timeout(15000),cache:"no-store",redirect:"error"});
  assert(res.ok);
  return res.json();
}

function offline(tmp) {
  fs.copyFileSync("scripts/resend/verify.cjs",tmp+"/verify.cjs");
  const output = process.env.GITHUB_ACTIONS
    ? run("docker",["run","--rm","--network=none","--read-only","--cap-drop=ALL",
        "--security-opt=no-new-privileges","--pids-limit=32","--memory=256m",
        "--user",String(process.getuid()),"-v",tmp+":/app:ro","-w","/app",
        "node:22-bookworm-slim","node","verify.cjs"])
    : run("unshare",["-Urn","bwrap","--unshare-pid","--unshare-ipc","--ro-bind","/usr","/usr",
        "--symlink","usr/lib","/lib","--symlink","usr/lib64","/lib64","--dev","/dev","--proc","/proc",
        "--ro-bind",process.execPath,"/node","--ro-bind",tmp,"/app","--chdir","/app",
        "--clearenv","/node","verify.cjs"]);
  assert.equal(output,"RESEND-006 verified");
}

export async function verifyResend(version) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(),"resend-"));
  let stage = "reviewed pack fingerprint";
  try {
    assert.equal(createHash("sha256").update(fs.readFileSync(line+"/pack.json")).digest("hex"),
      "676c09cb05018feaa61df6dac1fafb59d55f0c78deb63b3b47fe85c04dee71ff");
    stage = "npm integrity or dependency lock";
    const meta = await json("https://registry.npmjs.org/resend/"+version);
    assert.equal(meta.version,version);
    const lock = installPlan(meta);
    stage = "immutable upstream release";
    const tag = "refs/tags/v"+version;
    const refs = run("git",["ls-remote",base+".git",tag,tag+"^{}"]).split("\n");
    const ref = refs.at(-1).split("\t")[0];
    const expected = release(version,ref);
    if (meta.gitHead) assert.equal(meta.gitHead,ref);
    const upstream = await json("https://raw.githubusercontent.com/resend/resend-node/"+ref+"/package.json");
    assert.equal(upstream.version,version);
    assert.equal(upstream.name,"resend");
    stage = "blocking proof remap";
    // Recheck merged files from the reviewed base without overwriting them.
    fs.mkdirSync(tmp+"/"+line,{recursive:true});
    fs.copyFileSync(line+"/pack.json",tmp+"/"+line+"/pack.json");
    run(process.execPath,["scripts/upstream.mjs","candidate","--dir",tmp,"--pack","resend","--dependency","resend",
      "--version",version,"--ref",ref,"--cache",tmp+"/cache","--summary",tmp+"/summary","--out",tmp+"/release"]);
    checkProof(read(tmp+"/summary"));
    assert.deepEqual(read(tmp+"/release"),expected);
    stage = "exact npm install";
    const app = tmp+"/runtime";
    fs.mkdirSync(app);
    fs.writeFileSync(app+"/package.json",JSON.stringify({private:true,dependencies:{resend:version}}));
    fs.writeFileSync(app+"/package-lock.json",JSON.stringify(lock));
    run("npm",["ci","--ignore-scripts","--no-audit","--no-fund","--cache",tmp+"/npm-cache"],{cwd:app});
    const installed = read(app+"/node_modules/resend/package.json");
    assert.equal(installed.version,version);
    assert.equal(installed.name,"resend");
    assert.deepEqual(installed.dependencies,meta.dependencies);
    stage = "isolated runtime controls";
    offline(app);
    return {version,ref,integrity:meta.dist.integrity};
  } catch (err) {
    if (!process.env.GITHUB_ACTIONS) console.error(err.message.slice(-500));
    throw Error(stage+" failed");
  } finally {
    fs.rmSync(tmp,{recursive:true,force:true});
  }
}

// The survey copy is only a hint. The signer compares against verified history.
export async function recheck(index) {
  const prior = index.packs.findLast(p => p.id === line);
  assert(prior);
  const files = fs.readdirSync(line+"/releases").filter(f => !prior.files[line+"/releases/"+f]);
  if (!files.length) return;
  assert.equal(files.length,1);
  const version = files[0].slice(0,-5);
  const evidence = await verifyResend(version);
  const bytes = fs.readFileSync(line+"/releases/"+files[0],"utf8");
  assert.equal(bytes,JSON.stringify(release(version,evidence.ref),null,2)+"\n");
  const digest = createHash("sha256").update(bytes).digest("hex");
  console.log("Reverified",version,evidence.ref,evidence.integrity,digest);
  if (process.env.GITHUB_OUTPUT)
    fs.appendFileSync(process.env.GITHUB_OUTPUT,"merged="+version+"\ndigest="+digest+"\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [cmd,v,ref] = process.argv.slice(2);
  if (cmd === "recheck") await recheck(read(v));
  else if (cmd === "verify") console.log(await verifyResend(v));
  else if (cmd === "stage") {
    const data = release(v,ref);
    fs.writeFileSync(line+"/releases/"+v+".json",JSON.stringify(data,null,2)+"\n",{flag:"wx"});
  } else throw Error("Expected verify or stage");
}
