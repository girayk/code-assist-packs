# aolus-software/clean-nest-prisma-pg

The scan reported no problems. 102 of the 308 checks stayed open.

| | |
|---|---|
| Project | [aolus-software/clean-nest-prisma-pg](https://github.com/aolus-software/clean-nest-prisma-pg) |
| Commit | [`14a7730`](https://github.com/aolus-software/clean-nest-prisma-pg/tree/14a7730285e72555ad71c7ae09aeed52a1ceb721) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 114 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 308 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 192 | The code follows the rule |
| Open | 102 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 14 | The rule does not concern this place or the installed version |
| **Total** | **308** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aolus-software__clean-nest-prisma-pg.csv](aolus-software__clean-nest-prisma-pg.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 42 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 39 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 20 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **102** | |

<details>
<summary>All 102 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-005` | [libs/common/src/mail/mail.service.ts:18](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.service.ts#L18) | Cannot verify bullmq#Queue debounce |
| 2 | `BULLMQ-006` | [libs/common/src/mail/mail.service.ts:18](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.service.ts#L18) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 3 | `BULLMQ-007` | [libs/common/src/mail/mail.service.ts:18](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.service.ts#L18) | Cannot verify bullmq#Queue priority |
| 4 | `BULLMQ-008` | [libs/common/src/mail/mail.service.ts:18](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.service.ts#L18) | Cannot verify bullmq#Queue repeat |
| 5 | `BULLMQ-016` | [libs/common/src/mail/mail.service.ts:18](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.service.ts#L18) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 6 | `BULLMQ-017` | [libs/common/src/mail/mail.service.ts:18](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.service.ts#L18) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 7 | `JWT-002` | [libs/utils/src/jwt/jwt.utils.ts:23](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/utils/src/jwt/jwt.utils.ts#L23) | Unresolved argument of jsonwebtoken#sign |
| 8 | `JWT-002` | [libs/utils/src/jwt/jwt.utils.ts:33](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/utils/src/jwt/jwt.utils.ts#L33) | Unresolved argument of jsonwebtoken#sign |
| 9 | `JWT-003` | [libs/utils/src/jwt/jwt.utils.ts:48](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/utils/src/jwt/jwt.utils.ts#L48) | Unresolved argument of jsonwebtoken#verify |
| 10 | `JWT-003` | [libs/utils/src/jwt/jwt.utils.ts:61](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/utils/src/jwt/jwt.utils.ts#L61) | Unresolved argument of jsonwebtoken#verify |
| 11 | `JWT-004` | [libs/utils/src/jwt/jwt.utils.ts:48](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/utils/src/jwt/jwt.utils.ts#L48) | Unresolved argument of jsonwebtoken#verify |
| 12 | `JWT-004` | [libs/utils/src/jwt/jwt.utils.ts:61](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/utils/src/jwt/jwt.utils.ts#L61) | Unresolved argument of jsonwebtoken#verify |
| 13 | `NEST-DI-006` | [libs/common/src/cache/cache.service.ts:9](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/cache/cache.service.ts#L9) | unavailable value CACHE_MANAGER at libs/common/src/cache/cache.service.ts:9 |
| 14 | `NEST-DI-006` | [libs/common/src/guards/auth/auth.guard.ts:16](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/guards/auth/auth.guard.ts#L16) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [libs/common/src/guards/permission/permission.guard.ts:14](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/guards/permission/permission.guard.ts#L14) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [libs/common/src/guards/role/role.guard.ts:14](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/guards/role/role.guard.ts#L14) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [libs/common/src/mail/mail.processor.ts:20](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.processor.ts#L20) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [libs/common/src/mail/mail.service.ts:12](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.service.ts#L12) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [libs/common/src/mail/mail.service.ts:13](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.service.ts#L13) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/auth/auth.controller.ts:29](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/auth/auth.controller.ts#L29) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/auth/auth.service.ts:43](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/auth/auth.service.ts#L43) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/health/health.controller.ts:17](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/health/health.controller.ts#L17) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [src/health/health.controller.ts:18](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/health/health.controller.ts#L18) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [src/health/health.controller.ts:19](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/health/health.controller.ts#L19) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/profile/profile.controller.ts:21](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/profile/profile.controller.ts#L21) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/profile/profile.service.ts:12](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/profile/profile.service.ts#L12) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/settings/permissions/permissions.controller.ts:44](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/settings/permissions/permissions.controller.ts#L44) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/settings/permissions/permissions.service.ts:11](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/settings/permissions/permissions.service.ts#L11) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/settings/roles/roles.controller.ts:40](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/settings/roles/roles.controller.ts#L40) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/settings/roles/roles.service.ts:17](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/settings/roles/roles.service.ts#L17) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [src/settings/users/users.controller.ts:47](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/settings/users/users.controller.ts#L47) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [src/settings/users/users.service.ts:22](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/settings/users/users.service.ts#L22) | Unsupported or implicit key |
| 33 | `NEST-DI-009` | [libs/common/src/cache/cache.service.ts:9](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/cache/cache.service.ts#L9) | unavailable value CACHE_MANAGER at libs/common/src/cache/cache.service.ts:9 |
| 34 | `NEST-DI-009` | [libs/common/src/guards/auth/auth.guard.ts:16](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/guards/auth/auth.guard.ts#L16) | Unsupported or implicit key |
| 35 | `NEST-DI-009` | [libs/common/src/guards/permission/permission.guard.ts:14](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/guards/permission/permission.guard.ts#L14) | Unsupported or implicit key |
| 36 | `NEST-DI-009` | [libs/common/src/guards/role/role.guard.ts:14](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/guards/role/role.guard.ts#L14) | Unsupported or implicit key |
| 37 | `NEST-GLOBAL-001` | [libs/common/src/throttler/throttler.module.ts:23](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/throttler/throttler.module.ts#L23) | Unresolved shared registration |
| 38 | `NEST-GLOBAL-001` | [src/app.module.ts:53](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L53) | Unresolved shared registration |
| 39 | `NEST-GLOBAL-002` | [libs/common/src/throttler/throttler.module.ts:23](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/throttler/throttler.module.ts#L23) | Unresolved shared registration |
| 40 | `NEST-GLOBAL-002` | [src/app.module.ts:53](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L53) | Unresolved shared registration |
| 41 | `NEST-GLOBAL-003` | [libs/common/src/throttler/throttler.module.ts:23](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/throttler/throttler.module.ts#L23) | Unresolved shared registration |
| 42 | `NEST-GLOBAL-003` | [src/app.module.ts:53](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L53) | Unresolved shared registration |
| 43 | `NEST-HEALTH-002` | [src/health/health.controller.ts:27](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/health/health.controller.ts#L27) | Unresolved unit value |
| 44 | `NEST-JWT-006` | [src/app.module.ts:30](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L30) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 45 | `NEST-MOD-001` | [libs/common/src/cache/cache.module.ts:44](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/cache/cache.module.ts#L44) | Unresolved import marker |
| 46 | `NEST-MOD-001` | [libs/common/src/i18n/i18n.module.ts:24](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/i18n/i18n.module.ts#L24) | Unresolved import marker |
| 47 | `NEST-MOD-001` | [libs/common/src/mail/mail.module.ts:13](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.module.ts#L13) | Unresolved import marker |
| 48 | `NEST-MOD-001` | [libs/common/src/mail/mail.module.ts:53](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.module.ts#L53) | Unresolved import marker |
| 49 | `NEST-MOD-001` | [libs/common/src/throttler/throttler.module.ts:12](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/throttler/throttler.module.ts#L12) | Unresolved import marker |
| 50 | `NEST-MOD-001` | [src/app.module.ts:26](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L26) | Unresolved import marker |
| 51 | `NEST-MOD-001` | [src/app.module.ts:29](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L29) | Unresolved import marker |
| 52 | `NEST-MOD-001` | [src/app.module.ts:30](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L30) | Unresolved import marker |
| 53 | `NEST-MOD-001` | [src/health/health.module.ts:7](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/health/health.module.ts#L7) | Unresolved import marker |
| 54 | `NEST-MOD-001` | [src/settings/settings.module.ts:12](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/settings/settings.module.ts#L12) | Unresolved import marker |
| 55 | `NEST-MOD-002` | [libs/common/src/cache/cache.module.ts:44](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/cache/cache.module.ts#L44) | Unresolved import marker |
| 56 | `NEST-MOD-002` | [libs/common/src/i18n/i18n.module.ts:24](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/i18n/i18n.module.ts#L24) | Unresolved import marker |
| 57 | `NEST-MOD-002` | [libs/common/src/mail/mail.module.ts:13](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.module.ts#L13) | Unresolved import marker |
| 58 | `NEST-MOD-002` | [libs/common/src/mail/mail.module.ts:53](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.module.ts#L53) | Unresolved import marker |
| 59 | `NEST-MOD-002` | [libs/common/src/throttler/throttler.module.ts:12](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/throttler/throttler.module.ts#L12) | Unresolved import marker |
| 60 | `NEST-MOD-002` | [src/app.module.ts:26](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L26) | Unresolved import marker |
| 61 | `NEST-MOD-002` | [src/app.module.ts:29](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L29) | Unresolved import marker |
| 62 | `NEST-MOD-002` | [src/app.module.ts:30](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L30) | Unresolved import marker |
| 63 | `NEST-MOD-002` | [src/health/health.module.ts:7](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/health/health.module.ts#L7) | Unresolved import marker |
| 64 | `NEST-MOD-002` | [src/settings/settings.module.ts:12](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/settings/settings.module.ts#L12) | Unresolved import marker |
| 65 | `NEST-MOD-003` | [libs/common/src/cache/cache.module.ts:44](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/cache/cache.module.ts#L44) | Unresolved import marker |
| 66 | `NEST-MOD-003` | [libs/common/src/i18n/i18n.module.ts:24](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/i18n/i18n.module.ts#L24) | Unresolved import marker |
| 67 | `NEST-MOD-003` | [libs/common/src/mail/mail.module.ts:13](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.module.ts#L13) | Unresolved import marker |
| 68 | `NEST-MOD-003` | [libs/common/src/mail/mail.module.ts:53](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.module.ts#L53) | Unresolved import marker |
| 69 | `NEST-MOD-003` | [libs/common/src/throttler/throttler.module.ts:12](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/throttler/throttler.module.ts#L12) | Unresolved import marker |
| 70 | `NEST-MOD-003` | [src/app.module.ts:26](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L26) | Unresolved import marker |
| 71 | `NEST-MOD-003` | [src/app.module.ts:29](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L29) | Unresolved import marker |
| 72 | `NEST-MOD-003` | [src/app.module.ts:30](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L30) | Unresolved import marker |
| 73 | `NEST-MOD-003` | [src/health/health.module.ts:7](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/health/health.module.ts#L7) | Unresolved import marker |
| 74 | `NEST-MOD-003` | [src/settings/settings.module.ts:12](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/settings/settings.module.ts#L12) | Unresolved import marker |
| 75 | `NEST-MOD-004` | [libs/common/src/cache/cache.module.ts:44](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/cache/cache.module.ts#L44) | Unresolved collection entry |
| 76 | `NEST-MOD-004` | [libs/common/src/i18n/i18n.module.ts:24](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/i18n/i18n.module.ts#L24) | Unresolved collection entry |
| 77 | `NEST-MOD-004` | [libs/common/src/mail/mail.module.ts:13](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.module.ts#L13) | Unresolved collection entry |
| 78 | `NEST-MOD-004` | [libs/common/src/mail/mail.module.ts:53](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.module.ts#L53) | Unresolved collection entry |
| 79 | `NEST-MOD-004` | [libs/common/src/throttler/throttler.module.ts:12](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/throttler/throttler.module.ts#L12) | Unresolved collection entry |
| 80 | `NEST-MOD-004` | [src/app.module.ts:26](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L26) | Unresolved collection entry |
| 81 | `NEST-MOD-004` | [src/app.module.ts:29](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L29) | Unresolved collection entry |
| 82 | `NEST-MOD-004` | [src/app.module.ts:30](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L30) | Unresolved collection entry |
| 83 | `NEST-MOD-004` | [src/health/health.module.ts:7](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/health/health.module.ts#L7) | Unresolved collection entry |
| 84 | `NEST-MOD-004` | [src/settings/settings.module.ts:12](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/settings/settings.module.ts#L12) | Unresolved collection entry |
| 85 | `NEST-MOD-005` | [libs/common/src/cache/cache.module.ts:44](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/cache/cache.module.ts#L44) | Unresolved collection entry |
| 86 | `NEST-MOD-005` | [libs/common/src/i18n/i18n.module.ts:24](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/i18n/i18n.module.ts#L24) | Unresolved collection entry |
| 87 | `NEST-MOD-005` | [libs/common/src/mail/mail.module.ts:13](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.module.ts#L13) | Unresolved collection entry |
| 88 | `NEST-MOD-005` | [libs/common/src/mail/mail.module.ts:53](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.module.ts#L53) | Unresolved collection entry |
| 89 | `NEST-MOD-005` | [libs/common/src/throttler/throttler.module.ts:12](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/throttler/throttler.module.ts#L12) | Unresolved collection entry |
| 90 | `NEST-MOD-005` | [src/app.module.ts:26](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L26) | Unresolved collection entry |
| 91 | `NEST-MOD-005` | [src/app.module.ts:29](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L29) | Unresolved collection entry |
| 92 | `NEST-MOD-005` | [src/app.module.ts:30](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L30) | Unresolved collection entry |
| 93 | `NEST-MOD-005` | [src/health/health.module.ts:7](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/health/health.module.ts#L7) | Unresolved collection entry |
| 94 | `NEST-MOD-005` | [src/settings/settings.module.ts:12](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/settings/settings.module.ts#L12) | Unresolved collection entry |
| 95 | `NEST-PASSPORT-001` | [libs/common/src/strategies/auth.strategy.ts:15](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/strategies/auth.strategy.ts#L15) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 96 | `NEST-PIPE-002` | [src/main.ts:22](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/main.ts#L22) | Unresolved callable member transform |
| 97 | `NEST-PRV-001` | [libs/common/src/throttler/throttler.module.ts:23](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/throttler/throttler.module.ts#L23) | Unresolved registration strategy |
| 98 | `NEST-QUEUE-001` | [libs/common/src/mail/mail.processor.ts:17](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/mail/mail.processor.ts#L17) | Unresolved participant shape |
| 99 | `NEST-REFLECTOR-001` | [libs/common/src/guards/auth/auth.guard.ts:25](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/guards/auth/auth.guard.ts#L25) | Unresolved argument of @nestjs/core#Reflector |
| 100 | `NEST-REFLECTOR-001` | [libs/common/src/guards/permission/permission.guard.ts:21](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/guards/permission/permission.guard.ts#L21) | Unresolved argument of @nestjs/core#Reflector |
| 101 | `NEST-REFLECTOR-001` | [libs/common/src/guards/role/role.guard.ts:20](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/libs/common/src/guards/role/role.guard.ts#L20) | Unresolved argument of @nestjs/core#Reflector |
| 102 | `NEST-STATIC-002` | [src/app.module.ts:26](https://github.com/aolus-software/clean-nest-prisma-pg/blob/14a7730285e72555ad71c7ae09aeed52a1ceb721/src/app.module.ts#L26) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.3.2 | 0 | 152 | 85 | 4 |
| `jsonwebtoken` | 9.0.3 | 0 | 16 | 6 | 10 |
| `@prisma/client` | 7.10.1 | 0 | 19 | 0 | 0 |
| `bullmq` | 6.5.3 | 0 | 0 | 6 | 0 |
| `@nestjs/bullmq` | 12.0.0 | 0 | 2 | 1 | 0 |
| `@nestjs/jwt` | 12.0.3 | 0 | 1 | 1 | 0 |
| `@nestjs/cache-manager` | 12.0.2 | 0 | 1 | 0 | 0 |
| `@nestjs/cli` | 12.0.11 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 1 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 0 | 1 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 1 | 0 |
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
| **Total** | | **0** | **192** | **102** | **14** |

<details>
<summary>Results by rule (57 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 1 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 1 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 1 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 0 |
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
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 12 | 20 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 28 | 4 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 2 | 2 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 2 | 2 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 2 | 2 | 0 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 15 | 10 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 15 | 10 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 15 | 10 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 15 | 10 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 15 | 10 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 15 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 7 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 3 | 0 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 3 | 1 | 0 |
| [`NEST-QUEUE-001`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.explorer.ts#L112-L113) | 0 | 0 | 1 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 3 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 1 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 12 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/platform-fastify`, `@nestjs/swagger`, `@nestjs/testing`, `@nestjs/throttler`, `fastify`, `ioredis`, `nodemailer`, `passport`, `pg`, `rxjs`, `supertest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 54 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@eslint/js`, `@fastify/helmet`, `@fastify/multipart`, `@fastify/static`, `@keyv/redis`, `@nestjs-modules/mailer`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/schematics`, `@prisma/adapter-pg`, `@rspack/core`, `@scalar/nestjs-api-reference`, `@types/bun`, `@types/jest`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/passport-local`, `@types/pg`, `@types/supertest`, `bcryptjs`, `cache-manager`, `class-transformer`, `class-validator`, `crypto-js`, `dayjs`, `dotenv`, `envalid`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-prettier`, `eslint-plugin-simple-import-sort`, `globals`, `handlebars`, `husky`, `jest`, `keyv`, `nestjs-i18n`, `passport-jwt`, `passport-local`, `prettier`, `prisma`, `reflect-metadata`, `source-map-support`, `ts-jest`, `ts-node`, `tsconfig-paths`, `tsconfig-paths-webpack-plugin`, `typescript`, `typescript-eslint`, `webpack-node-externals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aolus-software/clean-nest-prisma-pg.git
cd clean-nest-prisma-pg
git checkout 14a7730285e72555ad71c7ae09aeed52a1ceb721
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
