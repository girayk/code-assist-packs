// Run only in the offline disposable sandbox, never in a publisher.
const assert = require("node:assert/strict");
const {createHmac,randomBytes} = require("node:crypto");
const secret = randomBytes(32);
const webhookSecret = "whsec_" + secret.toString("base64");
const payload = '{"type":"email.sent","data":{"id":"local"}}';
const id = "msg_local";
const timestamp = String(Math.floor(Date.now()/1000));
const signature = "v1," + createHmac("sha256",secret)
  .update([id,timestamp,payload].join(".")).digest("base64");
const headers = {id,timestamp,signature};
const valid = {payload,headers,webhookSecret};
const client = new (require("resend").Resend)("re_local");
const verify = (...args) => client.webhooks.verify(...args);
assert.deepEqual(verify(valid),JSON.parse(payload));
assert.throws(()=>verify(payload,headers,webhookSecret));
assert.throws(()=>verify({...valid,headers:{
  "svix-id":id,"svix-timestamp":timestamp,"svix-signature":signature
}}));
for (const key of Object.keys(valid)) {
  const copy = structuredClone(valid);
  delete copy[key];
  assert.throws(()=>verify(copy),key);
}
for (const key of Object.keys(headers)) {
  const copy = structuredClone(valid);
  delete copy.headers[key];
  assert.throws(()=>verify(copy),key);
}
assert.throws(()=>verify({...valid,payload:JSON.parse(payload)}),/string or Buffer/i);
assert.throws(()=>verify({...valid,payload:payload+" "}));
assert.deepEqual(verify(valid),JSON.parse(payload));
console.log("RESEND-006 verified");
