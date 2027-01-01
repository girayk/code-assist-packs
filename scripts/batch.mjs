import assert from "node:assert/strict";
import fs from "node:fs";
import {createHash} from "node:crypto";
import {fileURLToPath} from "node:url";
import {filesFor} from "./derive.mjs";
import {target} from "./profiles.mjs";

export const limit = 3;
const sha = data => createHash("sha256").update(data).digest("hex");

export function release(key,version,ref,proof) {
  const p=target(key,version);
  const {blocking}=p;
  if(p.strategy==="derived"){
    const fields=["contracts","graph"];
    if(proof.offsets){
      fields.push("offsets");
      assert(Object.keys(proof.offsets).length);
      for(const [id,moved] of Object.entries(proof.offsets)){
        const rule=blocking.find(r=>r.id===id);
        assert(rule && Object.keys(moved).length);
        for(const [field,n] of Object.entries(moved)){
          assert(field==="source" || field===(rule.test?"test":"contract"));
          assert(Number.isSafeInteger(n) && n!==0 && Math.abs(n)<=1e7);
        }
      }
    }
    assert.deepEqual(Object.keys(proof).sort(),fields);
    assert.match(proof.graph,/^[a-f0-9]{64}$/);
    assert.deepEqual(Object.keys(proof.contracts).sort(),blocking.filter(r=>!r.test).map(r=>r.id).sort());
  } else assert.equal(proof,undefined);
  assert.match(ref,/^[a-f0-9]{40}$/);
  const pin = url => url.replace(/\/blob\/[a-f0-9]{40}\//,"/blob/"+ref+"/");
  const move = (url,n=0) => url.replace(/#L(\d+)-L(\d+)$/,(_,a,b)=>{
    assert(+a+n>0);
    return "#L"+(+a+n)+"-L"+(+b+n);
  });
  const rules = Object.fromEntries(blocking.map(r=>{
    const moved=proof?.offsets?.[r.id]??{};
    const source=move(pin(r.source),moved.source);
    if(r.test) return [r.id,{source,test:move(pin(r.test),moved.test)}];
    const range=proof.contracts[r.id];
    assert(Array.isArray(range)&&range.length===3&&range.every(Number.isSafeInteger));
    const [index,start,end]=range;
    const file=filesFor(p,r)[index];
    assert(file && start>0 && end>=start && end-start<=(file.endsWith("package.json")?500:9));
    const contract=move(p.base+"/blob/"+ref+"/"+file+"#L"+start+"-L"+end,moved.contract);
    assert.notEqual(source,contract);
    return [r.id,{source,contract}];
  }));
  return {version,requires:{},rules};
}

// Bind branch identity to exactly what was verified, including npm integrity.
export function batch(items) {
  assert(Array.isArray(items) && items.length > 0 && items.length <= limit);
  const entries = items.map(item=>{
    const {key,version,ref,integrity} = item;
    const normalized={key,version,ref,integrity};
    if(item.proof) normalized.proof=item.proof;
    assert.deepEqual(item,normalized);
    assert.match(integrity,/^sha512-[a-zA-Z0-9+/]{86}==$/);
    const {line,file} = target(key,version);
    const bytes = JSON.stringify(release(key,version,ref,item.proof),null,2)+"\n";
    return {item:normalized,line,file,bytes,digest:sha(bytes)};
  }).sort((a,b)=>a.file<b.file?-1:a.file>b.file?1:0);
  assert.equal(new Set(entries.map(e=>e.line)).size,entries.length,"Duplicate line");
  const json=JSON.stringify(entries.map(e=>e.item));
  return {entries,json,branch:"renew/batch-"+sha(json),files:entries.map(e=>e.file)};
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const {entries,branch,files}=batch(JSON.parse(process.env.BATCH));
  switch(process.argv[2]) {
    case "stage":
      for(const {line,file,bytes} of entries) {
        fs.mkdirSync(line+"/releases",{recursive:true});
        fs.writeFileSync(file,bytes,{flag:"wx"});
      }
      break;
    case "files": console.log(files.join("\n")); break;
    case "branch": console.log(branch); break;
    case "title": console.log("Verify "+entries.map(({item})=>target(item.key,item.version).dependency+" "+item.version).join(", ")); break;
    default: throw Error("Unknown batch operation");
  }
}
