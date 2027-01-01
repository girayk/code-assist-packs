import {batch,limit,release} from "./batch.mjs";
import {contracts,graph,releaseRef,proofOffsets,provenanceRef} from "./automatic.mjs";
import {candidate,outcomes,prepare,save,select,source,transpiler} from "./examples.mjs";
import {profile,profiles,target,automatic} from "./profiles.mjs";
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

async function json(url) {
  const res = await fetch(url,{signal:AbortSignal.timeout(15000),cache:"no-store",redirect:"error"});
  assert(res.ok);
  return res.json();
}

function sandbox(tmp,script,{pids=32,memory="256m",timeout=60000}={}) {
  return process.env.GITHUB_ACTIONS
    ? run("docker",["run","--rm","--network=none","--read-only","--cap-drop=ALL",
        "--security-opt=no-new-privileges","--pids-limit="+pids,"--memory="+memory,
        "--user",String(process.getuid()),"-v",tmp+":/app:ro","-w","/app",
        "node:22-bookworm-slim","node",script],{timeout})
    : run("unshare",["-Urn","bwrap","--unshare-pid","--unshare-ipc","--ro-bind","/usr","/usr",
        "--symlink","usr/lib","/lib","--symlink","usr/lib64","/lib64","--dev","/dev","--proc","/proc",
        "--ro-bind",process.execPath,"/node","--ro-bind",tmp,"/app","--chdir","/app",
        "--clearenv","/node",script],{timeout});
}

// Each example is a child process, so allow the threads and memory of two at once.
function runExamples(tmp,sources,compile) {
  prepare(tmp,sources,compile);
  return JSON.parse(sandbox(tmp,"run-examples.mjs",{pids:96,memory:"1g",timeout:600000}));
}

function offline(tmp,p) {
  const {dir,rules,controls,dependency,examples}=p;
  if (p.sources) return p.keep(runExamples(tmp,p.sources,p.compile));
  if (examples) return outcomes(p,runExamples(tmp,examples.flatMap(e=>[e.bad,e.good]),p.compile));
  if (controls) fs.writeFileSync(tmp+"/controls.json",JSON.stringify({dependency,controls}));
  fs.copyFileSync(controls?"scripts/controls.cjs":dir+"/verify.cjs",tmp+"/verify.cjs");
  const output = sandbox(tmp,"verify.cjs");
  if(controls){
    const result=JSON.parse(output);
    assert.deepEqual(result.passed,rules);
    const count=controls.reduce((n,c)=>n+c.names.length*(c.kind==="nonNullish"?2:1),0);
    assert.equal(result.failures.length,count);
    return result.failures;
  }
  assert.equal(output,rules.join(",")+" verified");
}

function runFixture(tmp,p,version,lock) {
  const {dependency} = p;
  const app = tmp+"/runtime-"+version;
  fs.mkdirSync(app);
  const dependencies=lock.packages[""].dependencies;
  assert.equal(dependencies[dependency],version);
  for (const spec of Object.values(dependencies)) assert.match(spec,/^\d+\.\d+\.\d+$/);
  fs.writeFileSync(app+"/package.json",JSON.stringify({private:true,dependencies}));
  fs.writeFileSync(app+"/package-lock.json",JSON.stringify(lock));
  run("npm",["ci","--ignore-scripts","--no-audit","--no-fund","--cache",tmp+"/npm-cache"],{cwd:app,timeout:150000});
  const installed = read(app+"/node_modules/"+dependency+"/package.json");
  assert.equal(installed.version,version);
  assert.equal(installed.name,dependency);
  assert.deepEqual(installed.dependencies ?? {},lock.packages["node_modules/"+dependency].dependencies ?? {});
  // npm checks registry signatures, the certificate chain and the transparency log.
  if (p.signed) run("npm",["audit","signatures","--registry=https://registry.npmjs.org","--cache",tmp+"/npm-cache"],{cwd:app,timeout:120000});
  return offline(app,p);
}

async function derivedRuntime(tmp,p,meta){
  const {dependency,version}=p;
  if(p.examples && !p.compile) p={...p,compile:transpiler(tmp)};
  const baseline=await json("https://registry.npmjs.org/"+dependency+"/"+version);
  assert.equal(baseline.version,version);
  for(const pkg of [baseline,meta]){
    assert.equal(pkg.name,dependency);
    assert.equal(pkg.dist.tarball,"https://registry.npmjs.org/"+dependency+"/-/"+dependency.split("/").at(-1)+"-"+pkg.version+".tgz");
    assert.match(pkg.dist.integrity,/^sha512-[a-zA-Z0-9+/]{86}==$/);
    assert(!pkg.bundleDependencies && !pkg.bundledDependencies);
    for(const field of ["dependencies","optionalDependencies","peerDependencies","peerDependenciesMeta"])
      assert.deepEqual(pkg[field],baseline[field]);
  }
  const dir=tmp+"/plan";
  fs.mkdirSync(dir);
  fs.writeFileSync(dir+"/package.json",JSON.stringify({private:true,dependencies:{[dependency]:version}}));
  run("npm",["install","--package-lock-only","--ignore-scripts","--no-audit","--no-fund",
    "--git=/bin/false","--registry=https://registry.npmjs.org","--cache",tmp+"/npm-cache"],{cwd:dir,timeout:150000});
  const lock=read(dir+"/package-lock.json");
  graph(lock);
  const entry=lock.packages["node_modules/"+dependency];
  assert.equal(entry.version,version);
  assert.equal(entry.resolved,baseline.dist.tarball);
  assert.equal(entry.integrity,baseline.dist.integrity);
  const failures=runFixture(tmp,p,version,lock);
  if(meta.version!==version){
    lock.packages[""].dependencies[dependency]=meta.version;
    Object.assign(entry,{version:meta.version,resolved:meta.dist.tarball,integrity:meta.dist.integrity});
    assert.deepEqual(runFixture(tmp,p,meta.version,lock),failures);
  }
  return graph(lock);
}

// Check the reviewed fixture in isolation without granting publication evidence.
async function smoke(key) {
  const p=profile(key);
  if(p.controls){
    const tmp=fs.mkdtempSync(path.join(os.tmpdir(),"generated-"));
    try{
      const meta=await json("https://registry.npmjs.org/"+p.dependency+"/"+p.version);
      await contracts(p,tmp+"/cache");
      await derivedRuntime(tmp,p,meta);
      console.log("Passed",p.dependency,p.version,p.rules);
    }finally{fs.rmSync(tmp,{recursive:true,force:true});}
    return;
  }
  const lock=read(p.dir+"/package-lock.json");
  const version=lock.packages[""].dependencies[p.dependency];
  assert.deepEqual(read(p.dir+"/package.json").dependencies,lock.packages[""].dependencies);
  if (p.strategy==="fixture-only") assert.equal(version,p.version);
  else target(key,version);
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),"fixture-"));
  try { runFixture(tmp,p,version,lock); }
  finally { fs.rmSync(tmp,{recursive:true,force:true}); }
  console.log("Passed",key,version,p.rules);
}

// Prefer signed npm provenance. Older releases need an exact tag for their gitHead.
async function upstream(p,meta,tmp){
  const {dependency,tagPrefix,base}=p, {version}=meta;
  if(meta.dist.attestations?.provenance){
    const doc=await json("https://registry.npmjs.org/-/npm/v1/attestations/"+dependency.replace("/","%2f")+"@"+version);
    return {ref:provenanceRef(p,meta,doc),signed:true};
  }
  if(meta.gitHead) return {ref:releaseRef(p,meta,tmp),signed:false};
  assert(p.strategy!=="derived","Generated profiles need provenance or gitHead");
  const tag="refs/tags/"+tagPrefix+version;
  return {ref:run("git",["ls-remote",base+".git",tag,tag+"^{}"]).split("\n").at(-1).split("\t")[0],signed:false};
}

// Provenance already binds the package name, version and bytes to the commit.
// Otherwise the manifest at the commit must name the exact release.
async function identity(p,meta,ref,signed){
  const directory=meta.repository?.directory;
  if(p.packageDirectory) assert.equal(directory,p.packageDirectory);
  if(signed) return;
  if(directory) assert.match(directory,/^[\w-][\w.-]*(?:\/[\w-][\w.-]*)*$/);
  const file=(directory ? directory+"/" : "")+"package.json";
  const manifest=await json("https://raw.githubusercontent.com/"+p.repository+"/"+ref+"/"+file);
  assert.equal(manifest.version,meta.version);
  assert.equal(manifest.name,p.dependency);
}

export async function verify(key,version) {
  const p = target(key,version);
  const {line,dependency,name,rules} = p;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(),"verify-"));
  let stage = "npm integrity or dependency lock";
  try {
    const meta = await json("https://registry.npmjs.org/"+dependency+"/"+version);
    assert.equal(meta.version,version);
    const generated=p.strategy==="derived";
    const lock = generated ? null : installPlan(meta,key);
    stage = "npm provenance or release tag comparison";
    const {ref,signed}=await upstream(p,meta,tmp);
    p.signed=signed;
    stage = "upstream package identity";
    await identity(p,meta,ref,signed);
    stage = "blocking proof remap";
    const ranges=generated ? await contracts(p,tmp+"/cache") : null;
    const offsets=generated ? await proofOffsets(p,ref,tmp+"/cache") : {};
    // Recheck merged files from the reviewed base without overwriting them.
    fs.mkdirSync(tmp+"/"+line,{recursive:true});
    fs.writeFileSync(tmp+"/"+line+"/pack.json",JSON.stringify(p.pack));
    run(process.execPath,["scripts/upstream.mjs","candidate","--dir",tmp,"--pack",name,"--dependency",dependency,
      "--version",version,"--ref",ref,"--cache",process.env.SURVEY_PROOFS || tmp+"/cache","--summary",tmp+"/summary","--out",tmp+"/release"]);
    checkProof(read(tmp+"/summary"),rules.length);

    stage = "exact npm install or isolated runtime controls";
    const item={key,version,ref,integrity:meta.dist.integrity};
    if(generated) item.proof={contracts:ranges,graph:await derivedRuntime(tmp,p,meta)};
    else runFixture(tmp,p,version,lock);
    if(Object.keys(offsets).length) item.proof.offsets=offsets;
    assert.deepEqual(read(tmp+"/release"),release(key,version,ref,item.proof));
    return item;
  } catch (err) {
    if (!process.env.GITHUB_ACTIONS) console.error(err.message.slice(-500));
    throw Error(stage+" failed");
  } finally {
    fs.rmSync(tmp,{recursive:true,force:true});
  }
}

// Try every catalog example against the published baseline and keep a line only
// when each blocking rule has evidence and a failing and a working example.
async function record(line){
  const pack=read(line+"/pack.json"), cases=read("tests/"+pack.name+".json").filter(c=>typeof c.blocks==="boolean");
  const p=candidate(line,pack,cases);
  assert(p,"Package line or evidence is not eligible");
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),"record-"));
  try{
    await contracts(p,tmp+"/cache");
    const compile=transpiler(tmp);
    const usable=cases.filter(c=>p.rules.includes(c.rule) && source(c) && !compile(source(c)).diagnostics?.length);
    const meta=await json("https://registry.npmjs.org/"+p.dependency+"/"+p.version);
    const attempts=[];
    for(const round of ["first","second"]){
      fs.mkdirSync(tmp+"/"+round);
      await derivedRuntime(tmp+"/"+round,{...p,compile,sources:usable.map(source),keep:r=>attempts.push(r)},meta);
    }
    const stable=attempts[0].map((r,i)=>JSON.stringify(r)===JSON.stringify(attempts[1][i]) ? r : {kind:"unstable"});
    const {entry,rejected}=select(p.blocking,usable,stable);
    assert(!rejected.length,"No usable pair for\n  "+rejected.join("\n  "));
    save(line,entry);
    console.log("Recorded",line);
    for(const [id,{error}] of Object.entries(entry)) console.log("  "+id+" — "+error);
  }finally{ fs.rmSync(tmp,{recursive:true,force:true}); }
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
  assert(pending.length<=limit && new Set(pending.map(p=>p.key)).size===pending.length);
  const verified=[];
  for (const {key,version} of pending) verified.push(await verify(key,version));
  const {entries,json,branch}=batch(verified);
  for (const {file,bytes} of entries) assert.equal(fs.readFileSync(file,"utf8"),bytes);
  if (process.env.GITHUB_OUTPUT)
    fs.appendFileSync(process.env.GITHUB_OUTPUT,"merged="+json+"\nbranch="+branch+"\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [cmd,key,v] = process.argv.slice(2);
  if (cmd === "fixture") await smoke(key);
  else if (cmd === "generated") {
    const all=[...automatic().values()];
    const size=16;
    const offset=(Math.floor(Date.now()/86400000)*size)%(all.length||1);
    for (const p of [...all.slice(offset),...all.slice(0,offset)].slice(0,size)) await smoke(p.key);
  }
  else if (cmd === "record") await record(key);
  else if (cmd === "recheck") await recheck(read(key));
  else if (cmd === "verify") console.log(await verify(key,v));
  else throw Error("Expected generated, fixture, record, verify or recheck");
}
