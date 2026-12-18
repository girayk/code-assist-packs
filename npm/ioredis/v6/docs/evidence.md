# Release evidence for 6.2.0

The npm release [6.2.0](https://registry.npmjs.org/ioredis/6.2.0) declares `gitHead` [`e41374b52a2c86973ec4ce1c2e81672392eb815e`](https://github.com/redis/ioredis/commit/e41374b52a2c86973ec4ce1c2e81672392eb815e), the release commit `chore(release): 6.2.0`.

| Rule | Status | Detail |
| --- | --- | --- |
| IOREDIS-001 | Hold | [`resolveStartupNodeHostnames`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L1480-L1482) throws when the startup node list is not an array or is empty. The constructor stores the argument and connects immediately, so the failure surfaces from the connection attempt. The selector reports a missing or nullish first argument; no upstream rejection assertion was found. |
| IOREDIS-002 | Hold | The generated command wrapper [`generateFunction`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L155) shifts the command name from the arguments and builds a `Command` from it. A missing name is dereferenced later in `sendCommand` (`command.name.toLowerCase()`), so the call throws. The selector checks the first argument of `call()`. |
| IOREDIS-003 | Hold | [`defineCommand`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L63-L72) reads `definition.lua` immediately, so a missing definition throws. The selector checks the second argument. |
| IOREDIS-004 | Manifest | [`package.json`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) declares Node.js 20.0.0 or newer. The check compares declared semver ranges. A missing declaration is inapplicable and an unrecognized range is unresolved. |

## Synthetic examples

The snippets import `Redis` (default or named) and `Cluster` from `ioredis` and construct `const redis = new Redis()`.

| API | Violation | Valid neighbor | Unresolved |
| --- | --- | --- | --- |
| `new Cluster` | `new Cluster()` | `new Cluster([{ host: 'localhost', port: 6379 }])` | `new Cluster(condition ? nodes : undefined)` |
| `redis.call` | `redis.call()` | `redis.call('get', key)` | `redis.call(condition ? 'get' : undefined, key)` |
| `redis.defineCommand` | `redis.defineCommand('myget')` | `redis.defineCommand('myget', { numberOfKeys: 1, lua: '...' })` | `redis.defineCommand('myget', condition ? definition : undefined)` |
| Node range | `18.x` | `>=20` | `team-runtime` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Pipeline completion | Require `.exec()` after `redis.multi()` or `redis.pipeline()`. The engine matches individual calls but does not track an unfinished chain. |
| Empty node list | Reject `new Cluster([])`. The array test cannot require a non-empty array. |
| Option correlation | Reject `new Redis({ replyMapping: 'resp3' })` unless `protocol` is 3, and an invalid `scaleReads` or `subscriberNodeRole` passed to `new Cluster`. The engine cannot test fields of a constructor argument. |
| Optional argument objects | Allow an omitted options argument while rejecting an explicit `null` for `new Cluster(nodes, null)`. No object test with `allowMissing` exists. |
| Sentinel configuration | Reject `new SentinelConnector({ sentinels: [] })`. The constructor argument fields are not inspected. |
