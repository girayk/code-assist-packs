# mikemajesty/nestjs-microservice-boilerplate-api

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [mikemajesty/nestjs-microservice-boilerplate-api](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api), "NestJs boilerplate api" |
| Commit | [`c71c775`](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/tree/c71c775186796aa5590a5cd3e38df66cce459caf) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 427 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,819 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 1,570 | The code follows the rule |
| Open | 228 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 20 | The rule does not concern this place or the installed version |
| **Total** | **1,819** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mikemajesty__nestjs-microservice-boilerplate-api.csv](mikemajesty__nestjs-microservice-boilerplate-api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 1 place

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The place</summary>

- [src/middlewares/interceptors/request-timeout.interceptor.ts:7](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/middlewares/interceptors/request-timeout.interceptor.ts#L7)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 120 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 78 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 30 | Another function builds it. |
| **Total** | **228** | |

<details>
<summary>All 228 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [src/infra/http/service.ts:64](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/http/service.ts#L64) | Cannot verify axios#default.create baseUrl, withXsrfToken |
| 2 | `AXIOS-008` | [src/infra/http/service.ts:64](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/http/service.ts#L64) | Cannot verify axios#default.create transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercep |
| 3 | `AXIOS-011` | [src/infra/http/service.ts:64](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/http/service.ts#L64) | Cannot verify axios#default.create validateStatus |
| 4 | `IOREDIS-002` | [src/infra/cache/redis/service.ts:65](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/cache/redis/service.ts#L65) | Unresolved argument of ioredis#default |
| 5 | `IOREDIS-009` | [src/infra/cache/redis/module.ts:22](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/cache/redis/module.ts#L22) | Cannot verify ioredis#default protocol |
| 6 | `IOREDIS-009` | [src/utils/test/e2e/containers.ts:283](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/utils/test/e2e/containers.ts#L283) | Cannot verify ioredis#Redis protocol |
| 7 | `IOREDIS-010` | [src/infra/cache/redis/module.ts:22](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/cache/redis/module.ts#L22) | Cannot verify ioredis#default sentinels |
| 8 | `IOREDIS-010` | [src/utils/test/e2e/containers.ts:283](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/utils/test/e2e/containers.ts#L283) | Cannot verify ioredis#Redis sentinels |
| 9 | `IOREDIS-011` | [src/infra/cache/redis/module.ts:22](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/cache/redis/module.ts#L22) | Cannot verify ioredis#default name |
| 10 | `IOREDIS-016` | [src/infra/cache/redis/module.ts:22](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/cache/redis/module.ts#L22) | Cannot verify ioredis#default retryStrategy |
| 11 | `IOREDIS-016` | [src/utils/test/e2e/containers.ts:283](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/utils/test/e2e/containers.ts#L283) | Cannot verify ioredis#Redis retryStrategy |
| 12 | `IOREDIS-017` | [src/infra/cache/redis/module.ts:22](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/cache/redis/module.ts#L22) | Cannot verify ioredis#default maxRetriesPerRequest |
| 13 | `IOREDIS-017` | [src/utils/test/e2e/containers.ts:283](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/utils/test/e2e/containers.ts#L283) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 14 | `IOREDIS-019` | [src/infra/cache/redis/module.ts:22](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/cache/redis/module.ts#L22) | Cannot verify ioredis#default himportFieldsets |
| 15 | `IOREDIS-019` | [src/utils/test/e2e/containers.ts:283](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/utils/test/e2e/containers.ts#L283) | Cannot verify ioredis#Redis himportFieldsets |
| 16 | `JWT-002` | [src/libs/token/service.ts:37](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/token/service.ts#L37) | Unresolved argument of jsonwebtoken#sign |
| 17 | `JWT-002` | [src/modules/reset-password/\_\_tests\_\_/controller.spec.ts:59](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/reset-password/__tests__/controller.spec.ts#L59) | Unresolved argument of jsonwebtoken#default.sign |
| 18 | `JWT-003` | [src/libs/token/service.ts:48](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/token/service.ts#L48) | Unresolved argument of jsonwebtoken#verify |
| 19 | `JWT-006` | [src/libs/token/service.ts:37](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/token/service.ts#L37) | Cannot verify jsonwebtoken#sign expiresInSeconds |
| 20 | `JWT-007` | [src/libs/token/service.ts:37](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/token/service.ts#L37) | Cannot verify jsonwebtoken#sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 21 | `JWT-011` | [src/libs/token/service.ts:37](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/token/service.ts#L37) | Cannot verify jsonwebtoken#sign noTimestamp |
| 22 | `JWT-012` | [src/libs/token/service.ts:37](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/token/service.ts#L37) | Cannot verify jsonwebtoken#sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 23 | `JWT-015` | [src/libs/token/service.ts:37](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/token/service.ts#L37) | Cannot verify jsonwebtoken#sign header |
| 24 | `NEST-ASYNC-CONTEXT-001` | [src/utils/async-context.ts:16](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/utils/async-context.ts#L16) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 25 | `NEST-CIRC-002` | [src/infra/idempotency/mongo/module.ts:43](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L43) | Unresolved factory cycle in open module |
| 26 | `NEST-CIRC-002` | [src/infra/idempotency/postgres/module.ts:23](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L23) | Unresolved factory cycle in open module |
| 27 | `NEST-CIRC-002` | [src/infra/idempotency/postgres/module.ts:37](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L37) | Unresolved factory cycle in open module |
| 28 | `NEST-CIRC-002` | [src/infra/secrets/module.ts:22](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/secrets/module.ts#L22) | Unresolved factory cycle |
| 29 | `NEST-CIRC-002` | [src/libs/event-emitter/module.ts:10](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/event-emitter/module.ts#L10) | Unresolved factory cycle |
| 30 | `NEST-CIRC-002` | [src/middlewares/interceptors/module.ts:10](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/middlewares/interceptors/module.ts#L10) | Unresolved factory cycle |
| 31 | `NEST-CIRC-002` | [src/modules/cat/module.ts:28](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/cat/module.ts#L28) | Unresolved factory cycle |
| 32 | `NEST-CIRC-002` | [src/modules/permission/module.ts:42](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/module.ts#L42) | Unresolved factory cycle |
| 33 | `NEST-CIRC-002` | [src/modules/reset-password/module.ts:38](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/reset-password/module.ts#L38) | Unresolved factory cycle |
| 34 | `NEST-CIRC-002` | [src/modules/role/module.ts:45](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/role/module.ts#L45) | Unresolved factory cycle |
| 35 | `NEST-CIRC-002` | [src/modules/user/module.ts:36](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/user/module.ts#L36) | Unresolved factory cycle |
| 36 | `NEST-CIRC-003` | [src/infra/idempotency/mongo/module.ts:43](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L43) | Unresolved factory cycle in open module |
| 37 | `NEST-CIRC-003` | [src/infra/idempotency/postgres/module.ts:23](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L23) | Unresolved factory cycle in open module |
| 38 | `NEST-CIRC-003` | [src/infra/idempotency/postgres/module.ts:37](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L37) | Unresolved factory cycle in open module |
| 39 | `NEST-CIRC-003` | [src/infra/secrets/module.ts:22](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/secrets/module.ts#L22) | Unresolved factory cycle |
| 40 | `NEST-CIRC-003` | [src/libs/event-emitter/module.ts:10](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/event-emitter/module.ts#L10) | Unresolved factory cycle |
| 41 | `NEST-CIRC-003` | [src/middlewares/interceptors/module.ts:10](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/middlewares/interceptors/module.ts#L10) | Unresolved factory cycle |
| 42 | `NEST-CIRC-003` | [src/modules/cat/module.ts:28](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/cat/module.ts#L28) | Unresolved factory cycle |
| 43 | `NEST-CIRC-003` | [src/modules/permission/module.ts:42](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/module.ts#L42) | Unresolved factory cycle |
| 44 | `NEST-CIRC-003` | [src/modules/reset-password/module.ts:38](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/reset-password/module.ts#L38) | Unresolved factory cycle |
| 45 | `NEST-CIRC-003` | [src/modules/role/module.ts:45](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/role/module.ts#L45) | Unresolved factory cycle |
| 46 | `NEST-CIRC-003` | [src/modules/user/module.ts:36](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/user/module.ts#L36) | Unresolved factory cycle |
| 47 | `NEST-DI-001` | [src/infra/idempotency/postgres/module.ts:28](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L28) | unresolved property at src/infra/idempotency/postgres/module.ts:28 |
| 48 | `NEST-DI-001` | [src/infra/secrets/module.ts:41](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/secrets/module.ts#L41) | unavailable value ConfigService at src/infra/secrets/module.ts:41 |
| 49 | `NEST-DI-001` | [src/libs/event-emitter/module.ts:13](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/event-emitter/module.ts#L13) | unavailable value EventEmitter2 at src/libs/event-emitter/module.ts:13 |
| 50 | `NEST-DI-001` | [src/middlewares/interceptors/module.ts:15](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/middlewares/interceptors/module.ts#L15) | unavailable value Reflector at src/middlewares/interceptors/module.ts:15 |
| 51 | `NEST-DI-001` | [src/modules/cat/module.ts:40](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/cat/module.ts#L40) | unresolved or non-value call at src/modules/cat/module.ts:40 |
| 52 | `NEST-DI-001` | [src/modules/health/module.ts:45](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/health/module.ts#L45) | unresolved or non-value call at src/modules/health/module.ts:45 |
| 53 | `NEST-DI-001` | [src/modules/health/module.ts:46](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/health/module.ts#L46) | unresolved or non-value call at src/modules/health/module.ts:46 |
| 54 | `NEST-DI-001` | [src/modules/health/module.ts:47](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/health/module.ts#L47) | unsupported ExpressionWithTypeArguments at src/modules/health/module.ts:47 |
| 55 | `NEST-DI-001` | [src/modules/permission/module.ts:47](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/module.ts#L47) | unresolved or non-value call at src/modules/permission/module.ts:47 |
| 56 | `NEST-DI-001` | [src/modules/reset-password/module.ts:43](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/reset-password/module.ts#L43) | unresolved or non-value call at src/modules/reset-password/module.ts:43 |
| 57 | `NEST-DI-001` | [src/modules/role/module.ts:50](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/role/module.ts#L50) | unresolved or non-value call at src/modules/role/module.ts:50 |
| 58 | `NEST-DI-001` | [src/modules/user/module.ts:41](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/user/module.ts#L41) | unresolved or non-value call at src/modules/user/module.ts:41 |
| 59 | `NEST-DI-002` | [src/main.ts:52](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/main.ts#L52) | Unresolved lookup lifetime |
| 60 | `NEST-DI-003` | [src/main.ts:52](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/main.ts#L52) | Unresolved lookup lifetime |
| 61 | `NEST-DI-006` | [src/infra/http/circuit-breaker-events.ts:12](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/http/circuit-breaker-events.ts#L12) | Unsupported or implicit key |
| 62 | `NEST-DI-006` | [src/infra/idempotency/mongo/module.ts:37](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L37) | unresolved property at src/infra/idempotency/mongo/module.ts:37 |
| 63 | `NEST-DI-006` | [src/infra/idempotency/mongo/module.ts:47](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L47) | Unresolved registration path declaration:src/infra/idempotency/repository.ts#IIdempotencyRepository |
| 64 | `NEST-DI-006` | [src/infra/idempotency/mongo/module.ts:47](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L47) | Unresolved registration path declaration:src/infra/logger/adapter.ts#ILoggerAdapter |
| 65 | `NEST-DI-006` | [src/infra/idempotency/postgres/module.ts:28](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L28) | unresolved property at src/infra/idempotency/postgres/module.ts:28 |
| 66 | `NEST-DI-006` | [src/infra/idempotency/postgres/module.ts:42](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L42) | Unresolved registration path declaration:src/infra/idempotency/repository.ts#IIdempotencyRepository |
| 67 | `NEST-DI-006` | [src/infra/idempotency/postgres/module.ts:42](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L42) | Unresolved registration path declaration:src/infra/logger/adapter.ts#ILoggerAdapter |
| 68 | `NEST-DI-006` | [src/infra/secrets/module.ts:41](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/secrets/module.ts#L41) | unavailable value ConfigService at src/infra/secrets/module.ts:41 |
| 69 | `NEST-DI-006` | [src/libs/event-emitter/module.ts:13](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/event-emitter/module.ts#L13) | unavailable value EventEmitter2 at src/libs/event-emitter/module.ts:13 |
| 70 | `NEST-DI-006` | [src/libs/i18n/service.ts:15](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/i18n/service.ts#L15) | Unsupported or implicit key |
| 71 | `NEST-DI-006` | [src/middlewares/interceptors/module.ts:15](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/middlewares/interceptors/module.ts#L15) | unavailable value Reflector at src/middlewares/interceptors/module.ts:15 |
| 72 | `NEST-DI-006` | [src/modules/cat/module.ts:40](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/cat/module.ts#L40) | unresolved or non-value call at src/modules/cat/module.ts:40 |
| 73 | `NEST-DI-006` | [src/modules/health/module.ts:45](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/health/module.ts#L45) | unresolved or non-value call at src/modules/health/module.ts:45 |
| 74 | `NEST-DI-006` | [src/modules/health/module.ts:46](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/health/module.ts#L46) | unresolved or non-value call at src/modules/health/module.ts:46 |
| 75 | `NEST-DI-006` | [src/modules/health/module.ts:47](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/health/module.ts#L47) | unsupported ExpressionWithTypeArguments at src/modules/health/module.ts:47 |
| 76 | `NEST-DI-006` | [src/modules/permission/module.ts:47](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/module.ts#L47) | unresolved or non-value call at src/modules/permission/module.ts:47 |
| 77 | `NEST-DI-006` | [src/modules/permission/routes.ts:10](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/routes.ts#L10) | Unsupported or implicit key |
| 78 | `NEST-DI-006` | [src/modules/permission/routes.ts:11](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/routes.ts#L11) | Unsupported or implicit key |
| 79 | `NEST-DI-006` | [src/modules/permission/routes.ts:12](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/routes.ts#L12) | Unsupported or implicit key |
| 80 | `NEST-DI-006` | [src/modules/reset-password/module.ts:43](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/reset-password/module.ts#L43) | unresolved or non-value call at src/modules/reset-password/module.ts:43 |
| 81 | `NEST-DI-006` | [src/modules/role/module.ts:50](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/role/module.ts#L50) | unresolved or non-value call at src/modules/role/module.ts:50 |
| 82 | `NEST-DI-006` | [src/modules/user/module.ts:41](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/user/module.ts#L41) | unresolved or non-value call at src/modules/user/module.ts:41 |
| 83 | `NEST-DI-009` | [src/infra/http/circuit-breaker-events.ts:12](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/http/circuit-breaker-events.ts#L12) | Unsupported or implicit key |
| 84 | `NEST-DI-009` | [src/infra/idempotency/mongo/module.ts:37](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L37) | unresolved property at src/infra/idempotency/mongo/module.ts:37 |
| 85 | `NEST-DI-009` | [src/infra/idempotency/postgres/module.ts:28](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L28) | unresolved property at src/infra/idempotency/postgres/module.ts:28 |
| 86 | `NEST-DI-009` | [src/infra/secrets/module.ts:41](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/secrets/module.ts#L41) | unavailable value ConfigService at src/infra/secrets/module.ts:41 |
| 87 | `NEST-DI-009` | [src/libs/event-emitter/module.ts:13](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/event-emitter/module.ts#L13) | unavailable value EventEmitter2 at src/libs/event-emitter/module.ts:13 |
| 88 | `NEST-DI-009` | [src/middlewares/interceptors/module.ts:15](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/middlewares/interceptors/module.ts#L15) | unavailable value Reflector at src/middlewares/interceptors/module.ts:15 |
| 89 | `NEST-DI-009` | [src/modules/cat/module.ts:40](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/cat/module.ts#L40) | unresolved or non-value call at src/modules/cat/module.ts:40 |
| 90 | `NEST-DI-009` | [src/modules/health/module.ts:45](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/health/module.ts#L45) | unresolved or non-value call at src/modules/health/module.ts:45 |
| 91 | `NEST-DI-009` | [src/modules/health/module.ts:46](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/health/module.ts#L46) | unresolved or non-value call at src/modules/health/module.ts:46 |
| 92 | `NEST-DI-009` | [src/modules/health/module.ts:47](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/health/module.ts#L47) | unsupported ExpressionWithTypeArguments at src/modules/health/module.ts:47 |
| 93 | `NEST-DI-009` | [src/modules/permission/module.ts:47](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/module.ts#L47) | unresolved or non-value call at src/modules/permission/module.ts:47 |
| 94 | `NEST-DI-009` | [src/modules/reset-password/module.ts:43](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/reset-password/module.ts#L43) | unresolved or non-value call at src/modules/reset-password/module.ts:43 |
| 95 | `NEST-DI-009` | [src/modules/role/module.ts:50](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/role/module.ts#L50) | unresolved or non-value call at src/modules/role/module.ts:50 |
| 96 | `NEST-DI-009` | [src/modules/user/module.ts:41](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/user/module.ts#L41) | unresolved or non-value call at src/modules/user/module.ts:41 |
| 97 | `NEST-GLOBAL-001` | [src/infra/idempotency/mongo/module.ts:23](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L23) | Unresolved shared token |
| 98 | `NEST-GLOBAL-001` | [src/infra/idempotency/mongo/module.ts:39](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L39) | Unresolved shared token |
| 99 | `NEST-GLOBAL-001` | [src/infra/idempotency/mongo/module.ts:49](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L49) | Unresolved shared token |
| 100 | `NEST-GLOBAL-001` | [src/infra/idempotency/postgres/module.ts:19](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L19) | Unresolved shared token |
| 101 | `NEST-GLOBAL-001` | [src/infra/idempotency/postgres/module.ts:30](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L30) | Unresolved shared token |
| 102 | `NEST-GLOBAL-001` | [src/infra/idempotency/postgres/module.ts:44](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L44) | Unresolved shared token |
| 103 | `NEST-GLOBAL-002` | [src/infra/idempotency/mongo/module.ts:23](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L23) | Unresolved shared token |
| 104 | `NEST-GLOBAL-002` | [src/infra/idempotency/mongo/module.ts:39](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L39) | Unresolved shared token |
| 105 | `NEST-GLOBAL-002` | [src/infra/idempotency/mongo/module.ts:49](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L49) | Unresolved shared token |
| 106 | `NEST-GLOBAL-002` | [src/infra/idempotency/postgres/module.ts:19](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L19) | Unresolved shared token |
| 107 | `NEST-GLOBAL-002` | [src/infra/idempotency/postgres/module.ts:30](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L30) | Unresolved shared token |
| 108 | `NEST-GLOBAL-002` | [src/infra/idempotency/postgres/module.ts:44](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L44) | Unresolved shared token |
| 109 | `NEST-GLOBAL-003` | [src/infra/idempotency/mongo/module.ts:23](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L23) | Unresolved shared token |
| 110 | `NEST-GLOBAL-003` | [src/infra/idempotency/mongo/module.ts:39](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L39) | Unresolved shared token |
| 111 | `NEST-GLOBAL-003` | [src/infra/idempotency/mongo/module.ts:49](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L49) | Unresolved shared token |
| 112 | `NEST-GLOBAL-003` | [src/infra/idempotency/postgres/module.ts:19](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L19) | Unresolved shared token |
| 113 | `NEST-GLOBAL-003` | [src/infra/idempotency/postgres/module.ts:30](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L30) | Unresolved shared token |
| 114 | `NEST-GLOBAL-003` | [src/infra/idempotency/postgres/module.ts:44](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L44) | Unresolved shared token |
| 115 | `NEST-GLOBAL-003` | [src/middlewares/guards/module.ts:20](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/middlewares/guards/module.ts#L20) | Unresolved shared dependency lifetime |
| 116 | `NEST-GLOBAL-003` | [src/middlewares/guards/module.ts:27](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/middlewares/guards/module.ts#L27) | Unresolved shared dependency lifetime |
| 117 | `NEST-MOD-001` | [src/infra/database/mongo/module.ts:21](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/database/mongo/module.ts#L21) | Unresolved import marker |
| 118 | `NEST-MOD-001` | [src/infra/database/postgres/module.ts:24](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/database/postgres/module.ts#L24) | Unresolved import marker |
| 119 | `NEST-MOD-001` | [src/infra/idempotency/postgres/module.ts:17](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L17) | Unresolved import marker |
| 120 | `NEST-MOD-001` | [src/infra/module.ts:36](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/module.ts#L36) | Unresolved import marker |
| 121 | `NEST-MOD-001` | [src/infra/module.ts:37](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/module.ts#L37) | Unresolved import marker |
| 122 | `NEST-MOD-001` | [src/infra/secrets/module.ts:17](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/secrets/module.ts#L17) | Unresolved import marker |
| 123 | `NEST-MOD-001` | [src/libs/event-emitter/module.ts:8](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/event-emitter/module.ts#L8) | Unresolved import marker |
| 124 | `NEST-MOD-001` | [src/libs/i18n/module.ts:13](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/i18n/module.ts#L13) | Unresolved import marker |
| 125 | `NEST-MOD-001` | [src/modules/permission/module.ts:35](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/module.ts#L35) | Unresolved import marker |
| 126 | `NEST-MOD-001` | [src/modules/permission/module.ts:36](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/module.ts#L36) | Unresolved import marker |
| 127 | `NEST-MOD-001` | [src/modules/reset-password/module.ts:34](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/reset-password/module.ts#L34) | Unresolved import marker |
| 128 | `NEST-MOD-001` | [src/modules/role/module.ts:39](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/role/module.ts#L39) | Unresolved import marker |
| 129 | `NEST-MOD-001` | [src/modules/user/module.ts:29](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/user/module.ts#L29) | Unresolved import marker |
| 130 | `NEST-MOD-002` | [src/infra/database/mongo/module.ts:21](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/database/mongo/module.ts#L21) | Unresolved import marker |
| 131 | `NEST-MOD-002` | [src/infra/database/postgres/module.ts:24](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/database/postgres/module.ts#L24) | Unresolved import marker |
| 132 | `NEST-MOD-002` | [src/infra/idempotency/postgres/module.ts:17](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L17) | Unresolved import marker |
| 133 | `NEST-MOD-002` | [src/infra/module.ts:36](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/module.ts#L36) | Unresolved import marker |
| 134 | `NEST-MOD-002` | [src/infra/module.ts:37](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/module.ts#L37) | Unresolved import marker |
| 135 | `NEST-MOD-002` | [src/infra/secrets/module.ts:17](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/secrets/module.ts#L17) | Unresolved import marker |
| 136 | `NEST-MOD-002` | [src/libs/event-emitter/module.ts:8](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/event-emitter/module.ts#L8) | Unresolved import marker |
| 137 | `NEST-MOD-002` | [src/libs/i18n/module.ts:13](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/i18n/module.ts#L13) | Unresolved import marker |
| 138 | `NEST-MOD-002` | [src/modules/permission/module.ts:35](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/module.ts#L35) | Unresolved import marker |
| 139 | `NEST-MOD-002` | [src/modules/permission/module.ts:36](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/module.ts#L36) | Unresolved import marker |
| 140 | `NEST-MOD-002` | [src/modules/reset-password/module.ts:34](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/reset-password/module.ts#L34) | Unresolved import marker |
| 141 | `NEST-MOD-002` | [src/modules/role/module.ts:39](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/role/module.ts#L39) | Unresolved import marker |
| 142 | `NEST-MOD-002` | [src/modules/user/module.ts:29](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/user/module.ts#L29) | Unresolved import marker |
| 143 | `NEST-MOD-003` | [src/infra/database/mongo/module.ts:21](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/database/mongo/module.ts#L21) | Unresolved import marker |
| 144 | `NEST-MOD-003` | [src/infra/database/postgres/module.ts:24](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/database/postgres/module.ts#L24) | Unresolved import marker |
| 145 | `NEST-MOD-003` | [src/infra/idempotency/postgres/module.ts:17](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L17) | Unresolved import marker |
| 146 | `NEST-MOD-003` | [src/infra/module.ts:36](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/module.ts#L36) | Unresolved import marker |
| 147 | `NEST-MOD-003` | [src/infra/module.ts:37](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/module.ts#L37) | Unresolved import marker |
| 148 | `NEST-MOD-003` | [src/infra/secrets/module.ts:17](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/secrets/module.ts#L17) | Unresolved import marker |
| 149 | `NEST-MOD-003` | [src/libs/event-emitter/module.ts:8](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/event-emitter/module.ts#L8) | Unresolved import marker |
| 150 | `NEST-MOD-003` | [src/libs/i18n/module.ts:13](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/i18n/module.ts#L13) | Unresolved import marker |
| 151 | `NEST-MOD-003` | [src/modules/permission/module.ts:35](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/module.ts#L35) | Unresolved import marker |
| 152 | `NEST-MOD-003` | [src/modules/permission/module.ts:36](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/module.ts#L36) | Unresolved import marker |
| 153 | `NEST-MOD-003` | [src/modules/reset-password/module.ts:34](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/reset-password/module.ts#L34) | Unresolved import marker |
| 154 | `NEST-MOD-003` | [src/modules/role/module.ts:39](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/role/module.ts#L39) | Unresolved import marker |
| 155 | `NEST-MOD-003` | [src/modules/user/module.ts:29](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/user/module.ts#L29) | Unresolved import marker |
| 156 | `NEST-MOD-004` | [src/infra/database/mongo/module.ts:21](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/database/mongo/module.ts#L21) | Unresolved collection entry |
| 157 | `NEST-MOD-004` | [src/infra/database/postgres/module.ts:24](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/database/postgres/module.ts#L24) | Unresolved collection entry |
| 158 | `NEST-MOD-004` | [src/infra/idempotency/postgres/module.ts:17](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L17) | Unresolved collection entry |
| 159 | `NEST-MOD-004` | [src/infra/module.ts:36](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/module.ts#L36) | Unresolved collection entry |
| 160 | `NEST-MOD-004` | [src/infra/module.ts:37](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/module.ts#L37) | Unresolved collection entry |
| 161 | `NEST-MOD-004` | [src/infra/secrets/module.ts:17](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/secrets/module.ts#L17) | Unresolved collection entry |
| 162 | `NEST-MOD-004` | [src/libs/event-emitter/module.ts:8](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/event-emitter/module.ts#L8) | Unresolved collection entry |
| 163 | `NEST-MOD-004` | [src/libs/i18n/module.ts:13](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/i18n/module.ts#L13) | Unresolved collection entry |
| 164 | `NEST-MOD-004` | [src/modules/permission/module.ts:35](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/module.ts#L35) | Unresolved collection entry |
| 165 | `NEST-MOD-004` | [src/modules/permission/module.ts:36](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/module.ts#L36) | Unresolved collection entry |
| 166 | `NEST-MOD-004` | [src/modules/reset-password/module.ts:34](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/reset-password/module.ts#L34) | Unresolved collection entry |
| 167 | `NEST-MOD-004` | [src/modules/role/module.ts:39](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/role/module.ts#L39) | Unresolved collection entry |
| 168 | `NEST-MOD-004` | [src/modules/user/module.ts:29](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/user/module.ts#L29) | Unresolved collection entry |
| 169 | `NEST-MOD-005` | [src/infra/database/mongo/module.ts:21](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/database/mongo/module.ts#L21) | Unresolved collection entry |
| 170 | `NEST-MOD-005` | [src/infra/database/postgres/module.ts:24](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/database/postgres/module.ts#L24) | Unresolved collection entry |
| 171 | `NEST-MOD-005` | [src/infra/idempotency/postgres/module.ts:17](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L17) | Unresolved collection entry |
| 172 | `NEST-MOD-005` | [src/infra/module.ts:36](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/module.ts#L36) | Unresolved collection entry |
| 173 | `NEST-MOD-005` | [src/infra/module.ts:37](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/module.ts#L37) | Unresolved collection entry |
| 174 | `NEST-MOD-005` | [src/infra/secrets/module.ts:17](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/secrets/module.ts#L17) | Unresolved collection entry |
| 175 | `NEST-MOD-005` | [src/libs/event-emitter/module.ts:8](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/event-emitter/module.ts#L8) | Unresolved collection entry |
| 176 | `NEST-MOD-005` | [src/libs/i18n/module.ts:13](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/libs/i18n/module.ts#L13) | Unresolved collection entry |
| 177 | `NEST-MOD-005` | [src/modules/permission/module.ts:35](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/module.ts#L35) | Unresolved collection entry |
| 178 | `NEST-MOD-005` | [src/modules/permission/module.ts:36](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/module.ts#L36) | Unresolved collection entry |
| 179 | `NEST-MOD-005` | [src/modules/reset-password/module.ts:34](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/reset-password/module.ts#L34) | Unresolved collection entry |
| 180 | `NEST-MOD-005` | [src/modules/role/module.ts:39](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/role/module.ts#L39) | Unresolved collection entry |
| 181 | `NEST-MOD-005` | [src/modules/user/module.ts:29](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/user/module.ts#L29) | Unresolved collection entry |
| 182 | `NEST-MOD-008` | [src/infra/idempotency/mongo/module.ts:56](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L56) | Unresolved collection entry |
| 183 | `NEST-MOD-008` | [src/infra/idempotency/postgres/module.ts:52](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L52) | Unresolved collection entry |
| 184 | `NEST-MOD-009` | [src/infra/idempotency/mongo/module.ts:56](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L56) | Unresolved local export token |
| 185 | `NEST-MOD-009` | [src/infra/idempotency/postgres/module.ts:52](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L52) | Unresolved local export token |
| 186 | `NEST-MONGOOSE-005` | [src/modules/cat/repository.ts:16](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/cat/repository.ts#L16) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 187 | `NEST-PRV-001` | [src/infra/idempotency/mongo/module.ts:23](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L23) | Unresolved registration token |
| 188 | `NEST-PRV-001` | [src/infra/idempotency/mongo/module.ts:35](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L35) | Unresolved registration strategy |
| 189 | `NEST-PRV-001` | [src/infra/idempotency/mongo/module.ts:39](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L39) | Unresolved registration token |
| 190 | `NEST-PRV-001` | [src/infra/idempotency/mongo/module.ts:49](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/mongo/module.ts#L49) | Unresolved registration token |
| 191 | `NEST-PRV-001` | [src/infra/idempotency/postgres/module.ts:19](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L19) | Unresolved registration token |
| 192 | `NEST-PRV-001` | [src/infra/idempotency/postgres/module.ts:30](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L30) | Unresolved registration token |
| 193 | `NEST-PRV-001` | [src/infra/idempotency/postgres/module.ts:44](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/idempotency/postgres/module.ts#L44) | Unresolved registration token |
| 194 | `NEST-REFLECTOR-001` | [src/middlewares/guards/authentication.guard.ts:40](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/middlewares/guards/authentication.guard.ts#L40) | Unresolved argument of @nestjs/core#Reflector |
| 195 | `NEST-REFLECTOR-001` | [src/middlewares/guards/authorization.guard.ts:27](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/middlewares/guards/authorization.guard.ts#L27) | Unresolved argument of @nestjs/core#Reflector |
| 196 | `NEST-REFLECTOR-001` | [src/middlewares/interceptors/request-timeout.interceptor.ts:20](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/middlewares/interceptors/request-timeout.interceptor.ts#L20) | Unresolved argument of @nestjs/core#Reflector |
| 197 | `NEST-REFLECTOR-002` | [src/middlewares/guards/authorization.guard.ts:61](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/middlewares/guards/authorization.guard.ts#L61) | Unresolved argument of @nestjs/core#Reflector |
| 198 | `NEST-REFLECTOR-002` | [src/modules/permission/routes.ts:22](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/routes.ts#L22) | Unresolved argument of @nestjs/core#Reflector |
| 199 | `NEST-REFLECTOR-002` | [src/modules/permission/routes.ts:24](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/routes.ts#L24) | Unresolved argument of @nestjs/core#Reflector |
| 200 | `NEST-REFLECTOR-002` | [src/modules/permission/routes.ts:32](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/routes.ts#L32) | Unresolved argument of @nestjs/core#Reflector |
| 201 | `NEST-REFLECTOR-002` | [src/modules/permission/routes.ts:36](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/routes.ts#L36) | Unresolved argument of @nestjs/core#Reflector |
| 202 | `NEST-REFLECTOR-002` | [src/modules/permission/routes.ts:38](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/routes.ts#L38) | Unresolved argument of @nestjs/core#Reflector |
| 203 | `NEST-REFLECTOR-002` | [src/modules/permission/routes.ts:40](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/modules/permission/routes.ts#L40) | Unresolved argument of @nestjs/core#Reflector |
| 204 | `NODEMAILER-002` | [src/infra/email/module.ts:19](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/email/module.ts#L19) | Unresolved argument of nodemailer#default.createTransport |
| 205 | `NODEMAILER-003` | [src/infra/email/module.ts:19](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/email/module.ts#L19) | Cannot verify nodemailer#default.createTransport SES.ses |
| 206 | `NODEMAILER-004` | [src/infra/email/module.ts:19](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/email/module.ts#L19) | Cannot verify nodemailer#default.createTransport SES.sesClient |
| 207 | `NODEMAILER-007` | [src/infra/email/module.ts:19](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/email/module.ts#L19) | Cannot verify nodemailer#default.createTransport pool |
| 208 | `NODEMAILER-008` | [src/infra/email/module.ts:19](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/email/module.ts#L19) | Cannot verify nodemailer#default.createTransport sendmail, streamTransport, jsonTransport, SES |
| 209 | `NODEMAILER-009` | [src/infra/email/module.ts:19](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/email/module.ts#L19) | Cannot verify nodemailer#default.createTransport secure |
| 210 | `NODEMAILER-010` | [src/infra/email/module.ts:19](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/email/module.ts#L19) | Cannot verify nodemailer#default.createTransport tls |
| 211 | `PINO-003` | [src/infra/logger/service.ts:49](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/logger/service.ts#L49) | Cannot verify pino#default transport |
| 212 | `RXJS-008` | [src/middlewares/interceptors/request-timeout.interceptor.ts:50](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/middlewares/interceptors/request-timeout.interceptor.ts#L50) | A condition decides whether rxjs#throwError runs |
| 213 | `TYPEORM-007` | [src/infra/repository/postgres/repository.ts:249](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/repository/postgres/repository.ts#L249) | Cannot verify typeorm#Repository where |
| 214 | `TYPEORM-007` | [src/infra/repository/postgres/repository.ts:347](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/repository/postgres/repository.ts#L347) | Cannot verify typeorm#Repository where |
| 215 | `TYPEORM-007` | [src/infra/repository/postgres/repository.ts:407](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/repository/postgres/repository.ts#L407) | Cannot verify typeorm#Repository where |
| 216 | `TYPEORM-007` | [src/infra/repository/postgres/repository.ts:463](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/repository/postgres/repository.ts#L463) | Cannot verify typeorm#Repository where |
| 217 | `TYPEORM-007` | [src/infra/repository/postgres/repository.ts:488](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/repository/postgres/repository.ts#L488) | Cannot verify typeorm#Repository where |
| 218 | `TYPEORM-007` | [src/infra/repository/postgres/repository.ts:525](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/repository/postgres/repository.ts#L525) | Cannot verify typeorm#Repository where |
| 219 | `TYPEORM-007` | [src/infra/repository/postgres/repository.ts:567](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/repository/postgres/repository.ts#L567) | Cannot verify typeorm#Repository where |
| 220 | `TYPEORM-009` | [src/infra/repository/postgres/repository.ts:86](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/repository/postgres/repository.ts#L86) | Unresolved argument of typeorm#Repository |
| 221 | `TYPEORM-009` | [src/infra/repository/postgres/repository.ts:278](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/repository/postgres/repository.ts#L278) | Unresolved argument of typeorm#Repository |
| 222 | `TYPEORM-009` | [src/infra/repository/postgres/repository.ts:400](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/repository/postgres/repository.ts#L400) | Unresolved argument of typeorm#Repository |
| 223 | `TYPEORM-009` | [src/infra/repository/postgres/repository.ts:419](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/repository/postgres/repository.ts#L419) | Unresolved argument of typeorm#Repository |
| 224 | `TYPEORM-009` | [src/infra/repository/postgres/repository.ts:435](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/repository/postgres/repository.ts#L435) | Unresolved argument of typeorm#Repository |
| 225 | `TYPEORM-009` | [src/infra/repository/postgres/repository.ts:446](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/repository/postgres/repository.ts#L446) | Unresolved argument of typeorm#Repository |
| 226 | `TYPEORM-013` | [src/infra/database/postgres/module.ts:47](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/infra/database/postgres/module.ts#L47) | Unresolved argument of typeorm#DataSource |
| 227 | `TYPEORM-013` | [src/utils/test/e2e/containers.ts:123](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/utils/test/e2e/containers.ts#L123) | A condition decides whether typeorm#DataSource runs |
| 228 | `TYPEORM-013` | [src/utils/test/e2e/containers.ts:125](https://github.com/mikemajesty/nestjs-microservice-boilerplate-api/blob/c71c775186796aa5590a5cd3e38df66cce459caf/src/utils/test/e2e/containers.ts#L125) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.7.3 | 0 | 1,031 | 179 | 4 |
| `supertest` | 7.3.2 | 0 | 445 | 0 | 0 |
| `@nestjs/testing` | 12.7.3 | 0 | 36 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 15 | 8 | 2 |
| `ioredis` | 6.2.0 | 0 | 1 | 12 | 8 |
| `typeorm` | 1.1.4 | 0 | 2 | 16 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 13 | 0 | 0 |
| `nodemailer` | 10.6.8 | 0 | 1 | 7 | 0 |
| `rxjs` | 7.8.2 | 1 | 6 | 1 | 0 |
| `@nestjs/mongoose` | 12.0.2 | 0 | 5 | 1 | 1 |
| `pino` | 10.4.0 | 0 | 3 | 1 | 3 |
| `axios` | 1.22.0 | 0 | 1 | 3 | 2 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/event-emitter` | 12.0.3 | 0 | 1 | 0 | 0 |
| `i18next` | 27.2.16 | 0 | 1 | 0 | 0 |
| `mongoose` | 9.13.6 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.7.3 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **1,570** | **228** | **20** |

<details>
<summary>Results by rule (101 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 1 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 1 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 1 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`IOREDIS-002`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L155) | 0 | 0 | 1 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 0 | 0 | 3 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 2 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 4 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 2 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 2 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 2 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 1 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 1 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 1 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 1 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 1 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 1 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 1 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 1 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 1 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 1 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 1 | 1 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 41 | 11 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 41 | 11 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 10 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 83 | 12 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 117 | 22 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 125 | 14 | 0 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 1 | 0 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 6 | 2 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 6 | 2 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 8 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 86 | 13 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 86 | 13 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 86 | 13 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 86 | 13 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 86 | 13 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 65 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 10 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 51 | 2 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 2 | 0 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 0 | 0 | 1 |
| [`NEST-MONGOOSE-004`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 0 | 1 | 0 |
| [`NEST-MONGOOSE-006`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/factories/definitions.factory.ts#L18-L23) | 0 | 4 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 56 | 7 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 3 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 7 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 36 | 0 | 0 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 7 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-006`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L63-L74) | 0 | 3 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 4 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 1 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 63 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 228 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 73 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 80 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 7 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 6 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 3 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/platform-fastify`, `@nestjs/schedule` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 101 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/js`, `@faker-js/faker`, `@fastify/compress`, `@fastify/helmet`, `@fastify/swagger`, `@fastify/swagger-ui`, `@mikemajesty/microservice-crud`, `@mikemajesty/mongo-migration`, `@mikemajesty/zod-mock-schema`, `@nestjs/common`, `@nestjs/resilience`, `@nestjs/schematics`, `@opentelemetry/api`, `@opentelemetry/exporter-metrics-otlp-grpc`, `@opentelemetry/exporter-trace-otlp-grpc`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-mongodb`, `@opentelemetry/instrumentation-pg`, `@opentelemetry/instrumentation-redis`, `@opentelemetry/instrumentation-runtime-node`, `@opentelemetry/sdk-node`, `@pulumi/aws`, `@pulumi/awsx`, `@pulumi/docker`, `@pulumi/kubernetes`, `@pulumi/pulumi`, `@pulumi/random`, `@semantic-release/changelog`, `@semantic-release/git`, `@semantic-release/github`, `@semantic-release/npm`, `@swc/cli`, `@swc/core`, `@swc/jest`, `@testcontainers/mongodb`, `@testcontainers/postgresql`, `@testcontainers/redis`, `@types/bcrypt`, `@types/jest`, `@types/js-yaml`, `@types/jsonwebtoken`, `@types/node`, `@types/nodemailer`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@typescript/native`, `@typespec/compiler`, `@typespec/http`, `@typespec/openapi3`, `@typespec/rest`, `@typespec/versioning`, `artillery`, `axios-better-stacktrace`, `axios-safe-curl`, `bcrypt`, `browser-sync`, `canonicalize`, `class-validator`, `colorette`, `concurrently`, `convert-pino-request-to-curl`, `eslint`, `eslint-config-prettier`, `eslint-plugin-jest`, `eslint-plugin-security`, `eslint-plugin-simple-import-sort`, `globals`, `handlebars`, `husky`, `istanbul-badges-readme`, `jest`, `js-yaml`, `jscpd`, `lint-staged`, `mongoose-paginate-v2`, `nestjs-i18n`, `node-cache`, `npm-check-updates`, `oxlint`, `oxlint-tsgolint`, `pg-hstore`, `pino-http`, `pino-loki`, `pino-pretty`, `prettier`, `reflect-metadata`, `semantic-release`, `source-map-support`, `systeminformation`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`, `uuid`, `validator-brasil`, `write-excel-file`, `yaml`, `zod-i18n-map`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mikemajesty/nestjs-microservice-boilerplate-api.git
cd nestjs-microservice-boilerplate-api
git checkout c71c775186796aa5590a5cd3e38df66cce459caf
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
