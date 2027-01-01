const assert = require("node:assert/strict");
const express = require("express");
const http = require("node:http");
const app = express();
const fn = ()=>{};
assert.throws(()=>express.static(1),/string/);
assert.throws(()=>app.engine("txt",1),/function/);
app.engine("txt",fn);
assert.throws(()=>app.use(1),/middleware/);
app.use(fn);
const req = new http.IncomingMessage(new (require("node:net").Socket)());
Object.setPrototypeOf(req,app.request);
req.url="/";
const res = new http.ServerResponse(req);
Object.setPrototypeOf(res,app.response);
res.req=req;
req.res=res;
for (const code of [99,1000,200.5,"200"]) assert.throws(()=>res.status(code),/status code/i);
for (const code of [100,999,200]) assert.equal(res.status(code).statusCode,code);
for (const [key,values] of [["etag",["weak","strong"]],["query parser",["simple","extended"]]]) {
  assert.throws(()=>app.set(key,"invalid"),/unknown/i);
  for (const value of [...values,fn,true,false]) app.set(key,value);
}
assert.throws(()=>res.vary(),/field/);
res.vary("Accept");
assert.throws(()=>res.set("Content-Type",["text/plain"]),/array/i);
res.set("Content-Type","text/plain");
assert.throws(()=>res.sendFile(),/path/);
assert.throws(()=>res.sendFile(1),/string/);
for (const name of ["get","header"]) {
  assert.throws(()=>req[name](""),/name/);
  assert.throws(()=>req[name](1),/string/);
  assert.equal(req[name]("Accept"),undefined);
}
assert.throws(()=>app.param(fn),/function|string|name/);
app.param("id",fn);
for (const parser of [express.json,express.urlencoded,express.text,express.raw]) {
  assert.throws(()=>parser({verify:true}),/function/);
  parser({verify:fn});
}
assert.throws(()=>express.urlencoded({parameterLimit:0}),/parameterLimit/);
express.urlencoded({parameterLimit:1});
assert.throws(()=>express.static(".",{setHeaders:true}),/function/);
express.static(".",{setHeaders:fn});
assert.throws(()=>res.sendFile("missing"),/absolute/);
assert.throws(()=>app.get("/",42),/function/);
app.get("/",fn);
res.sendFile("missing",{root:"/app"},err=>{
  assert.equal(err.code,"ENOENT");
  console.log("EXPRESS-001,EXPRESS-004,EXPRESS-005,EXPRESS-007,EXPRESS-010,EXPRESS-011,EXPRESS-012,EXPRESS-013,EXPRESS-014,EXPRESS-015,EXPRESS-016,EXPRESS-017,EXPRESS-018,EXPRESS-019,EXPRESS-021,EXPRESS-022 verified");
});
