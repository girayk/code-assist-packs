# nestjs/observe

The scan reported no problems. 57 of the 1,517 checks stayed open.

| | |
|---|---|
| Project | [nestjs/observe](https://github.com/nestjs/observe), "Observability and APM agent for NestJS - traces, runtime metrics and custom metrics" |
| Commit | [`f1edc2d`](https://github.com/nestjs/observe/tree/f1edc2d09c6a60975c025b34bbb3a8da978f9f55) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 330 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,517 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,351 | The code follows the rule |
| Open | 57 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 109 | The rule does not concern this place or the installed version |
| **Total** | **1,517** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nestjs__observe.csv](nestjs__observe.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 29 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 28 | It is added in a way that the source does not show completely. |
| **Total** | **57** | |

<details>
<summary>All 57 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [src/instrument/client-providers.int-spec.ts:90](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/instrument/client-providers.int-spec.ts#L90) | Cannot verify ioredis#Redis protocol |
| 2 | `IOREDIS-010` | [src/instrument/client-providers.int-spec.ts:90](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/instrument/client-providers.int-spec.ts#L90) | Cannot verify ioredis#Redis sentinels |
| 3 | `IOREDIS-011` | [src/instrument/client-providers.int-spec.ts:90](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/instrument/client-providers.int-spec.ts#L90) | Cannot verify ioredis#Redis name |
| 4 | `IOREDIS-016` | [src/instrument/client-providers.int-spec.ts:90](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/instrument/client-providers.int-spec.ts#L90) | Cannot verify ioredis#Redis retryStrategy |
| 5 | `IOREDIS-017` | [src/instrument/client-providers.int-spec.ts:90](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/instrument/client-providers.int-spec.ts#L90) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 6 | `IOREDIS-019` | [src/instrument/client-providers.int-spec.ts:90](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/instrument/client-providers.int-spec.ts#L90) | Cannot verify ioredis#Redis himportFieldsets |
| 7 | `MIKRO-001` | [src/outgoing/orm-coverage.int-spec.ts:325](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/orm-coverage.int-spec.ts#L325) | A condition decides whether @mikro-orm/core#MikroORM.init runs |
| 8 | `MIKRO-001` | [src/outgoing/orm-coverage.int-spec.ts:359](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/orm-coverage.int-spec.ts#L359) | A condition decides whether @mikro-orm/core#MikroORM.init runs |
| 9 | `MIKRO-008` | [src/outgoing/orm-coverage.int-spec.ts:325](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/orm-coverage.int-spec.ts#L325) | A condition decides whether @mikro-orm/core#MikroORM.init runs |
| 10 | `MIKRO-008` | [src/outgoing/orm-coverage.int-spec.ts:359](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/orm-coverage.int-spec.ts#L359) | A condition decides whether @mikro-orm/core#MikroORM.init runs |
| 11 | `MIKRO-009` | [src/outgoing/orm-coverage.int-spec.ts:325](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/orm-coverage.int-spec.ts#L325) | A condition decides whether @mikro-orm/core#MikroORM.init runs |
| 12 | `MIKRO-009` | [src/outgoing/orm-coverage.int-spec.ts:359](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/orm-coverage.int-spec.ts#L359) | A condition decides whether @mikro-orm/core#MikroORM.init runs |
| 13 | `MIKRO-012` | [src/outgoing/orm-coverage.int-spec.ts:179](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/orm-coverage.int-spec.ts#L179) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 14 | `MONGOOSE-005` | [src/outgoing/orm-coverage.int-spec.ts:381](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/orm-coverage.int-spec.ts#L381) | A condition decides whether mongoose#default.connect runs |
| 15 | `MONGOOSE-012` | [src/outgoing/orm-coverage.int-spec.ts:381](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/orm-coverage.int-spec.ts#L381) | A condition decides whether mongoose#default.connect runs |
| 16 | `MYSQL2-002` | [src/outgoing/mysql2-scenarios.int-spec.ts:212](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/mysql2-scenarios.int-spec.ts#L212) | Cannot verify mysql2#default.createPool ssl |
| 17 | `MYSQL2-002` | [src/outgoing/mysql2-scenarios.int-spec.ts:213](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/mysql2-scenarios.int-spec.ts#L213) | Cannot verify mysql2/promise#default.createPool ssl |
| 18 | `MYSQL2-002` | [src/outgoing/mysql2-scenarios.int-spec.ts:214](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/mysql2-scenarios.int-spec.ts#L214) | Cannot verify mysql2/promise#default.createConnection ssl |
| 19 | `MYSQL2-002` | [src/outgoing/orm-coverage.int-spec.ts:347](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/orm-coverage.int-spec.ts#L347) | A condition decides whether mysql2/promise#default.createPool runs |
| 20 | `MYSQL2-002` | [src/outgoing/outgoing-drivers.int-spec.ts:275](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/outgoing-drivers.int-spec.ts#L275) | A condition decides whether mysql2/promise#default.createPool runs |
| 21 | `MYSQL2-002` | [src/outgoing/outgoing-drivers.int-spec.ts:276](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/outgoing-drivers.int-spec.ts#L276) | A condition decides whether mysql2#default.createConnection runs |
| 22 | `MYSQL2-003` | [src/outgoing/mysql2-scenarios.int-spec.ts:212](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/mysql2-scenarios.int-spec.ts#L212) | Cannot verify mysql2#default.createPool maxPreparedStatements |
| 23 | `MYSQL2-003` | [src/outgoing/mysql2-scenarios.int-spec.ts:213](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/mysql2-scenarios.int-spec.ts#L213) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 24 | `MYSQL2-003` | [src/outgoing/mysql2-scenarios.int-spec.ts:214](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/mysql2-scenarios.int-spec.ts#L214) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 25 | `MYSQL2-003` | [src/outgoing/orm-coverage.int-spec.ts:347](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/orm-coverage.int-spec.ts#L347) | A condition decides whether mysql2/promise#default.createPool runs |
| 26 | `MYSQL2-003` | [src/outgoing/outgoing-drivers.int-spec.ts:275](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/outgoing-drivers.int-spec.ts#L275) | A condition decides whether mysql2/promise#default.createPool runs |
| 27 | `MYSQL2-003` | [src/outgoing/outgoing-drivers.int-spec.ts:276](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/outgoing-drivers.int-spec.ts#L276) | A condition decides whether mysql2#default.createConnection runs |
| 28 | `NEST-ASYNC-CONTEXT-001` | [src/outgoing/mssql.integration.spec.ts:73](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/mssql.integration.spec.ts#L73) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 29 | `NEST-FILTER-001` | [src/protocols/ws-interceptors.int-spec.ts:150](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/protocols/ws-interceptors.int-spec.ts#L150) | Unproven argument context |
| 30 | `NEST-GQL-005` | [src/outgoing/opentelemetry-e2e-around.int-spec.ts:309](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/opentelemetry-e2e-around.int-spec.ts#L309) | Unresolved argument of @nestjs/graphql#GraphQLModule.forRoot |
| 31 | `NEST-GQL-005` | [src/protocols/graphql-collection.int-spec.ts:114](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/protocols/graphql-collection.int-spec.ts#L114) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 32 | `NEST-GQL-005` | [src/protocols/graphql-private-members.int-spec.ts:131](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/protocols/graphql-private-members.int-spec.ts#L131) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 33 | `NEST-GQL-005` | [src/protocols/graphql-request-hooks.int-spec.ts:108](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/protocols/graphql-request-hooks.int-spec.ts#L108) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 34 | `NEST-GQL-005` | [src/protocols/graphql-span-collapse.int-spec.ts:87](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/protocols/graphql-span-collapse.int-spec.ts#L87) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 35 | `NEST-GQL-005` | [src/protocols/user-callback-failures.int-spec.ts:142](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/protocols/user-callback-failures.int-spec.ts#L142) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 36 | `NEST-QUEUE-004` | [src/otlp/otlp-export-jobs-and-messages.int-spec.ts:164](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/otlp/otlp-export-jobs-and-messages.int-spec.ts#L164) | Unresolved token in InjectQueue |
| 37 | `NEST-QUEUE-004` | [src/outgoing/opentelemetry-e2e-bullmq-otel.int-spec.ts:121](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/opentelemetry-e2e-bullmq-otel.int-spec.ts#L121) | Unresolved token in InjectQueue |
| 38 | `NEST-QUEUE-004` | [src/outgoing/opentelemetry-e2e-jobs-and-messages.int-spec.ts:116](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/opentelemetry-e2e-jobs-and-messages.int-spec.ts#L116) | Unresolved token in InjectQueue |
| 39 | `NEST-QUEUE-004` | [src/protocols/bullmq-pro-trace.int-spec.ts:218](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/protocols/bullmq-pro-trace.int-spec.ts#L218) | Unresolved token in InjectQueue |
| 40 | `NEST-QUEUE-004` | [src/protocols/bullmq-trace-scenarios.int-spec.ts:62](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/protocols/bullmq-trace-scenarios.int-spec.ts#L62) | Unresolved token in InjectQueue |
| 41 | `NEST-QUEUE-004` | [src/protocols/bullmq-trace-scenarios.int-spec.ts:90](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/protocols/bullmq-trace-scenarios.int-spec.ts#L90) | Unresolved token in InjectQueue |
| 42 | `NEST-QUEUE-004` | [src/protocols/bullmq-trace-scenarios.int-spec.ts:165](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/protocols/bullmq-trace-scenarios.int-spec.ts#L165) | Unresolved token in InjectQueue |
| 43 | `NEST-QUEUE-004` | [src/protocols/queue-trace-inheritance.int-spec.ts:58](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/protocols/queue-trace-inheritance.int-spec.ts#L58) | Unresolved token in InjectQueue |
| 44 | `NEST-QUEUE-005` | [src/otlp/otlp-export-jobs-and-messages.int-spec.ts:189](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/otlp/otlp-export-jobs-and-messages.int-spec.ts#L189) | Unresolved argument of @nestjs/bullmq#BullModule.registerQueue |
| 45 | `NEST-QUEUE-005` | [src/outgoing/cross-service-scenarios.int-spec.ts:119](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/cross-service-scenarios.int-spec.ts#L119) | A condition decides whether @nestjs/bullmq#BullModule.registerQueue runs |
| 46 | `NEST-QUEUE-005` | [src/outgoing/opentelemetry-e2e-bullmq-otel.int-spec.ts:182](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/opentelemetry-e2e-bullmq-otel.int-spec.ts#L182) | Unresolved argument of @nestjs/bullmq#BullModule.registerQueue |
| 47 | `NEST-QUEUE-005` | [src/outgoing/opentelemetry-e2e-jobs-and-messages.int-spec.ts:273](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/opentelemetry-e2e-jobs-and-messages.int-spec.ts#L273) | Unresolved argument of @nestjs/bullmq#BullModule.registerQueue |
| 48 | `NEST-QUEUE-006` | [src/otlp/otlp-export-jobs-and-messages.int-spec.ts:186](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/otlp/otlp-export-jobs-and-messages.int-spec.ts#L186) | Unresolved argument of @nestjs/bullmq#BullModule.forRoot |
| 49 | `NEST-QUEUE-006` | [src/outgoing/cross-service-scenarios.int-spec.ts:116](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/cross-service-scenarios.int-spec.ts#L116) | A condition decides whether @nestjs/bullmq#BullModule.forRoot runs |
| 50 | `NEST-QUEUE-006` | [src/outgoing/opentelemetry-e2e-bullmq-otel.int-spec.ts:179](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/opentelemetry-e2e-bullmq-otel.int-spec.ts#L179) | Unresolved argument of @nestjs/bullmq#BullModule.forRoot |
| 51 | `NEST-QUEUE-006` | [src/outgoing/opentelemetry-e2e-jobs-and-messages.int-spec.ts:270](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/opentelemetry-e2e-jobs-and-messages.int-spec.ts#L270) | Unresolved argument of @nestjs/bullmq#BullModule.forRoot |
| 52 | `NEST-REFLECTOR-002` | [src/protocols/graphql-private-members.int-spec.ts:62](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/protocols/graphql-private-members.int-spec.ts#L62) | Unresolved argument of @nestjs/core#Reflector |
| 53 | `NEST-VALIDATE-002` | [src/instrument/validating-pipe-spans.int-spec.ts:62](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/instrument/validating-pipe-spans.int-spec.ts#L62) | Unresolved argument of @nestjs/common#ValidationPipe |
| 54 | `RXJS-006` | [src/protocols/rpc-trace-isolation.int-spec.ts:143](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/protocols/rpc-trace-isolation.int-spec.ts#L143) | A condition decides whether rxjs#firstValueFrom runs |
| 55 | `RXJS-006` | [src/protocols/rpc-trace-isolation.int-spec.ts:144](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/protocols/rpc-trace-isolation.int-spec.ts#L144) | A condition decides whether rxjs#firstValueFrom runs |
| 56 | `TYPEORM-013` | [src/outgoing/orm-coverage.int-spec.ts:296](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/orm-coverage.int-spec.ts#L296) | A condition decides whether typeorm#DataSource runs |
| 57 | `TYPEORM-013` | [src/outgoing/orm-coverage.int-spec.ts:305](https://github.com/nestjs/observe/blob/f1edc2d09c6a60975c025b34bbb3a8da978f9f55/src/outgoing/orm-coverage.int-spec.ts#L305) | A condition decides whether typeorm#DataSource runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 1,153 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 100 |
| `@nestjs/websockets` | 12.3.3 | 0 | 78 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 39 | 2 | 0 |
| `@nestjs/core` | 12.3.3 | 0 | 34 | 4 | 0 |
| `@nestjs/bullmq` | 12.0.0 | 0 | 8 | 16 | 1 |
| `ioredis` | 6.0.0 | 0 | 10 | 6 | 5 |
| `mysql2` | 3.24.6 | 0 | 1 | 12 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 11 | 0 | 1 |
| `@nestjs/graphql` | 14.0.0 | 0 | 4 | 6 | 0 |
| `@mikro-orm/core` | 7.2.0 | 0 | 2 | 7 | 0 |
| `@nestjs/testing` | 12.3.3 | 0 | 3 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 3 | 0 | 0 |
| `mongoose` | 9.10.1 | 0 | 1 | 2 | 0 |
| `typeorm` | 1.1.1 | 0 | 1 | 2 | 0 |
| `@apollo/server` | 5.5.2 | 0 | 0 | 0 | 1 |
| `bullmq` | 6.2.0 | 0 | 1 | 0 | 0 |
| `express` | 5.2.1 | 0 | 1 | 0 | 0 |
| `graphql` | 16.14.2 | 0 | 0 | 0 | 1 |
| `pg` | 8.23.0 | 0 | 1 | 0 | 0 |
| `@mikro-orm/postgresql` | 7.2.0 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 12.3.3 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.3.3 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,351** | **57** | **109** |

<details>
<summary>Results by rule (73 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 6 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 2 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`IOREDIS-001`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L1480-L1482) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-005`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L196-L204) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 2 |
| [`IOREDIS-013`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L187-L197) | 0 | 1 | 0 | 0 |
| [`IOREDIS-014`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L208-L225) | 0 | 1 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 1 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 1 | 1 | 0 |
| [`IOREDIS-018`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/ClusterOptions.ts#L212-L225) | 0 | 1 | 0 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 1 | 1 | 0 |
| [`IOREDIS-021`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L164-L166) | 0 | 1 | 0 | 0 |
| [`MIKRO-001`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L263-L272) | 0 | 0 | 2 | 0 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-006`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/metadata/EntitySchema.ts#L97-L116) | 0 | 1 | 0 | 0 |
| [`MIKRO-008`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L556-L560) | 0 | 0 | 2 | 0 |
| [`MIKRO-009`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L563-L565) | 0 | 0 | 2 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 0 | 1 | 0 |
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 1 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 1 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 0 | 6 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 6 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 8 | 1 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 1 | 0 |
| [`NEST-GQL-004`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115) | 0 | 4 | 0 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 6 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 12 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 11 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 0 | 8 | 1 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 4 | 4 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 4 | 4 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 1 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 3 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 1 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 32 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 7 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 7 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 32 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 1 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 2 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 30 | 2 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 5 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 197 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 545 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 197 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 213 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 0 | 2 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 18 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 74 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 7 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.2 (rules cover 6.x), `graphql` 16.14.2 (rules cover 17.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `@mikro-orm/postgresql`, `@nestjs/microservices`, `@nestjs/platform-fastify`, `@nestjs/schedule` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 50 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@commitlint/cli`, `@commitlint/config-angular`, `@grpc/grpc-js`, `@grpc/proto-loader`, `@jridgewell/trace-mapping`, `@mikro-orm/mysql`, `@nestjs/apollo`, `@nestjs/bull`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-node`, `@nestjs/platform-socket.io`, `@nestjs/platform-ws`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/context-async-hooks`, `@opentelemetry/core`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace-base`, `@sentry/nestjs`, `@swc/core`, `@types/mssql`, `@types/node`, `@types/pg`, `@types/supertest`, `@types/ws`, `@vitest/coverage-v8`, `amqp-connection-manager`, `amqplib`, `bull`, `bullmq-otel`, `dd-trace`, `husky`, `kafkajs`, `lint-staged`, `mongodb`, `mssql`, `nestjs-cls`, `oxlint`, `oxlint-tsgolint`, `prettier`, `protobufjs`, `reflect-metadata`, `release-it`, `rimraf`, `socket.io-client`, `typescript`, `unplugin-swc`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nestjs/observe.git
cd observe
git checkout f1edc2d09c6a60975c025b34bbb3a8da978f9f55
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
