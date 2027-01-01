import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import fs from "node:fs";
import {createRequire} from "node:module";
import path from "node:path";
import {execFileSync} from "node:child_process";
import {eligible,generated,unsafe} from "./derive.mjs";

const file="scripts/examples.json";
const code=/\.[mc]?[jt]sx?$/;

// Reviewed pairs per line: one failing and one working catalog example with the
// exact error the failing one raises. Entries are data written by record.
export const store=()=>fs.existsSync(file) ? JSON.parse(fs.readFileSync(file)) : {};

export const exampleId=c=>createHash("sha256")
  .update(JSON.stringify([c.rule,c.blocks,c.files])).digest("hex").slice(0,16);

// A single self-contained source file. Projects with several modules need a bundler
// and could hide which file ran, so they stay in review.
export function source(c){
  const files=Object.entries(c.files).filter(([name,lines])=>Array.isArray(lines) && code.test(name) && !/\.d\.[mc]?ts$/.test(name));
  return files.length===1 ? {name:path.basename(files[0][0]),text:files[0][1].join("\n")} : null;
}

// Name the API whose declaration documents a rule without an upstream test. For
// an instance rule that is the member, then its class. The package export map
// documents a prohibited export that has no declaration left.
function controls(pack,blocking){
  return blocking.map(r=>{
    const holds=node=>node===r || (node && typeof node==="object" && Object.values(node).some(holds));
    const s=pack.selectors?.find(holds);
    const names=[...(s?.kind==="instance" ? s.members ?? [] : []),...(s?.names ?? [])].filter(n=>
      n.split(".").every(k=>!unsafe.has(k) && /^[A-Za-z_]\w*$/.test(k)) && !/(^|\.)default$/.test(n));
    return {id:r.id,names,kind:"example",exported:s?.prohibit===r && s.kind!=="instance"};
  });
}

export function candidate(line,pack,cases){
  const base=eligible(line,pack,cases);
  return base && generated(line,pack,base,controls(pack,base.blocking));
}

export function recorded(line,pack,cases,entry){
  if(!entry) return;
  const base=eligible(line,pack,cases);
  if(!base) return;
  const ids=base.blocking.map(r=>r.id);
  if(JSON.stringify(Object.keys(entry).sort())!==JSON.stringify([...ids].sort())) return;
  const byId=new Map(cases.map(c=>[exampleId(c),c]));
  const examples=[];
  for(const id of ids){
    const {bad,error,good}=entry[id];
    const fails=byId.get(bad), works=byId.get(good);
    if(fails?.rule!==id || fails.blocks!==true || works?.rule!==id || works.blocks!==false ||
       typeof error!=="string" || !error || !source(fails) || !source(works)) return;
    examples.push({id,error,bad:source(fails),good:source(works)});
  }
  return {...generated(line,pack,base,controls(pack,base.blocking)),examples};
}

// Transpiling parses example text on the host but never runs it.
export function transpiler(tmp){
  const dir=tmp+"/transpiler";
  if(!fs.existsSync(dir)){
    fs.mkdirSync(dir,{recursive:true});
    for(const f of ["package.json","package-lock.json"]) fs.copyFileSync("scripts/transpiler/"+f,dir+"/"+f);
    execFileSync("npm",["ci","--ignore-scripts","--no-audit","--no-fund","--cache",tmp+"/npm-cache"],{cwd:dir,timeout:150000,stdio:"ignore"});
  }
  const ts=createRequire(path.resolve(dir,"package.json"))("typescript");
  return ({name,text})=>ts.transpileModule(text,{fileName:name,reportDiagnostics:true,compilerOptions:{
    target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext,jsx:ts.JsxEmit.ReactJSX,
    experimentalDecorators:true,emitDecoratorMetadata:true,esModuleInterop:true}});
}

// Write compiled examples next to node_modules. The sandbox mounts them read-only.
export function prepare(app,sources,compile){
  fs.mkdirSync(app+"/examples");
  const names=sources.map((s,i)=>{
    const {outputText,diagnostics}=compile(s);
    assert(!diagnostics?.length,"Example does not parse");
    fs.writeFileSync(app+"/examples/"+i+".mjs",outputText);
    return i+".mjs";
  });
  fs.writeFileSync(app+"/examples.json",JSON.stringify(names));
  fs.copyFileSync("scripts/example.mjs",app+"/example.mjs");
  fs.copyFileSync("scripts/run-examples.mjs",app+"/run-examples.mjs");
}

export function outcomes(p,results){
  assert.equal(results.length,p.examples.length*2);
  return p.examples.map(({id,error},i)=>{
    const [bad,good]=results.slice(i*2,i*2+2);
    assert.equal(bad.kind,"error",id+" failing example");
    assert.equal(bad.error,error,id+" failing example");
    assert.equal(good.kind,"ok",id+" working example");
    return [id,bad.error];
  });
}

// Select the first failing and working example with stable, attributable results.
export function select(blocking,cases,results){
  const entry={}, rejected=[];
  for(const {id} of blocking){
    const found=kind=>cases.findIndex((c,i)=>c.rule===id && c.blocks===(kind==="error") && results[i]?.kind===kind);
    const bad=found("error"), good=found("ok");
    if(bad<0 || good<0){
      const seen=cases.flatMap((c,i)=>c.rule===id ? [(c.blocks?"failing ":"working ")+(results[i]?.kind ?? "skipped")+(results[i]?.error?" "+results[i].error.slice(0,90):"")] : []);
      rejected.push(id+": "+seen.join(" | "));
      continue;
    }
    entry[id]={bad:exampleId(cases[bad]),error:results[bad].error,good:exampleId(cases[good])};
  }
  return {entry,rejected};
}

export function save(line,entry){
  const all={...store(),[line]:entry};
  fs.writeFileSync(file,JSON.stringify(Object.fromEntries(Object.entries(all).sort(([a],[b])=>a<b?-1:1)),null,2)+"\n");
}
