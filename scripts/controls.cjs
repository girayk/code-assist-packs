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
  for(const {id,names,kind,options,missing=[]} of controls){
    for(const dep of missing) assert.throws(()=>require.resolve(dep),{code:"MODULE_NOT_FOUND"});
    if(kind==="removed" || kind==="subpath"){
      const esm=await import(dependency);
      assert(Object.keys(esm).some(k=>k!=="default" && esm[k]!=null && lib[k]!=null));
      for(const name of names){
        if(kind==="subpath"){
          assert.throws(()=>require.resolve(name),{code:"ERR_PACKAGE_PATH_NOT_EXPORTED"});
          await assert.rejects(import(name),{code:"ERR_PACKAGE_PATH_NOT_EXPORTED"});
        }else{
          const parts=name.split(".");
          const get=root=>parts.reduce((o,k)=>o?.[k],root);
          assert.equal(get(esm),undefined,name);
          assert.equal(get(lib),undefined,name);
          assert.equal(get(esm.default),undefined,name);
          if(parts[0]==="default") assert.equal(get({default:lib}),undefined,name);
        }
        failures.push([name,kind]);
      }
      passed.push(id);
      continue;
    }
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
