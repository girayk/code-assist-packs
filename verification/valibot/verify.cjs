const assert = require("node:assert/strict");
const v = require("valibot");
for (const name of ["coerce","merge","special","specialAsync","toCustom","toTrimmed","toTrimmedStart","toTrimmedEnd","stringAsync","numberAsync","booleanAsync"]) {
  assert.equal(v[name],undefined);
}
for (const name of ["transform","object","custom","customAsync","trim","trimStart","trimEnd","string","number","boolean"]) {
  assert.equal(typeof v[name],"function");
}
(async()=>{
  for (const name of ["parse","safeParse","assert","is","parseAsync","safeParseAsync"]) {
    await v[name](v.string(),"ok");
    await assert.rejects(async()=>v[name]({},"ok"),TypeError);
  }
  for (const name of ["union","unionAsync","intersect","intersectAsync","picklist"]) {
    const values=name==="picklist"?["ok"]:[v.string()];
    assert.equal(await v.parseAsync(v[name](values),"ok"),"ok");
    await assert.rejects(async()=>v.parseAsync(v[name]({}),"ok"),TypeError);
  }
  console.log("VALIBOT-001,VALIBOT-002,VALIBOT-003,VALIBOT-004,VALIBOT-005,VALIBOT-006,VALIBOT-011 verified");
})();
