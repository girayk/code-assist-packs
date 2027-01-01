import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {createHash} from "node:crypto";
import fs from "node:fs";
import {filesFor,declaration} from "./derive.mjs";
import {rawLines} from "./upstream.mjs";

export async function contracts(p,dir){
  const result={};
  for(const [i,r] of p.blocking.entries()){
    if(r.test) continue;
    const ref=r.source.split("/blob/")[1].split("/")[0];
    for(const [index,file] of filesFor(p,r).entries()){
      const lines=await rawLines(p.repository,ref,file,dir);
      if(!lines) continue;
      const range=file.endsWith("package.json") ? exportMap(lines,p.dependency) : declaration(lines,p.controls[i].names[0]);
      if(!range || r.source.endsWith(file+"#L"+range[0]+"-L"+range[1])) continue;
      result[r.id]=[index,...range];
      r.contract=p.base+"/blob/"+ref+"/"+file+"#L"+range[0]+"-L"+range[1];
      break;
    }
    assert(r.contract,"No unambiguous upstream declaration for "+r.id);
  }
  return result;
}

// A release tag may be a direct version-only child of the npm source commit.
// Compare full trees and parsed manifests, never infer equivalence from a message.
export function versionOnly(before,after,version){
  assert.deepEqual(Object.keys(before).sort(),["package-lock.json","package.json"]);
  const old=before["package.json"].version;
  assert.match(old,/^\d+\.\d+\.\d+$/);
  assert.notEqual(old,version);
  const copy=structuredClone(before);
  for(const item of [copy["package.json"],copy["package-lock.json"],copy["package-lock.json"].packages[""]]){
    assert.equal(item.version,old);
    item.version=version;
  }
  assert.deepEqual(copy,after);
}

export function releaseRef(p,meta,tmp){
  assert.match(meta.gitHead,/^[a-f0-9]{40}$/);
  const cwd=tmp+"/source";
  fs.mkdirSync(cwd);
  const git=(...args)=>execFileSync("git",args,{cwd,timeout:60000,encoding:"utf8",maxBuffer:8e6,stdio:["ignore","pipe","pipe"]}).trim();
  git("init","--bare","-q");
  const tags=["","v",p.dependency+"@"].map(t=>"refs/tags/"+t+meta.version);
  const refs=git("ls-remote","--refs",p.base+".git",...tags).split("\n");
  assert.equal(refs.length,1);
  const [oid,tag]=refs[0].split("\t");
  assert(tags.includes(tag));
  git("fetch","--no-tags","--depth=2",p.base+".git",tag);
  assert.equal(git("rev-parse","FETCH_HEAD"),oid);
  const ref=git("rev-parse","FETCH_HEAD^{commit}");
  if(ref!==meta.gitHead){
    assert.equal(git("show","-s","--format=%P",ref),meta.gitHead);
    const files=git("diff","--no-renames","--name-only",meta.gitHead,ref).split("\n");
    assert.deepEqual(files,["package-lock.json","package.json"]);
    const manifests=rev=>Object.fromEntries(files.map(f=>{
      assert.match(git("ls-tree",rev,f),/^100644 blob /);
      return [f,JSON.parse(git("show",rev+":"+f))];
    }));
    versionOnly(manifests(meta.gitHead),manifests(ref),meta.version);
  }
  return ref;
}

export function graph(lock){
  const entries=Object.entries(lock.packages).filter(([k])=>k).sort(([a],[b])=>a<b?-1:1);
  assert(entries.length);
  const nodes=entries.map(([path,e])=>{
    assert.match(e.resolved,/^https:\/\/registry\.npmjs\.org\/[\w@./-]+\.tgz$/);
    assert.match(e.integrity,/^sha512-[A-Za-z0-9+/]{86}==$/);
    assert(!e.link&&!e.inBundle);
    return [path,e.version,e.resolved,e.integrity];
  });
  return createHash("sha256").update(JSON.stringify(nodes)).digest("hex");
}

// Pin the package's export contract to the exact upstream manifest.
export function exportMap(lines,dependency){
  const pkg=JSON.parse(lines.join("\n"));
  if(pkg.name!==dependency || !pkg.exports || typeof pkg.exports!=="object") return null;
  const hits=lines.flatMap((line,i)=>/^  "exports"\s*:/.test(line)?[i]:[]);
  if(hits.length!==1) return null;
  const start=hits[0];
  const end=lines.findIndex((l,i)=>i>start && /^  }[,]?\s*$/.test(l));
  if(end<=start || end-start>500) return null;
  const value=lines.slice(start,end+1).join("\n").trim().replace(/,$/,"");
  assert.deepEqual(JSON.parse("{"+value+"}").exports,pkg.exports);
  return [start+1,end+1];
}

// A changelog can grow at the top without changing any prior byte. Never
// search for a nearest matching snippet or relocate implementation code.
export function prefixLength(before,after){
  assert(before?.length && after?.length);
  const delta=after.length-before.length;
  assert(delta>=0 && before.some(line=>line.trim()));
  assert.deepEqual(after.slice(delta),before);
  return delta;
}

export async function changelogOffsets(p,ref,dir){
  const offsets={};
  for(const r of p.blocking){
    const match=r.source.match(/\/blob\/([a-f0-9]{40})\/((?:[\w.-]+\/)*changelog\.md)#L(\d+)-L(\d+)$/i);
    if(!match) continue;
    const [,old,file,start,end]=match;
    const before=await rawLines(p.repository,old,file,dir);
    const after=await rawLines(p.repository,ref,file,dir);
    const delta=prefixLength(before,after);
    assert(+start>0 && +end>=+start && +end<=before.length);
    if(delta){
      offsets[r.id]=delta;
      r.source=p.base+"/blob/"+ref+"/"+file+"#L"+(+start+delta)+"-L"+(+end+delta);
    }
  }
  return offsets;
}
