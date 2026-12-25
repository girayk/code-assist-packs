# WORD-MATE/wordmate-backend

The scan reported no problems. 165 of the 3,123 checks stayed open.

| | |
|---|---|
| Project | [WORD-MATE/wordmate-backend](https://github.com/WORD-MATE/wordmate-backend) |
| Commit | [`8eca142`](https://github.com/WORD-MATE/wordmate-backend/tree/8eca14213560e7954f45985a3ec8375793311b49) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 454 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,123 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2,748 | The code follows the rule |
| Open | 165 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 210 | The rule does not concern this place or the installed version |
| **Total** | **3,123** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [WORD-MATE__wordmate-backend.csv](WORD-MATE__wordmate-backend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 80 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 61 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 24 | Another function builds it. |
| **Total** | **165** | |

<details>
<summary>All 165 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [src/infra/valkey/valkey.module.ts:19](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/valkey/valkey.module.ts#L19) | Cannot verify ioredis#Redis protocol |
| 2 | `IOREDIS-009` | [src/load-users.ts:80](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/load-users.ts#L80) | A condition decides whether ioredis#Redis runs |
| 3 | `IOREDIS-009` | [src/ranking-rebuild.ts:15](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/ranking-rebuild.ts#L15) | Cannot verify ioredis#Redis protocol |
| 4 | `IOREDIS-010` | [src/infra/valkey/valkey.module.ts:19](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/valkey/valkey.module.ts#L19) | Cannot verify ioredis#Redis sentinels |
| 5 | `IOREDIS-010` | [src/load-users.ts:80](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/load-users.ts#L80) | A condition decides whether ioredis#Redis runs |
| 6 | `IOREDIS-010` | [src/ranking-rebuild.ts:15](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/ranking-rebuild.ts#L15) | Cannot verify ioredis#Redis sentinels |
| 7 | `IOREDIS-011` | [src/infra/valkey/valkey.module.ts:19](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/valkey/valkey.module.ts#L19) | Cannot verify ioredis#Redis name |
| 8 | `IOREDIS-011` | [src/load-users.ts:80](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/load-users.ts#L80) | A condition decides whether ioredis#Redis runs |
| 9 | `IOREDIS-016` | [src/infra/valkey/valkey.module.ts:19](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/valkey/valkey.module.ts#L19) | Cannot verify ioredis#Redis retryStrategy |
| 10 | `IOREDIS-016` | [src/load-users.ts:80](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/load-users.ts#L80) | A condition decides whether ioredis#Redis runs |
| 11 | `IOREDIS-016` | [src/ranking-rebuild.ts:15](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/ranking-rebuild.ts#L15) | Cannot verify ioredis#Redis retryStrategy |
| 12 | `IOREDIS-017` | [src/infra/valkey/valkey.module.ts:19](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/valkey/valkey.module.ts#L19) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 13 | `IOREDIS-017` | [src/load-users.ts:80](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/load-users.ts#L80) | A condition decides whether ioredis#Redis runs |
| 14 | `IOREDIS-017` | [src/ranking-rebuild.ts:15](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/ranking-rebuild.ts#L15) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 15 | `IOREDIS-019` | [src/infra/valkey/valkey.module.ts:19](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/valkey/valkey.module.ts#L19) | Cannot verify ioredis#Redis himportFieldsets |
| 16 | `IOREDIS-019` | [src/load-users.ts:80](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/load-users.ts#L80) | A condition decides whether ioredis#Redis runs |
| 17 | `IOREDIS-019` | [src/ranking-rebuild.ts:15](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/ranking-rebuild.ts#L15) | Cannot verify ioredis#Redis himportFieldsets |
| 18 | `MYSQL2-002` | [src/infra/db/db.module.ts:20](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/db/db.module.ts#L20) | Cannot verify mysql2/promise#createPool ssl |
| 19 | `MYSQL2-003` | [src/infra/db/db.module.ts:20](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/db/db.module.ts#L20) | Cannot verify mysql2/promise#createPool maxPreparedStatements |
| 20 | `MYSQL2-003` | [src/load-users.ts:54](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/load-users.ts#L54) | Cannot verify mysql2/promise#createPool maxPreparedStatements |
| 21 | `MYSQL2-003` | [src/migrate.ts:10](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/migrate.ts#L10) | Cannot verify mysql2/promise#createConnection maxPreparedStatements |
| 22 | `MYSQL2-003` | [src/ranking-rebuild.ts:14](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/ranking-rebuild.ts#L14) | Cannot verify mysql2/promise#createPool maxPreparedStatements |
| 23 | `MYSQL2-003` | [src/seed-morning.ts:37](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/seed-morning.ts#L37) | Cannot verify mysql2/promise#createPool maxPreparedStatements |
| 24 | `MYSQL2-003` | [src/seed.ts:40](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/seed.ts#L40) | Cannot verify mysql2/promise#createPool maxPreparedStatements |
| 25 | `MYSQL2-003` | [test/support/infra.ts:26](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/test/support/infra.ts#L26) | Cannot verify mysql2/promise#createConnection maxPreparedStatements |
| 26 | `MYSQL2-003` | [test/users.test.ts:12](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/test/users.test.ts#L12) | Cannot verify mysql2/promise#createPool maxPreparedStatements |
| 27 | `NEST-CIRC-002` | [src/infra/db/db.module.ts:16](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/db/db.module.ts#L16) | Unresolved factory cycle |
| 28 | `NEST-CIRC-002` | [src/infra/valkey/valkey.module.ts:14](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/valkey/valkey.module.ts#L14) | Unresolved factory cycle |
| 29 | `NEST-CIRC-002` | [src/modules/support/support.module.ts:19](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/support/support.module.ts#L19) | Unresolved factory cycle |
| 30 | `NEST-CIRC-003` | [src/infra/db/db.module.ts:16](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/db/db.module.ts#L16) | Unresolved factory cycle |
| 31 | `NEST-CIRC-003` | [src/infra/valkey/valkey.module.ts:14](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/valkey/valkey.module.ts#L14) | Unresolved factory cycle |
| 32 | `NEST-CIRC-003` | [src/modules/support/support.module.ts:19](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/support/support.module.ts#L19) | Unresolved factory cycle |
| 33 | `NEST-DI-001` | [src/infra/db/db.module.ts:18](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/db/db.module.ts#L18) | unavailable value ConfigService at src/infra/db/db.module.ts:18 |
| 34 | `NEST-DI-001` | [src/infra/valkey/valkey.module.ts:16](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/valkey/valkey.module.ts#L16) | unavailable value ConfigService at src/infra/valkey/valkey.module.ts:16 |
| 35 | `NEST-DI-001` | [src/modules/support/inquiry-image.storage.ts:12](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/support/inquiry-image.storage.ts#L12) | unavailable value ConfigService at src/modules/support/inquiry-image.storage.ts:12 |
| 36 | `NEST-DI-006` | [src/common/auth/access-token.service.ts:28](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/auth/access-token.service.ts#L28) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [src/common/auth/auth.guard.ts:17](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/auth/auth.guard.ts#L17) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [src/common/auth/authentication.guard.ts:15](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/auth/authentication.guard.ts#L15) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [src/common/client/client.guard.ts:27](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/client/client.guard.ts#L27) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [src/common/idempotency/idempotency.interceptor.ts:33](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/idempotency/idempotency.interceptor.ts#L33) | Unsupported or implicit key |
| 41 | `NEST-DI-006` | [src/infra/db/db.module.ts:18](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/db/db.module.ts#L18) | unavailable value ConfigService at src/infra/db/db.module.ts:18 |
| 42 | `NEST-DI-006` | [src/infra/valkey/valkey.module.ts:16](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/valkey/valkey.module.ts#L16) | unavailable value ConfigService at src/infra/valkey/valkey.module.ts:16 |
| 43 | `NEST-DI-006` | [src/modules/admin/admin-jobs.service.ts:36](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/admin/admin-jobs.service.ts#L36) | Unsupported or implicit key |
| 44 | `NEST-DI-006` | [src/modules/admin/admin-seasons.service.ts:50](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/admin/admin-seasons.service.ts#L50) | Unsupported or implicit key |
| 45 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:39](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/auth/auth.service.ts#L39) | Unsupported or implicit key |
| 46 | `NEST-DI-006` | [src/modules/auth/datagsm/datagsm.client.ts:91](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/auth/datagsm/datagsm.client.ts#L91) | Unsupported or implicit key |
| 47 | `NEST-DI-006` | [src/modules/battles/battle.queue.ts:29](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/battles/battle.queue.ts#L29) | Unsupported or implicit key |
| 48 | `NEST-DI-006` | [src/modules/battles/rooms.service.ts:107](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/battles/rooms.service.ts#L107) | Unsupported or implicit key |
| 49 | `NEST-DI-006` | [src/modules/challenges/challenge.processor.ts:19](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/challenges/challenge.processor.ts#L19) | Unsupported or implicit key |
| 50 | `NEST-DI-006` | [src/modules/datagsm-sync/datagsm-sync.processor.ts:16](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/datagsm-sync/datagsm-sync.processor.ts#L16) | Unsupported or implicit key |
| 51 | `NEST-DI-006` | [src/modules/maintenance/maintenance.processor.ts:25](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/maintenance/maintenance.processor.ts#L25) | Unsupported or implicit key |
| 52 | `NEST-DI-006` | [src/modules/metrics/metrics.service.ts:35](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/metrics/metrics.service.ts#L35) | Unsupported or implicit key |
| 53 | `NEST-DI-006` | [src/modules/packs/packs.service.ts:96](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/packs/packs.service.ts#L96) | Unsupported or implicit key |
| 54 | `NEST-DI-006` | [src/modules/push/apns.sender.ts:19](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/push/apns.sender.ts#L19) | Unsupported or implicit key |
| 55 | `NEST-DI-006` | [src/modules/push/fcm.sender.ts:19](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/push/fcm.sender.ts#L19) | Unsupported or implicit key |
| 56 | `NEST-DI-006` | [src/modules/push/push.service.ts:26](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/push/push.service.ts#L26) | Unsupported or implicit key |
| 57 | `NEST-DI-006` | [src/modules/push/webpush.sender.ts:24](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/push/webpush.sender.ts#L24) | Unsupported or implicit key |
| 58 | `NEST-DI-006` | [src/modules/ranking/ranking.processor.ts:18](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/ranking/ranking.processor.ts#L18) | Unsupported or implicit key |
| 59 | `NEST-DI-006` | [src/modules/scheduled-notifications/scheduled-notifications.processor.ts:25](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/scheduled-notifications/scheduled-notifications.processor.ts#L25) | Unsupported or implicit key |
| 60 | `NEST-DI-006` | [src/modules/support/inquiry-image.storage.ts:12](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/support/inquiry-image.storage.ts#L12) | unavailable value ConfigService at src/modules/support/inquiry-image.storage.ts:12 |
| 61 | `NEST-DI-006` | [src/modules/support/inquiry-image.storage.ts:24](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/support/inquiry-image.storage.ts#L24) | Unsupported or implicit key |
| 62 | `NEST-DI-006` | [src/modules/suspicious/suspicious.processor.ts:18](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/suspicious/suspicious.processor.ts#L18) | Unsupported or implicit key |
| 63 | `NEST-DI-006` | [src/modules/users/onboarding.guard.ts:28](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/users/onboarding.guard.ts#L28) | Unsupported or implicit key |
| 64 | `NEST-DI-009` | [src/common/auth/auth.guard.ts:17](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/auth/auth.guard.ts#L17) | Unsupported or implicit key |
| 65 | `NEST-DI-009` | [src/common/auth/authentication.guard.ts:15](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/auth/authentication.guard.ts#L15) | Unsupported or implicit key |
| 66 | `NEST-DI-009` | [src/common/client/client.guard.ts:27](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/client/client.guard.ts#L27) | Unsupported or implicit key |
| 67 | `NEST-DI-009` | [src/common/idempotency/idempotency.interceptor.ts:33](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/idempotency/idempotency.interceptor.ts#L33) | Unsupported or implicit key |
| 68 | `NEST-DI-009` | [src/infra/db/db.module.ts:18](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/db/db.module.ts#L18) | unavailable value ConfigService at src/infra/db/db.module.ts:18 |
| 69 | `NEST-DI-009` | [src/infra/valkey/valkey.module.ts:16](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/valkey/valkey.module.ts#L16) | unavailable value ConfigService at src/infra/valkey/valkey.module.ts:16 |
| 70 | `NEST-DI-009` | [src/modules/admin/admin-seasons.service.ts:50](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/admin/admin-seasons.service.ts#L50) | Unsupported or implicit key |
| 71 | `NEST-DI-009` | [src/modules/battles/battle.queue.ts:29](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/battles/battle.queue.ts#L29) | Unsupported or implicit key |
| 72 | `NEST-DI-009` | [src/modules/challenges/challenge.processor.ts:19](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/challenges/challenge.processor.ts#L19) | Unsupported or implicit key |
| 73 | `NEST-DI-009` | [src/modules/datagsm-sync/datagsm-sync.processor.ts:16](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/datagsm-sync/datagsm-sync.processor.ts#L16) | Unsupported or implicit key |
| 74 | `NEST-DI-009` | [src/modules/maintenance/maintenance.processor.ts:25](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/maintenance/maintenance.processor.ts#L25) | Unsupported or implicit key |
| 75 | `NEST-DI-009` | [src/modules/push/push.service.ts:26](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/push/push.service.ts#L26) | Unsupported or implicit key |
| 76 | `NEST-DI-009` | [src/modules/ranking/ranking.processor.ts:18](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/ranking/ranking.processor.ts#L18) | Unsupported or implicit key |
| 77 | `NEST-DI-009` | [src/modules/scheduled-notifications/scheduled-notifications.processor.ts:25](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/scheduled-notifications/scheduled-notifications.processor.ts#L25) | Unsupported or implicit key |
| 78 | `NEST-DI-009` | [src/modules/support/inquiry-image.storage.ts:12](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/support/inquiry-image.storage.ts#L12) | unavailable value ConfigService at src/modules/support/inquiry-image.storage.ts:12 |
| 79 | `NEST-DI-009` | [src/modules/suspicious/suspicious.processor.ts:18](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/suspicious/suspicious.processor.ts#L18) | Unsupported or implicit key |
| 80 | `NEST-DI-009` | [src/modules/users/onboarding.guard.ts:28](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/users/onboarding.guard.ts#L28) | Unsupported or implicit key |
| 81 | `NEST-GLOBAL-001` | [src/common/common.module.ts:34](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/common.module.ts#L34) | Unresolved shared registration |
| 82 | `NEST-GLOBAL-002` | [src/common/common.module.ts:34](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/common.module.ts#L34) | Unresolved shared registration |
| 83 | `NEST-GLOBAL-003` | [src/common/common.module.ts:34](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/common.module.ts#L34) | Unresolved shared registration |
| 84 | `NEST-MOD-001` | [src/app.module.ts:43](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/app.module.ts#L43) | Unresolved import marker |
| 85 | `NEST-MOD-001` | [src/common/common.module.ts:20](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/common.module.ts#L20) | Unresolved import marker |
| 86 | `NEST-MOD-001` | [src/infra/queue/queue.module.ts:9](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/queue/queue.module.ts#L9) | Unresolved import marker |
| 87 | `NEST-MOD-001` | [src/modules/battles/battles.module.ts:25](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/battles/battles.module.ts#L25) | Unresolved import marker |
| 88 | `NEST-MOD-001` | [src/modules/challenges/challenges.module.ts:12](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/challenges/challenges.module.ts#L12) | Unresolved import marker |
| 89 | `NEST-MOD-001` | [src/modules/datagsm-sync/datagsm-sync.module.ts:9](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/datagsm-sync/datagsm-sync.module.ts#L9) | Unresolved import marker |
| 90 | `NEST-MOD-001` | [src/modules/jobs/job-registry.ts:45](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/jobs/job-registry.ts#L45) | Unresolved import marker |
| 91 | `NEST-MOD-001` | [src/modules/maintenance/maintenance.module.ts:8](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/maintenance/maintenance.module.ts#L8) | Unresolved import marker |
| 92 | `NEST-MOD-001` | [src/modules/push/push.module.ts:10](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/push/push.module.ts#L10) | Unresolved import marker |
| 93 | `NEST-MOD-001` | [src/modules/ranking/ranking.module.ts:10](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/ranking/ranking.module.ts#L10) | Unresolved import marker |
| 94 | `NEST-MOD-001` | [src/modules/scheduled-notifications/scheduled-notifications.module.ts:11](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/scheduled-notifications/scheduled-notifications.module.ts#L11) | Unresolved import marker |
| 95 | `NEST-MOD-001` | [src/modules/suspicious/suspicious.module.ts:7](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/suspicious/suspicious.module.ts#L7) | Unresolved import marker |
| 96 | `NEST-MOD-002` | [src/app.module.ts:43](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/app.module.ts#L43) | Unresolved import marker |
| 97 | `NEST-MOD-002` | [src/common/common.module.ts:20](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/common.module.ts#L20) | Unresolved import marker |
| 98 | `NEST-MOD-002` | [src/infra/queue/queue.module.ts:9](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/queue/queue.module.ts#L9) | Unresolved import marker |
| 99 | `NEST-MOD-002` | [src/modules/battles/battles.module.ts:25](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/battles/battles.module.ts#L25) | Unresolved import marker |
| 100 | `NEST-MOD-002` | [src/modules/challenges/challenges.module.ts:12](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/challenges/challenges.module.ts#L12) | Unresolved import marker |
| 101 | `NEST-MOD-002` | [src/modules/datagsm-sync/datagsm-sync.module.ts:9](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/datagsm-sync/datagsm-sync.module.ts#L9) | Unresolved import marker |
| 102 | `NEST-MOD-002` | [src/modules/jobs/job-registry.ts:45](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/jobs/job-registry.ts#L45) | Unresolved import marker |
| 103 | `NEST-MOD-002` | [src/modules/maintenance/maintenance.module.ts:8](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/maintenance/maintenance.module.ts#L8) | Unresolved import marker |
| 104 | `NEST-MOD-002` | [src/modules/push/push.module.ts:10](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/push/push.module.ts#L10) | Unresolved import marker |
| 105 | `NEST-MOD-002` | [src/modules/ranking/ranking.module.ts:10](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/ranking/ranking.module.ts#L10) | Unresolved import marker |
| 106 | `NEST-MOD-002` | [src/modules/scheduled-notifications/scheduled-notifications.module.ts:11](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/scheduled-notifications/scheduled-notifications.module.ts#L11) | Unresolved import marker |
| 107 | `NEST-MOD-002` | [src/modules/suspicious/suspicious.module.ts:7](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/suspicious/suspicious.module.ts#L7) | Unresolved import marker |
| 108 | `NEST-MOD-003` | [src/app.module.ts:43](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/app.module.ts#L43) | Unresolved import marker |
| 109 | `NEST-MOD-003` | [src/common/common.module.ts:20](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/common.module.ts#L20) | Unresolved import marker |
| 110 | `NEST-MOD-003` | [src/infra/queue/queue.module.ts:9](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/queue/queue.module.ts#L9) | Unresolved import marker |
| 111 | `NEST-MOD-003` | [src/modules/battles/battles.module.ts:25](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/battles/battles.module.ts#L25) | Unresolved import marker |
| 112 | `NEST-MOD-003` | [src/modules/challenges/challenges.module.ts:12](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/challenges/challenges.module.ts#L12) | Unresolved import marker |
| 113 | `NEST-MOD-003` | [src/modules/datagsm-sync/datagsm-sync.module.ts:9](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/datagsm-sync/datagsm-sync.module.ts#L9) | Unresolved import marker |
| 114 | `NEST-MOD-003` | [src/modules/jobs/job-registry.ts:45](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/jobs/job-registry.ts#L45) | Unresolved import marker |
| 115 | `NEST-MOD-003` | [src/modules/maintenance/maintenance.module.ts:8](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/maintenance/maintenance.module.ts#L8) | Unresolved import marker |
| 116 | `NEST-MOD-003` | [src/modules/push/push.module.ts:10](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/push/push.module.ts#L10) | Unresolved import marker |
| 117 | `NEST-MOD-003` | [src/modules/ranking/ranking.module.ts:10](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/ranking/ranking.module.ts#L10) | Unresolved import marker |
| 118 | `NEST-MOD-003` | [src/modules/scheduled-notifications/scheduled-notifications.module.ts:11](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/scheduled-notifications/scheduled-notifications.module.ts#L11) | Unresolved import marker |
| 119 | `NEST-MOD-003` | [src/modules/suspicious/suspicious.module.ts:7](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/suspicious/suspicious.module.ts#L7) | Unresolved import marker |
| 120 | `NEST-MOD-004` | [src/app.module.ts:43](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/app.module.ts#L43) | Unresolved collection entry |
| 121 | `NEST-MOD-004` | [src/common/common.module.ts:20](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/common.module.ts#L20) | Unresolved collection entry |
| 122 | `NEST-MOD-004` | [src/infra/queue/queue.module.ts:9](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/queue/queue.module.ts#L9) | Unresolved collection entry |
| 123 | `NEST-MOD-004` | [src/modules/battles/battles.module.ts:25](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/battles/battles.module.ts#L25) | Unresolved collection entry |
| 124 | `NEST-MOD-004` | [src/modules/challenges/challenges.module.ts:12](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/challenges/challenges.module.ts#L12) | Unresolved collection entry |
| 125 | `NEST-MOD-004` | [src/modules/datagsm-sync/datagsm-sync.module.ts:9](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/datagsm-sync/datagsm-sync.module.ts#L9) | Unresolved collection entry |
| 126 | `NEST-MOD-004` | [src/modules/jobs/job-registry.ts:45](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/jobs/job-registry.ts#L45) | Unresolved collection entry |
| 127 | `NEST-MOD-004` | [src/modules/maintenance/maintenance.module.ts:8](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/maintenance/maintenance.module.ts#L8) | Unresolved collection entry |
| 128 | `NEST-MOD-004` | [src/modules/push/push.module.ts:10](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/push/push.module.ts#L10) | Unresolved collection entry |
| 129 | `NEST-MOD-004` | [src/modules/ranking/ranking.module.ts:10](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/ranking/ranking.module.ts#L10) | Unresolved collection entry |
| 130 | `NEST-MOD-004` | [src/modules/scheduled-notifications/scheduled-notifications.module.ts:11](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/scheduled-notifications/scheduled-notifications.module.ts#L11) | Unresolved collection entry |
| 131 | `NEST-MOD-004` | [src/modules/suspicious/suspicious.module.ts:7](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/suspicious/suspicious.module.ts#L7) | Unresolved collection entry |
| 132 | `NEST-MOD-005` | [src/app.module.ts:43](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/app.module.ts#L43) | Unresolved collection entry |
| 133 | `NEST-MOD-005` | [src/common/common.module.ts:20](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/common.module.ts#L20) | Unresolved collection entry |
| 134 | `NEST-MOD-005` | [src/infra/queue/queue.module.ts:9](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/infra/queue/queue.module.ts#L9) | Unresolved collection entry |
| 135 | `NEST-MOD-005` | [src/modules/battles/battles.module.ts:25](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/battles/battles.module.ts#L25) | Unresolved collection entry |
| 136 | `NEST-MOD-005` | [src/modules/challenges/challenges.module.ts:12](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/challenges/challenges.module.ts#L12) | Unresolved collection entry |
| 137 | `NEST-MOD-005` | [src/modules/datagsm-sync/datagsm-sync.module.ts:9](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/datagsm-sync/datagsm-sync.module.ts#L9) | Unresolved collection entry |
| 138 | `NEST-MOD-005` | [src/modules/jobs/job-registry.ts:45](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/jobs/job-registry.ts#L45) | Unresolved collection entry |
| 139 | `NEST-MOD-005` | [src/modules/maintenance/maintenance.module.ts:8](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/maintenance/maintenance.module.ts#L8) | Unresolved collection entry |
| 140 | `NEST-MOD-005` | [src/modules/push/push.module.ts:10](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/push/push.module.ts#L10) | Unresolved collection entry |
| 141 | `NEST-MOD-005` | [src/modules/ranking/ranking.module.ts:10](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/ranking/ranking.module.ts#L10) | Unresolved collection entry |
| 142 | `NEST-MOD-005` | [src/modules/scheduled-notifications/scheduled-notifications.module.ts:11](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/scheduled-notifications/scheduled-notifications.module.ts#L11) | Unresolved collection entry |
| 143 | `NEST-MOD-005` | [src/modules/suspicious/suspicious.module.ts:7](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/suspicious/suspicious.module.ts#L7) | Unresolved collection entry |
| 144 | `NEST-QUEUE-001` | [src/modules/battles/battle.processor.ts:20](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/battles/battle.processor.ts#L20) | Unresolved participant shape |
| 145 | `NEST-QUEUE-001` | [src/modules/challenges/challenge.processor.ts:14](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/challenges/challenge.processor.ts#L14) | Unresolved participant shape |
| 146 | `NEST-QUEUE-001` | [src/modules/datagsm-sync/datagsm-sync.processor.ts:11](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/datagsm-sync/datagsm-sync.processor.ts#L11) | Unresolved participant shape |
| 147 | `NEST-QUEUE-001` | [src/modules/maintenance/maintenance.processor.ts:20](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/maintenance/maintenance.processor.ts#L20) | Unresolved participant shape |
| 148 | `NEST-QUEUE-001` | [src/modules/push/push.processor.ts:6](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/push/push.processor.ts#L6) | Unresolved participant shape |
| 149 | `NEST-QUEUE-001` | [src/modules/ranking/ranking.processor.ts:13](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/ranking/ranking.processor.ts#L13) | Unresolved participant shape |
| 150 | `NEST-QUEUE-001` | [src/modules/scheduled-notifications/scheduled-notifications.processor.ts:20](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/scheduled-notifications/scheduled-notifications.processor.ts#L20) | Unresolved participant shape |
| 151 | `NEST-QUEUE-001` | [src/modules/suspicious/suspicious.processor.ts:13](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/suspicious/suspicious.processor.ts#L13) | Unresolved participant shape |
| 152 | `NEST-QUEUE-004` | [src/modules/admin/admin-seasons.service.ts:50](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/admin/admin-seasons.service.ts#L50) | Unproven registration of "ranking" in AdminSeasonsService |
| 153 | `NEST-QUEUE-004` | [src/modules/datagsm-sync/datagsm-sync.processor.ts:16](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/datagsm-sync/datagsm-sync.processor.ts#L16) | Unresolved token in InjectQueue |
| 154 | `NEST-QUEUE-005` | [src/modules/admin/admin.module.ts:42](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/admin/admin.module.ts#L42) | Unresolved argument of @nestjs/bullmq#BullModule.registerQueue |
| 155 | `NEST-REFLECTOR-001` | [src/common/auth/auth.guard.ts:20](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/auth/auth.guard.ts#L20) | Unresolved argument of @nestjs/core#Reflector |
| 156 | `NEST-REFLECTOR-001` | [src/common/auth/authentication.guard.ts:34](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/auth/authentication.guard.ts#L34) | Unresolved argument of @nestjs/core#Reflector |
| 157 | `NEST-REFLECTOR-001` | [src/common/client/client.guard.ts:33](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/client/client.guard.ts#L33) | Unresolved argument of @nestjs/core#Reflector |
| 158 | `NEST-REFLECTOR-001` | [src/common/client/client.guard.ts:57](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/client/client.guard.ts#L57) | Unresolved argument of @nestjs/core#Reflector |
| 159 | `NEST-REFLECTOR-001` | [src/modules/users/onboarding.guard.ts:37](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/users/onboarding.guard.ts#L37) | Unresolved argument of @nestjs/core#Reflector |
| 160 | `NEST-REFLECTOR-001` | [src/modules/users/onboarding.guard.ts:39](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/users/onboarding.guard.ts#L39) | Unresolved argument of @nestjs/core#Reflector |
| 161 | `NEST-REFLECTOR-002` | [src/common/idempotency/idempotency.interceptor.ts:38](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/common/idempotency/idempotency.interceptor.ts#L38) | Unresolved argument of @nestjs/core#Reflector |
| 162 | `ZOD-027` | [src/modules/notifications/notifications.schemas.ts:24](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/notifications/notifications.schemas.ts#L24) | Unresolved argument of zod#z.object |
| 163 | `ZOD-027` | [src/modules/ranking/ranking.schemas.ts:14](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/ranking/ranking.schemas.ts#L14) | Unresolved argument of zod#z.object |
| 164 | `ZOD-029` | [src/modules/admin/admin-jobs.controller.ts:56](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/admin/admin-jobs.controller.ts#L56) | Unresolved argument of zod#z.enum |
| 165 | `ZOD-029` | [src/modules/policies/policies.controller.ts:37](https://github.com/WORD-MATE/wordmate-backend/blob/8eca14213560e7954f45985a3ec8375793311b49/src/modules/policies/policies.controller.ts#L37) | Unresolved argument of zod#z.enum |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.5.0 | 0 | 1,372 | 124 | 8 |
| `zod` | 4.6.7 | 0 | 1,151 | 4 | 0 |
| `drizzle-orm` | 1.0.0-rc.5 | 0 | 0 | 0 | 199 |
| `vitest` | 5.1.0 | 0 | 164 | 0 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 16 | 11 | 0 |
| `mysql2` | 3.24.6 | 0 | 14 | 9 | 0 |
| `ioredis` | 6.0.0 | 0 | 1 | 17 | 1 |
| `@nestjs/throttler` | 6.7.1 | 0 | 11 | 0 | 0 |
| `jose` | 6.2.17 | 0 | 11 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 0 | 1 |
| `@nestjs/swagger` | 12.1.2 | 0 | 1 | 0 | 1 |
| `@nestjs/websockets` | 12.5.0 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.13 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.5.0 | 0 | 1 | 0 | 0 |
| `bullmq` | 6.7.6 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.5.0 | 0 | 0 | 0 | 0 |
| `fastify` | 5.12.8 | 0 | 0 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2,748** | **165** | **210** |

<details>
<summary>Results by rule (72 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 0 | 0 | 63 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 0 | 8 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 3 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-023`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 0 | 0 | 62 |
| [`DRIZZLE-024`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 0 | 0 | 62 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 3 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 3 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 3 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 3 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 3 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 4 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 3 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 4 | 0 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 7 | 1 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 8 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 6 | 0 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 3 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 3 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 55 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 1 | 3 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 296 | 28 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 307 | 17 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 4 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 4 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 4 | 1 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 100 | 12 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 100 | 12 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 100 | 12 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 100 | 12 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 100 | 12 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 98 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 55 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 42 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 10 | 0 | 0 |
| [`NEST-QUEUE-001`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.explorer.ts#L112-L113) | 0 | 0 | 8 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 7 | 2 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 8 | 1 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 6 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 4 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 4 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 12 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 151 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 6 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 290 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 134 | 2 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 107 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 610 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.5 (rules cover 0.x).
- **No matching code.** The rules for `@nestjs/platform-fastify`, `fastify`, `pino`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@fastify/cookie`, `@fastify/helmet`, `@fastify/multipart`, `@fastify/static`, `@nestjs/common`, `@nestjs/platform-ws`, `@nestjs/schematics`, `@prometheus-io/client`, `@testcontainers/mysql`, `@types/node`, `@types/web-push`, `@types/ws`, `csv-parse`, `drizzle-kit`, `pino-pretty`, `reflect-metadata`, `saxes`, `sharp`, `testcontainers`, `typescript`, `uuid`, `web-push`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/WORD-MATE/wordmate-backend.git
cd wordmate-backend
git checkout 8eca14213560e7954f45985a3ec8375793311b49
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
