# aolus-software/clean-nest-drizzle-pg

The scan reported no problems. 97 of the 345 checks stayed open.

| | |
|---|---|
| Project | [aolus-software/clean-nest-drizzle-pg](https://github.com/aolus-software/clean-nest-drizzle-pg) |
| Commit | [`f4f8862`](https://github.com/aolus-software/clean-nest-drizzle-pg/tree/f4f8862a6030fd8746f9f3efe1509d4d69e0b956) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 117 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 345 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 234 | The code follows the rule |
| Open | 97 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 14 | The rule does not concern this place or the installed version |
| **Total** | **345** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aolus-software__clean-nest-drizzle-pg.csv](aolus-software__clean-nest-drizzle-pg.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 42 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 36 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 18 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **97** | |

<details>
<summary>All 97 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-005` | [libs/common/src/mail/mail.service.ts:18](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.service.ts#L18) | Cannot verify bullmq#Queue debounce |
| 2 | `BULLMQ-006` | [libs/common/src/mail/mail.service.ts:18](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.service.ts#L18) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 3 | `BULLMQ-007` | [libs/common/src/mail/mail.service.ts:18](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.service.ts#L18) | Cannot verify bullmq#Queue priority |
| 4 | `BULLMQ-008` | [libs/common/src/mail/mail.service.ts:18](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.service.ts#L18) | Cannot verify bullmq#Queue repeat |
| 5 | `BULLMQ-016` | [libs/common/src/mail/mail.service.ts:18](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.service.ts#L18) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 6 | `BULLMQ-017` | [libs/common/src/mail/mail.service.ts:18](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.service.ts#L18) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 7 | `JWT-002` | [libs/utils/src/jwt/jwt.utils.ts:24](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/utils/src/jwt/jwt.utils.ts#L24) | Unresolved argument of jsonwebtoken#sign |
| 8 | `JWT-002` | [libs/utils/src/jwt/jwt.utils.ts:34](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/utils/src/jwt/jwt.utils.ts#L34) | Unresolved argument of jsonwebtoken#sign |
| 9 | `JWT-003` | [libs/utils/src/jwt/jwt.utils.ts:49](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/utils/src/jwt/jwt.utils.ts#L49) | Unresolved argument of jsonwebtoken#verify |
| 10 | `JWT-003` | [libs/utils/src/jwt/jwt.utils.ts:62](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/utils/src/jwt/jwt.utils.ts#L62) | Unresolved argument of jsonwebtoken#verify |
| 11 | `JWT-004` | [libs/utils/src/jwt/jwt.utils.ts:49](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/utils/src/jwt/jwt.utils.ts#L49) | Unresolved argument of jsonwebtoken#verify |
| 12 | `JWT-004` | [libs/utils/src/jwt/jwt.utils.ts:62](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/utils/src/jwt/jwt.utils.ts#L62) | Unresolved argument of jsonwebtoken#verify |
| 13 | `NEST-DI-006` | [libs/common/src/cache/cache.service.ts:9](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/cache/cache.service.ts#L9) | unavailable value CACHE_MANAGER at libs/common/src/cache/cache.service.ts:9 |
| 14 | `NEST-DI-006` | [libs/common/src/guards/auth/auth.guard.ts:16](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/guards/auth/auth.guard.ts#L16) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [libs/common/src/guards/permission/permission.guard.ts:14](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/guards/permission/permission.guard.ts#L14) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [libs/common/src/guards/role/role.guard.ts:14](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/guards/role/role.guard.ts#L14) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [libs/common/src/mail/mail.processor.ts:20](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.processor.ts#L20) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [libs/common/src/mail/mail.service.ts:12](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.service.ts#L12) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [libs/common/src/mail/mail.service.ts:13](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.service.ts#L13) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/app.controller.ts:14](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/app.controller.ts#L14) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/auth/auth.controller.ts:29](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/auth/auth.controller.ts#L29) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/auth/auth.service.ts:48](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/auth/auth.service.ts#L48) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [src/health/health.controller.ts:17](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/health/health.controller.ts#L17) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [src/health/health.controller.ts:18](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/health/health.controller.ts#L18) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/health/health.controller.ts:19](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/health/health.controller.ts#L19) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/profile/profile.controller.ts:22](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/profile/profile.controller.ts#L22) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/profile/profile.service.ts:14](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/profile/profile.service.ts#L14) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/settings/permissions/permissions.controller.ts:44](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/settings/permissions/permissions.controller.ts#L44) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/settings/permissions/permissions.service.ts:20](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/settings/permissions/permissions.service.ts#L20) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/settings/roles/roles.controller.ts:40](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/settings/roles/roles.controller.ts#L40) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [src/settings/roles/roles.service.ts:24](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/settings/roles/roles.service.ts#L24) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [src/settings/users/users.controller.ts:47](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/settings/users/users.controller.ts#L47) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [src/settings/users/users.service.ts:32](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/settings/users/users.service.ts#L32) | Unsupported or implicit key |
| 34 | `NEST-DI-009` | [libs/common/src/cache/cache.service.ts:9](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/cache/cache.service.ts#L9) | unavailable value CACHE_MANAGER at libs/common/src/cache/cache.service.ts:9 |
| 35 | `NEST-DI-009` | [libs/common/src/guards/auth/auth.guard.ts:16](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/guards/auth/auth.guard.ts#L16) | Unsupported or implicit key |
| 36 | `NEST-DI-009` | [libs/common/src/guards/permission/permission.guard.ts:14](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/guards/permission/permission.guard.ts#L14) | Unsupported or implicit key |
| 37 | `NEST-DI-009` | [libs/common/src/guards/role/role.guard.ts:14](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/guards/role/role.guard.ts#L14) | Unsupported or implicit key |
| 38 | `NEST-GLOBAL-001` | [libs/common/src/common.module.ts:22](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/common.module.ts#L22) | Unresolved shared registration |
| 39 | `NEST-GLOBAL-001` | [libs/common/src/throttler/throttler.module.ts:22](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/throttler/throttler.module.ts#L22) | Unresolved shared registration |
| 40 | `NEST-GLOBAL-002` | [libs/common/src/common.module.ts:22](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/common.module.ts#L22) | Unresolved shared registration |
| 41 | `NEST-GLOBAL-002` | [libs/common/src/throttler/throttler.module.ts:22](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/throttler/throttler.module.ts#L22) | Unresolved shared registration |
| 42 | `NEST-GLOBAL-003` | [libs/common/src/common.module.ts:22](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/common.module.ts#L22) | Unresolved shared registration |
| 43 | `NEST-GLOBAL-003` | [libs/common/src/throttler/throttler.module.ts:22](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/throttler/throttler.module.ts#L22) | Unresolved shared registration |
| 44 | `NEST-HEALTH-002` | [src/health/health.controller.ts:33](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/health/health.controller.ts#L33) | Unresolved unit value |
| 45 | `NEST-MOD-001` | [libs/common/src/cache/cache.module.ts:28](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/cache/cache.module.ts#L28) | Unresolved import marker |
| 46 | `NEST-MOD-001` | [libs/common/src/common.module.ts:28](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/common.module.ts#L28) | Unresolved import marker |
| 47 | `NEST-MOD-001` | [libs/common/src/i18n/i18n.module.ts:24](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/i18n/i18n.module.ts#L24) | Unresolved import marker |
| 48 | `NEST-MOD-001` | [libs/common/src/mail/mail.module.ts:13](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.module.ts#L13) | Unresolved import marker |
| 49 | `NEST-MOD-001` | [libs/common/src/mail/mail.module.ts:49](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.module.ts#L49) | Unresolved import marker |
| 50 | `NEST-MOD-001` | [libs/common/src/throttler/throttler.module.ts:12](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/throttler/throttler.module.ts#L12) | Unresolved import marker |
| 51 | `NEST-MOD-001` | [src/app.module.ts:13](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/app.module.ts#L13) | Unresolved import marker |
| 52 | `NEST-MOD-001` | [src/health/health.module.ts:7](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/health/health.module.ts#L7) | Unresolved import marker |
| 53 | `NEST-MOD-001` | [src/settings/settings.module.ts:12](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/settings/settings.module.ts#L12) | Unresolved import marker |
| 54 | `NEST-MOD-002` | [libs/common/src/cache/cache.module.ts:28](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/cache/cache.module.ts#L28) | Unresolved import marker |
| 55 | `NEST-MOD-002` | [libs/common/src/common.module.ts:28](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/common.module.ts#L28) | Unresolved import marker |
| 56 | `NEST-MOD-002` | [libs/common/src/i18n/i18n.module.ts:24](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/i18n/i18n.module.ts#L24) | Unresolved import marker |
| 57 | `NEST-MOD-002` | [libs/common/src/mail/mail.module.ts:13](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.module.ts#L13) | Unresolved import marker |
| 58 | `NEST-MOD-002` | [libs/common/src/mail/mail.module.ts:49](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.module.ts#L49) | Unresolved import marker |
| 59 | `NEST-MOD-002` | [libs/common/src/throttler/throttler.module.ts:12](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/throttler/throttler.module.ts#L12) | Unresolved import marker |
| 60 | `NEST-MOD-002` | [src/app.module.ts:13](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/app.module.ts#L13) | Unresolved import marker |
| 61 | `NEST-MOD-002` | [src/health/health.module.ts:7](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/health/health.module.ts#L7) | Unresolved import marker |
| 62 | `NEST-MOD-002` | [src/settings/settings.module.ts:12](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/settings/settings.module.ts#L12) | Unresolved import marker |
| 63 | `NEST-MOD-003` | [libs/common/src/cache/cache.module.ts:28](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/cache/cache.module.ts#L28) | Unresolved import marker |
| 64 | `NEST-MOD-003` | [libs/common/src/common.module.ts:28](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/common.module.ts#L28) | Unresolved import marker |
| 65 | `NEST-MOD-003` | [libs/common/src/i18n/i18n.module.ts:24](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/i18n/i18n.module.ts#L24) | Unresolved import marker |
| 66 | `NEST-MOD-003` | [libs/common/src/mail/mail.module.ts:13](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.module.ts#L13) | Unresolved import marker |
| 67 | `NEST-MOD-003` | [libs/common/src/mail/mail.module.ts:49](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.module.ts#L49) | Unresolved import marker |
| 68 | `NEST-MOD-003` | [libs/common/src/throttler/throttler.module.ts:12](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/throttler/throttler.module.ts#L12) | Unresolved import marker |
| 69 | `NEST-MOD-003` | [src/app.module.ts:13](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/app.module.ts#L13) | Unresolved import marker |
| 70 | `NEST-MOD-003` | [src/health/health.module.ts:7](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/health/health.module.ts#L7) | Unresolved import marker |
| 71 | `NEST-MOD-003` | [src/settings/settings.module.ts:12](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/settings/settings.module.ts#L12) | Unresolved import marker |
| 72 | `NEST-MOD-004` | [libs/common/src/cache/cache.module.ts:28](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/cache/cache.module.ts#L28) | Unresolved collection entry |
| 73 | `NEST-MOD-004` | [libs/common/src/common.module.ts:28](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/common.module.ts#L28) | Unresolved collection entry |
| 74 | `NEST-MOD-004` | [libs/common/src/i18n/i18n.module.ts:24](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/i18n/i18n.module.ts#L24) | Unresolved collection entry |
| 75 | `NEST-MOD-004` | [libs/common/src/mail/mail.module.ts:13](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.module.ts#L13) | Unresolved collection entry |
| 76 | `NEST-MOD-004` | [libs/common/src/mail/mail.module.ts:49](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.module.ts#L49) | Unresolved collection entry |
| 77 | `NEST-MOD-004` | [libs/common/src/throttler/throttler.module.ts:12](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/throttler/throttler.module.ts#L12) | Unresolved collection entry |
| 78 | `NEST-MOD-004` | [src/app.module.ts:13](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/app.module.ts#L13) | Unresolved collection entry |
| 79 | `NEST-MOD-004` | [src/health/health.module.ts:7](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/health/health.module.ts#L7) | Unresolved collection entry |
| 80 | `NEST-MOD-004` | [src/settings/settings.module.ts:12](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/settings/settings.module.ts#L12) | Unresolved collection entry |
| 81 | `NEST-MOD-005` | [libs/common/src/cache/cache.module.ts:28](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/cache/cache.module.ts#L28) | Unresolved collection entry |
| 82 | `NEST-MOD-005` | [libs/common/src/common.module.ts:28](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/common.module.ts#L28) | Unresolved collection entry |
| 83 | `NEST-MOD-005` | [libs/common/src/i18n/i18n.module.ts:24](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/i18n/i18n.module.ts#L24) | Unresolved collection entry |
| 84 | `NEST-MOD-005` | [libs/common/src/mail/mail.module.ts:13](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.module.ts#L13) | Unresolved collection entry |
| 85 | `NEST-MOD-005` | [libs/common/src/mail/mail.module.ts:49](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.module.ts#L49) | Unresolved collection entry |
| 86 | `NEST-MOD-005` | [libs/common/src/throttler/throttler.module.ts:12](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/throttler/throttler.module.ts#L12) | Unresolved collection entry |
| 87 | `NEST-MOD-005` | [src/app.module.ts:13](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/app.module.ts#L13) | Unresolved collection entry |
| 88 | `NEST-MOD-005` | [src/health/health.module.ts:7](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/health/health.module.ts#L7) | Unresolved collection entry |
| 89 | `NEST-MOD-005` | [src/settings/settings.module.ts:12](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/settings/settings.module.ts#L12) | Unresolved collection entry |
| 90 | `NEST-PASSPORT-001` | [libs/common/src/strategies/auth.strategy.ts:15](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/strategies/auth.strategy.ts#L15) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 91 | `NEST-PIPE-002` | [src/main.ts:22](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/main.ts#L22) | Unresolved callable member transform |
| 92 | `NEST-PRV-001` | [libs/common/src/throttler/throttler.module.ts:22](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/throttler/throttler.module.ts#L22) | Unresolved registration strategy |
| 93 | `NEST-QUEUE-001` | [libs/common/src/mail/mail.processor.ts:17](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/mail/mail.processor.ts#L17) | Unresolved participant shape |
| 94 | `NEST-REFLECTOR-001` | [libs/common/src/guards/auth/auth.guard.ts:25](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/guards/auth/auth.guard.ts#L25) | Unresolved argument of @nestjs/core#Reflector |
| 95 | `NEST-REFLECTOR-001` | [libs/common/src/guards/permission/permission.guard.ts:21](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/guards/permission/permission.guard.ts#L21) | Unresolved argument of @nestjs/core#Reflector |
| 96 | `NEST-REFLECTOR-001` | [libs/common/src/guards/role/role.guard.ts:20](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/libs/common/src/guards/role/role.guard.ts#L20) | Unresolved argument of @nestjs/core#Reflector |
| 97 | `NEST-STATIC-002` | [src/app.module.ts:13](https://github.com/aolus-software/clean-nest-drizzle-pg/blob/f4f8862a6030fd8746f9f3efe1509d4d69e0b956/src/app.module.ts#L13) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.3.2 | 0 | 158 | 81 | 4 |
| `drizzle-orm` | 0.45.4 | 0 | 56 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 16 | 6 | 10 |
| `bullmq` | 6.5.3 | 0 | 0 | 6 | 0 |
| `@nestjs/bullmq` | 12.0.0 | 0 | 2 | 1 | 0 |
| `@nestjs/cache-manager` | 12.0.2 | 0 | 1 | 0 | 0 |
| `@nestjs/cli` | 12.0.11 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 1 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 0 | 1 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 1 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/jwt` | 12.0.3 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.3.2 | 0 | 0 | 0 | 0 |
| `@nestjs/swagger` | 12.0.5 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 12.3.2 | 0 | 0 | 0 | 0 |
| `@nestjs/throttler` | 6.7.1 | 0 | 0 | 0 | 0 |
| `fastify` | 5.12.7 | 0 | 0 | 0 | 0 |
| `ioredis` | 6.0.0 | 0 | 0 | 0 | 0 |
| `nodemailer` | 10.3.1 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `supertest` | 7.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **234** | **97** | **14** |

<details>
<summary>Results by rule (56 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 1 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 1 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 1 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 7 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 7 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 15 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 7 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 13 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |
| [`NEST-CACHE-002`](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/cache.module.ts#L61-L73) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 7 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 12 | 21 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 29 | 4 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 2 | 2 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 2 | 2 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 2 | 2 | 0 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 16 | 9 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 16 | 9 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 16 | 9 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 16 | 9 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 16 | 9 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 14 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 7 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 4 | 0 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 3 | 1 | 0 |
| [`NEST-QUEUE-001`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.explorer.ts#L112-L113) | 0 | 0 | 1 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 3 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/config`, `@nestjs/jwt`, `@nestjs/platform-fastify`, `@nestjs/swagger`, `@nestjs/testing`, `@nestjs/throttler`, `fastify`, `ioredis`, `nodemailer`, `passport`, `pg`, `rxjs`, `supertest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 54 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@eslint/js`, `@fastify/helmet`, `@fastify/multipart`, `@fastify/static`, `@keyv/redis`, `@nestjs-modules/mailer`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/schematics`, `@rspack/core`, `@scalar/nestjs-api-reference`, `@types/bun`, `@types/jest`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/passport-jwt`, `@types/passport-local`, `@types/pg`, `@types/supertest`, `bcryptjs`, `cache-manager`, `class-transformer`, `class-validator`, `crypto-js`, `dayjs`, `dotenv`, `drizzle-kit`, `envalid`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-prettier`, `eslint-plugin-simple-import-sort`, `globals`, `handlebars`, `husky`, `jest`, `keyv`, `nestjs-i18n`, `passport-jwt`, `passport-local`, `prettier`, `reflect-metadata`, `source-map-support`, `ts-jest`, `ts-node`, `tsconfig-paths`, `tsconfig-paths-webpack-plugin`, `typescript`, `typescript-eslint`, `webpack-node-externals`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aolus-software/clean-nest-drizzle-pg.git
cd clean-nest-drizzle-pg
git checkout f4f8862a6030fd8746f9f3efe1509d4d69e0b956
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
