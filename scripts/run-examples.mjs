// Runs inside the offline sandbox. Each example gets its own process.
import {execFile} from "node:child_process";
import fs from "node:fs";
import {fileURLToPath} from "node:url";

// An exported function with parameters runs with two unlike placeholders. An error
// counts only when it does not depend on them.
export function merge(a,b){
  if(a.kind==="ok" || b.kind==="ok") return {kind:"ok"};
  return a.kind===b.kind && a.error===b.error ? {kind:a.kind,error:a.error} :
    {kind:"placeholder",error:(a.error ?? a.kind)+" / "+(b.error ?? b.kind)};
}

const attempt=(name,input,cwd)=>new Promise(done=>execFile(process.execPath,["example.mjs","./examples/"+name,input],
  {cwd,timeout:15000,killSignal:"SIGKILL",maxBuffer:4e6,env:{}},(err,stdout)=>{
    const line=stdout.split("\n").findLast(l=>l.startsWith("@@result "));
    done(line ? JSON.parse(line.slice(9)) : {kind:"crash"});
  }));

export async function run(name,cwd="."){
  const {placeholder,...first}=await attempt(name,"text",cwd);
  return placeholder ? merge(first,await attempt(name,"object",cwd)) : first;
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const results=[];
  for(const name of JSON.parse(fs.readFileSync("examples.json"))) results.push(await run(name));
  console.log(JSON.stringify(results));
}
