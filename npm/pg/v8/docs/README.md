# pg

The [pack](../pack.json) pins [pg](https://registry.npmjs.org/pg/8.23.1) — the `pg` driver plus the bundled `pg-pool` pool. It blocks the construction-time throws that `pg` 8.23.1 performs for `sslnegotiation` (an unrecognized value, and `direct` without SSL) and the removed module-level `pg.connect()` / `pg.end()` singleton API, blocks a query on an ended `Client` and any use or second `end()` of an ended `Pool`, requires a query argument, a values array or callback, a query config with `text` or `name`, a callable callback on `Client.query`, a `pool.query` text that is not a function and an `escapeIdentifier` argument, reports a non-callable callback on `Pool.query`, interpolated query text, unawaited `query` / `connect` / `end` promises, a second `release()` of a checked-out client and a checked-out client that is never released as advisory, and declares `engines.node >=16.0.0`.

The pack also carries 25 `bestPractices` across five topics (core, pools and client release, parameterized queries and SQL, transactions and errors, timeouts, SSL and types).

The [evidence](evidence.md) records the pinned upstream lines, the paired rejection tests, the synthetic examples and the deliberate zero-false-positive omissions. The [SDK contracts](sdk-contracts.md) inventory 40 runtime contracts of the 8.23.1 API.
