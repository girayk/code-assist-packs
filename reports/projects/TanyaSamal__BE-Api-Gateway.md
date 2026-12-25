# TanyaSamal/BE-Api-Gateway

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [TanyaSamal/BE-Api-Gateway](https://github.com/TanyaSamal/BE-Api-Gateway) |
| Commit | [`87d5687`](https://github.com/TanyaSamal/BE-Api-Gateway/tree/87d568756464a70c0a586d34de394c0c58b15625) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 112 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 562 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 88 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 454 | The rule does not concern this place or the installed version |
| **Total** | **562** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [TanyaSamal__BE-Api-Gateway.csv](TanyaSamal__BE-Api-Gateway.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 2 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 2 places</summary>

- [apps/api-gateway/src/common/interceptors/performance.interceptor.ts:8](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/apps/api-gateway/src/common/interceptors/performance.interceptor.ts#L8)
- [libs/shared/src/interceptors/redis-cache.interceptor.ts:9](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/libs/shared/src/interceptors/redis-cache.interceptor.ts#L9)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [libs/shared/src/redis/redis.module.ts:10](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/libs/shared/src/redis/redis.module.ts#L10) | Cannot verify ioredis#default protocol |
| 2 | `IOREDIS-010` | [libs/shared/src/redis/redis.module.ts:10](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/libs/shared/src/redis/redis.module.ts#L10) | Cannot verify ioredis#default sentinels |
| 3 | `IOREDIS-011` | [libs/shared/src/redis/redis.module.ts:10](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/libs/shared/src/redis/redis.module.ts#L10) | Cannot verify ioredis#default name |
| 4 | `IOREDIS-016` | [libs/shared/src/redis/redis.module.ts:10](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/libs/shared/src/redis/redis.module.ts#L10) | Cannot verify ioredis#default retryStrategy |
| 5 | `IOREDIS-017` | [libs/shared/src/redis/redis.module.ts:10](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/libs/shared/src/redis/redis.module.ts#L10) | Cannot verify ioredis#default maxRetriesPerRequest |
| 6 | `IOREDIS-019` | [libs/shared/src/redis/redis.module.ts:10](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/libs/shared/src/redis/redis.module.ts#L10) | Cannot verify ioredis#default himportFieldsets |
| 7 | `NEST-GQL-005` | [apps/api-gateway/src/app.module.ts:48](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/apps/api-gateway/src/app.module.ts#L48) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 8 | `NEST-THROTTLE-001` | [apps/analytics-service/src/analytics-internal.controller.ts:38](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/apps/analytics-service/src/analytics-internal.controller.ts#L38) | Unresolved numeric registration |
| 9 | `NEST-THROTTLE-001` | [apps/analytics-service/src/analytics-internal.controller.ts:38](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/apps/analytics-service/src/analytics-internal.controller.ts#L38) | Unresolved numeric registration |
| 10 | `NEST-THROTTLE-001` | [apps/analytics-service/src/analytics-internal.controller.ts:38](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/apps/analytics-service/src/analytics-internal.controller.ts#L38) | Unresolved numeric registration |
| 11 | `NEST-THROTTLE-001` | [apps/analytics-service/src/analytics-internal.controller.ts:38](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/apps/analytics-service/src/analytics-internal.controller.ts#L38) | Unresolved numeric registration |
| 12 | `NEST-THROTTLE-001` | [apps/analytics-service/src/analytics-internal.controller.ts:38](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/apps/analytics-service/src/analytics-internal.controller.ts#L38) | Unresolved numeric registration |
| 13 | `NEST-THROTTLE-001` | [apps/analytics-service/src/analytics-internal.controller.ts:38](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/apps/analytics-service/src/analytics-internal.controller.ts#L38) | Unresolved numeric registration |
| 14 | `SOCKETIO-001` | [apps/api-gateway/src/tasks/interface/tasks.gateway.ts:61](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/apps/api-gateway/src/tasks/interface/tasks.gateway.ts#L61) | Unresolved argument of socket.io#Server |
| 15 | `SOCKETIO-001` | [apps/api-gateway/src/tasks/interface/tasks.gateway.ts:70](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/apps/api-gateway/src/tasks/interface/tasks.gateway.ts#L70) | Unresolved argument of socket.io#Server |
| 16 | `SOCKETIO-001` | [apps/api-gateway/src/tasks/interface/tasks.gateway.ts:79](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/apps/api-gateway/src/tasks/interface/tasks.gateway.ts#L79) | Unresolved argument of socket.io#Server |
| 17 | `TYPEORM-009` | [apps/api-gateway/src/tasks/infrastructure/persistence/transactional-store.ts:207](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/apps/api-gateway/src/tasks/infrastructure/persistence/transactional-store.ts#L207) | Unresolved argument of typeorm#Repository |
| 18 | `TYPEORM-009` | [apps/api-gateway/test/tasks-outbox-flow.integration.spec.ts:87](https://github.com/TanyaSamal/BE-Api-Gateway/blob/87d568756464a70c0a586d34de394c0c58b15625/apps/api-gateway/test/tasks-outbox-flow.integration.spec.ts#L87) | Unresolved argument of typeorm#Repository |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 11.2.11 | 0 | 0 | 0 | 360 |
| `next` | 16.4.6 | 0 | 48 | 0 | 66 |
| `@nestjs/cqrs` | 11.0.3 | 0 | 0 | 0 | 16 |
| `react` | 19.3.0 | 0 | 12 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 4 | 6 | 0 |
| `ioredis` | 6.0.0 | 0 | 0 | 6 | 2 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 6 | 0 | 1 |
| `typeorm` | 1.1.4 | 0 | 5 | 2 | 0 |
| `zod` | 4.6.7 | 0 | 6 | 0 | 0 |
| `@nestjs/testing` | 11.2.8 | 0 | 0 | 0 | 5 |
| `rxjs` | 7.8.2 | 2 | 3 | 0 | 0 |
| `ai` | 7.0.181 | 0 | 3 | 0 | 0 |
| `socket.io` | 4.8.4 | 0 | 0 | 3 | 0 |
| `@nestjs/graphql` | 14.2.2 | 0 | 1 | 1 | 0 |
| `@nestjs/websockets` | 11.2.10 | 0 | 0 | 0 | 2 |
| `@nestjs/cli` | 11.0.24 | 0 | 0 | 0 | 1 |
| `@nestjs/swagger` | 12.1.2 | 0 | 0 | 0 | 1 |
| `@apollo/server` | 5.5.2 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 11.2.8 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.2 | 0 | 0 | 0 | 0 |
| `graphql` | 17.1.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `redis` | 6.3.1 | 0 | 0 | 0 | 0 |
| `supertest` | 7.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **88** | **18** | **454** |

<details>
<summary>Results by rule (93 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 2 | 0 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 1 | 0 | 0 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 0 | 0 | 7 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 0 | 4 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 0 | 5 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 5 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 2 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 2 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 73 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 73 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 1 |
| [`NEST-GQL-004`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115) | 0 | 1 | 0 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 1 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 0 | 1 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 20 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 20 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 20 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 20 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 20 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 44 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 5 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 20 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 0 | 8 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 8 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 0 | 1 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 0 | 2 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 0 | 2 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 0 | 2 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 0 | 2 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 0 | 2 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 3 |
| [`NEST-THROTTLE-001`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.guard.ts#L328-L349) | 0 | 0 | 6 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 3 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 2 | 0 | 1 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 3 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 0 | 0 | 1 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 19 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 6 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 19 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 12 | 0 | 2 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 0 | 6 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 6 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 6 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 7 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 1 | 0 | 6 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 7 | 0 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 6 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 7 | 0 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 1 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 2 | 0 | 0 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 3 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 2 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 2 | 0 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.2 (rules cover 6.x), `@nestjs/cli` 11.0.24 (rules cover 12.x), `@nestjs/core` 11.2.11 (rules cover 12.x), `@nestjs/cqrs` 11.0.3 (rules cover 12.x), `@nestjs/microservices` 11.2.8 (rules cover 12.x), `@nestjs/testing` 11.2.8 (rules cover 12.x), `@nestjs/websockets` 11.2.10 (rules cover 12.x).
- **No matching code.** The rules for `@nestjs/schedule`, `graphql`, `pg`, `react-dom`, `redis`, `supertest`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 57 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/openai`, `@as-integrations/express5`, `@casl/ability`, `@eslint/eslintrc`, `@eslint/js`, `@nest-lab/throttler-storage-redis`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/sdk-node`, `@socket.io/redis-adapter`, `@swc/cli`, `@swc/core`, `@tailwindcss/turbopack`, `@types/amqplib`, `@types/express`, `@types/ioredis`, `@types/jest`, `@types/k6`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/uuid`, `amqp-connection-manager`, `amqplib`, `class-transformer`, `class-validator`, `dataloader`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `jest`, `opossum`, `otplib`, `pg-logical-replication`, `prettier`, `prom-client`, `qrcode.react`, `reflect-metadata`, `socket.io-client`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`, `uuid`, `webpack`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/TanyaSamal/BE-Api-Gateway.git
cd BE-Api-Gateway
git checkout 87d568756464a70c0a586d34de394c0c58b15625
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
