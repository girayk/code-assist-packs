const assert = require("node:assert/strict");
const {createElement:h} = require("react");
const {renderToString} = require("react-dom/server");
const {Field,useField,useForm,makePathArray} = require("@tanstack/react-form");

function render(mode,missing) {
  return renderToString(h(function Probe(){
    const form = useForm({defaultValues:{name:"ok"}});
    const options = {form,name:"name"};
    delete options[missing];
    if (mode==="Field") return h(Field,options,f=>f.state.value);
    return useField(missing==="all" ? undefined : options).state.value;
  }));
}
assert.throws(()=>render("hook","all"), TypeError);
for (const mode of ["hook","Field"]) {
  assert.equal(render(mode),"ok");
  for (const prop of ["form","name"]) assert.throws(()=>render(mode,prop),/undefined|path|string|form/i);
}
assert.deepEqual(makePathArray("user.name"),["user","name"]);
assert.deepEqual(makePathArray(["a"]),["a"]);
assert.throws(()=>makePathArray(12),/path|string/i);
console.log("TQ-FORM-002,TQ-FORM-003,TQ-FORM-004,TQ-FORM-008 verified");
