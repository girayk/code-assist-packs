# redis (node-redis)

The [pack](../pack.json) pins [node-redis](https://registry.npmjs.org/redis/6.4.0) — the `redis` package, not `ioredis`. It blocks the three construction-time throws that node-redis 6 performs for client-side caching without RESP3 (`createClient`, `createCluster`, `createSentinel`), flags the removed `unstableResp3` / `unstableResp3Modules` options, reports the other RESP-gated option combinations as advisory, requires a `multi()` chain to end in `exec()` and every command promise to be consumed, and declares `sendCommand()` for the raw command policy check.

The pack also carries 35 `bestPractices` across seven topics (core, connections and reconnect, pooling and clustering, transactions and pipelining, pub/sub and streams, serialization and RESP3, error handling and v6 migration).

The [evidence](evidence.md) records the pinned upstream lines, the paired rejection tests and the contracts the current engine cannot express. The [SDK contracts](sdk-contracts.md) inventory 50 runtime contracts of the 6.4.0 API.
