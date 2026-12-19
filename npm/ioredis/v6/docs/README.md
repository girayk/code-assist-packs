# ioredis

The [pack](../pack.json) pins [ioredis](https://registry.npmjs.org/ioredis/6.2.0). Five rules are blocking: the declared Node.js engine range (`engines.node >= 20.0.0`) and the four construction-time throws that carry a paired upstream rejection test — `Cluster` `subscriberNodeRole`, `cluster.nodes(role)`, `scaleReads` and the `replyMapping: 'resp3'` protocol gate.

The remaining sixteen rules are advisory: the startup node list, `call()` and `defineCommand()` arguments, the sentinel `sentinels`/`name` pair, the sharded-subscriber health-check interval, a non-callable `retryStrategy`, a negative `maxRetriesPerRequest`, per-node options placed inside a Cluster's `redisOptions`, `cluster.multi({ pipeline: false })` and the shape of the experimental `himportFieldsets`; `multi()`/`pipeline()` chains must end in `exec()` on both `Redis` and `Cluster`, and mutating commands must consume their promise.

The pack also carries 23 `bestPractices` across five topics (core, connections and retries, pipelines and transactions, cluster/sentinel/pub-sub, streams/Lua/errors). The [evidence](evidence.md) records the pinned upstream lines, the paired rejection tests and the contracts the current engine cannot express; the [SDK contracts](sdk-contracts.md) inventory 46 runtime contracts of the 6.2.0 API.
