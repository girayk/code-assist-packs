# Release evidence for 6.4.0

The npm release [6.4.0](https://registry.npmjs.org/redis/6.4.0) publishes `gitHead` `7b8245cd972926b1fb589ec4da2724a0185a00ff`, which is the pinned commit. The repository is a monorepo: the published `redis` package lives under `packages/redis/` and declares `engines.node: ">= 20.0.0"`.

This pack targets **node-redis** (the `redis` package). `ioredis` is a different client with its own pack; none of its API shapes apply here.

| Rule | Status | Detail |
| --- | --- | --- |
| REDIS-001 | Hold | [`packages/redis/package.json`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) declares `"node": ">= 20.0.0"`. |
| REDIS-002 | Hold (advisory) | [`unstableResp3` and `unstableResp3Modules`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) were removed in 6.0 and are absent from every `*Options` type in the repository at the pinned commit (zero matches under `packages/**/*.ts`). The check reports either property on the options object passed to `createClient`/`createCluster`/`createSentinel`/`createClientPool`. Advisory: a dead option is ignored at runtime, so no runtime rejection exists to pair. |
| REDIS-003 | Reproduced | [`RedisClient.#validateOptions`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L831-L833) throws `Client Side Caching is only supported with RESP3` when `clientSideCache` is truthy and `RESP ?? DEFAULT_RESP !== 3`. `createClient` constructs `RedisClient` synchronously through `RedisClient.create` → `factory` → `new RedisClient`, so the throw happens at call time. Paired test: [client/index.spec.ts](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.spec.ts#L119-L126) asserts that exact Error for `new RedisClient({ clientSideCache, RESP: 2 })`; the neighbouring tests assert that an unset `RESP` and `RESP: 3` do not throw, which is why `RESP` is checked with `allowMissing` + `allowNull` + `oneOf[3]` (`RESP: null` falls back to the default and works). The check is gated on `clientSideCache` being truthy, matching the runtime `options?.clientSideCache &&` guard, so `{ clientSideCache: undefined, RESP: 2 }` stays clean. |
| REDIS-004 | Reproduced | [`RedisClusterSlots.#validateOptions`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/cluster/cluster-slots.ts#L277-L281) has the same guard and message; `createCluster` builds the slots object synchronously in the `RedisCluster` constructor. Paired test: [cluster-slots.spec.ts](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/cluster/cluster-slots.spec.ts#L40-L49). |
| REDIS-005 | Reproduced | [`RedisSentinel.#validateOptions`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/sentinel/index.ts#L929-L933) has the same guard and message; `createSentinel` constructs the sentinel synchronously. Paired test: [sentinel/index.spec.ts](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/sentinel/index.spec.ts#L231-L239), which calls `RedisSentinel.create({ ...options, clientSideCache, RESP: 2 })` — the same `create` entry point `createSentinel` uses. |
| REDIS-006 | Reproduced | [`emitInvalidate` with `RESP !== 3`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L834-L836) throws `emitInvalidate is only supported with RESP3`. No upstream test asserts this branch; the throw was reproduced with 6.4.0. `RESP: null` and an unset `RESP` work and are accepted. |
| REDIS-007 | Reproduced | [`clientSideCache` + `emitInvalidate`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L837-L839) throws `emitInvalidate is not supported (or necessary) when clientSideCache is enabled`. No upstream test asserts this branch; the throw was reproduced with 6.4.0. |
| REDIS-008 | Reproduced | [`maintNotifications` with `RESP: 2`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L840-L842) throws `Graceful Maintenance is only supported with RESP3`. No upstream test asserts this branch; the throw was reproduced with 6.4.0. `'disabled'`, an unset option and `RESP: null` work and are accepted. |
| REDIS-009 | Hold (advisory) | `multi()` returns a queued command object; [`exec()`/`execAsPipeline()`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/multi-command.ts#L232-L255) is what sends the batch. `requireChain{after:[multi,MULTI],mustCall:[exec,execTyped,execAsPipeline,execAsPipelineTyped]}` flags a dropped batch. Advisory: a dropped batch is a silent no-op, not a throw. |
| REDIS-010 | Hold (advisory) | Every command returns a promise from [`sendCommand`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1790). `requireAwait` covers `connect`, `sendCommand`, the common mutating commands and `quit`; an awaited, returned or assigned call is clean. Advisory: an un-awaited call is not a documented throw. |

The `rawSql` entry marks `sendCommand()` for the raw command policy check.

## Synthetic examples

| API | Violation | Valid neighbor | Unresolved |
| --- | --- | --- | --- |
| removed v5 options | `createClient({ unstableResp3: true })` | `createClient({})` | `createClient(opts)` |
| client cache + RESP | `createClient({ clientSideCache: {}, RESP: 2 })` | `{ clientSideCache: {} }`, `{ clientSideCache: {}, RESP: 3 }` | opaque options object |
| cluster cache + RESP | `createCluster({ clientSideCache: {}, RESP: 2 })` | `{ clientSideCache: {}, RESP: 3 }` | opaque options object |
| sentinel cache + RESP | `createSentinel({ clientSideCache: {}, RESP: 2 })` | `{ clientSideCache: {}, RESP: 3 }` | opaque options object |
| emitInvalidate | `createClient({ emitInvalidate: true, RESP: 2 })`, `createClient({ emitInvalidate: true, clientSideCache: {} })` | `createClient({ emitInvalidate: true })` | opaque options object |
| maintenance | `createClient({ maintNotifications: 'auto', RESP: 2 })` | `createClient({ maintNotifications: 'disabled', RESP: 2 })` | opaque options object |
| multi batch | `client.multi()` as a statement | `await client.multi().set('a','1').exec()` | batch passed to a helper |
| command await | `async function f(){ client.set('a','1') }` | `await client.set('a','1')`, `const p = client.set(...)` | callback-style legacy client |

## Deliberate zero-FP omissions

| Candidate | Why it is not a deterministic rule |
| --- | --- |
| Commands issued before `connect()` | `ClientClosedError` depends on runtime connection state, not on a syntactic argument; a static rule would flag every helper that receives the client before connecting. Documented as `REDIS-BP-007`. |
| `createSentinel` without `name`/`sentinelRootNodes` | The sentinel constructor reads them from the options object; an options object spread from a factory is common and would be reported unresolved, while the throw itself has no upstream test to pair. Documented as `REDIS-BP-014`. |
| `createCluster` without `rootNodes` | `generateClusterClientId(options.rootNodes)` throws a TypeError, but constructing the options from a config object is the normal pattern; a required-field rule would produce false positives on spread configs. |
| CROSSSLOT multi-key commands | Determining hash slots requires key-template analysis that the selector language cannot express; documented as `REDIS-BP-013`. |
| RESP3 reply-shape changes | Reply shapes are a runtime data contract with no syntactic form; documented in `sdk-contracts.md` (C-44, C-45) and `REDIS-BP-026`. |

## Post-audit adjustment

- Changed `REDIS-007` `expect` from `absent` to `falsy` so `createClient({ clientSideCache: true, emitInvalidate: false })` is not flagged (matching `if (options?.clientSideCache && options?.emitInvalidate)` at `packages/client/lib/client/index.ts#L837`).
