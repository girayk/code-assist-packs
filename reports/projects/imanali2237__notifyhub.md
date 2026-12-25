# imanali2237/notifyhub

The scan reported no problems. 153 of the 1,062 checks stayed open.

| | |
|---|---|
| Project | [imanali2237/notifyhub](https://github.com/imanali2237/notifyhub) |
| Commit | [`b50add3`](https://github.com/imanali2237/notifyhub/tree/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 254 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,062 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 881 | The code follows the rule |
| Open | 153 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 28 | The rule does not concern this place or the installed version |
| **Total** | **1,062** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [imanali2237__notifyhub.csv](imanali2237__notifyhub.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 65 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 53 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 34 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **153** | |

<details>
<summary>All 153 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-007` | [examples/demo-shop/server/app.mjs:64](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/examples/demo-shop/server/app.mjs#L64) | A condition decides whether express#default runs |
| 2 | `IOREDIS-009` | [src/redis/redis.module.ts:25](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/redis/redis.module.ts#L25) | Cannot verify ioredis#Redis protocol |
| 3 | `IOREDIS-010` | [src/redis/redis.module.ts:25](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/redis/redis.module.ts#L25) | Cannot verify ioredis#Redis sentinels |
| 4 | `IOREDIS-011` | [src/redis/redis.module.ts:25](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/redis/redis.module.ts#L25) | Cannot verify ioredis#Redis name |
| 5 | `IOREDIS-016` | [src/redis/redis.module.ts:25](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/redis/redis.module.ts#L25) | Cannot verify ioredis#Redis retryStrategy |
| 6 | `IOREDIS-017` | [src/redis/redis.module.ts:25](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/redis/redis.module.ts#L25) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 7 | `IOREDIS-019` | [src/redis/redis.module.ts:25](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/redis/redis.module.ts#L25) | Cannot verify ioredis#Redis himportFieldsets |
| 8 | `NEST-CIRC-002` | [src/redis/redis.module.ts:20](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/redis/redis.module.ts#L20) | Unresolved factory cycle |
| 9 | `NEST-CIRC-002` | [src/redis/redis.module.ts:20](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/redis/redis.module.ts#L20) | Unresolved factory cycle |
| 10 | `NEST-CIRC-003` | [src/redis/redis.module.ts:20](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/redis/redis.module.ts#L20) | Unresolved factory cycle |
| 11 | `NEST-CIRC-003` | [src/redis/redis.module.ts:20](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/redis/redis.module.ts#L20) | Unresolved factory cycle |
| 12 | `NEST-DI-001` | [src/providers/providers.module.ts:24](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/providers/providers.module.ts#L24) | unavailable value ConfigService at src/providers/providers.module.ts:24 |
| 13 | `NEST-DI-001` | [src/providers/providers.module.ts:24](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/providers/providers.module.ts#L24) | unavailable value ConfigService at src/providers/providers.module.ts:24 |
| 14 | `NEST-DI-001` | [src/redis/redis.module.ts:22](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/redis/redis.module.ts#L22) | unavailable value ConfigService at src/redis/redis.module.ts:22 |
| 15 | `NEST-DI-001` | [src/redis/redis.module.ts:22](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/redis/redis.module.ts#L22) | unavailable value ConfigService at src/redis/redis.module.ts:22 |
| 16 | `NEST-DI-002` | [src/main.ts:16](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/main.ts#L16) | Unresolved lookup lifetime |
| 17 | `NEST-DI-003` | [src/main.ts:16](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/main.ts#L16) | Unresolved lookup lifetime |
| 18 | `NEST-DI-006` | [src/api-keys/api-keys.service.ts:25](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/api-keys/api-keys.service.ts#L25) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/auth/auth.service.ts:54](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/auth/auth.service.ts#L54) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/auth/sessions.service.ts:27](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/auth/sessions.service.ts#L27) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/database/prisma.service.ts:20](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/database/prisma.service.ts#L20) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/events/events.service.ts:46](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/events/events.service.ts#L46) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [src/health/health.controller.ts:31](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/health/health.controller.ts#L31) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [src/health/health.controller.ts:33](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/health/health.controller.ts#L33) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/inbox/inbox-token.service.ts:34](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox-token.service.ts#L34) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/inbox/inbox-token.service.ts:35](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox-token.service.ts#L35) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/inbox/inbox-tokens.controller.ts:39](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox-tokens.controller.ts#L39) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/inbox/inbox.service.ts:21](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox.service.ts#L21) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/inbox/inbox.service.ts:21](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox.service.ts#L21) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/notifications/notifications.service.ts:22](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/notifications/notifications.service.ts#L22) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [src/notifications/notifications.service.ts:22](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/notifications/notifications.service.ts#L22) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [src/otp/otp.service.ts:27](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/otp/otp.service.ts#L27) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [src/providers/providers.module.ts:24](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/providers/providers.module.ts#L24) | unavailable value ConfigService at src/providers/providers.module.ts:24 |
| 34 | `NEST-DI-006` | [src/providers/providers.module.ts:24](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/providers/providers.module.ts#L24) | unavailable value ConfigService at src/providers/providers.module.ts:24 |
| 35 | `NEST-DI-006` | [src/queues/notification-queue.service.ts:31](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/notification-queue.service.ts#L31) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [src/queues/notification-queue.service.ts:31](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/notification-queue.service.ts#L31) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [src/queues/notification-queue.service.ts:32](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/notification-queue.service.ts#L32) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [src/queues/notification-queue.service.ts:32](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/notification-queue.service.ts#L32) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [src/rate-limit/rate-limit.guard.ts:40](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/rate-limit/rate-limit.guard.ts#L40) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [src/rate-limit/rate-limit.guard.ts:42](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/rate-limit/rate-limit.guard.ts#L42) | Unsupported or implicit key |
| 41 | `NEST-DI-006` | [src/redis/redis.module.ts:22](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/redis/redis.module.ts#L22) | unavailable value ConfigService at src/redis/redis.module.ts:22 |
| 42 | `NEST-DI-006` | [src/redis/redis.module.ts:22](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/redis/redis.module.ts#L22) | unavailable value ConfigService at src/redis/redis.module.ts:22 |
| 43 | `NEST-DI-006` | [src/worker/processors/channel.processor.ts:42](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/worker/processors/channel.processor.ts#L42) | Unsupported or implicit key |
| 44 | `NEST-DI-006` | [src/worker/processors/channel.processor.ts:42](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/worker/processors/channel.processor.ts#L42) | Unsupported or implicit key |
| 45 | `NEST-DI-009` | [src/health/health.controller.ts:31](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/health/health.controller.ts#L31) | Unsupported or implicit key |
| 46 | `NEST-DI-009` | [src/inbox/inbox.service.ts:21](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox.service.ts#L21) | Unsupported or implicit key |
| 47 | `NEST-DI-009` | [src/inbox/inbox.service.ts:21](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox.service.ts#L21) | Unsupported or implicit key |
| 48 | `NEST-DI-009` | [src/notifications/notifications.service.ts:22](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/notifications/notifications.service.ts#L22) | Unsupported or implicit key |
| 49 | `NEST-DI-009` | [src/notifications/notifications.service.ts:22](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/notifications/notifications.service.ts#L22) | Unsupported or implicit key |
| 50 | `NEST-DI-009` | [src/providers/providers.module.ts:24](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/providers/providers.module.ts#L24) | unavailable value ConfigService at src/providers/providers.module.ts:24 |
| 51 | `NEST-DI-009` | [src/providers/providers.module.ts:24](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/providers/providers.module.ts#L24) | unavailable value ConfigService at src/providers/providers.module.ts:24 |
| 52 | `NEST-DI-009` | [src/redis/redis.module.ts:22](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/redis/redis.module.ts#L22) | unavailable value ConfigService at src/redis/redis.module.ts:22 |
| 53 | `NEST-DI-009` | [src/redis/redis.module.ts:22](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/redis/redis.module.ts#L22) | unavailable value ConfigService at src/redis/redis.module.ts:22 |
| 54 | `NEST-JWT-001` | [src/auth/sessions.service.ts:40](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/auth/sessions.service.ts#L40) | Unresolved payload or options |
| 55 | `NEST-JWT-001` | [src/inbox/inbox-token.service.spec.ts:33](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox-token.service.spec.ts#L33) | Unresolved payload or options |
| 56 | `NEST-JWT-001` | [src/inbox/inbox-token.service.spec.ts:73](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox-token.service.spec.ts#L73) | Unresolved payload or options |
| 57 | `NEST-JWT-001` | [src/inbox/inbox-token.service.ts:53](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox-token.service.ts#L53) | Unresolved payload or options |
| 58 | `NEST-JWT-001` | [test/auth-sessions.e2e-spec.ts:186](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/test/auth-sessions.e2e-spec.ts#L186) | Unresolved payload or options |
| 59 | `NEST-JWT-006` | [src/inbox/inbox-api.module.ts:22](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox-api.module.ts#L22) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 60 | `NEST-MOD-001` | [src/auth/auth.module.ts:19](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/auth/auth.module.ts#L19) | Unresolved import marker |
| 61 | `NEST-MOD-001` | [src/config/app-config.module.ts:10](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/config/app-config.module.ts#L10) | Unresolved import marker |
| 62 | `NEST-MOD-001` | [src/config/app-config.module.ts:10](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/config/app-config.module.ts#L10) | Unresolved import marker |
| 63 | `NEST-MOD-001` | [src/database/mongo.module.ts:9](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/database/mongo.module.ts#L9) | Unresolved import marker |
| 64 | `NEST-MOD-001` | [src/database/mongo.module.ts:9](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/database/mongo.module.ts#L9) | Unresolved import marker |
| 65 | `NEST-MOD-001` | [src/inbox/inbox-api.module.ts:22](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox-api.module.ts#L22) | Unresolved import marker |
| 66 | `NEST-MOD-001` | [src/inbox/inbox.module.ts:16](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox.module.ts#L16) | Unresolved import marker |
| 67 | `NEST-MOD-001` | [src/inbox/inbox.module.ts:16](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox.module.ts#L16) | Unresolved import marker |
| 68 | `NEST-MOD-001` | [src/notifications/notifications.module.ts:15](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/notifications/notifications.module.ts#L15) | Unresolved import marker |
| 69 | `NEST-MOD-001` | [src/notifications/notifications.module.ts:15](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/notifications/notifications.module.ts#L15) | Unresolved import marker |
| 70 | `NEST-MOD-001` | [src/queues/queues.module.ts:21](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L21) | Unresolved import marker |
| 71 | `NEST-MOD-001` | [src/queues/queues.module.ts:21](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L21) | Unresolved import marker |
| 72 | `NEST-MOD-001` | [src/queues/queues.module.ts:27](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L27) | Unresolved import marker |
| 73 | `NEST-MOD-001` | [src/queues/queues.module.ts:27](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L27) | Unresolved import marker |
| 74 | `NEST-MOD-002` | [src/auth/auth.module.ts:19](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/auth/auth.module.ts#L19) | Unresolved import marker |
| 75 | `NEST-MOD-002` | [src/config/app-config.module.ts:10](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/config/app-config.module.ts#L10) | Unresolved import marker |
| 76 | `NEST-MOD-002` | [src/config/app-config.module.ts:10](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/config/app-config.module.ts#L10) | Unresolved import marker |
| 77 | `NEST-MOD-002` | [src/database/mongo.module.ts:9](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/database/mongo.module.ts#L9) | Unresolved import marker |
| 78 | `NEST-MOD-002` | [src/database/mongo.module.ts:9](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/database/mongo.module.ts#L9) | Unresolved import marker |
| 79 | `NEST-MOD-002` | [src/inbox/inbox-api.module.ts:22](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox-api.module.ts#L22) | Unresolved import marker |
| 80 | `NEST-MOD-002` | [src/inbox/inbox.module.ts:16](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox.module.ts#L16) | Unresolved import marker |
| 81 | `NEST-MOD-002` | [src/inbox/inbox.module.ts:16](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox.module.ts#L16) | Unresolved import marker |
| 82 | `NEST-MOD-002` | [src/notifications/notifications.module.ts:15](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/notifications/notifications.module.ts#L15) | Unresolved import marker |
| 83 | `NEST-MOD-002` | [src/notifications/notifications.module.ts:15](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/notifications/notifications.module.ts#L15) | Unresolved import marker |
| 84 | `NEST-MOD-002` | [src/queues/queues.module.ts:21](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L21) | Unresolved import marker |
| 85 | `NEST-MOD-002` | [src/queues/queues.module.ts:21](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L21) | Unresolved import marker |
| 86 | `NEST-MOD-002` | [src/queues/queues.module.ts:27](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L27) | Unresolved import marker |
| 87 | `NEST-MOD-002` | [src/queues/queues.module.ts:27](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L27) | Unresolved import marker |
| 88 | `NEST-MOD-003` | [src/auth/auth.module.ts:19](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/auth/auth.module.ts#L19) | Unresolved import marker |
| 89 | `NEST-MOD-003` | [src/config/app-config.module.ts:10](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/config/app-config.module.ts#L10) | Unresolved import marker |
| 90 | `NEST-MOD-003` | [src/config/app-config.module.ts:10](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/config/app-config.module.ts#L10) | Unresolved import marker |
| 91 | `NEST-MOD-003` | [src/database/mongo.module.ts:9](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/database/mongo.module.ts#L9) | Unresolved import marker |
| 92 | `NEST-MOD-003` | [src/database/mongo.module.ts:9](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/database/mongo.module.ts#L9) | Unresolved import marker |
| 93 | `NEST-MOD-003` | [src/inbox/inbox-api.module.ts:22](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox-api.module.ts#L22) | Unresolved import marker |
| 94 | `NEST-MOD-003` | [src/inbox/inbox.module.ts:16](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox.module.ts#L16) | Unresolved import marker |
| 95 | `NEST-MOD-003` | [src/inbox/inbox.module.ts:16](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox.module.ts#L16) | Unresolved import marker |
| 96 | `NEST-MOD-003` | [src/notifications/notifications.module.ts:15](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/notifications/notifications.module.ts#L15) | Unresolved import marker |
| 97 | `NEST-MOD-003` | [src/notifications/notifications.module.ts:15](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/notifications/notifications.module.ts#L15) | Unresolved import marker |
| 98 | `NEST-MOD-003` | [src/queues/queues.module.ts:21](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L21) | Unresolved import marker |
| 99 | `NEST-MOD-003` | [src/queues/queues.module.ts:21](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L21) | Unresolved import marker |
| 100 | `NEST-MOD-003` | [src/queues/queues.module.ts:27](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L27) | Unresolved import marker |
| 101 | `NEST-MOD-003` | [src/queues/queues.module.ts:27](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L27) | Unresolved import marker |
| 102 | `NEST-MOD-004` | [src/auth/auth.module.ts:19](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/auth/auth.module.ts#L19) | Unresolved collection entry |
| 103 | `NEST-MOD-004` | [src/config/app-config.module.ts:10](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/config/app-config.module.ts#L10) | Unresolved collection entry |
| 104 | `NEST-MOD-004` | [src/config/app-config.module.ts:10](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/config/app-config.module.ts#L10) | Unresolved collection entry |
| 105 | `NEST-MOD-004` | [src/database/mongo.module.ts:9](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/database/mongo.module.ts#L9) | Unresolved collection entry |
| 106 | `NEST-MOD-004` | [src/database/mongo.module.ts:9](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/database/mongo.module.ts#L9) | Unresolved collection entry |
| 107 | `NEST-MOD-004` | [src/inbox/inbox-api.module.ts:22](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox-api.module.ts#L22) | Unresolved collection entry |
| 108 | `NEST-MOD-004` | [src/inbox/inbox.module.ts:16](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox.module.ts#L16) | Unresolved collection entry |
| 109 | `NEST-MOD-004` | [src/inbox/inbox.module.ts:16](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox.module.ts#L16) | Unresolved collection entry |
| 110 | `NEST-MOD-004` | [src/notifications/notifications.module.ts:15](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/notifications/notifications.module.ts#L15) | Unresolved collection entry |
| 111 | `NEST-MOD-004` | [src/notifications/notifications.module.ts:15](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/notifications/notifications.module.ts#L15) | Unresolved collection entry |
| 112 | `NEST-MOD-004` | [src/queues/queues.module.ts:21](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L21) | Unresolved collection entry |
| 113 | `NEST-MOD-004` | [src/queues/queues.module.ts:21](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L21) | Unresolved collection entry |
| 114 | `NEST-MOD-004` | [src/queues/queues.module.ts:27](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L27) | Unresolved collection entry |
| 115 | `NEST-MOD-004` | [src/queues/queues.module.ts:27](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L27) | Unresolved collection entry |
| 116 | `NEST-MOD-005` | [src/auth/auth.module.ts:19](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/auth/auth.module.ts#L19) | Unresolved collection entry |
| 117 | `NEST-MOD-005` | [src/config/app-config.module.ts:10](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/config/app-config.module.ts#L10) | Unresolved collection entry |
| 118 | `NEST-MOD-005` | [src/config/app-config.module.ts:10](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/config/app-config.module.ts#L10) | Unresolved collection entry |
| 119 | `NEST-MOD-005` | [src/database/mongo.module.ts:9](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/database/mongo.module.ts#L9) | Unresolved collection entry |
| 120 | `NEST-MOD-005` | [src/database/mongo.module.ts:9](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/database/mongo.module.ts#L9) | Unresolved collection entry |
| 121 | `NEST-MOD-005` | [src/inbox/inbox-api.module.ts:22](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox-api.module.ts#L22) | Unresolved collection entry |
| 122 | `NEST-MOD-005` | [src/inbox/inbox.module.ts:16](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox.module.ts#L16) | Unresolved collection entry |
| 123 | `NEST-MOD-005` | [src/inbox/inbox.module.ts:16](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox.module.ts#L16) | Unresolved collection entry |
| 124 | `NEST-MOD-005` | [src/notifications/notifications.module.ts:15](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/notifications/notifications.module.ts#L15) | Unresolved collection entry |
| 125 | `NEST-MOD-005` | [src/notifications/notifications.module.ts:15](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/notifications/notifications.module.ts#L15) | Unresolved collection entry |
| 126 | `NEST-MOD-005` | [src/queues/queues.module.ts:21](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L21) | Unresolved collection entry |
| 127 | `NEST-MOD-005` | [src/queues/queues.module.ts:21](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L21) | Unresolved collection entry |
| 128 | `NEST-MOD-005` | [src/queues/queues.module.ts:27](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L27) | Unresolved collection entry |
| 129 | `NEST-MOD-005` | [src/queues/queues.module.ts:27](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L27) | Unresolved collection entry |
| 130 | `NEST-MOD-008` | [src/auth/auth.module.ts:34](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/auth/auth.module.ts#L34) | Unresolved collection entry |
| 131 | `NEST-MOD-008` | [src/queues/queues.module.ts:38](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L38) | Unresolved collection entry |
| 132 | `NEST-MOD-008` | [src/queues/queues.module.ts:38](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L38) | Unresolved collection entry |
| 133 | `NEST-MOD-009` | [src/auth/auth.module.ts:34](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/auth/auth.module.ts#L34) | Unresolved local export token |
| 134 | `NEST-MOD-009` | [src/queues/queues.module.ts:38](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L38) | Unresolved local export token |
| 135 | `NEST-MOD-009` | [src/queues/queues.module.ts:38](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L38) | Unresolved local export token |
| 136 | `NEST-MONGOOSE-002` | [src/inbox/inbox.service.ts:21](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox.service.ts#L21) | Unresolved token in InjectModel |
| 137 | `NEST-MONGOOSE-002` | [src/notifications/notifications.service.ts:22](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/notifications/notifications.service.ts#L22) | Unresolved token in InjectModel |
| 138 | `NEST-MONGOOSE-005` | [src/inbox/inbox.service.ts:21](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/inbox/inbox.service.ts#L21) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 139 | `NEST-MONGOOSE-005` | [src/notifications/notifications.service.ts:22](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/notifications/notifications.service.ts#L22) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 140 | `NEST-PIPE-002` | [src/main.ts:19](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/main.ts#L19) | Unresolved callable member transform |
| 141 | `NEST-QUEUE-001` | [src/worker/processors/email.processor.ts:9](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/worker/processors/email.processor.ts#L9) | Unresolved participant shape |
| 142 | `NEST-QUEUE-001` | [src/worker/processors/in-app.processor.ts:9](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/worker/processors/in-app.processor.ts#L9) | Unresolved participant shape |
| 143 | `NEST-QUEUE-005` | [src/queues/queues.module.ts:27](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/queues/queues.module.ts#L27) | Unresolved argument of @nestjs/bullmq#BullModule.registerQueueAsync |
| 144 | `NEST-REFLECTOR-002` | [src/rate-limit/rate-limit.guard.ts:48](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/rate-limit/rate-limit.guard.ts#L48) | Unresolved argument of @nestjs/core#Reflector |
| 145 | `NODEMAILER-003` | [src/providers/email/smtp-transport.factory.ts:26](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/providers/email/smtp-transport.factory.ts#L26) | Cannot verify nodemailer#default.createTransport SES.ses |
| 146 | `NODEMAILER-004` | [src/providers/email/smtp-transport.factory.ts:26](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/providers/email/smtp-transport.factory.ts#L26) | Cannot verify nodemailer#default.createTransport SES.sesClient |
| 147 | `NODEMAILER-007` | [src/providers/email/smtp-transport.factory.ts:26](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/providers/email/smtp-transport.factory.ts#L26) | Cannot verify nodemailer#default.createTransport pool |
| 148 | `NODEMAILER-008` | [src/providers/email/smtp-transport.factory.ts:26](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/providers/email/smtp-transport.factory.ts#L26) | Cannot verify nodemailer#default.createTransport sendmail, streamTransport, jsonTransport, SES |
| 149 | `NODEMAILER-009` | [src/providers/email/smtp-transport.factory.ts:26](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/providers/email/smtp-transport.factory.ts#L26) | Cannot verify nodemailer#default.createTransport secure |
| 150 | `NODEMAILER-010` | [src/providers/email/smtp-transport.factory.ts:26](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/src/providers/email/smtp-transport.factory.ts#L26) | Cannot verify nodemailer#default.createTransport tls |
| 151 | `REACT-013` | [packages/react/src/react/hooks.ts:21](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/packages/react/src/react/hooks.ts#L21) | Unresolved argument of react#useSyncExternalStore |
| 152 | `REACT-013` | [packages/react/src/react/hooks.ts:45](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/packages/react/src/react/hooks.ts#L45) | Unresolved argument of react#useSyncExternalStore |
| 153 | `REACT-014` | [packages/react/src/react/hooks.ts:21](https://github.com/imanali2237/notifyhub/blob/b50add3d847ecfc735fc4e15d4eec8c28f9aa02c/packages/react/src/react/hooks.ts#L21) | Unresolved argument of react#useSyncExternalStore |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 360 | 124 | 0 |
| `supertest` | 7.3.2 | 0 | 191 | 0 | 0 |
| `@testing-library/user-event` | 14.6.14 | 0 | 129 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 67 | 0 | 4 |
| `react` | 19.3.1 | 0 | 45 | 3 | 0 |
| `zod` | 4.6.7 | 0 | 24 | 0 | 0 |
| `ioredis` | 6.1.1 | 0 | 11 | 6 | 3 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 15 | 0 | 3 |
| `@nestjs/jwt` | 12.0.5 | 0 | 11 | 6 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `express` | 5.3.0 | 0 | 9 | 1 | 1 |
| `@nestjs/mongoose` | 12.0.2 | 0 | 5 | 4 | 0 |
| `nodemailer` | 10.6.4 | 0 | 1 | 6 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 1 | 3 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 4 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 0 | 1 |
| `react-dom` | 19.3.1 | 0 | 3 | 0 | 0 |
| `@nestjs/websockets` | 12.6.3 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 1 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 1 |
| `@prisma/client` | 7.10.1 | 0 | 0 | 0 | 0 |
| `bullmq` | 6.7.13 | 0 | 0 | 0 | 0 |
| `mongoose` | 9.13.2 | 0 | 0 | 0 | 0 |
| `react-router` | 8.5.3 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `socket.io` | 4.8.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **881** | **153** | **28** |

<details>
<summary>Results by rule (121 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 2 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 5 | 0 | 0 |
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
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 7 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 1 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 1 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 1 | 1 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 2 | 2 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 2 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 9 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 4 | 4 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 46 | 27 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 64 | 9 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 14 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 5 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 8 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 1 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 31 | 14 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 31 | 14 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 31 | 14 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 31 | 14 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 31 | 14 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 28 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 9 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 20 | 3 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 3 | 0 |
| [`NEST-MONGOOSE-001`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87) | 0 | 2 | 0 | 0 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 0 | 2 | 0 |
| [`NEST-MONGOOSE-004`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 0 | 2 | 0 |
| [`NEST-MONGOOSE-006`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/factories/definitions.factory.ts#L18-L23) | 0 | 2 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 4 | 0 | 0 |
| [`NEST-QUEUE-001`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.explorer.ts#L112-L113) | 0 | 0 | 2 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 0 | 1 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 4 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 2 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 23 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 16 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 103 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 32 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 40 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 4 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 4 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 4 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 13 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 41 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 4 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 25 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 14 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 11 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 14 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 15 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 14 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 1 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 10 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 10 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 15 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 3 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 3 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 13 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@prisma/client`, `bullmq`, `mongoose`, `react-router`, `rxjs`, `socket.io`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@bull-board/api`, `@bull-board/express`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@prisma/adapter-pg`, `@socket.io/redis-adapter`, `@socket.io/redis-emitter`, `@tailwindcss/vite`, `@testing-library/jest-dom`, `@types/express`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@vitest/coverage-v8`, `argon2`, `class-transformer`, `class-validator`, `concurrently`, `dotenv`, `handlebars`, `jsdom`, `oxlint`, `oxlint-tsgolint`, `prettier`, `prisma`, `reflect-metadata`, `socket.io-client`, `source-map-support`, `tsup`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/imanali2237/notifyhub.git
cd notifyhub
git checkout b50add3d847ecfc735fc4e15d4eec8c28f9aa02c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
