# thedackss/auth.zar.mx

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [thedackss/auth.zar.mx](https://github.com/thedackss/auth.zar.mx) |
| Commit | [`d9c2351`](https://github.com/thedackss/auth.zar.mx/tree/d9c2351c3a879a63721a8c7c29858bcfdce3944c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 184 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 632 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 548 | The code follows the rule |
| Open | 53 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 30 | The rule does not concern this place or the installed version |
| **Total** | **632** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [thedackss__auth.zar.mx.csv](thedackss__auth.zar.mx.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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

- [src/common/interceptors/transform.interceptor.ts:8](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/common/interceptors/transform.interceptor.ts#L8)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 23 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 10 | Another function builds it. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **53** | |

<details>
<summary>All 53 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-005` | [src/email/email.service.ts:14](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/email/email.service.ts#L14) | Cannot verify bullmq#Queue debounce |
| 2 | `BULLMQ-006` | [src/email/email.service.ts:14](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/email/email.service.ts#L14) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 3 | `BULLMQ-007` | [src/email/email.service.ts:14](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/email/email.service.ts#L14) | Cannot verify bullmq#Queue priority |
| 4 | `BULLMQ-008` | [src/email/email.service.ts:14](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/email/email.service.ts#L14) | Cannot verify bullmq#Queue repeat |
| 5 | `BULLMQ-016` | [src/email/email.service.ts:14](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/email/email.service.ts#L14) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 6 | `BULLMQ-017` | [src/email/email.service.ts:14](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/email/email.service.ts#L14) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 7 | `IOREDIS-009` | [src/redis/redis.service.ts:18](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/redis/redis.service.ts#L18) | Cannot verify ioredis#default protocol |
| 8 | `IOREDIS-010` | [src/redis/redis.service.ts:18](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/redis/redis.service.ts#L18) | Cannot verify ioredis#default sentinels |
| 9 | `IOREDIS-016` | [src/redis/redis.service.ts:18](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/redis/redis.service.ts#L18) | Cannot verify ioredis#default retryStrategy |
| 10 | `IOREDIS-017` | [src/redis/redis.service.ts:18](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/redis/redis.service.ts#L18) | Cannot verify ioredis#default maxRetriesPerRequest |
| 11 | `IOREDIS-019` | [src/redis/redis.service.ts:18](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/redis/redis.service.ts#L18) | Cannot verify ioredis#default himportFieldsets |
| 12 | `JWT-002` | [src/auth/token.service.ts:26](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/auth/token.service.ts#L26) | Unresolved argument of jsonwebtoken#default.sign |
| 13 | `JWT-003` | [src/auth/token.service.ts:46](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/auth/token.service.ts#L46) | Unresolved argument of jsonwebtoken#default.verify |
| 14 | `NEST-DI-002` | [src/main.ts:54](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/main.ts#L54) | Unresolved lookup lifetime |
| 15 | `NEST-DI-003` | [src/main.ts:54](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/main.ts#L54) | Unresolved lookup lifetime |
| 16 | `NEST-DI-006` | [src/email/email.service.ts:10](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/email/email.service.ts#L10) | Unsupported or implicit key |
| 17 | `NEST-GLOBAL-001` | [src/app.module.ts:85](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L85) | Unresolved shared registration |
| 18 | `NEST-GLOBAL-002` | [src/app.module.ts:85](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L85) | Unresolved shared registration |
| 19 | `NEST-GLOBAL-003` | [src/app.module.ts:85](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L85) | Unresolved shared registration |
| 20 | `NEST-INT-002` | [src/main.ts:78](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/main.ts#L78) | Unresolved callable member intercept |
| 21 | `NEST-MOD-001` | [src/app.module.ts:48](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L48) | Unresolved import marker |
| 22 | `NEST-MOD-001` | [src/app.module.ts:49](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L49) | Unresolved import marker |
| 23 | `NEST-MOD-001` | [src/app.module.ts:50](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L50) | Unresolved import marker |
| 24 | `NEST-MOD-001` | [src/app.module.ts:54](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L54) | Unresolved import marker |
| 25 | `NEST-MOD-001` | [src/email/email.module.ts:10](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/email/email.module.ts#L10) | Unresolved import marker |
| 26 | `NEST-MOD-002` | [src/app.module.ts:48](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L48) | Unresolved import marker |
| 27 | `NEST-MOD-002` | [src/app.module.ts:49](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L49) | Unresolved import marker |
| 28 | `NEST-MOD-002` | [src/app.module.ts:50](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L50) | Unresolved import marker |
| 29 | `NEST-MOD-002` | [src/app.module.ts:54](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L54) | Unresolved import marker |
| 30 | `NEST-MOD-002` | [src/email/email.module.ts:10](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/email/email.module.ts#L10) | Unresolved import marker |
| 31 | `NEST-MOD-003` | [src/app.module.ts:48](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L48) | Unresolved import marker |
| 32 | `NEST-MOD-003` | [src/app.module.ts:49](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L49) | Unresolved import marker |
| 33 | `NEST-MOD-003` | [src/app.module.ts:50](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L50) | Unresolved import marker |
| 34 | `NEST-MOD-003` | [src/app.module.ts:54](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L54) | Unresolved import marker |
| 35 | `NEST-MOD-003` | [src/email/email.module.ts:10](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/email/email.module.ts#L10) | Unresolved import marker |
| 36 | `NEST-MOD-004` | [src/app.module.ts:48](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L48) | Unresolved collection entry |
| 37 | `NEST-MOD-004` | [src/app.module.ts:49](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L49) | Unresolved collection entry |
| 38 | `NEST-MOD-004` | [src/app.module.ts:50](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L50) | Unresolved collection entry |
| 39 | `NEST-MOD-004` | [src/app.module.ts:54](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L54) | Unresolved collection entry |
| 40 | `NEST-MOD-004` | [src/email/email.module.ts:10](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/email/email.module.ts#L10) | Unresolved collection entry |
| 41 | `NEST-MOD-005` | [src/app.module.ts:48](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L48) | Unresolved collection entry |
| 42 | `NEST-MOD-005` | [src/app.module.ts:49](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L49) | Unresolved collection entry |
| 43 | `NEST-MOD-005` | [src/app.module.ts:50](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L50) | Unresolved collection entry |
| 44 | `NEST-MOD-005` | [src/app.module.ts:54](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L54) | Unresolved collection entry |
| 45 | `NEST-MOD-005` | [src/email/email.module.ts:10](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/email/email.module.ts#L10) | Unresolved collection entry |
| 46 | `NEST-PIPE-002` | [src/main.ts:70](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/main.ts#L70) | Unresolved callable member transform |
| 47 | `NEST-REFLECTOR-001` | [src/auth/guards/permissions.guard.ts:18](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/auth/guards/permissions.guard.ts#L18) | Unresolved argument of @nestjs/core#Reflector |
| 48 | `NEST-STATIC-002` | [src/app.module.ts:39](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/app.module.ts#L39) | A condition decides whether @nestjs/serve-static#ServeStaticModule.forRoot runs |
| 49 | `NEST-TEST-001` | [src/email/email.processor.spec.ts:42](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/email/email.processor.spec.ts#L42) | Unresolved lookup lifetime |
| 50 | `NEST-TEST-001` | [src/email/email.processor.spec.ts:42](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/email/email.processor.spec.ts#L42) | Unresolved lookup lifetime |
| 51 | `RESEND-004` | [src/email/email.processor.ts:13](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/src/email/email.processor.ts#L13) | Unresolved argument of resend#Resend |
| 52 | `TQ-ROUTER-004` | [panel/src/main.tsx:11](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/panel/src/main.tsx#L11) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 53 | `TQ-ROUTER-005` | [panel/src/main.tsx:29](https://github.com/thedackss/auth.zar.mx/blob/d9c2351c3a879a63721a8c7c29858bcfdce3944c/panel/src/main.tsx#L29) | Cannot verify @tanstack/react-router#RouterProvider router |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 396 | 34 | 6 |
| `react` | 19.3.1 | 0 | 52 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 30 | 0 | 0 |
| `@tanstack/react-router` | 1.170.46 | 0 | 25 | 2 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 12 | 2 | 2 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `ioredis` | 6.1.0 | 0 | 0 | 5 | 6 |
| `zod` | 4.6.7 | 0 | 11 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 7 | 0 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 5 | 0 | 1 |
| `bullmq` | 6.7.10 | 0 | 0 | 6 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 3 | 2 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 3 | 0 | 0 |
| `resend` | 6.41.0 | 0 | 2 | 1 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 0 | 1 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 1 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **548** | **53** | **30** |

<details>
<summary>Results by rule (112 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 1 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 1 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 1 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 0 | 0 | 2 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 3 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 1 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 1 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 1 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 1 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 10 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 71 | 1 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 72 | 0 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 3 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 3 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 3 | 1 | 0 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 1 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 37 | 5 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 37 | 5 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 37 | 5 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 37 | 5 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 37 | 5 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 26 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 10 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 13 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 4 | 0 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 3 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 15 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 15 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 16 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 29 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 1 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 20 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 7 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `cookie-parser`, `pino`, `supertest`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 42 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@bull-board/api`, `@bull-board/express`, `@fontsource-variable/jetbrains-mono`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@prisma/adapter-pg`, `@tailwindcss/vite`, `@tanstack/router-plugin`, `@types/cookie-parser`, `@types/express`, `@types/jest`, `@types/jsonwebtoken`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@usebruno/cli`, `bcryptjs`, `class-transformer`, `class-validator`, `class-variance-authority`, `clsx`, `concurrently`, `dotenv`, `jest`, `lucide-react`, `nestjs-pino`, `pino-http`, `pino-pretty`, `prisma`, `radix-ui`, `reflect-metadata`, `source-map-support`, `tailwind-merge`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/thedackss/auth.zar.mx.git
cd auth.zar.mx
git checkout d9c2351c3a879a63721a8c7c29858bcfdce3944c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
