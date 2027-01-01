// Load one example and call its exported functions. A working example counts
// only when every function it defines ran, so unused code proves nothing.
import {Session} from "node:inspector/promises";

const url=new URL(process.argv[2],import.meta.url).href;
const blocked=/^(E(?!RR_)[A-Z_]+|ERR_MODULE_NOT_FOUND|MODULE_NOT_FOUND|UND_ERR_\w+)$/;
const session=new Session();
session.connect();
await session.post("Profiler.enable");
await session.post("Profiler.startPreciseCoverage",{callCount:true,detailed:false});

let finished=false, placeholder=false;
const input=process.argv[3]==="object" ? {} : "example";
async function finish(result){
  if(finished) return;
  finished=true;
  if(result.kind==="ok"){
    const {result:scripts}=await session.post("Profiler.takePreciseCoverage");
    const own=scripts.find(s=>s.url===url);
    const unused=own?.functions.filter(f=>f.ranges[0].count===0).map(f=>f.functionName||"anonymous");
    if(!own || unused.length) result={kind:"unused",error:unused?.join(", ")};
  }
  process.stdout.write("\n@@result "+JSON.stringify({...result,...(placeholder && {placeholder})})+"\n",()=>process.exit(0));
}
// Missing companions, closed networking and the read-only disk say nothing about a rule.
function failed(e){
  const chain=[e,e?.cause,...(e?.errors ?? [])].filter(Boolean);
  const environment=chain.some(x=>blocked.test(x.code ?? "") || /Cannot find (module|package)|fetch failed/.test(x.message ?? ""));
  return finish({kind:environment?"environment":"error",
    error:((e?.name ?? typeof e)+": "+String(e?.message ?? e)).slice(0,500)});
}
process.on("uncaughtException",failed);
process.on("unhandledRejection",failed);
setTimeout(()=>finish({kind:"timeout"}),8000);

try{
  const exports=await import(url);
  for(const value of new Set(Object.values(exports)))
    if(typeof value==="function" && !/^class\b/.test(Function.prototype.toString.call(value))){
      placeholder||=value.length>0;
      await value(...Array(value.length).fill(input));
    }
  await new Promise(done=>setTimeout(done,100));
  await finish({kind:"ok"});
}catch(e){ await failed(e); }
