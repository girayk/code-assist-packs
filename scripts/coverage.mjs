import {packEntries,walkRules} from "./upstream.mjs";
import {fixtures} from "./profiles.mjs";
import path from "node:path";
import {fileURLToPath} from "node:url";

export function inventory(){
  const enabled=new Map(fixtures().map(p=>[p.line,p]));
  return packEntries().map(({dir,pack})=>{
    const line=path.relative(".",dir);
    const rules=walkRules(pack).filter(r=>!r.advisory);
    const missing=rules.filter(r=>!r.test || r.contract || r.evidenceVersion);
    const fixture=enabled.get(line);
    const state=fixture?.strategy==="fixture-only" ? "fixture only" : fixture ? "profile" :
      Object.keys(pack.requires??{}).length ? "companions" :
      !rules.length ? "no blocking rules" :
      missing.length ? "proof review" : "fixture review";
    return {line,state,blocking:rules.length,profile:state==="profile" ? fixture.key : undefined,review:missing.map(r=>r.id)};
  });
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const rows=inventory();
  if(process.argv.includes("--json")) console.log(JSON.stringify(rows,null,2));
  else {
    console.log("## Verification coverage\n");
    for(const [state,group] of Object.entries(Object.groupBy(rows,r=>r.state)))
      console.log("- "+state+" — "+group.length);
    console.log("\nFixture only means runtime controls without automatic renewal. Only signed catalog entries establish support.\n");
    console.log("| Package line | Blocking rules | Profile or next review |\n|---|---:|---|");
    for(const r of rows) console.log("| "+r.line+" | "+r.blocking+" | "+(r.profile??r.state)+" |");
  }
}
