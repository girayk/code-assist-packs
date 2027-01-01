const assert = require("node:assert/strict");
const {createPool} = require("mysql2");
for (const ssl of [true, 2, "unknown-profile"])
  assert.throws(() => createPool({ssl}), /SSL profile|Unknown SSL/i);
for (const maxPreparedStatements of [0, -1, 1.2, NaN, Infinity, "1", null])
  assert.throws(() => createPool({maxPreparedStatements}), TypeError);
for (const ssl of [false, {verifyIdentity:true}]) {
  const pool = createPool({ssl, maxPreparedStatements:500});
  assert.equal(pool.config.connectionConfig.maxPreparedStatements,500);
  pool.end();
}
console.log("MYSQL2-002,MYSQL2-003 verified");
