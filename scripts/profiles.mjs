import assert from "node:assert/strict";
import fs from "node:fs";
import {createHash} from "node:crypto";
import {discoverProfiles} from "./derive.mjs";
import {walkRules} from "./upstream.mjs";
import {recorded,store} from "./examples.mjs";

// A reviewed anchor may move within its original file. It cannot add
// rules, change repositories, switch source/test roles or edit pack.json.
export function applyAnchors(blocking,anchors) {
  assert(Array.isArray(anchors) && anchors.length);
  const seen=new Set();
  for (const anchor of anchors) {
    const {id,field,ref,start,end}=anchor;
    assert.deepEqual(anchor,{id,field,ref,start,end});
    assert.match(ref,/^[a-f0-9]{40}$/);
    assert(Number.isSafeInteger(start) && Number.isSafeInteger(end) && start>0 && start<=end);
    assert(["source","test"].includes(field));
    const rule=blocking.find(r=>r.id===id);
    assert(rule && !seen.has(id+":"+field));
    seen.add(id+":"+field);
    rule[field]=rule[field].replace(/\/blob\/[a-f0-9]{40}\//,"/blob/"+ref+"/")
      .replace(/#L\d+(?:-L\d+)?$/,"#L"+start+"-L"+end);
  }
}

export function profile(key) {
  assert.match(key,/^[a-z0-9][a-z0-9-]{0,62}$/);
  if (/^auto-[a-f0-9]{24}$/.test(key)) {
    const p=automatic().get(key);
    assert(p,"Unknown generated profile");
    return structuredClone(p);
  }
  const dir = "verification/"+key;
  const config = JSON.parse(fs.readFileSync(dir+"/manifest.json"));
  const local = config.strategy === "fixture-only";
  const fields = ["line","packSha256","rules","strategy"];
  if (!local && Object.hasOwn(config,"anchors")) fields.push("anchors");
  if (!local) fields.push("repository","tagPrefix");
  if (!local && Object.hasOwn(config,"packageDirectory")) {
    fields.push("packageDirectory");
    assert.match(config.packageDirectory,/^[a-z0-9][a-z0-9_-]*(?:\/[a-z0-9][a-z0-9_-]*)*$/);
  }
  assert.deepEqual(Object.keys(config).sort(),fields.sort());
  const {strategy,line,packSha256,repository,tagPrefix,rules} = config;
  if (!local) assert.equal(strategy,"npm-offline");
  const [,dependency,major] = /^npm\/((?:@[a-z0-9][\w.-]*\/)?[a-z0-9][\w.-]*)\/v(0|[1-9]\d*)$/.exec(line) ?? [];
  assert(dependency);
  if (!local) assert.match(repository,/^[\w-]+\/[\w-][\w.-]*$/);
  if (config.packageDirectory) assert.equal(tagPrefix,dependency+"@");
  else if (!local) assert(["","v"].includes(tagPrefix));
  for (const file of ["package-lock.json","package.json","verify.cjs"])
    assert(fs.lstatSync(dir+"/"+file).isFile(),"Missing regular file: "+file);
  const bytes = fs.readFileSync(line+"/pack.json");
  assert.equal(createHash("sha256").update(bytes).digest("hex"),packSha256,"Review changed pack");
  const pack = JSON.parse(bytes);
  assert.equal(pack.dependency,dependency);
  assert.equal(pack.version.split(".")[0],major);
  assert.deepEqual(pack.requires ?? {},{});
  const blocking = walkRules(pack).filter(r=>!r.advisory).sort((a,b)=>a.id.localeCompare(b.id));
  assert(blocking.length);
  assert.deepEqual(blocking.map(r=>r.id),rules);
  if (local) return {...config,dir,key,dependency,major,version:pack.version};
  const base = "https://github.com/"+repository;
  for (const rule of blocking) {
    assert(!rule.evidenceVersion && !rule.contract);
    for (const link of [rule.source,rule.test]) {
      assert(link?.startsWith(base+"/blob/"));
      assert.match(link,/\/blob\/[a-f0-9]{40}\/.+#L\d+(?:-L\d+)?$/);
    }
  }
  if (Object.hasOwn(config,"anchors")) applyAnchors(blocking,config.anchors);
  return {...config,dir,key,dependency,major,base,blocking,pack,name:pack.name,version:pack.version};
}

export function fixtures() {
  const list = fs.readdirSync("verification").sort().map(profile);
  assert.equal(new Set(list.map(p=>p.line)).size,list.length,"Duplicate verification line");
  return list;
}

let cache;
export function automatic() {
  if(!cache) cache=new Map(discoverProfiles(fixtures(),
    (line,pack,cases)=>recorded(line,pack,cases,store()[line])).map(p=>[p.key,p]));
  return cache;
}

export function profiles() {
  return [...fixtures().filter(p=>p.strategy==="npm-offline"),...automatic().values()];
}

export function target(key, version) {
  const p = profile(key);
  assert(["npm-offline","derived"].includes(p.strategy),"Fixture has no publication profile");
  assert.match(version,/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/);
  assert.equal(version.split(".")[0],p.major);
  return {...p,file:p.line+"/releases/"+version+".json",branch:"renew/"+key+"-"+version};
}
