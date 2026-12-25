# Jeffreyjacob/trustcart_api

The scan reported no problems. 64 of the 229 checks stayed open.

| | |
|---|---|
| Project | [Jeffreyjacob/trustcart_api](https://github.com/Jeffreyjacob/trustcart_api) |
| Commit | [`6e6cdae`](https://github.com/Jeffreyjacob/trustcart_api/tree/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 80 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 229 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 156 | The code follows the rule |
| Open | 64 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **229** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Jeffreyjacob__trustcart_api.csv](Jeffreyjacob__trustcart_api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 28 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 12 | Another function builds it. |
| **Total** | **64** | |

<details>
<summary>All 64 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-005` | [src/modules/mails/outbox.service.ts:33](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/mails/outbox.service.ts#L33) | Cannot verify bullmq#Queue debounce |
| 2 | `BULLMQ-006` | [src/modules/mails/outbox.service.ts:33](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/mails/outbox.service.ts#L33) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 3 | `BULLMQ-007` | [src/modules/mails/outbox.service.ts:33](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/mails/outbox.service.ts#L33) | Cannot verify bullmq#Queue priority |
| 4 | `BULLMQ-008` | [src/modules/mails/outbox.service.ts:33](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/mails/outbox.service.ts#L33) | Cannot verify bullmq#Queue repeat |
| 5 | `BULLMQ-016` | [src/modules/mails/outbox.service.ts:33](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/mails/outbox.service.ts#L33) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 6 | `BULLMQ-017` | [src/modules/mails/outbox.service.ts:33](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/mails/outbox.service.ts#L33) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 7 | `IOREDIS-009` | [src/infra/redis/redis.module.ts:13](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/infra/redis/redis.module.ts#L13) | Cannot verify ioredis#Redis protocol |
| 8 | `IOREDIS-010` | [src/infra/redis/redis.module.ts:13](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/infra/redis/redis.module.ts#L13) | Cannot verify ioredis#Redis sentinels |
| 9 | `IOREDIS-011` | [src/infra/redis/redis.module.ts:13](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/infra/redis/redis.module.ts#L13) | Cannot verify ioredis#Redis name |
| 10 | `IOREDIS-016` | [src/infra/redis/redis.module.ts:13](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/infra/redis/redis.module.ts#L13) | Cannot verify ioredis#Redis retryStrategy |
| 11 | `IOREDIS-017` | [src/infra/redis/redis.module.ts:13](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/infra/redis/redis.module.ts#L13) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 12 | `IOREDIS-019` | [src/infra/redis/redis.module.ts:13](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/infra/redis/redis.module.ts#L13) | Cannot verify ioredis#Redis himportFieldsets |
| 13 | `NEST-CIRC-002` | [src/infra/redis/redis.module.ts:9](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/infra/redis/redis.module.ts#L9) | Unresolved factory cycle |
| 14 | `NEST-CIRC-003` | [src/infra/redis/redis.module.ts:9](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/infra/redis/redis.module.ts#L9) | Unresolved factory cycle |
| 15 | `NEST-CONFIG-004` | [src/app.module.ts:18](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L18) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 16 | `NEST-CONFIG-005` | [src/app.module.ts:18](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L18) | Unresolved condition argument of @nestjs/config#ConfigModule.forRoot |
| 17 | `NEST-DI-001` | [src/infra/redis/redis.module.ts:11](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/infra/redis/redis.module.ts#L11) | unavailable value ConfigService at src/infra/redis/redis.module.ts:11 |
| 18 | `NEST-DI-002` | [src/main.ts:11](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/main.ts#L11) | Unresolved lookup lifetime |
| 19 | `NEST-DI-003` | [src/main.ts:11](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/main.ts#L11) | Unresolved lookup lifetime |
| 20 | `NEST-DI-006` | [src/infra/database/prisma.service.ts:11](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/infra/database/prisma.service.ts#L11) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/infra/redis/redis.module.ts:11](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/infra/redis/redis.module.ts#L11) | unavailable value ConfigService at src/infra/redis/redis.module.ts:11 |
| 22 | `NEST-DI-006` | [src/modules/authentication/auth.service.ts:36](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/authentication/auth.service.ts#L36) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [src/modules/authentication/auth.token.service.ts:21](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/authentication/auth.token.service.ts#L21) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [src/modules/authentication/auth.token.service.ts:22](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/authentication/auth.token.service.ts#L22) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/modules/mails/mail.service.ts:17](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/mails/mail.service.ts#L17) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/modules/mails/outbox.service.ts:12](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/mails/outbox.service.ts#L12) | Unsupported or implicit key |
| 27 | `NEST-DI-009` | [src/infra/redis/redis.module.ts:11](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/infra/redis/redis.module.ts#L11) | unavailable value ConfigService at src/infra/redis/redis.module.ts:11 |
| 28 | `NEST-GLOBAL-001` | [src/app.module.ts:28](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L28) | Unresolved shared registration |
| 29 | `NEST-GLOBAL-002` | [src/app.module.ts:28](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L28) | Unresolved shared registration |
| 30 | `NEST-GLOBAL-003` | [src/app.module.ts:28](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L28) | Unresolved shared registration |
| 31 | `NEST-MOD-001` | [src/app.module.ts:18](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L18) | Unresolved import marker |
| 32 | `NEST-MOD-001` | [src/app.module.ts:19](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L19) | Unresolved import marker |
| 33 | `NEST-MOD-001` | [src/app.module.ts:24](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L24) | Unresolved import marker |
| 34 | `NEST-MOD-001` | [src/infra/queue/queue.module.ts:8](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/infra/queue/queue.module.ts#L8) | Unresolved import marker |
| 35 | `NEST-MOD-001` | [src/modules/authentication/auth.module.ts:14](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/authentication/auth.module.ts#L14) | Unresolved import marker |
| 36 | `NEST-MOD-001` | [src/modules/mails/mail.module.ts:10](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/mails/mail.module.ts#L10) | Unresolved import marker |
| 37 | `NEST-MOD-002` | [src/app.module.ts:18](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L18) | Unresolved import marker |
| 38 | `NEST-MOD-002` | [src/app.module.ts:19](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L19) | Unresolved import marker |
| 39 | `NEST-MOD-002` | [src/app.module.ts:24](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L24) | Unresolved import marker |
| 40 | `NEST-MOD-002` | [src/infra/queue/queue.module.ts:8](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/infra/queue/queue.module.ts#L8) | Unresolved import marker |
| 41 | `NEST-MOD-002` | [src/modules/authentication/auth.module.ts:14](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/authentication/auth.module.ts#L14) | Unresolved import marker |
| 42 | `NEST-MOD-002` | [src/modules/mails/mail.module.ts:10](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/mails/mail.module.ts#L10) | Unresolved import marker |
| 43 | `NEST-MOD-003` | [src/app.module.ts:18](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L18) | Unresolved import marker |
| 44 | `NEST-MOD-003` | [src/app.module.ts:19](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L19) | Unresolved import marker |
| 45 | `NEST-MOD-003` | [src/app.module.ts:24](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L24) | Unresolved import marker |
| 46 | `NEST-MOD-003` | [src/infra/queue/queue.module.ts:8](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/infra/queue/queue.module.ts#L8) | Unresolved import marker |
| 47 | `NEST-MOD-003` | [src/modules/authentication/auth.module.ts:14](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/authentication/auth.module.ts#L14) | Unresolved import marker |
| 48 | `NEST-MOD-003` | [src/modules/mails/mail.module.ts:10](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/mails/mail.module.ts#L10) | Unresolved import marker |
| 49 | `NEST-MOD-004` | [src/app.module.ts:18](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L18) | Unresolved collection entry |
| 50 | `NEST-MOD-004` | [src/app.module.ts:19](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L19) | Unresolved collection entry |
| 51 | `NEST-MOD-004` | [src/app.module.ts:24](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L24) | Unresolved collection entry |
| 52 | `NEST-MOD-004` | [src/infra/queue/queue.module.ts:8](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/infra/queue/queue.module.ts#L8) | Unresolved collection entry |
| 53 | `NEST-MOD-004` | [src/modules/authentication/auth.module.ts:14](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/authentication/auth.module.ts#L14) | Unresolved collection entry |
| 54 | `NEST-MOD-004` | [src/modules/mails/mail.module.ts:10](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/mails/mail.module.ts#L10) | Unresolved collection entry |
| 55 | `NEST-MOD-005` | [src/app.module.ts:18](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L18) | Unresolved collection entry |
| 56 | `NEST-MOD-005` | [src/app.module.ts:19](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L19) | Unresolved collection entry |
| 57 | `NEST-MOD-005` | [src/app.module.ts:24](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L24) | Unresolved collection entry |
| 58 | `NEST-MOD-005` | [src/infra/queue/queue.module.ts:8](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/infra/queue/queue.module.ts#L8) | Unresolved collection entry |
| 59 | `NEST-MOD-005` | [src/modules/authentication/auth.module.ts:14](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/authentication/auth.module.ts#L14) | Unresolved collection entry |
| 60 | `NEST-MOD-005` | [src/modules/mails/mail.module.ts:10](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/modules/mails/mail.module.ts#L10) | Unresolved collection entry |
| 61 | `NEST-PIPE-002` | [src/main.ts:21](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/main.ts#L21) | Unproven argument context |
| 62 | `NEST-PRV-001` | [src/app.module.ts:28](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.module.ts#L28) | Unresolved registration strategy |
| 63 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 64 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/Jeffreyjacob/trustcart_api/blob/6e6cdaee06a13c25b6f4c9db56633651a1c75fdb/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.7.2 | 0 | 112 | 48 | 0 |
| `helmet` | 9.0.0 | 0 | 9 | 0 | 5 |
| `@nestjs/throttler` | 6.8.0 | 0 | 12 | 0 | 0 |
| `ioredis` | 6.2.0 | 0 | 1 | 6 | 0 |
| `nodemailer` | 10.6.10 | 0 | 4 | 0 | 3 |
| `supertest` | 7.3.2 | 0 | 7 | 0 | 0 |
| `bullmq` | 6.7.15 | 0 | 0 | 6 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 4 | 0 | 1 |
| `@nestjs/testing` | 12.7.2 | 0 | 2 | 2 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 3 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 1 | 2 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **156** | **64** | **9** |

<details>
<summary>Results by rule (77 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 1 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 1 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 1 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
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
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 1 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 1 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 3 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 1 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 16 | 7 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 22 | 1 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 6 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 2 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 9 | 6 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 9 | 6 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 9 | 6 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 9 | 6 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 9 | 6 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 11 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 3 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 1 | 1 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 6 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 6 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/passport`, `@nestjs/schedule`, `@prisma/client`, `cookie-parser`, `passport`, `pg`, `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/mau`, `@nestjs/observe`, `@nestjs/platform-express`, `@nestjs/schematics`, `@prisma/adapter-pg`, `@types/cookie-parser`, `@types/express`, `@types/node`, `@types/nodemailer`, `@types/passport-jwt`, `@types/pg`, `@types/supertest`, `@vitest/coverage-v8`, `argon2`, `class-transformer`, `class-validator`, `oxlint`, `oxlint-tsgolint`, `passport-jwt`, `prettier`, `prisma`, `reflect-metadata`, `source-map-support`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Jeffreyjacob/trustcart_api.git
cd trustcart_api
git checkout 6e6cdaee06a13c25b6f4c9db56633651a1c75fdb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
