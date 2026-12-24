# Release evidence for 3.27.0

The npm release [3.27.0](https://registry.npmjs.org/mysql2/3.27.0) publishes `gitHead` `be78792dd66536256d6eaf40c95cea1a6845d4ff`, which is the pinned commit. `package.json` at that commit declares version 3.27.0 and `engines.node: ">= 8.0"`.

| Rule | Status | Detail |
| --- | --- | --- |
| MYSQL2-001 | Hold | [`package.json`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) declares `"node": ">= 8.0"`. |
| MYSQL2-002 | Reproduced (blocking) | [`ConnectionConfig`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) throws `SSL profile must be an object, instead it's a ${typeof ssl}` for a truthy non-object `ssl` that is not a profile name. `createConnection`/`createPool` build the config synchronously ([create_connection.js](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/create_connection.js#L6-L8)), so the throw happens at call time. Paired test: [test-connection_config.test.mts](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/test/unit/connection/test-connection_config.test.mts#L7-L20) asserts the exact TypeError and message for `{ ssl: true }`, and the neighbouring test asserts `{ ssl: {} }` does not throw. The `anyOf` union accepts an object, an array, a non-empty string (profile name), `false` and `0`; a missing/null `ssl` and a non-object argument stay clean. An empty string throws `Unknown SSL profile ''`. |
| MYSQL2-003 | Reproduced (blocking) | [`ConnectionConfig`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) throws `maxPreparedStatements must be a positive integer` unless the value is an integer >= 1. Paired test: [test-connection_config.test.mts](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/test/unit/connection/test-connection_config.test.mts#L169-L178) rejects 0, -1, 1.5, NaN, Infinity, `'100'` and null with that message. The check requires an integer >= 1 and stays silent when the option is absent. With `uri` the parsed URL replaces every falsy option first ([L116-L122](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L116-L122)), so `unlessTrue:uri` leaves those calls unresolved. |
| MYSQL2-004 | Hold (advisory) | [`PromiseConnection.query`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) and the pool equivalents pass the SQL text straight to the driver. `noInterpolatedString` flags template interpolation on argument 0 of `query()`/`execute()` for the `mysql2/promise` entry point. SQL injection is not a crash, so the rule is advisory. Only an open part at the place of a value counts (`sqlValues`), because a table name or a column cannot be bound. `query()` writes the values into the text itself, so a quoted value in a statement such as `CREATE USER` counts too (`everyStatement`). |
| MYSQL2-005 | Hold (advisory) | The same interpolation guard for the callback entry point [`mysql2`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/base/connection.js#L940). Separate selector because the module specifier (and therefore the origin) differs. Only an open part at the place of a value counts (`sqlValues`), because a table name or a column cannot be bound. `query()` writes the values into the text itself, so a quoted value in a statement such as `CREATE USER` counts too (`everyStatement`). |
| MYSQL2-006 | Hold (advisory) | `requireAwait` on `query()`, `execute()`, `end()`, `beginTransaction()`, `commit()` and `rollback()` of the **promise** entry point only. A bare statement leaves a rejection unhandled. `release()`, `destroy()` and `escape()` return no promise and are not listed. The callback entry point is deliberately excluded: `connection.query(sql, cb)` returns a Query object, not a promise, and asking it to await would be a false positive. Advisory: an un-awaited call is not a documented throw. |
| MYSQL2-007 | Hold (advisory) | `pool.getConnection()` on the promise entry point [checks out a connection](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/pool.js#L21-L37) that must be released. `requireChain{after:[getConnection],mustCall:[release,destroy],awaitedResult:true}` reports a checkout with no reachable `release()` or `destroy()`, also when `await using` releases it; a connection released in a `finally` block, a connection that escapes through a return, or a callback-style `pool.getConnection(cb)` on the `mysql2` entry point (a different selector) stay clean. Advisory: a leak is not a throw. A release in the callback of `.then()` counts. |

The `rawSql` entries mark `query()`/`execute()` on both entry points for the raw SQL policy check.

## Synthetic examples

| API | Violation | Valid neighbor | Unresolved |
| --- | --- | --- | --- |
| `ssl` option | `mysql.createConnection({ ssl: true })` | `{ ssl: {} }`, `{ ssl: 'Amazon RDS' }`, `{ ssl: false }` | `mysql.createConnection(opts)` |
| `maxPreparedStatements` | `{ maxPreparedStatements: 0 }`, `{ maxPreparedStatements: '100' }`, `{ maxPreparedStatements: null }` | `{ maxPreparedStatements: 500 }` | opaque options object, or `{ uri, maxPreparedStatements: 0 }` |
| promise interpolation | `pool.query(\`SELECT ${id}\`)` | `pool.query('SELECT ?', [id])` | `pool.query(text)` |
| callback interpolation | `pool.query(\`SELECT ${id}\`, cb)` | `pool.query('SELECT ?', [id], cb)` | `pool.query(text, cb)` |
| un-awaited promise call | `async function f(){ pool.query('SELECT 1') }` | `await pool.query('SELECT 1')` | inside a returned arrow |
| pool leak | `const c = await pool.getConnection(); await c.query('SELECT 1')` | `try { ... } finally { c.release() }` | connection passed to a helper |

## Deliberate zero-FP omissions

| Candidate | Why it is not a deterministic rule |
| --- | --- |
| Callback-style `requireAwait` | `mysql2` (callback) `query(sql, cb)` returns a Query object, not a promise; requiring an await there would fire on correct code. |
| Callback-style `pool.getConnection(cb)` release | The callback form is not a chain; `requireChain` would flag every legitimate callback checkout. |
| `execute('... IN (?)', [[1,2]])` semantics | The array is not expanded by `execute()`, but the statement still runs (with a wrong result), so there is no static throw or test to pair; documented as `MYSQL2-BP-023`. |
| Identifier injection | Column/table names cannot be bound, and whether a name is allow-listed depends on application code; documented as `MYSQL2-BP-013`/`MYSQL2-BP-015`. |
