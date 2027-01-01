import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {createHash,X509Certificate,verify as verifySignature} from "node:crypto";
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
      const {names,kind}=p.controls[i];
      const ranges=file.endsWith("package.json") ? [exportMap(lines,p.dependency)] :
        names.slice(0,kind==="example" ? 12 : 1).map(name=>declaration(lines,name));
      const range=ranges.find(x=>x && !r.source.endsWith(file+"#L"+x[0]+"-L"+x[1]));
      if(!range) continue;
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

// A changelog can grow at the top without changing any prior byte.
export function prefixLength(before,after){
  assert(before?.length && after?.length);
  const delta=after.length-before.length;
  assert(delta>=0 && before.some(line=>line.trim()));
  assert.deepEqual(after.slice(delta),before);
  return delta;
}

// Implementation or test text may move only as one exact block that occurs once
// in the reviewed file and once in the release. Ambiguous text stays in review.
export function uniqueShift(before,after,start,end){
  assert(before?.length && after?.length && start>0 && end>=start && end<=before.length);
  const block=before.slice(start-1,end);
  assert(block.some(line=>line.trim()));
  const find=lines=>lines.flatMap((_,i)=>block.every((line,j)=>lines[i+j]===line)?[i+1]:[]);
  const was=find(before), now=find(after);
  assert.deepEqual(was,[start]);
  assert.equal(now.length,1);
  return now[0]-start;
}

// Point each link at its text in the release. Links without a proven position
// keep their old lines, so the candidate check reports them and fails.
export async function proofOffsets(p,ref,dir){
  const offsets={};
  for(const r of p.blocking) for(const field of ["source","test","contract"]){
    const match=r[field]?.match(/\/blob\/([a-f0-9]{40})\/([\w./-]+)#L(\d+)-L(\d+)$/);
    if(!match) continue;
    const [,old,file]=match, start=+match[3], end=+match[4];
    const before=await rawLines(p.repository,old,file,dir);
    const after=await rawLines(p.repository,ref,file,dir);
    if(!before || !after) continue;
    const text=lines=>lines.slice(start-1,end).map(l=>l.trim()).join("\n");
    if(end<=after.length && text(before)===text(after)) continue;
    let delta;
    try{
      delta=field==="source" && /(?:^|\/)changelog\.md$/i.test(file) ? prefixLength(before,after) : uniqueShift(before,after,start,end);
      assert(start>0 && end<=before.length);
    }catch{ continue; }
    if(!delta) continue;
    (offsets[r.id]??={})[field]=delta;
    r[field]=p.base+"/blob/"+ref+"/"+file+"#L"+(start+delta)+"-L"+(end+delta);
  }
  return offsets;
}

// Fulcio records the source repository and commit in the signing certificate.
function claim(certificate,n){
  const id=Buffer.from([6,10,0x2b,6,1,4,1,0x83,0xbf,0x30,1,n]);
  const at=certificate.indexOf(id);
  assert(at>0 && certificate.indexOf(id,at+1)<0,"Ambiguous certificate claim");
  const [octet,size,utf8,length]=certificate.subarray(at+id.length);
  assert(octet===4 && utf8===0x0c && size===length+2 && length<126);
  return certificate.subarray(at+id.length+4,at+id.length+4+length).toString();
}

// Read the source commit from npm provenance. This checks the package bytes, the
// envelope signature and the certificate claims. The caller must also run
// npm audit signatures, which verifies the certificate chain and public log.
export function provenanceRef(p,meta,doc){
  const type="https://slsa.dev/provenance/v1";
  const found=doc.attestations.filter(a=>a.predicateType===type);
  assert.equal(found.length,1);
  const {dsseEnvelope:envelope,verificationMaterial:material}=found[0].bundle;
  const raw=(material.certificate ?? material.x509CertificateChain?.certificates[0]).rawBytes;
  const certificate=new X509Certificate(Buffer.from(raw,"base64"));
  const payload=Buffer.from(envelope.payload,"base64");
  const signed=Buffer.concat([Buffer.from("DSSEv1 "+envelope.payloadType.length+" "+envelope.payloadType+" "+payload.length+" "),payload]);
  assert.equal(envelope.signatures.length,1);
  assert(verifySignature("sha256",signed,certificate.publicKey,Buffer.from(envelope.signatures[0].sig,"base64")),"Invalid provenance signature");
  const statement=JSON.parse(payload);
  assert.equal(statement.predicateType,type);
  assert.deepEqual(statement.subject,[{name:"pkg:npm/"+meta.name.replace("@","%40")+"@"+meta.version,
    digest:{sha512:Buffer.from(meta.dist.integrity.replace(/^sha512-/,""),"base64").toString("hex")}}]);
  assert.equal(claim(certificate.raw,12).toLowerCase(),"https://github.com/"+p.repository.toLowerCase());
  const ref=claim(certificate.raw,13);
  assert.match(ref,/^[a-f0-9]{40}$/);
  return ref;
}
