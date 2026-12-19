# mysql2 3.27.0 SDK & runtime contracts (48 contracts)

An **engine-independent** inventory of the runtime contracts `mysql2` 3.27.0
enforces, independent of what the deterministic engine can express today.
Every row carries a code pattern, the failure it produces and a permalink pinned
to `sidorares/node-mysql2` commit `be78792dd66536256d6eaf40c95cea1a6845d4ff`.

**Failure vocabulary**

| Term | Meaning |
| --- | --- |
| `throws` | synchronous exception at construction or configuration time |
| `rejects` | the returned promise rejects |
| `silent` | no error; the statement returns the wrong result |
| `breaking` | API removed or changed |

**Total: 48 contracts** — 9 connection configuration, 14
connections and pools, 10 transactions and release, 7 types, 8 errors and
security.

## Contracts

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-01 | `createConnection()` takes an options object or URL | `mysql.createConnection({ host })` | safe: config parsed by ConnectionConfig | [lib/create_connection.js#L6-L8](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/create_connection.js#L6-L8) |
| C-02 | `createConnection` builds a ConnectionConfig synchronously | `mysql.createConnection({ ssl: true })` | throws TypeError from ConnectionConfig | [lib/create_connection.js#L6-L8](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/create_connection.js#L6-L8) |
| C-03 | `ssl` must be an object, profile name or falsy | `{ ssl: true }` | throws `SSL profile must be an object, instead it's a boolean` | [lib/connection_config.js#L204-L212](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) |
| C-04 | Unknown SSL profile name throws | `{ ssl: 'Nope' }` | throws `Unknown SSL profile 'Nope'` | [lib/connection_config.js#L455-L462](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L455-L462) |
| C-05 | `maxPreparedStatements` must be a positive integer | `{ maxPreparedStatements: 0 }` | throws `maxPreparedStatements must be a positive integer` | [lib/connection_config.js#L239-L242](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) |
| C-06 | `maxAllowedPacket` must be a positive integer | `{ maxAllowedPacket: 0 }` | throws `maxAllowedPacket must be a positive integer` | [lib/connection_config.js#L244-L247](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L244-L247) |
| C-07 | `pipelining` must be a boolean or non-negative integer | `{ pipelining: -1 }` | throws `pipelining must be a boolean or a non-negative integer` | [lib/connection_config.js#L377-L383](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L377-L383) |
| C-08 | `charset` must be a known charset | `{ charset: 'NOPE' }` | throws `Unknown charset 'NOPE'` | [lib/connection_config.js#L420-L426](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L420-L426) |
| C-09 | `createPool()` returns a lazy pool | `mysql.createPool({...})` | safe: connections open on first query | [lib/create_pool.js#L6-L8](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/create_pool.js#L6-L8) |
| C-10 | `pool.getConnection(cb)` hands out a pooled connection | `pool.getConnection((err, conn) => ...)` | must be released or the pool exhausts | [lib/base/pool.js#L74](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/base/pool.js#L74) |
| C-11 | Promise `pool.getConnection()` resolves a PoolConnection | `const conn = await pool.getConnection()` | must call `conn.release()` | [lib/promise/pool.js#L21-L37](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/pool.js#L21-L37) |
| C-12 | Promise `pool.query(sql, args)` acquires and releases | `await pool.query('SELECT 1')` | safe: connection returned automatically | [lib/promise/pool.js#L38-L57](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/pool.js#L38-L57) |
| C-13 | Promise `pool.execute(sql, args)` uses prepared statements | `await pool.execute('SELECT ?', [1])` | safe: statement cached per connection | [lib/promise/pool.js#L58-L77](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/pool.js#L58-L77) |
| C-14 | Promise `pool.end()` waits for queued queries | `await pool.end()` | resolves after connections close | [lib/promise/pool.js#L78-L95](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/pool.js#L78-L95) |
| C-15 | Callback `connection.query(sql, values, cb)` | `conn.query('SELECT 1', cb)` | callback receives (err, results, fields) | [lib/base/connection.js#L940](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/base/connection.js#L940) |
| C-16 | Callback `connection.execute(sql, values, cb)` uses prepared statements | `conn.execute('SELECT ?', [1], cb)` | callback receives (err, rows, fields) | [lib/base/connection.js#L1061](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/base/connection.js#L1061) |
| C-17 | Promise `connection.query(sql, params)` | `await conn.query('SELECT 1')` | returns [rows, fields] | [lib/promise/connection.js#L31-L50](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31-L50) |
| C-18 | Promise `connection.execute(sql, params)` | `await conn.execute('SELECT ?', [1])` | returns [rows, fields] | [lib/promise/connection.js#L51-L70](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L51-L70) |
| C-19 | Promise `connection.end()` closes the socket | `await conn.end()` | resolves after the connection closes | [lib/promise/connection.js#L71-L82](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L71-L82) |
| C-20 | Promise `connection.beginTransaction()` | `await conn.beginTransaction()` | starts a transaction on that connection | [lib/promise/connection.js#L83-L93](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L83-L93) |
| C-21 | Promise `connection.commit()` | `await conn.commit()` | commits the open transaction | [lib/promise/connection.js#L94-L104](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L94-L104) |
| C-22 | Promise `connection.rollback()` | `await conn.rollback()` | rolls back the open transaction | [lib/promise/connection.js#L105-L115](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L105-L115) |
| C-23 | `release()` returns a pooled connection | `conn.release()` | must be called for every getConnection() | [lib/promise/pool_connection.js#L1-L40](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/pool_connection.js#L1-L40) |
| C-24 | `destroy()` closes a connection immediately | `conn.destroy()` | queued queries are aborted | [lib/promise/connection.js#L71-L82](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L71-L82) |
| C-25 | Placeholders bind values out of band | `pool.query('SELECT ?', [v])` | safe: no string interpolation | [lib/base/connection.js#L940](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/base/connection.js#L940) |
| C-26 | Arrays expand for `IN (?)` in `query()` | `pool.query('... IN (?)', [[1,2]])` | safe: escaped as a list | [lib/base/connection.js#L940](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/base/connection.js#L940) |
| C-27 | Arrays are NOT expanded by `execute()` | `pool.execute('... IN (?)', [[1,2]])` | silently wrong: use one placeholder per value | [lib/base/connection.js#L1061](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/base/connection.js#L1061) |
| C-28 | `escape()` escapes a value for the connection charset | `mysql.escape(v)` | unsafe when the charset differs at execution time | [lib/base/connection.js#L940](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/base/connection.js#L940) |
| C-29 | `escapeId()` quotes an identifier | `mysql.escapeId('col')` | safe only with an allow-listed name | [lib/base/connection.js#L940](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/base/connection.js#L940) |
| C-30 | `format()` renders a human-readable statement | `mysql.format('SELECT ?', [1])` | safe for logs, not for execution policy | [lib/base/connection.js#L940](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/base/connection.js#L940) |
| C-31 | `timezone` option controls Date conversion | `createPool({ timezone: 'Z' })` | default 'local' varies by host timezone | [lib/connection_config.js#L190-L203](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L190-L203) |
| C-32 | `supportBigNumbers`/`bigNumberStrings` control BIGINT/DECIMAL | `{ supportBigNumbers: true }` | without it large numbers lose precision | [lib/connection_config.js#L150-L175](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L150-L175) |
| C-33 | `dateStrings` returns temporal values as strings | `{ dateStrings: true }` | safe: no Date conversion | [lib/connection_config.js#L150-L175](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L150-L175) |
| C-34 | `query().stream()` streams rows on the callback API | `pool.query(sql).stream()` | safe: rows are not buffered | [lib/base/connection.js#L940](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/base/connection.js#L940) |
| C-35 | `connection.on('error', ...)` receives socket errors | `conn.on('error', handler)` | unhandled 'error' crashes the process | [lib/base/connection.js#L940](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/base/connection.js#L940) |
| C-36 | Errors carry `code`, `errno` and `sqlState` | `err.code === 'ER_DUP_ENTRY'` | safe: branch on code, not message | [lib/connection_config.js#L1-L40](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L1-L40) |
| C-37 | Fatal errors mark the connection unusable | `err.fatal === true` | connection must not be reused | [lib/base/connection.js#L940](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/base/connection.js#L940) |
| C-38 | `allowPublicKeyRetrieval` allows caching_sha2_key exchange | `{ allowPublicKeyRetrieval: true }` | unsafe without TLS on untrusted networks | [lib/connection_config.js#L185-L203](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L185-L203) |
| C-39 | `authPlugins` registers custom auth switch handlers | `{ authPlugins: {...} }` | safe: custom authentication flow | [lib/connection_config.js#L186-L190](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L186-L190) |
| C-40 | `waitForConnections` queues when the pool is exhausted | `{ waitForConnections: true }` | false rejects immediately with ER_CON_COUNT_ERROR | [lib/pool_config.js#L1-L60](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/pool_config.js#L1-L60) |
| C-41 | `connectionLimit` bounds the pool | `{ connectionLimit: 10 }` | exceeding server max_connections fails to connect | [lib/pool_config.js#L1-L60](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/pool_config.js#L1-L60) |
| C-42 | `queueLimit` bounds the waiting queue | `{ queueLimit: 0 }` | 0 means unlimited queue | [lib/pool_config.js#L1-L60](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/pool_config.js#L1-L60) |
| C-43 | Pool `error` events surface connection failures | `pool.on('error', handler)` | unhandled 'error' crashes the process | [lib/base/pool.js#L1-L74](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/base/pool.js#L1-L74) |
| C-44 | `connectTimeout` bounds the handshake | `{ connectTimeout: 5000 }` | default 10000 ms | [lib/connection_config.js#L100-L140](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L100-L140) |
| C-45 | Pipelining requires server support | `{ pipelining: 4 }` | silently ignored by servers without pipelining | [lib/connection_config.js#L360-L383](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L360-L383) |
| C-46 | `ResultSetHeader` describes mutations | `const [res] = await pool.query('UPDATE ...')` | res.affectedRows, res.insertId | [lib/base/connection.js#L940](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/base/connection.js#L940) |
| C-47 | Multiple statements require `multipleStatements: true` | `pool.query('SELECT 1; SELECT 2')` | throws ER_PARSE_ERROR without the option | [lib/connection_config.js#L100-L150](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L100-L150) |
| C-48 | `namedPlaceholders` enables `:name` placeholders | `{ namedPlaceholders: true }` | safe: values are still bound | [lib/connection_config.js#L100-L150](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L100-L150) |
