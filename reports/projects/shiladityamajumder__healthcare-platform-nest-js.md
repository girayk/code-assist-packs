# shiladityamajumder/healthcare-platform-nest-js

The scan reported no problems. 55 of the 600 checks stayed open.

| | |
|---|---|
| Project | [shiladityamajumder/healthcare-platform-nest-js](https://github.com/shiladityamajumder/healthcare-platform-nest-js), "NestJS modular monolith skeleton for a healthcare platform" |
| Commit | [`38bcd95`](https://github.com/shiladityamajumder/healthcare-platform-nest-js/tree/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 846 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 600 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 537 | The code follows the rule |
| Open | 55 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 8 | The rule does not concern this place or the installed version |
| **Total** | **600** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [shiladityamajumder__healthcare-platform-nest-js.csv](shiladityamajumder__healthcare-platform-nest-js.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 29 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 15 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 11 | Another function builds it. |
| **Total** | **55** | |

<details>
<summary>All 55 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-ASYNC-CONTEXT-001` | [libs/platform/database/src/postgres/transaction-context.ts:21](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/postgres/transaction-context.ts#L21) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 2 | `NEST-ASYNC-CONTEXT-001` | [libs/platform/http/src/context/request-context.ts:15](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/http/src/context/request-context.ts#L15) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 3 | `NEST-CIRC-002` | [libs/platform/cache/src/cache.module.ts:52](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/cache/src/cache.module.ts#L52) | Unresolved factory cycle |
| 4 | `NEST-CIRC-002` | [libs/platform/database/src/database.module.ts:22](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/database.module.ts#L22) | Unresolved factory cycle in open module |
| 5 | `NEST-CIRC-003` | [libs/platform/cache/src/cache.module.ts:52](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/cache/src/cache.module.ts#L52) | Unresolved factory cycle |
| 6 | `NEST-CIRC-003` | [libs/platform/database/src/database.module.ts:22](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/database.module.ts#L22) | Unresolved factory cycle in open module |
| 7 | `NEST-DI-001` | [libs/platform/cache/src/cache.module.ts:54](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/cache/src/cache.module.ts#L54) | unavailable value ConfigService at libs/platform/cache/src/cache.module.ts:54 |
| 8 | `NEST-DI-001` | [libs/platform/database/src/database.module.ts:24](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/database.module.ts#L24) | unavailable value ConfigService at libs/platform/database/src/database.module.ts:24 |
| 9 | `NEST-DI-006` | [libs/modules/auth/src/features/administration/administration.repository.ts:21](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/modules/auth/src/features/administration/administration.repository.ts#L21) | Unresolved registration path declaration:libs/platform/database/src/postgres/postgres.database.ts#PostgresDatabase |
| 10 | `NEST-DI-006` | [libs/modules/auth/src/features/registration/identity.repository.ts:28](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/modules/auth/src/features/registration/identity.repository.ts#L28) | Unresolved registration path declaration:libs/platform/database/src/postgres/postgres.database.ts#PostgresDatabase |
| 11 | `NEST-DI-006` | [libs/modules/auth/src/features/registration/otp.repository.ts:21](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/modules/auth/src/features/registration/otp.repository.ts#L21) | Unresolved registration path declaration:libs/platform/database/src/postgres/postgres.database.ts#PostgresDatabase |
| 12 | `NEST-DI-006` | [libs/modules/auth/src/features/session-management/session.repository.ts:21](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/modules/auth/src/features/session-management/session.repository.ts#L21) | Unresolved registration path declaration:libs/platform/database/src/postgres/postgres.database.ts#PostgresDatabase |
| 13 | `NEST-DI-006` | [libs/modules/catalog/src/infrastructure/persistence/catalog.repository.ts:121](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/modules/catalog/src/infrastructure/persistence/catalog.repository.ts#L121) | Unresolved registration path declaration:libs/platform/database/src/postgres/postgres.database.ts#PostgresDatabase |
| 14 | `NEST-DI-006` | [libs/modules/inventory/src/infrastructure/persistence/inventory.repository.ts:20](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/modules/inventory/src/infrastructure/persistence/inventory.repository.ts#L20) | Unresolved registration path declaration:libs/platform/database/src/postgres/postgres.database.ts#PostgresDatabase |
| 15 | `NEST-DI-006` | [libs/modules/pricing/src/infrastructure/persistence/pricing.repository.ts:25](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/modules/pricing/src/infrastructure/persistence/pricing.repository.ts#L25) | Unresolved registration path declaration:libs/platform/database/src/postgres/postgres.database.ts#PostgresDatabase |
| 16 | `NEST-DI-006` | [libs/platform/cache/src/cache.module.ts:15](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/cache/src/cache.module.ts#L15) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [libs/platform/cache/src/cache.module.ts:54](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/cache/src/cache.module.ts#L54) | unavailable value ConfigService at libs/platform/cache/src/cache.module.ts:54 |
| 18 | `NEST-DI-006` | [libs/platform/database/src/database.module.ts:24](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/database.module.ts#L24) | unavailable value ConfigService at libs/platform/database/src/database.module.ts:24 |
| 19 | `NEST-DI-006` | [libs/platform/database/src/mongo/mongo.database.ts:15](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/mongo/mongo.database.ts#L15) | Unresolved registration path symbol:libs/platform/database/src/mongo/mongo.tokens.ts#MONGO_CLIENT |
| 20 | `NEST-DI-006` | [libs/platform/database/src/mongo/mongo.database.ts:16](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/mongo/mongo.database.ts#L16) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [libs/platform/execution/src/execution.service.ts:25](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/execution/src/execution.service.ts#L25) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [libs/platform/execution/src/operation-execution.interceptor.ts:16](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/execution/src/operation-execution.interceptor.ts#L16) | Unsupported or implicit key |
| 23 | `NEST-DI-009` | [libs/platform/cache/src/cache.module.ts:54](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/cache/src/cache.module.ts#L54) | unavailable value ConfigService at libs/platform/cache/src/cache.module.ts:54 |
| 24 | `NEST-DI-009` | [libs/platform/database/src/database.module.ts:24](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/database.module.ts#L24) | unavailable value ConfigService at libs/platform/database/src/database.module.ts:24 |
| 25 | `NEST-DI-009` | [libs/platform/execution/src/execution.service.ts:25](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/execution/src/execution.service.ts#L25) | Unsupported or implicit key |
| 26 | `NEST-DI-009` | [libs/platform/execution/src/operation-execution.interceptor.ts:16](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/execution/src/operation-execution.interceptor.ts#L16) | Unsupported or implicit key |
| 27 | `NEST-GLOBAL-001` | [libs/platform/database/src/database.module.ts:44](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/database.module.ts#L44) | Unresolved shared token |
| 28 | `NEST-GLOBAL-002` | [libs/platform/database/src/database.module.ts:44](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/database.module.ts#L44) | Unresolved shared token |
| 29 | `NEST-GLOBAL-003` | [libs/platform/database/src/database.module.ts:44](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/database.module.ts#L44) | Unresolved shared token |
| 30 | `NEST-MOD-001` | [apps/api/src/app.module.ts:28](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/apps/api/src/app.module.ts#L28) | Unresolved import marker |
| 31 | `NEST-MOD-001` | [libs/platform/cache/src/cache.module.ts:50](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/cache/src/cache.module.ts#L50) | Unresolved import marker |
| 32 | `NEST-MOD-001` | [libs/platform/config/src/platform-config.module.ts:8](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/config/src/platform-config.module.ts#L8) | Unresolved import marker |
| 33 | `NEST-MOD-001` | [libs/platform/database/src/database.module.ts:20](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/database.module.ts#L20) | Unresolved import marker |
| 34 | `NEST-MOD-002` | [apps/api/src/app.module.ts:28](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/apps/api/src/app.module.ts#L28) | Unresolved import marker |
| 35 | `NEST-MOD-002` | [libs/platform/cache/src/cache.module.ts:50](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/cache/src/cache.module.ts#L50) | Unresolved import marker |
| 36 | `NEST-MOD-002` | [libs/platform/config/src/platform-config.module.ts:8](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/config/src/platform-config.module.ts#L8) | Unresolved import marker |
| 37 | `NEST-MOD-002` | [libs/platform/database/src/database.module.ts:20](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/database.module.ts#L20) | Unresolved import marker |
| 38 | `NEST-MOD-003` | [apps/api/src/app.module.ts:28](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/apps/api/src/app.module.ts#L28) | Unresolved import marker |
| 39 | `NEST-MOD-003` | [libs/platform/cache/src/cache.module.ts:50](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/cache/src/cache.module.ts#L50) | Unresolved import marker |
| 40 | `NEST-MOD-003` | [libs/platform/config/src/platform-config.module.ts:8](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/config/src/platform-config.module.ts#L8) | Unresolved import marker |
| 41 | `NEST-MOD-003` | [libs/platform/database/src/database.module.ts:20](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/database.module.ts#L20) | Unresolved import marker |
| 42 | `NEST-MOD-004` | [apps/api/src/app.module.ts:28](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/apps/api/src/app.module.ts#L28) | Unresolved collection entry |
| 43 | `NEST-MOD-004` | [libs/platform/cache/src/cache.module.ts:50](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/cache/src/cache.module.ts#L50) | Unresolved collection entry |
| 44 | `NEST-MOD-004` | [libs/platform/config/src/platform-config.module.ts:8](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/config/src/platform-config.module.ts#L8) | Unresolved collection entry |
| 45 | `NEST-MOD-004` | [libs/platform/database/src/database.module.ts:20](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/database.module.ts#L20) | Unresolved collection entry |
| 46 | `NEST-MOD-005` | [apps/api/src/app.module.ts:28](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/apps/api/src/app.module.ts#L28) | Unresolved collection entry |
| 47 | `NEST-MOD-005` | [libs/platform/cache/src/cache.module.ts:50](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/cache/src/cache.module.ts#L50) | Unresolved collection entry |
| 48 | `NEST-MOD-005` | [libs/platform/config/src/platform-config.module.ts:8](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/config/src/platform-config.module.ts#L8) | Unresolved collection entry |
| 49 | `NEST-MOD-005` | [libs/platform/database/src/database.module.ts:20](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/database.module.ts#L20) | Unresolved collection entry |
| 50 | `NEST-MOD-006` | [libs/platform/database/src/database.module.ts:44](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/database.module.ts#L44) | Unresolved collection entry |
| 51 | `NEST-MOD-008` | [libs/platform/database/src/database.module.ts:62](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/database.module.ts#L62) | Unresolved collection entry |
| 52 | `NEST-MOD-009` | [libs/platform/database/src/database.module.ts:62](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/database.module.ts#L62) | Unresolved local export token |
| 53 | `NEST-OAS-006` | [apps/api/src/bootstrap/configure-application.ts:73](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/apps/api/src/bootstrap/configure-application.ts#L73) | A condition decides whether @nestjs/swagger#SwaggerModule.setup runs |
| 54 | `NEST-PRV-001` | [libs/platform/database/src/database.module.ts:44](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/database/src/database.module.ts#L44) | Unresolved registration token |
| 55 | `NEST-REFLECTOR-001` | [libs/platform/execution/src/operation-execution.interceptor.ts:25](https://github.com/shiladityamajumder/healthcare-platform-nest-js/blob/38bcd95455dc057cb9b6f4fd48452fcdf73ae77d/libs/platform/execution/src/operation-execution.interceptor.ts#L25) | Unresolved argument of @nestjs/core#Reflector |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.0.1 | 0 | 530 | 54 | 0 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 7 |
| `@nestjs/config` | 12.0.0 | 0 | 2 | 0 | 1 |
| `@nestjs/swagger` | 12.0.1 | 0 | 1 | 1 | 0 |
| `@nestjs/cli` | 12.0.0 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 1 | 0 | 0 |
| `supertest` | 7.2.2 | 0 | 1 | 0 | 0 |
| `@nestjs/cqrs` | 12.0.0 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 12.0.1 | 0 | 0 | 0 | 0 |
| `fastify` | 5.12.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **537** | **55** | **8** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 2 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 2 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 29 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 2 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 69 | 14 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 79 | 4 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 50 | 4 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 50 | 4 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 50 | 4 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 50 | 4 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 50 | 4 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 40 | 1 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 29 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 20 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 10 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ioredis` 5.11.1 (rules cover 6.x).
- **No matching code.** The rules for `@nestjs/cqrs`, `@nestjs/platform-fastify`, `@nestjs/testing`, `fastify` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@fastify/static`, `@nestjs/common`, `@nestjs/schematics`, `@types/jest`, `@types/node`, `@types/pg`, `@types/supertest`, `argon2`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `jest`, `mongodb`, `prettier`, `reflect-metadata`, `ts-jest`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/shiladityamajumder/healthcare-platform-nest-js.git
cd healthcare-platform-nest-js
git checkout 38bcd95455dc057cb9b6f4fd48452fcdf73ae77d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
