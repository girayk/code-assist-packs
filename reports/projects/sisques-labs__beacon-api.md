# sisques-labs/beacon-api

The scan reported no problems. 25 of the 364 checks stayed open.

| | |
|---|---|
| Project | [sisques-labs/beacon-api](https://github.com/sisques-labs/beacon-api), "Beacon API" |
| Commit | [`18b5f51`](https://github.com/sisques-labs/beacon-api/tree/18b5f51044ee8053e2207e51dd10586497d1ef7f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 181 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 364 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 83 | The code follows the rule |
| Open | 25 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 256 | The rule does not concern this place or the installed version |
| **Total** | **364** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [sisques-labs__beacon-api.csv](sisques-labs__beacon-api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 25 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **25** | |

<details>
<summary>All 25 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-005` | [src/contexts/notifications/infrastructure/adapters/bullmq-notification-delivery-queue.adapter.ts:39](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/contexts/notifications/infrastructure/adapters/bullmq-notification-delivery-queue.adapter.ts#L39) | Cannot verify bullmq#Queue debounce |
| 2 | `BULLMQ-006` | [src/contexts/notifications/infrastructure/adapters/bullmq-notification-delivery-queue.adapter.ts:39](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/contexts/notifications/infrastructure/adapters/bullmq-notification-delivery-queue.adapter.ts#L39) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 3 | `BULLMQ-007` | [src/contexts/notifications/infrastructure/adapters/bullmq-notification-delivery-queue.adapter.ts:39](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/contexts/notifications/infrastructure/adapters/bullmq-notification-delivery-queue.adapter.ts#L39) | Cannot verify bullmq#Queue priority |
| 4 | `BULLMQ-008` | [src/contexts/notifications/infrastructure/adapters/bullmq-notification-delivery-queue.adapter.ts:39](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/contexts/notifications/infrastructure/adapters/bullmq-notification-delivery-queue.adapter.ts#L39) | Cannot verify bullmq#Queue repeat |
| 5 | `BULLMQ-016` | [src/contexts/notifications/infrastructure/adapters/bullmq-notification-delivery-queue.adapter.ts:39](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/contexts/notifications/infrastructure/adapters/bullmq-notification-delivery-queue.adapter.ts#L39) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 6 | `BULLMQ-017` | [src/contexts/notifications/infrastructure/adapters/bullmq-notification-delivery-queue.adapter.ts:39](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/contexts/notifications/infrastructure/adapters/bullmq-notification-delivery-queue.adapter.ts#L39) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 7 | `IOREDIS-009` | [src/core/health/health.module.ts:23](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/core/health/health.module.ts#L23) | Cannot verify ioredis#Redis protocol |
| 8 | `IOREDIS-010` | [src/core/health/health.module.ts:23](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/core/health/health.module.ts#L23) | Cannot verify ioredis#Redis sentinels |
| 9 | `IOREDIS-011` | [src/core/health/health.module.ts:23](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/core/health/health.module.ts#L23) | Cannot verify ioredis#Redis name |
| 10 | `IOREDIS-016` | [src/core/health/health.module.ts:23](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/core/health/health.module.ts#L23) | Cannot verify ioredis#Redis retryStrategy |
| 11 | `IOREDIS-017` | [src/core/health/health.module.ts:23](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/core/health/health.module.ts#L23) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 12 | `IOREDIS-019` | [src/core/health/health.module.ts:23](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/core/health/health.module.ts#L23) | Cannot verify ioredis#Redis himportFieldsets |
| 13 | `NEST-CQRS-004` | [src/contexts/notifications/transport/graphql/resolvers/mutations/notification-mutations.resolver.ts:35](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/contexts/notifications/transport/graphql/resolvers/mutations/notification-mutations.resolver.ts#L35) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 14 | `NEST-CQRS-004` | [src/contexts/notifications/transport/kafka/consumers/notification-ingest.consumer.ts:72](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/contexts/notifications/transport/kafka/consumers/notification-ingest.consumer.ts#L72) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 15 | `NEST-CQRS-004` | [src/contexts/notifications/transport/queue/processors/notification-delivery.processor.ts:36](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/contexts/notifications/transport/queue/processors/notification-delivery.processor.ts#L36) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 16 | `NEST-CQRS-004` | [src/contexts/notifications/transport/rest/controllers/notification.controller.ts:55](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/contexts/notifications/transport/rest/controllers/notification.controller.ts#L55) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 17 | `NEST-CQRS-005` | [src/contexts/notifications/transport/graphql/resolvers/queries/notification-queries.resolver.ts:29](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/contexts/notifications/transport/graphql/resolvers/queries/notification-queries.resolver.ts#L29) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 18 | `NEST-CQRS-005` | [src/contexts/notifications/transport/rest/controllers/notification.controller.ts:38](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/contexts/notifications/transport/rest/controllers/notification.controller.ts#L38) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 19 | `NEST-HEALTH-006` | [src/core/health/indicators/redis.health-indicator.ts:36](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/core/health/indicators/redis.health-indicator.ts#L36) | Cannot verify @nestjs/terminus#HealthIndicatorService.check status |
| 20 | `TYPEORM-007` | [src/contexts/notifications/infrastructure/persistence/typeorm/repositories/notification-typeorm-read.repository.ts:30](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/contexts/notifications/infrastructure/persistence/typeorm/repositories/notification-typeorm-read.repository.ts#L30) | Cannot verify typeorm#Repository where |
| 21 | `TYPEORM-007` | [src/contexts/notifications/infrastructure/persistence/typeorm/repositories/notification-typeorm-write.repository.ts:33](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/contexts/notifications/infrastructure/persistence/typeorm/repositories/notification-typeorm-write.repository.ts#L33) | Cannot verify typeorm#Repository where |
| 22 | `TYPEORM-007` | [src/contexts/notifications/infrastructure/persistence/typeorm/repositories/notification-typeorm-write.repository.ts:41](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/contexts/notifications/infrastructure/persistence/typeorm/repositories/notification-typeorm-write.repository.ts#L41) | Cannot verify typeorm#Repository where |
| 23 | `TYPEORM-009` | [src/contexts/notifications/infrastructure/persistence/typeorm/repositories/notification-typeorm-read.repository.ts:58](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/contexts/notifications/infrastructure/persistence/typeorm/repositories/notification-typeorm-read.repository.ts#L58) | Unresolved argument of typeorm#Repository |
| 24 | `TYPEORM-009` | [src/contexts/notifications/infrastructure/persistence/typeorm/repositories/notification-typeorm-write.repository.ts:84](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/src/contexts/notifications/infrastructure/persistence/typeorm/repositories/notification-typeorm-write.repository.ts#L84) | Unresolved argument of typeorm#Repository |
| 25 | `TYPEORM-011` | [test/helpers/db-reset.ts:21](https://github.com/sisques-labs/beacon-api/blob/18b5f51044ee8053e2207e51dd10586497d1ef7f/test/helpers/db-reset.ts#L21) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 11.2.12 | 0 | 0 | 0 | 246 |
| `zod` | 4.6.7 | 0 | 34 | 0 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 17 | 0 | 1 |
| `@nestjs/cqrs` | 12.1.3 | 0 | 3 | 6 | 0 |
| `typeorm` | 1.1.2 | 0 | 2 | 6 | 0 |
| `vitest` | 5.1.2 | 0 | 8 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 4 | 0 | 2 |
| `bullmq` | 6.5.3 | 0 | 0 | 6 | 0 |
| `ioredis` | 6.0.0 | 0 | 0 | 6 | 0 |
| `rxjs` | 7.8.2 | 0 | 5 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 5 | 0 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 2 | 0 | 1 |
| `@nestjs/graphql` | 13.4.5 | 0 | 0 | 0 | 3 |
| `@nestjs/testing` | 11.2.12 | 0 | 0 | 0 | 2 |
| `graphql` | 17.0.2 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 11.4.8 | 0 | 0 | 0 | 1 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 1 | 0 |
| `@apollo/server` | 4.13.0 | 0 | 0 | 0 | 0 |
| `@nestjs/axios` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 0 | 0 | 0 |
| `axios` | 1.20.0 | 0 | 0 | 0 | 0 |
| `express` | 5.2.1 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **83** | **25** | **256** |

<details>
<summary>Results by rule (68 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 1 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 1 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 1 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 0 | 1 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-002`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/create-config-factory.util.ts#L10-L18) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 10 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 1 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 3 | 0 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 4 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 2 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 2 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 0 | 1 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 37 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 37 |
| [`NEST-GQL-001`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/register-enum-type.factory.ts#L50-L66) | 0 | 0 | 0 | 2 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 0 | 1 |
| [`NEST-HEALTH-006`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-indicator-session.ts#L32-L40) | 0 | 0 | 1 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 26 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 26 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 26 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 26 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 26 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 22 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 2 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 3 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 5 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 0 | 0 | 1 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 2 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 0 | 0 | 2 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 2 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 1 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 4 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 3 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 2 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 1 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 2 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 5 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 6 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 27 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 4.13.0 (rules cover 6.x), `@nestjs/core` 11.2.12 (rules cover 12.x), `@nestjs/graphql` 13.4.5 (rules cover 14.x), `@nestjs/swagger` 11.4.8 (rules cover 12.x), `@nestjs/testing` 11.2.12 (rules cover 12.x).
- **No matching code.** The rules for `@nestjs/axios`, `@nestjs/jwt`, `axios`, `express`, `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 52 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@kurrent/kurrentdb-client`, `@modelcontextprotocol/sdk`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@opentelemetry/api`, `@opentelemetry/api-logs`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/exporter-logs-otlp-proto`, `@opentelemetry/exporter-metrics-otlp-proto`, `@opentelemetry/exporter-trace-otlp-proto`, `@opentelemetry/resources`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/semantic-conventions`, `@opentelemetry/winston-transport`, `@sisques-labs/nestjs-kit`, `@swc/core`, `@testcontainers/postgresql`, `@types/express`, `@types/node`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-boundaries`, `eslint-plugin-prettier`, `graphql-query-complexity`, `graphql-type-json`, `husky`, `kafkajs`, `lint-staged`, `nest-winston`, `prettier`, `reflect-metadata`, `source-map-support`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `unplugin-swc`, `winston`, `winston-daily-rotate-file`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sisques-labs/beacon-api.git
cd beacon-api
git checkout 18b5f51044ee8053e2207e51dd10586497d1ef7f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
