import {createHash} from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import {walkRules,packEntries} from "./upstream.mjs";

const sha = bytes=>createHash("sha256").update(bytes).digest("hex");
export const unsafe = new Set(["__proto__","prototype","constructor"]);
const kinds = new Set(["present","nonNullish","constructor","array"]);
export const pin = /^https:\/\/github\.com\/([\w-]+\/[\w.-]+)\/blob\/([a-f0-9]{40})\/([\w./-]+)#L(\d+)(?:-L(\d+))?$/;

// An absent export must be absent in both module systems. Any other
// prohibition (for example, a function that exists but throws) fails closed.
function removed(s,id,dependency){
  const missing=s.when?.missingDependencies??[];
  if(s.when && (Object.keys(s.when).length!==1 || !Array.isArray(missing) || !missing.length ||
     missing.some(n=>!/^(@[a-z0-9_-]+\/)?[a-z0-9][a-z0-9._-]*$/.test(n)))) return;
  if(s.kind==="import" && s.names.length===1 && s.names[0]==="*"){
    const names=[s.from].flat();
    if(!names.length || !names.every(n=>n.startsWith(dependency+"/") &&
      /^[\w@./-]+$/.test(n) && !n.includes(".."))) return;
    return {id,names,kind:"subpath",missing};
  }
  if(s.kind!=="call" || s.from!==dependency || !s.names.length || s.names.includes("default")) return;
  if(s.names.some(n=>n!=="prototype" && n.split(".").some(k=>unsafe.has(k)||!/^[A-Za-z_]\w*$/.test(k)))) return;
  return {id,names:s.names,kind:"removed",missing};
}

// Package identity, pinned evidence and paired examples every generated profile needs.
export function eligible(line,pack,cases) {
  const {dependency,version}=pack;
  const major=version.split(".")[0];
  if (line!=="npm/"+dependency+"/v"+major || !/^(?:@[\w.-]+\/)?[a-z0-9][\w.-]*$/.test(dependency) ||
      !/^\d+\.\d+\.\d+$/.test(version) || Object.keys(pack.requires??{}).length) return;
  const blocking=walkRules(pack).filter(r=>!r.advisory).sort((a,b)=>a.id.localeCompare(b.id));
  if(!blocking.length || !Array.isArray(cases)) return;
  const repository=pin.exec(blocking[0].source)?.[1];
  if(!repository) return;
  for(const r of blocking){
    if(r.evidenceVersion || r.contract || [r.source,...(r.test?[r.test]:[])].some(url=>{
      const m=pin.exec(url);
      return !m || m[1]!==repository || m[3].includes("..") || +m[4]<1 || +m[5]<+m[4];
    })) return;
    for(const blocks of [true,false]){
      if(!cases.some(c=>c.rule===r.id && c.blocks===blocks &&
        Object.values(c.files??{}).some(lines=>Array.isArray(lines)&&lines.length))) return;
    }
  }
  return {blocking,repository,major};
}

export function generated(line,pack,{blocking,repository,major},controls){
  const {name,dependency,version}=pack;
  // Candidate remapping always emits explicit inclusive ranges.
  for(const r of blocking) for(const field of ["source","test"])
    if(r[field]) r[field]=r[field].replace(/#L(\d+)$/,"#L$1-L$1");
  return {strategy:"derived",key:"auto-"+sha(line).slice(0,24),line,name,dependency,version,major,
    base:"https://github.com/"+repository,repository,blocking,pack,controls,rules:blocking.map(r=>r.id)};
}

// Compile data only. Never evaluate fixture snippets or install project code on the host.
export function derive(line,pack,cases) {
  const base=eligible(line,pack,cases);
  if(!base) return;
  const {dependency}=pack;
  const controls=[];
  for(const r of base.blocking){
    const prohibited=pack.selectors?.find(x=>x.prohibit===r);
    if(prohibited){
      const c=removed(prohibited,r.id,dependency);
      if(!c) return;
      controls.push(c);
      continue;
    }
    const s=pack.selectors?.find(x=>x.argumentContract?.rule===r);
    if(!s || !["call","decorator"].includes(s.kind) || s.from!==dependency ||
       s.argumentContract.argument!==0 || s.when || s.allowDeferred) return;
    const t=s.argumentContract.test;
    if(!kinds.has(t.kind) || Object.keys(t).some(k=>k!=="kind" && !(t.kind==="array" && k==="allowMissing"))) return;
    const names=[...new Set(s.names.map(n=>n.replace(/^default\./,"")))];
    if(!names.length || names.some(n=>n.split(".").some(k=>unsafe.has(k)||!/^[A-Za-z_]\w*$/.test(k)))) return;
    const options=t.kind==="nonNullish" && Boolean(s.argumentContract.within);
    controls.push({id:r.id,names,kind:t.kind,options});
  }
  return generated(line,pack,base,controls);
}

export function discoverProfiles(existing,fallback=()=>undefined){
  const reserved=new Set(existing.map(p=>p.line));
  const result=[];
  for(const {dir,pack} of packEntries()){
    const line=path.relative(".",dir);
    if(reserved.has(line)||!/^[a-z0-9_-]+$/.test(pack.name)) continue;
    const file="tests/"+pack.name+".json";
    if(!fs.existsSync(file)) continue;
    const cases=JSON.parse(fs.readFileSync(file));
    const p=derive(line,pack,cases) ?? fallback(line,pack,cases);
    if(p) result.push(p);
  }
  return result;
}

// Only original source files and code already cited by the pack may supply a declaration.
export function filesFor(p,r){
  const primary=pin.exec(r.source)[3];
  const prefix=p.base+"/blob/";
  const others=(p.pack.evidence??[]).filter(u=>u.startsWith(prefix))
    .map(u=>u.slice(prefix.length).split("/").slice(1).join("/").split("#")[0])
    .filter(f=>/^[\w./-]+\.[jt]sx?$/.test(f)&&!f.includes("..")&&!/test|spec/.test(f));
  const control=p.controls.find(c=>c.id===r.id);
  const code=[...new Set([primary,...others])].slice(0,12);
  if(control?.kind==="example" && !control.exported) return code;
  if(["subpath","removed","example"].includes(control?.kind)){
    const paths=(p.pack.evidence??[]).filter(u=>u.startsWith(prefix))
      .map(u=>u.slice(prefix.length).split("/").slice(1).join("/").split("#")[0])
      .filter(f=>/^(?:[\w-]+\/)*package\.json$/.test(f));
    const src=primary.match(/^((?:[\w-]+\/)*)src\//);
    if(src) paths.push(src[1]+"package.json");
    const manifests=[...new Set([...paths,"package.json"])];
    return control.kind==="example" ? [...code,...manifests] : manifests;
  }
  return code;
}

export function declaration(lines,name){
  const id=name.split(".").at(-1);
  const keyword=new RegExp(String.raw`(?:^|\s)(?:static\s+|function\s+|const\s+|var\s+|let\s+)(?:async\s+)?`+id+String.raw`\s*[(<:=]|\.prototype\.`+id+String.raw`\s*=\s*function\b`);
  // Look for a method only when no function or variable declares the name.
  const type=new RegExp(String.raw`^\s*(?:export\s+)?(?:default\s+)?(?:declare\s+)?(?:abstract\s+)?class\s+`+id+String.raw`\b`);
  const member=new RegExp(String.raw`^\s+(?:(?:public|override|async)\s+)*`+id+String.raw`\s*(?:<[^()]*>)?\([^;]*\{\s*$|^\s+(?:(?:public|override|readonly)\s+)*`+id+String.raw`\s*[:=]\s*(?:async\s*)?(?:function\b|\([^;]*=>)`);
  return unique(lines,type) ?? unique(lines,keyword) ?? (lines.some(l=>keyword.test(l)&&!/^\s*[/\*]/.test(l)) ? null : unique(lines,member));
}

function unique(lines,pattern){
  const hits=[];
  for(let i=0;i<lines.length;i++){
    if(!pattern.test(lines[i]) || /^\s*[/\*]/.test(lines[i])) continue;
    let j=i;
    while(j<lines.length-1 && j-i<10 && !/[){]/.test(lines[j])) j++;
    if(j-i<10) hits.push([i+1,j+1]);
  }
  return hits.length===1 ? hits[0] : null;
}
