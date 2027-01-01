const assert = require("node:assert/strict");
const {ApiExtension, DocumentBuilder} = require("@nestjs/swagger");
for (const key of ["wrong", "X-example"]) {
  assert.throws(() => ApiExtension(key, true), /x-/);
  assert.throws(() => new DocumentBuilder().addExtension(key, true), /x-/);
}
assert.equal(typeof ApiExtension("x-example", true), "function");
assert.equal(new DocumentBuilder().addExtension("x-example", true).build()["x-example"], true);
console.log("NEST-OAS-001,NEST-OAS-002 verified");
