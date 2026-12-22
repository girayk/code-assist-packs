# redis (node-redis)

The [pack](../pack.json) pins [node-redis](https://registry.npmjs.org/redis/6.4.0) — the `redis` package, not `ioredis`. It blocks six construction-time throws of node-redis 6: client-side caching without RESP3 (`createClient`, `createCluster`, `createSentinel`), `emitInvalidate` without RESP3, `emitInvalidate` together with `clientSideCache`, and `maintNotifications` without RESP3. As advisory rules it flags the removed `unstableResp3` / `unstableResp3Modules` options, checks the declared Node.js range, requires a `multi()` chain to end in `exec()` and every command promise to be consumed, and declares `sendCommand()` for the raw command policy check.

The pack also carries 35 `bestPractices` across seven topics (core, connections and reconnect, pooling and clustering, transactions and pipelining, pub/sub and streams, serialization and RESP3, error handling and v6 migration).

The [evidence](evidence.md) records the pinned upstream lines, the paired rejection tests and the contracts the current engine cannot express. The [SDK contracts](sdk-contracts.md) inventory 50 runtime contracts of the 6.4.0 API.
