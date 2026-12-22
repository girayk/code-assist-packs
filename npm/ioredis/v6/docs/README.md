# ioredis

The [pack](../pack.json) pins [ioredis](https://registry.npmjs.org/ioredis/6.2.0). Twelve rules are blocking. Each reports code that throws with the pinned release: `Cluster` `subscriberNodeRole`, `scaleReads` and the sharded-subscriber health-check interval, `cluster.nodes(role)`, the `replyMapping: 'resp3'` protocol gate, the sentinel `sentinels`/`name` pair, `call()` without a command, `defineCommand()` without a definition or without `lua`, and the shape of the experimental `himportFieldsets` on `Redis` and `Cluster`.

The remaining nine rules are advisory: the declared Node.js engine range (`engines.node >= 20.0.0`), the startup node list, a non-callable `retryStrategy`, a negative `maxRetriesPerRequest`, per-node options placed inside a Cluster's `redisOptions` and `cluster.multi({ pipeline: false })`; `multi()`/`pipeline()` chains must end in `exec()` on both `Redis` and `Cluster`, and mutating commands must consume their promise.

The pack also carries 23 `bestPractices` across five topics (core, connections and retries, pipelines and transactions, cluster/sentinel/pub-sub, streams/Lua/errors). The [evidence](evidence.md) records the pinned upstream lines, the rejection tests and reproduced failures, and the contracts the current engine cannot express; the [SDK contracts](sdk-contracts.md) inventory 46 runtime contracts of the 6.2.0 API.
