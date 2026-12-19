# mysql2

The [pack](../pack.json) pins [mysql2](https://registry.npmjs.org/mysql2/3.27.0). It covers both entry points: `mysql2` (callback) and `mysql2/promise`. The pack validates the `ssl` and `maxPreparedStatements` connection options that throw at construction, flags interpolated SQL on `query()`/`execute()` of both entry points, requires the promise API's calls to be awaited, and guards the pooled-connection release. `requireAwait` is applied **only** to `mysql2/promise` — the callback API is not promise-based and is never asked to await anything.

The pack also carries 35 `bestPractices` across seven topics (core, connections and pools, prepared statements and security, transactions and release, types and dates, streaming and performance, error handling and SSL).

The [evidence](evidence.md) records the pinned upstream lines, the paired rejection tests and the contracts the current engine cannot express. The [SDK contracts](sdk-contracts.md) inventory 48 runtime contracts of the 3.27.0 API.
