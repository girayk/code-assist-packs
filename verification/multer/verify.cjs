const assert = require("node:assert/strict");
const multer = require("multer");
for (const options of [null,"bad",1,true,()=>{}])
  assert.throws(()=>multer(options),/Expected object for argument options/);
assert.equal(typeof multer().none(),"function");
for (const streamHandler of [null,false,"bad",{}])
  assert.throws(()=>multer({streamHandler}),/Expected streamHandler to be a function/);
assert.equal(typeof multer({streamHandler(){}}).any(),"function");
for (const key of ["fileSize","parts","files","fields"]) {
  for (const value of [-1,0.1,"1",NaN])
    assert.throws(()=>multer({limits:{[key]:value}}),TypeError);
  for (const value of [0,2,Infinity])
    assert.equal(typeof multer({limits:{[key]:value}}).any(),"function");
}
console.log("MULTER-002,MULTER-003,MULTER-004,MULTER-005,MULTER-006,MULTER-007 verified");
