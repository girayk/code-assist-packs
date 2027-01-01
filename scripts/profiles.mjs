import assert from "node:assert/strict";
import fs from "node:fs";
import {createHash} from "node:crypto";
import {walkRules} from "./upstream.mjs";

export function profile(key) {
  assert.match(key,/^[a-z0-9][a-z0-9-]{0,62}$/);
  const dir = "verification/"+key;
  const config = JSON.parse(fs.readFileSync(dir+"/manifest.json"));
  assert.deepEqual(Object.keys(config).sort(),["line","packSha256","repository","rules","strategy","tagPrefix"]);
  const {strategy,line,packSha256,repository,tagPrefix,rules} = config;
  assert.equal(strategy,"npm-offline");
  const [,dependency,major] = /^npm\/((?:@[a-z0-9][\w.-]*\/)?[a-z0-9][\w.-]*)\/v(0|[1-9]\d*)$/.exec(line) ?? [];
  assert(dependency);
  assert.match(repository,/^[\w-]+\/[\w-][\w.-]*$/);
  assert(["","v"].includes(tagPrefix));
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
  const base = "https://github.com/"+repository;
  for (const rule of blocking) {
    assert(!rule.evidenceVersion && !rule.contract);
    for (const link of [rule.source,rule.test]) {
      assert(link?.startsWith(base+"/blob/"));
      assert.match(link,/\/blob\/[a-f0-9]{40}\/.+#L\d+(?:-L\d+)?$/);
    }
  }
  return {...config,dir,key,dependency,major,base,blocking,name:pack.name,version:pack.version};
}

export function profiles() {
  const list = fs.readdirSync("verification").sort().map(profile);
  assert.equal(new Set(list.map(p=>p.line)).size,list.length,"Duplicate verification line");
  return list;
}

export function target(key, version) {
  const p = profile(key);
  assert.match(version,/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/);
  assert.equal(version.split(".")[0],p.major);
  return {...p,file:p.line+"/releases/"+version+".json",branch:"renew/"+key+"-"+version};
}
