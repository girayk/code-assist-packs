# Sannabs/nest-starter

The scan reported no problems. 58 of the 180 checks stayed open.

| | |
|---|---|
| Project | [Sannabs/nest-starter](https://github.com/Sannabs/nest-starter) |
| Commit | [`7b78e0f`](https://github.com/Sannabs/nest-starter/tree/7b78e0fe1fde95f0445aae6ce27f43a4a386c827) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 26 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 180 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 109 | The code follows the rule |
| Open | 58 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 13 | The rule does not concern this place or the installed version |
| **Total** | **180** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Sannabs__nest-starter.csv](Sannabs__nest-starter.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 26 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 12 | Another function builds it. |
| A configuration value cannot be read | 4 | For example, a function builds the configuration. |
| **Total** | **58** | |

<details>
<summary>All 58 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [src/infra/redis/redis.module.ts:24](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/redis/redis.module.ts#L24) | Cannot verify ioredis#Redis protocol |
| 2 | `IOREDIS-010` | [src/infra/redis/redis.module.ts:24](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/redis/redis.module.ts#L24) | Cannot verify ioredis#Redis sentinels |
| 3 | `IOREDIS-011` | [src/infra/redis/redis.module.ts:24](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/redis/redis.module.ts#L24) | Cannot verify ioredis#Redis name |
| 4 | `IOREDIS-016` | [src/infra/redis/redis.module.ts:24](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/redis/redis.module.ts#L24) | Cannot verify ioredis#Redis retryStrategy |
| 5 | `IOREDIS-017` | [src/infra/redis/redis.module.ts:24](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/redis/redis.module.ts#L24) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 6 | `IOREDIS-019` | [src/infra/redis/redis.module.ts:24](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/redis/redis.module.ts#L24) | Cannot verify ioredis#Redis himportFieldsets |
| 7 | `NEST-CIRC-002` | [src/infra/redis/redis.module.ts:18](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/redis/redis.module.ts#L18) | Unresolved factory cycle |
| 8 | `NEST-CIRC-002` | [src/infra/redis/redis.module.ts:18](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/redis/redis.module.ts#L18) | Unresolved factory cycle |
| 9 | `NEST-CIRC-003` | [src/infra/redis/redis.module.ts:18](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/redis/redis.module.ts#L18) | Unresolved factory cycle |
| 10 | `NEST-CIRC-003` | [src/infra/redis/redis.module.ts:18](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/redis/redis.module.ts#L18) | Unresolved factory cycle |
| 11 | `NEST-DI-001` | [src/infra/redis/redis.module.ts:20](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/redis/redis.module.ts#L20) | unavailable value ConfigService at src/infra/redis/redis.module.ts:20 |
| 12 | `NEST-DI-001` | [src/infra/redis/redis.module.ts:20](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/redis/redis.module.ts#L20) | unavailable value ConfigService at src/infra/redis/redis.module.ts:20 |
| 13 | `NEST-DI-002` | [src/configure-app.ts:16](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/configure-app.ts#L16) | Unresolved lookup lifetime |
| 14 | `NEST-DI-002` | [src/main.ts:12](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/main.ts#L12) | Unresolved lookup lifetime |
| 15 | `NEST-DI-003` | [src/configure-app.ts:16](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/configure-app.ts#L16) | Unresolved lookup lifetime |
| 16 | `NEST-DI-003` | [src/main.ts:12](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/main.ts#L12) | Unresolved lookup lifetime |
| 17 | `NEST-DI-006` | [src/common/filters/app-exception.filter.ts:20](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/common/filters/app-exception.filter.ts#L20) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/infra/prisma/prisma.service.ts:13](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/prisma/prisma.service.ts#L13) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/infra/prisma/prisma.service.ts:13](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/prisma/prisma.service.ts#L13) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/infra/redis/redis.module.ts:20](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/redis/redis.module.ts#L20) | unavailable value ConfigService at src/infra/redis/redis.module.ts:20 |
| 21 | `NEST-DI-006` | [src/infra/redis/redis.module.ts:20](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/redis/redis.module.ts#L20) | unavailable value ConfigService at src/infra/redis/redis.module.ts:20 |
| 22 | `NEST-DI-009` | [src/common/filters/app-exception.filter.ts:20](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/common/filters/app-exception.filter.ts#L20) | Unsupported or implicit key |
| 23 | `NEST-DI-009` | [src/infra/redis/redis.module.ts:20](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/redis/redis.module.ts#L20) | unavailable value ConfigService at src/infra/redis/redis.module.ts:20 |
| 24 | `NEST-DI-009` | [src/infra/redis/redis.module.ts:20](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/redis/redis.module.ts#L20) | unavailable value ConfigService at src/infra/redis/redis.module.ts:20 |
| 25 | `NEST-MOD-001` | [src/app.module.ts:16](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/app.module.ts#L16) | Unresolved import marker |
| 26 | `NEST-MOD-001` | [src/app.module.ts:18](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/app.module.ts#L18) | Unresolved import marker |
| 27 | `NEST-MOD-001` | [src/infra/queue/queue.module.ts:15](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/queue/queue.module.ts#L15) | Unresolved import marker |
| 28 | `NEST-MOD-001` | [src/infra/queue/queue.module.ts:15](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/queue/queue.module.ts#L15) | Unresolved import marker |
| 29 | `NEST-MOD-001` | [src/worker.module.ts:14](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/worker.module.ts#L14) | Unresolved import marker |
| 30 | `NEST-MOD-001` | [src/worker.module.ts:15](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/worker.module.ts#L15) | Unresolved import marker |
| 31 | `NEST-MOD-002` | [src/app.module.ts:16](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/app.module.ts#L16) | Unresolved import marker |
| 32 | `NEST-MOD-002` | [src/app.module.ts:18](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/app.module.ts#L18) | Unresolved import marker |
| 33 | `NEST-MOD-002` | [src/infra/queue/queue.module.ts:15](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/queue/queue.module.ts#L15) | Unresolved import marker |
| 34 | `NEST-MOD-002` | [src/infra/queue/queue.module.ts:15](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/queue/queue.module.ts#L15) | Unresolved import marker |
| 35 | `NEST-MOD-002` | [src/worker.module.ts:14](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/worker.module.ts#L14) | Unresolved import marker |
| 36 | `NEST-MOD-002` | [src/worker.module.ts:15](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/worker.module.ts#L15) | Unresolved import marker |
| 37 | `NEST-MOD-003` | [src/app.module.ts:16](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/app.module.ts#L16) | Unresolved import marker |
| 38 | `NEST-MOD-003` | [src/app.module.ts:18](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/app.module.ts#L18) | Unresolved import marker |
| 39 | `NEST-MOD-003` | [src/infra/queue/queue.module.ts:15](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/queue/queue.module.ts#L15) | Unresolved import marker |
| 40 | `NEST-MOD-003` | [src/infra/queue/queue.module.ts:15](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/queue/queue.module.ts#L15) | Unresolved import marker |
| 41 | `NEST-MOD-003` | [src/worker.module.ts:14](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/worker.module.ts#L14) | Unresolved import marker |
| 42 | `NEST-MOD-003` | [src/worker.module.ts:15](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/worker.module.ts#L15) | Unresolved import marker |
| 43 | `NEST-MOD-004` | [src/app.module.ts:16](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/app.module.ts#L16) | Unresolved collection entry |
| 44 | `NEST-MOD-004` | [src/app.module.ts:18](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/app.module.ts#L18) | Unresolved collection entry |
| 45 | `NEST-MOD-004` | [src/infra/queue/queue.module.ts:15](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/queue/queue.module.ts#L15) | Unresolved collection entry |
| 46 | `NEST-MOD-004` | [src/infra/queue/queue.module.ts:15](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/queue/queue.module.ts#L15) | Unresolved collection entry |
| 47 | `NEST-MOD-004` | [src/worker.module.ts:14](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/worker.module.ts#L14) | Unresolved collection entry |
| 48 | `NEST-MOD-004` | [src/worker.module.ts:15](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/worker.module.ts#L15) | Unresolved collection entry |
| 49 | `NEST-MOD-005` | [src/app.module.ts:16](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/app.module.ts#L16) | Unresolved collection entry |
| 50 | `NEST-MOD-005` | [src/app.module.ts:18](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/app.module.ts#L18) | Unresolved collection entry |
| 51 | `NEST-MOD-005` | [src/infra/queue/queue.module.ts:15](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/queue/queue.module.ts#L15) | Unresolved collection entry |
| 52 | `NEST-MOD-005` | [src/infra/queue/queue.module.ts:15](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/infra/queue/queue.module.ts#L15) | Unresolved collection entry |
| 53 | `NEST-MOD-005` | [src/worker.module.ts:14](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/worker.module.ts#L14) | Unresolved collection entry |
| 54 | `NEST-MOD-005` | [src/worker.module.ts:15](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/worker.module.ts#L15) | Unresolved collection entry |
| 55 | `NEST-RESP-001` | [src/modules/health/health.controller.ts:10](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/modules/health/health.controller.ts#L10) | Unresolved application route settings |
| 56 | `NEST-RESP-002` | [src/modules/health/health.controller.ts:10](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/modules/health/health.controller.ts#L10) | Unresolved application route settings |
| 57 | `NEST-ROUTE-001` | [src/modules/health/health.controller.ts:10](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/modules/health/health.controller.ts#L10) | Unresolved application route settings |
| 58 | `NEST-ROUTE-002` | [src/modules/health/health.controller.ts:10](https://github.com/Sannabs/nest-starter/blob/7b78e0fe1fde95f0445aae6ce27f43a4a386c827/src/modules/health/health.controller.ts#L10) | Unresolved application route settings |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.7.3 | 0 | 61 | 52 | 6 |
| `supertest` | 7.3.2 | 0 | 32 | 0 | 0 |
| `helmet` | 9.0.0 | 0 | 9 | 0 | 5 |
| `@nestjs/config` | 12.1.1 | 0 | 4 | 0 | 2 |
| `ioredis` | 6.2.0 | 0 | 0 | 6 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 1 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.7.3 | 0 | 1 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 0 | 0 | 0 |
| `bullmq` | 6.9.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **109** | **58** | **13** |

<details>
<summary>Results by rule (53 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 2 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 2 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 2 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 2 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 2 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 5 | 5 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 7 | 3 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 5 | 6 | 2 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 5 | 6 | 2 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 5 | 6 | 2 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 7 | 6 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 7 | 6 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 7 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 4 | 0 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 4 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 1 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 1 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 1 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 6 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 14 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 6 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@prisma/client`, `bullmq`, `rxjs`, `vite`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@prisma/adapter-pg`, `@swc/core`, `@types/express`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `dependency-cruiser`, `nestjs-cls`, `oxlint`, `oxlint-tsgolint`, `prettier`, `prisma`, `reflect-metadata`, `source-map-support`, `typescript`, `unplugin-swc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Sannabs/nest-starter.git
cd nest-starter
git checkout 7b78e0fe1fde95f0445aae6ce27f43a4a386c827
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
