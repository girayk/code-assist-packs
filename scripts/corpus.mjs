import fs from "node:fs";
import assert from "node:assert/strict";
import {fileURLToPath} from "node:url";
import {packEntries,walkRules} from "./upstream.mjs";

export function corpus(entries=packEntries(),load=name=>{
  const file="tests/"+name+".json";
  return fs.existsSync(file)?JSON.parse(fs.readFileSync(file)):[];
}){
  let paired=0,examples=0,suites=0;
  for(const {pack} of entries){
    assert.match(pack.name,/^[a-z0-9_-]+$/);
    const cases=load(pack.name);
    assert(Array.isArray(cases));
    if(cases.length) suites++;
    examples+=cases.length;
    const covered=new Map();
    for(const c of cases){
      assert(Object.values(c.files).some(lines=>Array.isArray(lines)&&lines.some(l=>typeof l==="string"&&l.trim())));
      if(typeof c.blocks!=="boolean") continue;
      covered.set(c.rule,(covered.get(c.rule)??0)|(c.blocks?1:2));
    }
    for(const r of walkRules(pack).filter(r=>!r.advisory)){
      assert.equal(covered.get(r.id),3,pack.name+" "+r.id+" requires working and failing examples");
      paired++;
    }
  }
  return {lines:entries.length,suites,examples,paired};
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const {lines,suites,examples,paired}=corpus();
  console.log(lines+" package lines, "+suites+" example suites, "+examples+" cases, "+paired+" paired blocking rules");
}
