# AlexanderOI/oi-nestjs-template

The scan reported no problems. 137 of the 895 checks stayed open.

| | |
|---|---|
| Project | [AlexanderOI/oi-nestjs-template](https://github.com/AlexanderOI/oi-nestjs-template) |
| Commit | [`9dd9bac`](https://github.com/AlexanderOI/oi-nestjs-template/tree/9dd9bac7972e8d7660c0549b468f679e5a4b0887) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 185 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 895 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 725 | The code follows the rule |
| Open | 137 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 33 | The rule does not concern this place or the installed version |
| **Total** | **895** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AlexanderOI__oi-nestjs-template.csv](AlexanderOI__oi-nestjs-template.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 79 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 39 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 19 | Another function builds it. |
| **Total** | **137** | |

<details>
<summary>All 137 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [src/platform/queue/utils/redis.ts:13](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/utils/redis.ts#L13) | Cannot verify ioredis#Redis protocol |
| 2 | `IOREDIS-009` | [test/redis.smoke-spec.ts:32](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/test/redis.smoke-spec.ts#L32) | Cannot verify ioredis#Redis protocol |
| 3 | `IOREDIS-009` | [test/redis.smoke-spec.ts:50](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/test/redis.smoke-spec.ts#L50) | Cannot verify ioredis#Redis protocol |
| 4 | `IOREDIS-010` | [src/platform/queue/utils/redis.ts:13](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/utils/redis.ts#L13) | Cannot verify ioredis#Redis sentinels |
| 5 | `IOREDIS-010` | [test/redis.smoke-spec.ts:32](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/test/redis.smoke-spec.ts#L32) | Cannot verify ioredis#Redis sentinels |
| 6 | `IOREDIS-010` | [test/redis.smoke-spec.ts:50](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/test/redis.smoke-spec.ts#L50) | Cannot verify ioredis#Redis sentinels |
| 7 | `IOREDIS-011` | [test/redis.smoke-spec.ts:50](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/test/redis.smoke-spec.ts#L50) | Cannot verify ioredis#Redis name |
| 8 | `IOREDIS-016` | [src/platform/queue/utils/redis.ts:13](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/utils/redis.ts#L13) | Cannot verify ioredis#Redis retryStrategy |
| 9 | `IOREDIS-016` | [test/redis.smoke-spec.ts:32](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/test/redis.smoke-spec.ts#L32) | Cannot verify ioredis#Redis retryStrategy |
| 10 | `IOREDIS-016` | [test/redis.smoke-spec.ts:50](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/test/redis.smoke-spec.ts#L50) | Cannot verify ioredis#Redis retryStrategy |
| 11 | `IOREDIS-017` | [src/platform/queue/utils/redis.ts:13](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/utils/redis.ts#L13) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 12 | `IOREDIS-017` | [test/redis.smoke-spec.ts:32](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/test/redis.smoke-spec.ts#L32) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 13 | `IOREDIS-017` | [test/redis.smoke-spec.ts:50](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/test/redis.smoke-spec.ts#L50) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 14 | `IOREDIS-019` | [src/platform/queue/utils/redis.ts:13](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/utils/redis.ts#L13) | Cannot verify ioredis#Redis himportFieldsets |
| 15 | `IOREDIS-019` | [test/redis.smoke-spec.ts:32](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/test/redis.smoke-spec.ts#L32) | Cannot verify ioredis#Redis himportFieldsets |
| 16 | `IOREDIS-019` | [test/redis.smoke-spec.ts:50](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/test/redis.smoke-spec.ts#L50) | Cannot verify ioredis#Redis himportFieldsets |
| 17 | `NEST-CIRC-002` | [src/platform/queue/queue.module.ts:37](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/queue.module.ts#L37) | Unresolved factory cycle |
| 18 | `NEST-CIRC-003` | [src/platform/queue/queue.module.ts:37](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/queue.module.ts#L37) | Unresolved factory cycle |
| 19 | `NEST-DI-001` | [src/platform/queue/queue.module.ts:39](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/queue.module.ts#L39) | unavailable value ConfigService at src/platform/queue/queue.module.ts:39 |
| 20 | `NEST-DI-001` | [src/platform/queue/worker.provider.ts:11](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/worker.provider.ts#L11) | unavailable value ConfigService at src/platform/queue/worker.provider.ts:11 |
| 21 | `NEST-DI-001` | [src/platform/queue/worker.provider.ts:11](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/worker.provider.ts#L11) | unavailable value ModuleRef at src/platform/queue/worker.provider.ts:11 |
| 22 | `NEST-DI-002` | [src/configure-app.ts:26](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/configure-app.ts#L26) | Unresolved lookup lifetime |
| 23 | `NEST-DI-003` | [src/configure-app.ts:26](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/configure-app.ts#L26) | Unresolved lookup lifetime |
| 24 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:62](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/auth.service.ts#L62) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:66](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/auth.service.ts#L66) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:67](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/auth.service.ts#L67) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:68](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/auth.service.ts#L68) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:69](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/auth.service.ts#L69) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:70](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/auth.service.ts#L70) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/modules/auth/handlers/email-verification.handler.ts:21](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/handlers/email-verification.handler.ts#L21) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [src/modules/auth/handlers/password-reset.handler.ts:20](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/handlers/password-reset.handler.ts#L20) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [src/modules/auth/jwt-auth.provider.ts:34](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/jwt-auth.provider.ts#L34) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [src/modules/auth/stores/drizzle-email-token.store.ts:23](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/stores/drizzle-email-token.store.ts#L23) | Unsupported or implicit key |
| 34 | `NEST-DI-006` | [src/modules/auth/stores/drizzle-email-token.store.ts:24](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/stores/drizzle-email-token.store.ts#L24) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [src/modules/auth/stores/drizzle-refresh-token.store.ts:18](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/stores/drizzle-refresh-token.store.ts#L18) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [src/modules/auth/stores/drizzle-refresh-token.store.ts:19](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/stores/drizzle-refresh-token.store.ts#L19) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [src/modules/auth/stores/no-session.store.ts:12](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/stores/no-session.store.ts#L12) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [src/modules/company/company.repository.ts:32](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/company/company.repository.ts#L32) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [src/modules/company/company.service.ts:47](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/company/company.service.ts#L47) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [src/modules/company/company.service.ts:52](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/company/company.service.ts#L52) | Unsupported or implicit key |
| 41 | `NEST-DI-006` | [src/modules/invitation/invitation.repository.ts:37](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/invitation/invitation.repository.ts#L37) | Unsupported or implicit key |
| 42 | `NEST-DI-006` | [src/modules/invitation/invitation.service.ts:78](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/invitation/invitation.service.ts#L78) | Unsupported or implicit key |
| 43 | `NEST-DI-006` | [src/modules/invitation/invitation.service.ts:83](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/invitation/invitation.service.ts#L83) | Unsupported or implicit key |
| 44 | `NEST-DI-006` | [src/modules/invitation/invitation.service.ts:84](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/invitation/invitation.service.ts#L84) | Unsupported or implicit key |
| 45 | `NEST-DI-006` | [src/modules/invitation/invitation.service.ts:87](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/invitation/invitation.service.ts#L87) | Unsupported or implicit key |
| 46 | `NEST-DI-006` | [src/modules/member/member.repository.ts:56](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/member/member.repository.ts#L56) | Unsupported or implicit key |
| 47 | `NEST-DI-006` | [src/modules/member/member.service.ts:50](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/member/member.service.ts#L50) | Unsupported or implicit key |
| 48 | `NEST-DI-006` | [src/modules/role/role.repository.ts:83](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/role/role.repository.ts#L83) | Unsupported or implicit key |
| 49 | `NEST-DI-006` | [src/modules/role/role.service.ts:49](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/role/role.service.ts#L49) | Unsupported or implicit key |
| 50 | `NEST-DI-006` | [src/modules/user/user.repository.ts:21](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/user/user.repository.ts#L21) | Unsupported or implicit key |
| 51 | `NEST-DI-006` | [src/platform/errors/all-exceptions.filter.ts:23](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/errors/all-exceptions.filter.ts#L23) | Unsupported or implicit key |
| 52 | `NEST-DI-006` | [src/platform/health/database.health.ts:14](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/health/database.health.ts#L14) | Unsupported or implicit key |
| 53 | `NEST-DI-006` | [src/platform/health/database.health.ts:15](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/health/database.health.ts#L15) | Unsupported or implicit key |
| 54 | `NEST-DI-006` | [src/platform/health/health.controller.ts:18](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/health/health.controller.ts#L18) | Unsupported or implicit key |
| 55 | `NEST-DI-006` | [src/platform/health/redis.health.ts:14](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/health/redis.health.ts#L14) | Unsupported or implicit key |
| 56 | `NEST-DI-006` | [src/platform/mail/mail.jobs.ts:14](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/mail/mail.jobs.ts#L14) | Unsupported or implicit key |
| 57 | `NEST-DI-006` | [src/platform/mail/mail.queue.ts:23](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/mail/mail.queue.ts#L23) | Unsupported or implicit key |
| 58 | `NEST-DI-006` | [src/platform/queue/queue.module.ts:39](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/queue.module.ts#L39) | unavailable value ConfigService at src/platform/queue/queue.module.ts:39 |
| 59 | `NEST-DI-006` | [src/platform/queue/worker.provider.ts:11](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/worker.provider.ts#L11) | unavailable value ConfigService at src/platform/queue/worker.provider.ts:11 |
| 60 | `NEST-DI-006` | [src/platform/queue/worker.provider.ts:11](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/worker.provider.ts#L11) | unavailable value ModuleRef at src/platform/queue/worker.provider.ts:11 |
| 61 | `NEST-DI-006` | [src/platform/rate-limit/rate-limit.module.ts:27](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/rate-limit/rate-limit.module.ts#L27) | unavailable value ThrottlerGuard at src/platform/rate-limit/rate-limit.module.ts:27 |
| 62 | `NEST-DI-009` | [src/modules/auth/auth.service.ts:62](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/auth.service.ts#L62) | Unsupported or implicit key |
| 63 | `NEST-DI-009` | [src/modules/auth/stores/drizzle-email-token.store.ts:23](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/stores/drizzle-email-token.store.ts#L23) | Unsupported or implicit key |
| 64 | `NEST-DI-009` | [src/modules/auth/stores/drizzle-refresh-token.store.ts:18](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/stores/drizzle-refresh-token.store.ts#L18) | Unsupported or implicit key |
| 65 | `NEST-DI-009` | [src/modules/company/company.repository.ts:32](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/company/company.repository.ts#L32) | Unsupported or implicit key |
| 66 | `NEST-DI-009` | [src/modules/company/company.service.ts:47](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/company/company.service.ts#L47) | Unsupported or implicit key |
| 67 | `NEST-DI-009` | [src/modules/invitation/invitation.repository.ts:37](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/invitation/invitation.repository.ts#L37) | Unsupported or implicit key |
| 68 | `NEST-DI-009` | [src/modules/invitation/invitation.service.ts:78](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/invitation/invitation.service.ts#L78) | Unsupported or implicit key |
| 69 | `NEST-DI-009` | [src/modules/member/member.repository.ts:56](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/member/member.repository.ts#L56) | Unsupported or implicit key |
| 70 | `NEST-DI-009` | [src/modules/member/member.service.ts:50](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/member/member.service.ts#L50) | Unsupported or implicit key |
| 71 | `NEST-DI-009` | [src/modules/role/role.repository.ts:83](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/role/role.repository.ts#L83) | Unsupported or implicit key |
| 72 | `NEST-DI-009` | [src/modules/role/role.service.ts:49](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/role/role.service.ts#L49) | Unsupported or implicit key |
| 73 | `NEST-DI-009` | [src/modules/user/user.repository.ts:21](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/user/user.repository.ts#L21) | Unsupported or implicit key |
| 74 | `NEST-DI-009` | [src/platform/errors/all-exceptions.filter.ts:23](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/errors/all-exceptions.filter.ts#L23) | Unsupported or implicit key |
| 75 | `NEST-DI-009` | [src/platform/health/database.health.ts:14](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/health/database.health.ts#L14) | Unsupported or implicit key |
| 76 | `NEST-DI-009` | [src/platform/queue/queue.module.ts:39](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/queue.module.ts#L39) | unavailable value ConfigService at src/platform/queue/queue.module.ts:39 |
| 77 | `NEST-DI-009` | [src/platform/queue/worker.provider.ts:11](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/worker.provider.ts#L11) | unavailable value ConfigService at src/platform/queue/worker.provider.ts:11 |
| 78 | `NEST-DI-009` | [src/platform/queue/worker.provider.ts:11](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/worker.provider.ts#L11) | unavailable value ModuleRef at src/platform/queue/worker.provider.ts:11 |
| 79 | `NEST-DI-009` | [src/platform/rate-limit/rate-limit.module.ts:27](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/rate-limit/rate-limit.module.ts#L27) | unavailable value ThrottlerGuard at src/platform/rate-limit/rate-limit.module.ts:27 |
| 80 | `NEST-FILTER-001` | [src/platform/health/health.controller.ts:14](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/health/health.controller.ts#L14) | Unproven argument context |
| 81 | `NEST-GLOBAL-001` | [src/platform/rate-limit/rate-limit.module.ts:26](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/rate-limit/rate-limit.module.ts#L26) | Unresolved shared token |
| 82 | `NEST-GLOBAL-001` | [src/platform/rate-limit/rate-limit.module.ts:27](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/rate-limit/rate-limit.module.ts#L27) | Unresolved shared registration |
| 83 | `NEST-GLOBAL-002` | [src/platform/rate-limit/rate-limit.module.ts:26](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/rate-limit/rate-limit.module.ts#L26) | Unresolved shared token |
| 84 | `NEST-GLOBAL-002` | [src/platform/rate-limit/rate-limit.module.ts:27](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/rate-limit/rate-limit.module.ts#L27) | Unresolved shared registration |
| 85 | `NEST-GLOBAL-003` | [src/platform/rate-limit/rate-limit.module.ts:26](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/rate-limit/rate-limit.module.ts#L26) | Unresolved shared token |
| 86 | `NEST-GLOBAL-003` | [src/platform/rate-limit/rate-limit.module.ts:27](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/rate-limit/rate-limit.module.ts#L27) | Unresolved shared registration |
| 87 | `NEST-HEALTH-006` | [src/platform/health/database.health.ts:36](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/health/database.health.ts#L36) | Cannot verify @nestjs/terminus#HealthIndicatorService.check status |
| 88 | `NEST-HEALTH-006` | [src/platform/health/redis.health.ts:35](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/health/redis.health.ts#L35) | Cannot verify @nestjs/terminus#HealthIndicatorService.check status |
| 89 | `NEST-MOD-001` | [src/app.module.ts:22](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/app.module.ts#L22) | Unresolved import marker |
| 90 | `NEST-MOD-001` | [src/app.module.ts:23](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/app.module.ts#L23) | Unresolved import marker |
| 91 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:25](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/auth.module.ts#L25) | Unresolved import marker |
| 92 | `NEST-MOD-001` | [src/modules/authorization/access-control.module.ts:6](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/authorization/access-control.module.ts#L6) | Unresolved import marker |
| 93 | `NEST-MOD-001` | [src/platform/health/health.module.ts:22](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/health/health.module.ts#L22) | Unresolved import marker |
| 94 | `NEST-MOD-001` | [src/platform/mail/mail.module.ts:20](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/mail/mail.module.ts#L20) | Unresolved import marker |
| 95 | `NEST-MOD-001` | [src/platform/mail/mail.module.ts:33](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/mail/mail.module.ts#L33) | Unresolved import marker |
| 96 | `NEST-MOD-001` | [src/platform/queue/queue.module.ts:30](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/queue.module.ts#L30) | Unresolved import marker |
| 97 | `NEST-MOD-001` | [src/platform/rate-limit/rate-limit.module.ts:10](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/rate-limit/rate-limit.module.ts#L10) | Unresolved import marker |
| 98 | `NEST-MOD-002` | [src/app.module.ts:22](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/app.module.ts#L22) | Unresolved import marker |
| 99 | `NEST-MOD-002` | [src/app.module.ts:23](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/app.module.ts#L23) | Unresolved import marker |
| 100 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:25](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/auth.module.ts#L25) | Unresolved import marker |
| 101 | `NEST-MOD-002` | [src/modules/authorization/access-control.module.ts:6](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/authorization/access-control.module.ts#L6) | Unresolved import marker |
| 102 | `NEST-MOD-002` | [src/platform/health/health.module.ts:22](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/health/health.module.ts#L22) | Unresolved import marker |
| 103 | `NEST-MOD-002` | [src/platform/mail/mail.module.ts:20](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/mail/mail.module.ts#L20) | Unresolved import marker |
| 104 | `NEST-MOD-002` | [src/platform/mail/mail.module.ts:33](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/mail/mail.module.ts#L33) | Unresolved import marker |
| 105 | `NEST-MOD-002` | [src/platform/queue/queue.module.ts:30](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/queue.module.ts#L30) | Unresolved import marker |
| 106 | `NEST-MOD-002` | [src/platform/rate-limit/rate-limit.module.ts:10](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/rate-limit/rate-limit.module.ts#L10) | Unresolved import marker |
| 107 | `NEST-MOD-003` | [src/app.module.ts:22](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/app.module.ts#L22) | Unresolved import marker |
| 108 | `NEST-MOD-003` | [src/app.module.ts:23](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/app.module.ts#L23) | Unresolved import marker |
| 109 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:25](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/auth.module.ts#L25) | Unresolved import marker |
| 110 | `NEST-MOD-003` | [src/modules/authorization/access-control.module.ts:6](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/authorization/access-control.module.ts#L6) | Unresolved import marker |
| 111 | `NEST-MOD-003` | [src/platform/health/health.module.ts:22](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/health/health.module.ts#L22) | Unresolved import marker |
| 112 | `NEST-MOD-003` | [src/platform/mail/mail.module.ts:20](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/mail/mail.module.ts#L20) | Unresolved import marker |
| 113 | `NEST-MOD-003` | [src/platform/mail/mail.module.ts:33](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/mail/mail.module.ts#L33) | Unresolved import marker |
| 114 | `NEST-MOD-003` | [src/platform/queue/queue.module.ts:30](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/queue.module.ts#L30) | Unresolved import marker |
| 115 | `NEST-MOD-003` | [src/platform/rate-limit/rate-limit.module.ts:10](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/rate-limit/rate-limit.module.ts#L10) | Unresolved import marker |
| 116 | `NEST-MOD-004` | [src/app.module.ts:22](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/app.module.ts#L22) | Unresolved collection entry |
| 117 | `NEST-MOD-004` | [src/app.module.ts:23](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/app.module.ts#L23) | Unresolved collection entry |
| 118 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:25](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/auth.module.ts#L25) | Unresolved collection entry |
| 119 | `NEST-MOD-004` | [src/modules/authorization/access-control.module.ts:6](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/authorization/access-control.module.ts#L6) | Unresolved collection entry |
| 120 | `NEST-MOD-004` | [src/platform/health/health.module.ts:22](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/health/health.module.ts#L22) | Unresolved collection entry |
| 121 | `NEST-MOD-004` | [src/platform/mail/mail.module.ts:20](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/mail/mail.module.ts#L20) | Unresolved collection entry |
| 122 | `NEST-MOD-004` | [src/platform/mail/mail.module.ts:33](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/mail/mail.module.ts#L33) | Unresolved collection entry |
| 123 | `NEST-MOD-004` | [src/platform/queue/queue.module.ts:30](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/queue.module.ts#L30) | Unresolved collection entry |
| 124 | `NEST-MOD-004` | [src/platform/rate-limit/rate-limit.module.ts:10](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/rate-limit/rate-limit.module.ts#L10) | Unresolved collection entry |
| 125 | `NEST-MOD-005` | [src/app.module.ts:22](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/app.module.ts#L22) | Unresolved collection entry |
| 126 | `NEST-MOD-005` | [src/app.module.ts:23](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/app.module.ts#L23) | Unresolved collection entry |
| 127 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:25](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/auth/auth.module.ts#L25) | Unresolved collection entry |
| 128 | `NEST-MOD-005` | [src/modules/authorization/access-control.module.ts:6](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/modules/authorization/access-control.module.ts#L6) | Unresolved collection entry |
| 129 | `NEST-MOD-005` | [src/platform/health/health.module.ts:22](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/health/health.module.ts#L22) | Unresolved collection entry |
| 130 | `NEST-MOD-005` | [src/platform/mail/mail.module.ts:20](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/mail/mail.module.ts#L20) | Unresolved collection entry |
| 131 | `NEST-MOD-005` | [src/platform/mail/mail.module.ts:33](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/mail/mail.module.ts#L33) | Unresolved collection entry |
| 132 | `NEST-MOD-005` | [src/platform/queue/queue.module.ts:30](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/queue/queue.module.ts#L30) | Unresolved collection entry |
| 133 | `NEST-MOD-005` | [src/platform/rate-limit/rate-limit.module.ts:10](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/rate-limit/rate-limit.module.ts#L10) | Unresolved collection entry |
| 134 | `NEST-MOD-006` | [src/platform/rate-limit/rate-limit.module.ts:26](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/rate-limit/rate-limit.module.ts#L26) | Unresolved collection entry |
| 135 | `NEST-PRV-001` | [src/platform/rate-limit/rate-limit.module.ts:26](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/rate-limit/rate-limit.module.ts#L26) | Unresolved registration token |
| 136 | `NEST-PRV-001` | [src/platform/rate-limit/rate-limit.module.ts:27](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/platform/rate-limit/rate-limit.module.ts#L27) | Unresolved registration strategy |
| 137 | `NEST-VALIDATE-002` | [src/app.module.ts:39](https://github.com/AlexanderOI/oi-nestjs-template/blob/9dd9bac7972e8d7660c0549b468f679e5a4b0887/src/app.module.ts#L39) | Unresolved argument of @nestjs/common#ValidationPipe |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 314 | 119 | 0 |
| `supertest` | 7.3.2 | 0 | 356 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 28 | 0 | 0 |
| `ioredis` | 6.1.1 | 0 | 1 | 16 | 2 |
| `drizzle-orm` | 1.0.0-rc.6 | 0 | 0 | 0 | 15 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `@nestjs/config` | 12.1.1 | 0 | 11 | 0 | 1 |
| `@nestjs/testing` | 12.6.3 | 0 | 7 | 0 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 6 | 0 | 0 |
| `@nestjs/terminus` | 12.2.0 | 0 | 0 | 2 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 1 |
| `bullmq` | 6.7.13 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.0 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **725** | **137** | **33** |

<details>
<summary>Results by rule (66 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 10 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 0 | 0 | 1 |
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
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 3 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 3 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 2 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 1 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 3 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 3 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 3 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 1 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 4 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 4 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 3 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 7 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 3 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 43 | 38 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 63 | 18 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 2 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 2 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 2 | 0 |
| [`NEST-HEALTH-006`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-indicator-session.ts#L32-L40) | 0 | 0 | 2 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 28 | 9 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 28 | 9 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 28 | 9 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 28 | 9 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 28 | 9 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 35 | 1 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 7 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 10 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 7 | 2 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 3 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 2 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 7 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 13 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 13 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 51 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 171 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 52 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 82 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.6 (rules cover 0.x), `helmet` 8.3.0 (rules cover 9.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `pg`, `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@electric-sql/pglite`, `@nestjs/authentication`, `@nestjs/authorization`, `@nestjs/common`, `@nestjs/drizzle`, `@nestjs/mail`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/node`, `@types/pg`, `@types/supertest`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `drizzle-kit`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `source-map-support`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AlexanderOI/oi-nestjs-template.git
cd oi-nestjs-template
git checkout 9dd9bac7972e8d7660c0549b468f679e5a4b0887
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
