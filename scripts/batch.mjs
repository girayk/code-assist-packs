import assert from "node:assert/strict";
import fs from "node:fs";
import {createHash} from "node:crypto";
import {fileURLToPath} from "node:url";
import {target} from "./profiles.mjs";

export const limit = 3;
const sha = data => createHash("sha256").update(data).digest("hex");

export function release(key,version,ref) {
  const {blocking} = target(key,version);
  assert.match(ref,/^[a-f0-9]{40}$/);
  const pin = url => url.replace(/\/blob\/[a-f0-9]{40}\//,"/blob/"+ref+"/");
  const rules = Object.fromEntries(blocking.map(r=>[r.id,{source:pin(r.source),test:pin(r.test)}]));
  return {version,requires:{},rules};
}

// Bind branch identity to exactly what was verified, including npm integrity.
export function batch(items) {
  assert(Array.isArray(items) && items.length > 0 && items.length <= limit);
  const entries = items.map(item=>{
    const {key,version,ref,integrity} = item;
    assert.deepEqual(item,{key,version,ref,integrity});
    assert.match(integrity,/^sha512-[a-zA-Z0-9+/]{86}==$/);
    const {line,file} = target(key,version);
    const bytes = JSON.stringify(release(key,version,ref),null,2)+"\n";
    return {item:{key,version,ref,integrity},line,file,bytes,digest:sha(bytes)};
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
    case "title": console.log("Verify "+entries.map(({item})=>item.key+" "+item.version).join(", ")); break;
    default: throw Error("Unknown batch operation");
  }
}
