# kibertoad/layered-loader

The scan reported no problems. 96 of the 217 checks stayed open.

| | |
|---|---|
| Project | [kibertoad/layered-loader](https://github.com/kibertoad/layered-loader), "Data loader with support for caching and fallback data sources" |
| Commit | [`06a0f3e`](https://github.com/kibertoad/layered-loader/tree/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 141 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 217 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 117 | The code follows the rule |
| Open | 96 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **217** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [kibertoad__layered-loader.csv](kibertoad__layered-loader.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 96 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **96** | |

<details>
<summary>All 96 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [benchmark/autocannon-layered-loader-get-many.js:11](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/benchmark/autocannon-layered-loader-get-many.js#L11) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [benchmark/autocannon-layered-loader-get.js:10](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/benchmark/autocannon-layered-loader-get.js#L10) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-016` | [benchmark/autocannon-layered-loader-get-many.js:11](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/benchmark/autocannon-layered-loader-get-many.js#L11) | Cannot verify fastify#default bodyLimit |
| 4 | `FASTIFY-016` | [benchmark/autocannon-layered-loader-get.js:10](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/benchmark/autocannon-layered-loader-get.js#L10) | Cannot verify fastify#default bodyLimit |
| 5 | `FASTIFY-021` | [benchmark/autocannon-layered-loader-get-many.js:11](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/benchmark/autocannon-layered-loader-get-many.js#L11) | Cannot verify fastify#default schema.body |
| 6 | `FASTIFY-021` | [benchmark/autocannon-layered-loader-get.js:10](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/benchmark/autocannon-layered-loader-get.js#L10) | Cannot verify fastify#default schema.body |
| 7 | `IOREDIS-009` | [benchmark/common/setup.js:11](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/benchmark/common/setup.js#L11) | Cannot verify ioredis#Redis protocol |
| 8 | `IOREDIS-009` | [test/GroupLoader-async-refresh.spec.ts:51](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/GroupLoader-async-refresh.spec.ts#L51) | Cannot verify ioredis#default protocol |
| 9 | `IOREDIS-009` | [test/GroupLoader-staleness-check.spec.ts:34](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/GroupLoader-staleness-check.spec.ts#L34) | Cannot verify ioredis#default protocol |
| 10 | `IOREDIS-009` | [test/Loader-async-refresh.spec.ts:16](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/Loader-async-refresh.spec.ts#L16) | Cannot verify ioredis#default protocol |
| 11 | `IOREDIS-009` | [test/Loader-cached-null.spec.ts:36](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/Loader-cached-null.spec.ts#L36) | Cannot verify ioredis#default protocol |
| 12 | `IOREDIS-009` | [test/Loader-staleness-check.spec.ts:14](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/Loader-staleness-check.spec.ts#L14) | Cannot verify ioredis#default protocol |
| 13 | `IOREDIS-009` | [test/ManualGroupCache.spec.ts:61](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/ManualGroupCache.spec.ts#L61) | Cannot verify ioredis#default protocol |
| 14 | `IOREDIS-009` | [test/redis/RedisCache.spec.ts:12](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisCache.spec.ts#L12) | Cannot verify ioredis#default protocol |
| 15 | `IOREDIS-009` | [test/redis/RedisCache.spec.ts:383](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisCache.spec.ts#L383) | Cannot verify ioredis#default protocol |
| 16 | `IOREDIS-009` | [test/redis/RedisCache.spec.ts:396](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisCache.spec.ts#L396) | Cannot verify ioredis#default protocol |
| 17 | `IOREDIS-009` | [test/redis/RedisGroupCache.spec.ts:12](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisGroupCache.spec.ts#L12) | Cannot verify ioredis#default protocol |
| 18 | `IOREDIS-009` | [test/redis/RedisGroupNotificationPublisher.spec.ts:48](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisGroupNotificationPublisher.spec.ts#L48) | Cannot verify ioredis#default protocol |
| 19 | `IOREDIS-009` | [test/redis/RedisGroupNotificationPublisher.spec.ts:49](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisGroupNotificationPublisher.spec.ts#L49) | Cannot verify ioredis#default protocol |
| 20 | `IOREDIS-009` | [test/redis/RedisNotificationPublisher.spec.ts:19](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisNotificationPublisher.spec.ts#L19) | Cannot verify ioredis#default protocol |
| 21 | `IOREDIS-009` | [test/redis/RedisNotificationPublisher.spec.ts:20](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisNotificationPublisher.spec.ts#L20) | Cannot verify ioredis#default protocol |
| 22 | `IOREDIS-010` | [benchmark/common/setup.js:11](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/benchmark/common/setup.js#L11) | Cannot verify ioredis#Redis sentinels |
| 23 | `IOREDIS-010` | [test/GroupLoader-async-refresh.spec.ts:51](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/GroupLoader-async-refresh.spec.ts#L51) | Cannot verify ioredis#default sentinels |
| 24 | `IOREDIS-010` | [test/GroupLoader-staleness-check.spec.ts:34](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/GroupLoader-staleness-check.spec.ts#L34) | Cannot verify ioredis#default sentinels |
| 25 | `IOREDIS-010` | [test/Loader-async-refresh.spec.ts:16](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/Loader-async-refresh.spec.ts#L16) | Cannot verify ioredis#default sentinels |
| 26 | `IOREDIS-010` | [test/Loader-cached-null.spec.ts:36](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/Loader-cached-null.spec.ts#L36) | Cannot verify ioredis#default sentinels |
| 27 | `IOREDIS-010` | [test/Loader-staleness-check.spec.ts:14](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/Loader-staleness-check.spec.ts#L14) | Cannot verify ioredis#default sentinels |
| 28 | `IOREDIS-010` | [test/ManualGroupCache.spec.ts:61](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/ManualGroupCache.spec.ts#L61) | Cannot verify ioredis#default sentinels |
| 29 | `IOREDIS-010` | [test/redis/RedisCache.spec.ts:12](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisCache.spec.ts#L12) | Cannot verify ioredis#default sentinels |
| 30 | `IOREDIS-010` | [test/redis/RedisCache.spec.ts:383](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisCache.spec.ts#L383) | Cannot verify ioredis#default sentinels |
| 31 | `IOREDIS-010` | [test/redis/RedisCache.spec.ts:396](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisCache.spec.ts#L396) | Cannot verify ioredis#default sentinels |
| 32 | `IOREDIS-010` | [test/redis/RedisGroupCache.spec.ts:12](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisGroupCache.spec.ts#L12) | Cannot verify ioredis#default sentinels |
| 33 | `IOREDIS-010` | [test/redis/RedisGroupNotificationPublisher.spec.ts:48](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisGroupNotificationPublisher.spec.ts#L48) | Cannot verify ioredis#default sentinels |
| 34 | `IOREDIS-010` | [test/redis/RedisGroupNotificationPublisher.spec.ts:49](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisGroupNotificationPublisher.spec.ts#L49) | Cannot verify ioredis#default sentinels |
| 35 | `IOREDIS-010` | [test/redis/RedisNotificationPublisher.spec.ts:19](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisNotificationPublisher.spec.ts#L19) | Cannot verify ioredis#default sentinels |
| 36 | `IOREDIS-010` | [test/redis/RedisNotificationPublisher.spec.ts:20](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisNotificationPublisher.spec.ts#L20) | Cannot verify ioredis#default sentinels |
| 37 | `IOREDIS-011` | [benchmark/common/setup.js:11](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/benchmark/common/setup.js#L11) | Cannot verify ioredis#Redis name |
| 38 | `IOREDIS-011` | [test/GroupLoader-async-refresh.spec.ts:51](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/GroupLoader-async-refresh.spec.ts#L51) | Cannot verify ioredis#default name |
| 39 | `IOREDIS-011` | [test/GroupLoader-staleness-check.spec.ts:34](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/GroupLoader-staleness-check.spec.ts#L34) | Cannot verify ioredis#default name |
| 40 | `IOREDIS-011` | [test/Loader-async-refresh.spec.ts:16](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/Loader-async-refresh.spec.ts#L16) | Cannot verify ioredis#default name |
| 41 | `IOREDIS-011` | [test/Loader-cached-null.spec.ts:36](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/Loader-cached-null.spec.ts#L36) | Cannot verify ioredis#default name |
| 42 | `IOREDIS-011` | [test/Loader-staleness-check.spec.ts:14](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/Loader-staleness-check.spec.ts#L14) | Cannot verify ioredis#default name |
| 43 | `IOREDIS-011` | [test/ManualGroupCache.spec.ts:61](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/ManualGroupCache.spec.ts#L61) | Cannot verify ioredis#default name |
| 44 | `IOREDIS-011` | [test/redis/RedisCache.spec.ts:12](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisCache.spec.ts#L12) | Cannot verify ioredis#default name |
| 45 | `IOREDIS-011` | [test/redis/RedisCache.spec.ts:383](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisCache.spec.ts#L383) | Cannot verify ioredis#default name |
| 46 | `IOREDIS-011` | [test/redis/RedisCache.spec.ts:396](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisCache.spec.ts#L396) | Cannot verify ioredis#default name |
| 47 | `IOREDIS-011` | [test/redis/RedisGroupCache.spec.ts:12](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisGroupCache.spec.ts#L12) | Cannot verify ioredis#default name |
| 48 | `IOREDIS-011` | [test/redis/RedisGroupNotificationPublisher.spec.ts:48](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisGroupNotificationPublisher.spec.ts#L48) | Cannot verify ioredis#default name |
| 49 | `IOREDIS-011` | [test/redis/RedisGroupNotificationPublisher.spec.ts:49](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisGroupNotificationPublisher.spec.ts#L49) | Cannot verify ioredis#default name |
| 50 | `IOREDIS-011` | [test/redis/RedisNotificationPublisher.spec.ts:19](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisNotificationPublisher.spec.ts#L19) | Cannot verify ioredis#default name |
| 51 | `IOREDIS-011` | [test/redis/RedisNotificationPublisher.spec.ts:20](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisNotificationPublisher.spec.ts#L20) | Cannot verify ioredis#default name |
| 52 | `IOREDIS-016` | [benchmark/common/setup.js:11](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/benchmark/common/setup.js#L11) | Cannot verify ioredis#Redis retryStrategy |
| 53 | `IOREDIS-016` | [test/GroupLoader-async-refresh.spec.ts:51](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/GroupLoader-async-refresh.spec.ts#L51) | Cannot verify ioredis#default retryStrategy |
| 54 | `IOREDIS-016` | [test/GroupLoader-staleness-check.spec.ts:34](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/GroupLoader-staleness-check.spec.ts#L34) | Cannot verify ioredis#default retryStrategy |
| 55 | `IOREDIS-016` | [test/Loader-async-refresh.spec.ts:16](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/Loader-async-refresh.spec.ts#L16) | Cannot verify ioredis#default retryStrategy |
| 56 | `IOREDIS-016` | [test/Loader-cached-null.spec.ts:36](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/Loader-cached-null.spec.ts#L36) | Cannot verify ioredis#default retryStrategy |
| 57 | `IOREDIS-016` | [test/Loader-staleness-check.spec.ts:14](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/Loader-staleness-check.spec.ts#L14) | Cannot verify ioredis#default retryStrategy |
| 58 | `IOREDIS-016` | [test/ManualGroupCache.spec.ts:61](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/ManualGroupCache.spec.ts#L61) | Cannot verify ioredis#default retryStrategy |
| 59 | `IOREDIS-016` | [test/redis/RedisCache.spec.ts:12](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisCache.spec.ts#L12) | Cannot verify ioredis#default retryStrategy |
| 60 | `IOREDIS-016` | [test/redis/RedisCache.spec.ts:383](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisCache.spec.ts#L383) | Cannot verify ioredis#default retryStrategy |
| 61 | `IOREDIS-016` | [test/redis/RedisCache.spec.ts:396](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisCache.spec.ts#L396) | Cannot verify ioredis#default retryStrategy |
| 62 | `IOREDIS-016` | [test/redis/RedisGroupCache.spec.ts:12](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisGroupCache.spec.ts#L12) | Cannot verify ioredis#default retryStrategy |
| 63 | `IOREDIS-016` | [test/redis/RedisGroupNotificationPublisher.spec.ts:48](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisGroupNotificationPublisher.spec.ts#L48) | Cannot verify ioredis#default retryStrategy |
| 64 | `IOREDIS-016` | [test/redis/RedisGroupNotificationPublisher.spec.ts:49](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisGroupNotificationPublisher.spec.ts#L49) | Cannot verify ioredis#default retryStrategy |
| 65 | `IOREDIS-016` | [test/redis/RedisNotificationPublisher.spec.ts:19](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisNotificationPublisher.spec.ts#L19) | Cannot verify ioredis#default retryStrategy |
| 66 | `IOREDIS-016` | [test/redis/RedisNotificationPublisher.spec.ts:20](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisNotificationPublisher.spec.ts#L20) | Cannot verify ioredis#default retryStrategy |
| 67 | `IOREDIS-017` | [benchmark/common/setup.js:11](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/benchmark/common/setup.js#L11) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 68 | `IOREDIS-017` | [test/GroupLoader-async-refresh.spec.ts:51](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/GroupLoader-async-refresh.spec.ts#L51) | Cannot verify ioredis#default maxRetriesPerRequest |
| 69 | `IOREDIS-017` | [test/GroupLoader-staleness-check.spec.ts:34](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/GroupLoader-staleness-check.spec.ts#L34) | Cannot verify ioredis#default maxRetriesPerRequest |
| 70 | `IOREDIS-017` | [test/Loader-async-refresh.spec.ts:16](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/Loader-async-refresh.spec.ts#L16) | Cannot verify ioredis#default maxRetriesPerRequest |
| 71 | `IOREDIS-017` | [test/Loader-cached-null.spec.ts:36](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/Loader-cached-null.spec.ts#L36) | Cannot verify ioredis#default maxRetriesPerRequest |
| 72 | `IOREDIS-017` | [test/Loader-staleness-check.spec.ts:14](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/Loader-staleness-check.spec.ts#L14) | Cannot verify ioredis#default maxRetriesPerRequest |
| 73 | `IOREDIS-017` | [test/ManualGroupCache.spec.ts:61](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/ManualGroupCache.spec.ts#L61) | Cannot verify ioredis#default maxRetriesPerRequest |
| 74 | `IOREDIS-017` | [test/redis/RedisCache.spec.ts:12](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisCache.spec.ts#L12) | Cannot verify ioredis#default maxRetriesPerRequest |
| 75 | `IOREDIS-017` | [test/redis/RedisCache.spec.ts:383](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisCache.spec.ts#L383) | Cannot verify ioredis#default maxRetriesPerRequest |
| 76 | `IOREDIS-017` | [test/redis/RedisCache.spec.ts:396](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisCache.spec.ts#L396) | Cannot verify ioredis#default maxRetriesPerRequest |
| 77 | `IOREDIS-017` | [test/redis/RedisGroupCache.spec.ts:12](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisGroupCache.spec.ts#L12) | Cannot verify ioredis#default maxRetriesPerRequest |
| 78 | `IOREDIS-017` | [test/redis/RedisGroupNotificationPublisher.spec.ts:48](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisGroupNotificationPublisher.spec.ts#L48) | Cannot verify ioredis#default maxRetriesPerRequest |
| 79 | `IOREDIS-017` | [test/redis/RedisGroupNotificationPublisher.spec.ts:49](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisGroupNotificationPublisher.spec.ts#L49) | Cannot verify ioredis#default maxRetriesPerRequest |
| 80 | `IOREDIS-017` | [test/redis/RedisNotificationPublisher.spec.ts:19](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisNotificationPublisher.spec.ts#L19) | Cannot verify ioredis#default maxRetriesPerRequest |
| 81 | `IOREDIS-017` | [test/redis/RedisNotificationPublisher.spec.ts:20](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisNotificationPublisher.spec.ts#L20) | Cannot verify ioredis#default maxRetriesPerRequest |
| 82 | `IOREDIS-019` | [benchmark/common/setup.js:11](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/benchmark/common/setup.js#L11) | Cannot verify ioredis#Redis himportFieldsets |
| 83 | `IOREDIS-019` | [test/GroupLoader-async-refresh.spec.ts:51](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/GroupLoader-async-refresh.spec.ts#L51) | Cannot verify ioredis#default himportFieldsets |
| 84 | `IOREDIS-019` | [test/GroupLoader-staleness-check.spec.ts:34](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/GroupLoader-staleness-check.spec.ts#L34) | Cannot verify ioredis#default himportFieldsets |
| 85 | `IOREDIS-019` | [test/Loader-async-refresh.spec.ts:16](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/Loader-async-refresh.spec.ts#L16) | Cannot verify ioredis#default himportFieldsets |
| 86 | `IOREDIS-019` | [test/Loader-cached-null.spec.ts:36](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/Loader-cached-null.spec.ts#L36) | Cannot verify ioredis#default himportFieldsets |
| 87 | `IOREDIS-019` | [test/Loader-staleness-check.spec.ts:14](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/Loader-staleness-check.spec.ts#L14) | Cannot verify ioredis#default himportFieldsets |
| 88 | `IOREDIS-019` | [test/ManualGroupCache.spec.ts:61](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/ManualGroupCache.spec.ts#L61) | Cannot verify ioredis#default himportFieldsets |
| 89 | `IOREDIS-019` | [test/redis/RedisCache.spec.ts:12](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisCache.spec.ts#L12) | Cannot verify ioredis#default himportFieldsets |
| 90 | `IOREDIS-019` | [test/redis/RedisCache.spec.ts:383](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisCache.spec.ts#L383) | Cannot verify ioredis#default himportFieldsets |
| 91 | `IOREDIS-019` | [test/redis/RedisCache.spec.ts:396](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisCache.spec.ts#L396) | Cannot verify ioredis#default himportFieldsets |
| 92 | `IOREDIS-019` | [test/redis/RedisGroupCache.spec.ts:12](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisGroupCache.spec.ts#L12) | Cannot verify ioredis#default himportFieldsets |
| 93 | `IOREDIS-019` | [test/redis/RedisGroupNotificationPublisher.spec.ts:48](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisGroupNotificationPublisher.spec.ts#L48) | Cannot verify ioredis#default himportFieldsets |
| 94 | `IOREDIS-019` | [test/redis/RedisGroupNotificationPublisher.spec.ts:49](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisGroupNotificationPublisher.spec.ts#L49) | Cannot verify ioredis#default himportFieldsets |
| 95 | `IOREDIS-019` | [test/redis/RedisNotificationPublisher.spec.ts:19](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisNotificationPublisher.spec.ts#L19) | Cannot verify ioredis#default himportFieldsets |
| 96 | `IOREDIS-019` | [test/redis/RedisNotificationPublisher.spec.ts:20](https://github.com/kibertoad/layered-loader/blob/06a0f3e250b823b46dc18b8e7ce0dcf944d7812e/test/redis/RedisNotificationPublisher.spec.ts#L20) | Cannot verify ioredis#default himportFieldsets |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.2.0 | 0 | 2 | 90 | 0 |
| `vitest` | 5.1.2 | 0 | 60 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 53 | 0 | 0 |
| `fastify` | 5.12.10 | 0 | 1 | 6 | 4 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **117** | **96** | **4** |

<details>
<summary>Results by rule (23 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 2 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 2 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 2 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 2 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 2 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 2 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 15 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 15 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 15 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 15 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 15 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 15 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 5 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 51 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 2 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 19 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 27 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@aws-sdk/client-sns`, `@aws-sdk/client-sqs`, `@aws-sdk/client-sts`, `@biomejs/biome`, `@changesets/changelog-github`, `@changesets/cli`, `@lokalise/observability`, `@message-queue-toolkit/core`, `@message-queue-toolkit/sns`, `@message-queue-toolkit/sqs`, `@types/autocannon`, `@types/node`, `@vitest/coverage-v8`, `async-cache-dedupe`, `autocannon`, `del-cli`, `fauxqs`, `knex`, `knex-repositories`, `knex-utils`, `prettier`, `publint`, `rfdc`, `systeminformation`, `toad-cache`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/kibertoad/layered-loader.git
cd layered-loader
git checkout 06a0f3e250b823b46dc18b8e7ce0dcf944d7812e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
