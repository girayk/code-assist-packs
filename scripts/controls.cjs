const assert=require("node:assert/strict");
const {dependency,controls}=require("./controls.json");
const lib=require(dependency);
class Example {}
const valid={
  present:()=>({name:"example",authenticate(){}}),
  nonNullish:()=>Example,
  constructor:()=>Example,
  array:()=>[],
};
(async()=>{
  const passed=[], failures=[];
  for(const {id,names,kind,options} of controls){
    for(const name of names){
      const parts=name.split(".");
      const member=parts.pop();
      const target=parts.reduce((o,k)=>o[k],lib);
      assert.equal(typeof target[member],"function",name);
      const call=async(...args)=>target[member](...args);
      const bad=kind==="array"?[{}]:kind==="constructor"?[42]:[];
      const reject=e=>{
        assert(e instanceof Error && !["MODULE_NOT_FOUND","ERR_MODULE_NOT_FOUND"].includes(e.code));
        failures.push([name,e.name,e.message]);
        return true;
      };
      await assert.rejects(call(...bad),reject);
      if(kind==="nonNullish") await assert.rejects(call(null),reject);
      await call(options ? {useFactory:()=>({})} : valid[kind]());
    }
    passed.push(id);
  }
  console.log(JSON.stringify({passed,failures}));
})();
