# Kareem411/TriCache

The scan reported no problems. 115 of the 1,364 checks stayed open.

| | |
|---|---|
| Project | [Kareem411/TriCache](https://github.com/Kareem411/TriCache), "Node.js caching with bounded memory, Redis/Valkey sharing, tag invalidation, stale-while-revalidate, per-process request coalescing, framework adapters, and optional local disk spill." |
| Commit | [`63608bb`](https://github.com/Kareem411/TriCache/tree/63608bb47d9f09a3f39392cc1e5d3aed52707b7d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 366 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,364 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 112 | The code follows the rule |
| Open | 115 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,137 | The rule does not concern this place or the installed version |
| **Total** | **1,364** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Kareem411__TriCache.csv](Kareem411__TriCache.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 52 | It is added in a way that the source does not show completely. |
| A configuration value cannot be read | 40 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 19 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 2 | Another function builds it. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| **Total** | **115** | |

<details>
<summary>All 115 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [examples/fastify-api/src/server.ts:65](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/fastify-api/src/server.ts#L65) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [examples/fastify-api/src/server.ts:88](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/fastify-api/src/server.ts#L88) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-014` | [examples/fastify-api/src/server.ts:90](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/fastify-api/src/server.ts#L90) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-016` | [examples/fastify-api/src/server.ts:65](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/fastify-api/src/server.ts#L65) | Cannot verify fastify#default bodyLimit |
| 5 | `FASTIFY-016` | [examples/fastify-api/src/server.ts:88](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/fastify-api/src/server.ts#L88) | Cannot verify fastify#default bodyLimit |
| 6 | `FASTIFY-016` | [examples/fastify-api/src/server.ts:90](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/fastify-api/src/server.ts#L90) | Cannot verify fastify#default bodyLimit |
| 7 | `FASTIFY-021` | [examples/fastify-api/src/server.ts:65](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/fastify-api/src/server.ts#L65) | Cannot verify fastify#default schema.body |
| 8 | `FASTIFY-021` | [examples/fastify-api/src/server.ts:88](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/fastify-api/src/server.ts#L88) | Cannot verify fastify#default schema.body |
| 9 | `FASTIFY-021` | [examples/fastify-api/src/server.ts:90](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/fastify-api/src/server.ts#L90) | Cannot verify fastify#default schema.body |
| 10 | `IOREDIS-001` | [src/cache-service.ts:1900](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L1900) | A condition decides whether ioredis#Cluster runs |
| 11 | `IOREDIS-001` | [src/cache-service.ts:3266](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L3266) | A condition decides whether ioredis#Cluster runs |
| 12 | `IOREDIS-005` | [src/cache-service.ts:1900](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L1900) | A condition decides whether ioredis#Cluster runs |
| 13 | `IOREDIS-005` | [src/cache-service.ts:3266](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L3266) | A condition decides whether ioredis#Cluster runs |
| 14 | `IOREDIS-009` | [src/cache-service.ts:1910](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L1910) | A condition decides whether ioredis#Redis runs |
| 15 | `IOREDIS-009` | [src/cache-service.ts:1923](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L1923) | A condition decides whether ioredis#Redis runs |
| 16 | `IOREDIS-009` | [src/cache-service.ts:3287](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L3287) | A condition decides whether ioredis#Redis runs |
| 17 | `IOREDIS-009` | [src/cache-service.ts:3308](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L3308) | A condition decides whether ioredis#Redis runs |
| 18 | `IOREDIS-009` | [src/cli.ts:186](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cli.ts#L186) | A condition decides whether ioredis#Redis runs |
| 19 | `IOREDIS-009` | [tests/integration/redis-fixture.ts:28](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/tests/integration/redis-fixture.ts#L28) | Cannot verify ioredis#Redis protocol |
| 20 | `IOREDIS-010` | [src/cache-service.ts:1910](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L1910) | A condition decides whether ioredis#Redis runs |
| 21 | `IOREDIS-010` | [src/cache-service.ts:1923](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L1923) | A condition decides whether ioredis#Redis runs |
| 22 | `IOREDIS-010` | [src/cache-service.ts:3287](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L3287) | A condition decides whether ioredis#Redis runs |
| 23 | `IOREDIS-010` | [src/cache-service.ts:3308](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L3308) | A condition decides whether ioredis#Redis runs |
| 24 | `IOREDIS-010` | [src/cli.ts:186](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cli.ts#L186) | A condition decides whether ioredis#Redis runs |
| 25 | `IOREDIS-010` | [tests/integration/redis-fixture.ts:28](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/tests/integration/redis-fixture.ts#L28) | Cannot verify ioredis#Redis sentinels |
| 26 | `IOREDIS-011` | [src/cache-service.ts:1910](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L1910) | A condition decides whether ioredis#Redis runs |
| 27 | `IOREDIS-011` | [src/cache-service.ts:1923](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L1923) | A condition decides whether ioredis#Redis runs |
| 28 | `IOREDIS-011` | [src/cache-service.ts:3287](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L3287) | A condition decides whether ioredis#Redis runs |
| 29 | `IOREDIS-011` | [src/cache-service.ts:3308](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L3308) | A condition decides whether ioredis#Redis runs |
| 30 | `IOREDIS-011` | [src/cli.ts:186](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cli.ts#L186) | A condition decides whether ioredis#Redis runs |
| 31 | `IOREDIS-013` | [src/cache-service.ts:1900](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L1900) | A condition decides whether ioredis#Cluster runs |
| 32 | `IOREDIS-013` | [src/cache-service.ts:3266](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L3266) | A condition decides whether ioredis#Cluster runs |
| 33 | `IOREDIS-014` | [src/cache-service.ts:1900](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L1900) | A condition decides whether ioredis#Cluster runs |
| 34 | `IOREDIS-014` | [src/cache-service.ts:3266](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L3266) | A condition decides whether ioredis#Cluster runs |
| 35 | `IOREDIS-016` | [src/cache-service.ts:1910](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L1910) | A condition decides whether ioredis#Redis runs |
| 36 | `IOREDIS-016` | [src/cache-service.ts:1923](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L1923) | A condition decides whether ioredis#Redis runs |
| 37 | `IOREDIS-016` | [src/cache-service.ts:3287](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L3287) | A condition decides whether ioredis#Redis runs |
| 38 | `IOREDIS-016` | [src/cache-service.ts:3308](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L3308) | A condition decides whether ioredis#Redis runs |
| 39 | `IOREDIS-016` | [src/cli.ts:186](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cli.ts#L186) | A condition decides whether ioredis#Redis runs |
| 40 | `IOREDIS-016` | [tests/integration/redis-fixture.ts:28](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/tests/integration/redis-fixture.ts#L28) | Cannot verify ioredis#Redis retryStrategy |
| 41 | `IOREDIS-017` | [src/cache-service.ts:1910](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L1910) | A condition decides whether ioredis#Redis runs |
| 42 | `IOREDIS-017` | [src/cache-service.ts:1923](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L1923) | A condition decides whether ioredis#Redis runs |
| 43 | `IOREDIS-017` | [src/cache-service.ts:3287](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L3287) | A condition decides whether ioredis#Redis runs |
| 44 | `IOREDIS-017` | [src/cache-service.ts:3308](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L3308) | A condition decides whether ioredis#Redis runs |
| 45 | `IOREDIS-017` | [src/cli.ts:186](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cli.ts#L186) | A condition decides whether ioredis#Redis runs |
| 46 | `IOREDIS-017` | [tests/integration/redis-fixture.ts:28](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/tests/integration/redis-fixture.ts#L28) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 47 | `IOREDIS-018` | [src/cache-service.ts:1900](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L1900) | A condition decides whether ioredis#Cluster runs |
| 48 | `IOREDIS-018` | [src/cache-service.ts:3266](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L3266) | A condition decides whether ioredis#Cluster runs |
| 49 | `IOREDIS-019` | [src/cache-service.ts:1910](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L1910) | A condition decides whether ioredis#Redis runs |
| 50 | `IOREDIS-019` | [src/cache-service.ts:1923](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L1923) | A condition decides whether ioredis#Redis runs |
| 51 | `IOREDIS-019` | [src/cache-service.ts:3287](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L3287) | A condition decides whether ioredis#Redis runs |
| 52 | `IOREDIS-019` | [src/cache-service.ts:3308](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L3308) | A condition decides whether ioredis#Redis runs |
| 53 | `IOREDIS-019` | [src/cli.ts:186](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cli.ts#L186) | A condition decides whether ioredis#Redis runs |
| 54 | `IOREDIS-019` | [tests/integration/redis-fixture.ts:28](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/tests/integration/redis-fixture.ts#L28) | Cannot verify ioredis#Redis himportFieldsets |
| 55 | `IOREDIS-021` | [src/cache-service.ts:1900](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L1900) | A condition decides whether ioredis#Cluster runs |
| 56 | `IOREDIS-021` | [src/cache-service.ts:3266](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/src/cache-service.ts#L3266) | A condition decides whether ioredis#Cluster runs |
| 57 | `NEST-DI-002` | [examples/nestjs-microservice/src/main.ts:19](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/main.ts#L19) | Unresolved lookup lifetime |
| 58 | `NEST-DI-003` | [examples/nestjs-microservice/src/main.ts:19](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/main.ts#L19) | Unresolved lookup lifetime |
| 59 | `NEST-DI-006` | [examples/nestjs-microservice/src/items.service.ts:22](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/items.service.ts#L22) | unavailable value TRICACHE_SERVICE at examples/nestjs-microservice/src/items.service.ts:22 |
| 60 | `NEST-DI-006` | [examples/nestjs-microservice/src/notes.service.ts:21](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/notes.service.ts#L21) | unavailable value CACHE_MANAGER at examples/nestjs-microservice/src/notes.service.ts:21 |
| 61 | `NEST-DI-009` | [examples/nestjs-microservice/src/items.service.ts:22](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/items.service.ts#L22) | unavailable value TRICACHE_SERVICE at examples/nestjs-microservice/src/items.service.ts:22 |
| 62 | `NEST-DI-009` | [examples/nestjs-microservice/src/notes.service.ts:21](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/notes.service.ts#L21) | unavailable value CACHE_MANAGER at examples/nestjs-microservice/src/notes.service.ts:21 |
| 63 | `NEST-MOD-001` | [examples/nestjs-microservice/src/app.module.ts:12](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/app.module.ts#L12) | Unresolved import marker |
| 64 | `NEST-MOD-002` | [examples/nestjs-microservice/src/app.module.ts:12](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/app.module.ts#L12) | Unresolved import marker |
| 65 | `NEST-MOD-003` | [examples/nestjs-microservice/src/app.module.ts:12](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/app.module.ts#L12) | Unresolved import marker |
| 66 | `NEST-MOD-004` | [examples/nestjs-microservice/src/app.module.ts:12](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/app.module.ts#L12) | Unresolved collection entry |
| 67 | `NEST-MOD-005` | [examples/nestjs-microservice/src/app.module.ts:12](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/app.module.ts#L12) | Unresolved collection entry |
| 68 | `NEST-RESP-001` | [examples/nestjs-microservice/src/app.controller.ts:5](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/app.controller.ts#L5) | Unresolved application route settings |
| 69 | `NEST-RESP-001` | [examples/nestjs-microservice/src/app.controller.ts:23](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/app.controller.ts#L23) | Unresolved application route settings |
| 70 | `NEST-RESP-001` | [examples/nestjs-microservice/src/items.controller.ts:20](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/items.controller.ts#L20) | Unresolved application route settings |
| 71 | `NEST-RESP-001` | [examples/nestjs-microservice/src/items.controller.ts:29](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/items.controller.ts#L29) | Unresolved application route settings |
| 72 | `NEST-RESP-001` | [examples/nestjs-microservice/src/items.controller.ts:38](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/items.controller.ts#L38) | Unresolved application route settings |
| 73 | `NEST-RESP-001` | [examples/nestjs-microservice/src/items.controller.ts:49](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/items.controller.ts#L49) | Unresolved application route settings |
| 74 | `NEST-RESP-001` | [examples/nestjs-microservice/src/notes.controller.ts:8](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/notes.controller.ts#L8) | Unresolved application route settings |
| 75 | `NEST-RESP-001` | [examples/nestjs-microservice/src/notes.controller.ts:13](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/notes.controller.ts#L13) | Unresolved application route settings |
| 76 | `NEST-RESP-001` | [examples/nestjs-microservice/src/notes.controller.ts:18](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/notes.controller.ts#L18) | Unresolved application route settings |
| 77 | `NEST-RESP-001` | [examples/nestjs-microservice/src/notes.controller.ts:32](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/notes.controller.ts#L32) | Unresolved application route settings |
| 78 | `NEST-RESP-002` | [examples/nestjs-microservice/src/app.controller.ts:5](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/app.controller.ts#L5) | Unresolved application route settings |
| 79 | `NEST-RESP-002` | [examples/nestjs-microservice/src/app.controller.ts:23](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/app.controller.ts#L23) | Unresolved application route settings |
| 80 | `NEST-RESP-002` | [examples/nestjs-microservice/src/items.controller.ts:20](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/items.controller.ts#L20) | Unresolved application route settings |
| 81 | `NEST-RESP-002` | [examples/nestjs-microservice/src/items.controller.ts:29](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/items.controller.ts#L29) | Unresolved application route settings |
| 82 | `NEST-RESP-002` | [examples/nestjs-microservice/src/items.controller.ts:38](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/items.controller.ts#L38) | Unresolved application route settings |
| 83 | `NEST-RESP-002` | [examples/nestjs-microservice/src/items.controller.ts:49](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/items.controller.ts#L49) | Unresolved application route settings |
| 84 | `NEST-RESP-002` | [examples/nestjs-microservice/src/notes.controller.ts:8](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/notes.controller.ts#L8) | Unresolved application route settings |
| 85 | `NEST-RESP-002` | [examples/nestjs-microservice/src/notes.controller.ts:13](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/notes.controller.ts#L13) | Unresolved application route settings |
| 86 | `NEST-RESP-002` | [examples/nestjs-microservice/src/notes.controller.ts:18](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/notes.controller.ts#L18) | Unresolved application route settings |
| 87 | `NEST-RESP-002` | [examples/nestjs-microservice/src/notes.controller.ts:32](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/notes.controller.ts#L32) | Unresolved application route settings |
| 88 | `NEST-ROUTE-001` | [examples/nestjs-microservice/src/app.controller.ts:5](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/app.controller.ts#L5) | Unresolved application route settings |
| 89 | `NEST-ROUTE-001` | [examples/nestjs-microservice/src/app.controller.ts:23](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/app.controller.ts#L23) | Unresolved application route settings |
| 90 | `NEST-ROUTE-001` | [examples/nestjs-microservice/src/items.controller.ts:20](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/items.controller.ts#L20) | Unresolved application route settings |
| 91 | `NEST-ROUTE-001` | [examples/nestjs-microservice/src/items.controller.ts:29](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/items.controller.ts#L29) | Unresolved application route settings |
| 92 | `NEST-ROUTE-001` | [examples/nestjs-microservice/src/items.controller.ts:38](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/items.controller.ts#L38) | Unresolved application route settings |
| 93 | `NEST-ROUTE-001` | [examples/nestjs-microservice/src/items.controller.ts:49](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/items.controller.ts#L49) | Unresolved application route settings |
| 94 | `NEST-ROUTE-001` | [examples/nestjs-microservice/src/notes.controller.ts:8](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/notes.controller.ts#L8) | Unresolved application route settings |
| 95 | `NEST-ROUTE-001` | [examples/nestjs-microservice/src/notes.controller.ts:13](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/notes.controller.ts#L13) | Unresolved application route settings |
| 96 | `NEST-ROUTE-001` | [examples/nestjs-microservice/src/notes.controller.ts:18](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/notes.controller.ts#L18) | Unresolved application route settings |
| 97 | `NEST-ROUTE-001` | [examples/nestjs-microservice/src/notes.controller.ts:32](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/notes.controller.ts#L32) | Unresolved application route settings |
| 98 | `NEST-ROUTE-002` | [examples/nestjs-microservice/src/app.controller.ts:5](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/app.controller.ts#L5) | Unresolved application route settings |
| 99 | `NEST-ROUTE-002` | [examples/nestjs-microservice/src/app.controller.ts:23](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/app.controller.ts#L23) | Unresolved application route settings |
| 100 | `NEST-ROUTE-002` | [examples/nestjs-microservice/src/items.controller.ts:20](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/items.controller.ts#L20) | Unresolved application route settings |
| 101 | `NEST-ROUTE-002` | [examples/nestjs-microservice/src/items.controller.ts:29](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/items.controller.ts#L29) | Unresolved application route settings |
| 102 | `NEST-ROUTE-002` | [examples/nestjs-microservice/src/items.controller.ts:38](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/items.controller.ts#L38) | Unresolved application route settings |
| 103 | `NEST-ROUTE-002` | [examples/nestjs-microservice/src/items.controller.ts:49](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/items.controller.ts#L49) | Unresolved application route settings |
| 104 | `NEST-ROUTE-002` | [examples/nestjs-microservice/src/notes.controller.ts:8](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/notes.controller.ts#L8) | Unresolved application route settings |
| 105 | `NEST-ROUTE-002` | [examples/nestjs-microservice/src/notes.controller.ts:13](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/notes.controller.ts#L13) | Unresolved application route settings |
| 106 | `NEST-ROUTE-002` | [examples/nestjs-microservice/src/notes.controller.ts:18](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/notes.controller.ts#L18) | Unresolved application route settings |
| 107 | `NEST-ROUTE-002` | [examples/nestjs-microservice/src/notes.controller.ts:32](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nestjs-microservice/src/notes.controller.ts#L32) | Unresolved application route settings |
| 108 | `NEXT-FETCH-001` | [examples/nextjs/app/layout.tsx:1](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nextjs/app/layout.tsx#L1) | Unresolved nested view calls |
| 109 | `NEXT-RSC-001` | [examples/nextjs/app/layout.tsx:1](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nextjs/app/layout.tsx#L1) | Unresolved nested view calls |
| 110 | `REDIS-002` | [bench/compare/app.ts:36](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/bench/compare/app.ts#L36) | A condition decides whether redis#createClient runs |
| 111 | `REDIS-003` | [bench/compare/app.ts:36](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/bench/compare/app.ts#L36) | A condition decides whether redis#createClient runs |
| 112 | `REDIS-006` | [bench/compare/app.ts:36](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/bench/compare/app.ts#L36) | A condition decides whether redis#createClient runs |
| 113 | `REDIS-007` | [bench/compare/app.ts:36](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/bench/compare/app.ts#L36) | A condition decides whether redis#createClient runs |
| 114 | `REDIS-008` | [bench/compare/app.ts:36](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/bench/compare/app.ts#L36) | A condition decides whether redis#createClient runs |
| 115 | `TQ-TABLE-002` | [examples/nextjs/components/products/data-table.tsx:28](https://github.com/Kareem411/TriCache/blob/63608bb47d9f09a3f39392cc1e5d3aed52707b7d/examples/nextjs/components/products/data-table.tsx#L28) | Cannot verify @tanstack/react-table#useTable features |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.6 | 0 | 24 | 2 | 746 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 340 |
| `redis` | 6.2.1 | 0 | 46 | 5 | 28 |
| `@nestjs/core` | 12.5.0 | 0 | 18 | 51 | 0 |
| `ioredis` | 5.11.1, 6.0.0 | 0 | 1 | 47 | 7 |
| `fastify` | 5.12.5 | 0 | 4 | 9 | 8 |
| `drizzle-orm` | 0.45.2 | 0 | 10 | 0 | 0 |
| `@tanstack/react-table` | 9.2.4 | 0 | 5 | 1 | 0 |
| `express` | 4.22.3 | 0 | 0 | 0 | 6 |
| `react` | 19.3.1 | 0 | 3 | 0 | 0 |
| `hono` | 4.13.18, 4.13.8 | 0 | 0 | 0 | 2 |
| `vite` | 8.3.4 | 0 | 1 | 0 | 0 |
| `@nestjs/cache-manager` | 12.0.5 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **112** | **115** | **1,137** |

<details>
<summary>Results by rule (87 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 6 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 3 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 1 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 3 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 4 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 1 | 3 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 4 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 1 | 3 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 1 | 3 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 2 |
| [`IOREDIS-001`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L1480-L1482) | 0 | 0 | 2 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-005`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L196-L204) | 0 | 0 | 2 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 6 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 6 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 5 | 2 |
| [`IOREDIS-013`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L187-L197) | 0 | 0 | 2 | 0 |
| [`IOREDIS-014`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L208-L225) | 0 | 0 | 2 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 6 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 6 | 1 |
| [`IOREDIS-018`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/ClusterOptions.ts#L212-L225) | 0 | 0 | 2 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 6 | 1 |
| [`IOREDIS-021`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L164-L166) | 0 | 0 | 2 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 3 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 3 | 2 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 3 | 2 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 3 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 2 | 0 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 10 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 10 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 10 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 10 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 3 | 0 | 365 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 1 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 1 | 0 | 368 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 1 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 1 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 2 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 2 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 9 | 1 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 2 | 0 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 2 | 0 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 7 | 1 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 7 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 7 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 7 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 7 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 38 | 0 | 0 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 1 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 133 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 174 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 2 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 30 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.22.3 (rules cover 5.x), `hono` 4.13.18, 4.13.8 (rules cover 5.x), `ioredis` 5.11.1 (rules cover 6.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/cache-manager`, `react-dom`, `rxjs`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@cacheable/memory`, `@cloudflare/workers-types`, `@keyv/redis`, `@nestjs/common`, `@nestjs/platform-express`, `@opentelemetry/api`, `@tailwindcss/postcss`, `@types/better-sqlite3`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `babel-plugin-react-compiler`, `bentocache`, `better-sqlite3`, `cache-manager`, `class-variance-authority`, `cn`, `eslint`, `eslint-config-next`, `keyv`, `lru-cache`, `lucide-react`, `lz4js`, `markdown-it-mathjax3`, `msgpackr`, `next-themes`, `oxlint`, `p-limit`, `reflect-metadata`, `shadcn`, `tsup`, `tsx`, `tw-animate-css`, `typescript`, `vitepress`, `wrangler`, `zstd-codec`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Kareem411/TriCache.git
cd TriCache
git checkout 63608bb47d9f09a3f39392cc1e5d3aed52707b7d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
