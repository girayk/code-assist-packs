# Raj10203/nest-ims

The scan reported no problems. 153 of the 672 checks stayed open.

| | |
|---|---|
| Project | [Raj10203/nest-ims](https://github.com/Raj10203/nest-ims) |
| Commit | [`b78ff80`](https://github.com/Raj10203/nest-ims/tree/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 176 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 672 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 494 | The code follows the rule |
| Open | 153 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 25 | The rule does not concern this place or the installed version |
| **Total** | **672** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Raj10203__nest-ims.csv](Raj10203__nest-ims.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 60 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 57 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 36 | Another function builds it. |
| **Total** | **153** | |

<details>
<summary>All 153 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [src/modules/audit/audit.service.ts:28](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/audit/audit.service.ts#L28) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [src/modules/audit/audit.service.ts:29](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/audit/audit.service.ts#L29) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [src/modules/audit/audit.service.ts:30](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/audit/audit.service.ts#L30) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/modules/audit/audit.subscriber.ts:21](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/audit/audit.subscriber.ts#L21) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:19](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/auth.service.ts#L19) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/modules/auth/email-verification.service.ts:27](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/email-verification.service.ts#L27) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/modules/auth/jwt-auth.guard.ts:27](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/jwt-auth.guard.ts#L27) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/modules/auth/jwt-auth.guard.ts:28](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/jwt-auth.guard.ts#L28) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/modules/auth/jwt-auth.guard.ts:30](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/jwt-auth.guard.ts#L30) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/modules/auth/mfa.service.ts:38](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/mfa.service.ts#L38) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/modules/auth/mfa.service.ts:40](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/mfa.service.ts#L40) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/modules/authorization/policies.guard.ts:17](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/authorization/policies.guard.ts#L17) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/modules/categories/categories.service.ts:22](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/categories/categories.service.ts#L22) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/modules/categories/categories.service.ts:24](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/categories/categories.service.ts#L24) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/modules/health/health.controller.ts:21](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/health/health.controller.ts#L21) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/modules/health/health.controller.ts:22](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/health/health.controller.ts#L22) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/modules/health/queue.health.ts:13](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/health/queue.health.ts#L13) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/modules/health/smtp.health.ts:41](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/health/smtp.health.ts#L41) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/modules/health/storage.health.ts:11](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/health/storage.health.ts#L11) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/modules/health/storage.health.ts:12](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/health/storage.health.ts#L12) | Unresolved registration path declaration:src/modules/storage/blob-storage.service.ts#BlobStorageService |
| 21 | `NEST-DI-006` | [src/modules/invitations/invitations.service.ts:25](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/invitations/invitations.service.ts#L25) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/modules/products/products.service.ts:27](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/products/products.service.ts#L27) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [src/modules/products/products.service.ts:28](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/products/products.service.ts#L28) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [src/modules/roles/roles.service.ts:25](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/roles/roles.service.ts#L25) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/modules/roles/roles.service.ts:26](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/roles/roles.service.ts#L26) | unavailable value CACHE_MANAGER at src/modules/roles/roles.service.ts:26 |
| 26 | `NEST-DI-006` | [src/modules/sites/sites.service.ts:26](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/sites/sites.service.ts#L26) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/modules/users/users.service.ts:38](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/users/users.service.ts#L38) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/modules/users/users.service.ts:44](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/users/users.service.ts#L44) | Unresolved registration path declaration:src/modules/storage/blob-storage.service.ts#BlobStorageService |
| 29 | `NEST-DI-006` | [src/modules/users/users.service.ts:45](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/users/users.service.ts#L45) | Unsupported or implicit key |
| 30 | `NEST-DI-009` | [src/modules/auth/jwt-auth.guard.ts:27](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/jwt-auth.guard.ts#L27) | Unsupported or implicit key |
| 31 | `NEST-DI-009` | [src/modules/auth/jwt-auth.guard.ts:28](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/jwt-auth.guard.ts#L28) | Unsupported or implicit key |
| 32 | `NEST-DI-009` | [src/modules/auth/jwt-auth.guard.ts:30](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/jwt-auth.guard.ts#L30) | Unsupported or implicit key |
| 33 | `NEST-DI-009` | [src/modules/roles/roles.service.ts:26](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/roles/roles.service.ts#L26) | unavailable value CACHE_MANAGER at src/modules/roles/roles.service.ts:26 |
| 34 | `NEST-GLOBAL-001` | [src/app.module.ts:67](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L67) | Unresolved shared registration |
| 35 | `NEST-GLOBAL-002` | [src/app.module.ts:67](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L67) | Unresolved shared registration |
| 36 | `NEST-GLOBAL-003` | [src/app.module.ts:67](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L67) | Unresolved shared registration |
| 37 | `NEST-JWT-001` | [src/modules/auth/auth.service.ts:78](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/auth.service.ts#L78) | Unresolved payload or options |
| 38 | `NEST-JWT-001` | [src/modules/auth/auth.service.ts:82](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/auth.service.ts#L82) | Unresolved payload or options |
| 39 | `NEST-JWT-001` | [src/modules/auth/mfa.service.ts:74](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/mfa.service.ts#L74) | Unresolved payload or options |
| 40 | `NEST-JWT-006` | [src/modules/auth/auth.module.ts:16](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/auth.module.ts#L16) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 41 | `NEST-MOD-001` | [src/app.module.ts:33](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L33) | Unresolved import marker |
| 42 | `NEST-MOD-001` | [src/app.module.ts:41](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L41) | Unresolved import marker |
| 43 | `NEST-MOD-001` | [src/app.module.ts:43](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L43) | Unresolved import marker |
| 44 | `NEST-MOD-001` | [src/app.module.ts:47](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L47) | Unresolved import marker |
| 45 | `NEST-MOD-001` | [src/app.module.ts:48](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L48) | Unresolved import marker |
| 46 | `NEST-MOD-001` | [src/common/i18n/app-i18n.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/common/i18n/app-i18n.module.ts#L10) | Unresolved import marker |
| 47 | `NEST-MOD-001` | [src/common/logger/app-logger.module.ts:36](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/common/logger/app-logger.module.ts#L36) | Unresolved import marker |
| 48 | `NEST-MOD-001` | [src/modules/audit/audit.module.ts:11](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/audit/audit.module.ts#L11) | Unresolved import marker |
| 49 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:16](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/auth.module.ts#L16) | Unresolved import marker |
| 50 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:17](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/auth.module.ts#L17) | Unresolved import marker |
| 51 | `NEST-MOD-001` | [src/modules/categories/categories.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/categories/categories.module.ts#L10) | Unresolved import marker |
| 52 | `NEST-MOD-001` | [src/modules/health/health.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/health/health.module.ts#L10) | Unresolved import marker |
| 53 | `NEST-MOD-001` | [src/modules/invitations/invitations.module.ts:16](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/invitations/invitations.module.ts#L16) | Unresolved import marker |
| 54 | `NEST-MOD-001` | [src/modules/products/products.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/products/products.module.ts#L10) | Unresolved import marker |
| 55 | `NEST-MOD-001` | [src/modules/roles/roles.module.ts:11](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/roles/roles.module.ts#L11) | Unresolved import marker |
| 56 | `NEST-MOD-001` | [src/modules/roles/roles.module.ts:12](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/roles/roles.module.ts#L12) | Unresolved import marker |
| 57 | `NEST-MOD-001` | [src/modules/sites/sites.module.ts:11](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/sites/sites.module.ts#L11) | Unresolved import marker |
| 58 | `NEST-MOD-001` | [src/modules/users/users.module.ts:12](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/users/users.module.ts#L12) | Unresolved import marker |
| 59 | `NEST-MOD-002` | [src/app.module.ts:33](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L33) | Unresolved import marker |
| 60 | `NEST-MOD-002` | [src/app.module.ts:41](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L41) | Unresolved import marker |
| 61 | `NEST-MOD-002` | [src/app.module.ts:43](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L43) | Unresolved import marker |
| 62 | `NEST-MOD-002` | [src/app.module.ts:47](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L47) | Unresolved import marker |
| 63 | `NEST-MOD-002` | [src/app.module.ts:48](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L48) | Unresolved import marker |
| 64 | `NEST-MOD-002` | [src/common/i18n/app-i18n.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/common/i18n/app-i18n.module.ts#L10) | Unresolved import marker |
| 65 | `NEST-MOD-002` | [src/common/logger/app-logger.module.ts:36](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/common/logger/app-logger.module.ts#L36) | Unresolved import marker |
| 66 | `NEST-MOD-002` | [src/modules/audit/audit.module.ts:11](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/audit/audit.module.ts#L11) | Unresolved import marker |
| 67 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:16](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/auth.module.ts#L16) | Unresolved import marker |
| 68 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:17](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/auth.module.ts#L17) | Unresolved import marker |
| 69 | `NEST-MOD-002` | [src/modules/categories/categories.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/categories/categories.module.ts#L10) | Unresolved import marker |
| 70 | `NEST-MOD-002` | [src/modules/health/health.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/health/health.module.ts#L10) | Unresolved import marker |
| 71 | `NEST-MOD-002` | [src/modules/invitations/invitations.module.ts:16](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/invitations/invitations.module.ts#L16) | Unresolved import marker |
| 72 | `NEST-MOD-002` | [src/modules/products/products.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/products/products.module.ts#L10) | Unresolved import marker |
| 73 | `NEST-MOD-002` | [src/modules/roles/roles.module.ts:11](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/roles/roles.module.ts#L11) | Unresolved import marker |
| 74 | `NEST-MOD-002` | [src/modules/roles/roles.module.ts:12](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/roles/roles.module.ts#L12) | Unresolved import marker |
| 75 | `NEST-MOD-002` | [src/modules/sites/sites.module.ts:11](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/sites/sites.module.ts#L11) | Unresolved import marker |
| 76 | `NEST-MOD-002` | [src/modules/users/users.module.ts:12](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/users/users.module.ts#L12) | Unresolved import marker |
| 77 | `NEST-MOD-003` | [src/app.module.ts:33](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L33) | Unresolved import marker |
| 78 | `NEST-MOD-003` | [src/app.module.ts:41](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L41) | Unresolved import marker |
| 79 | `NEST-MOD-003` | [src/app.module.ts:43](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L43) | Unresolved import marker |
| 80 | `NEST-MOD-003` | [src/app.module.ts:47](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L47) | Unresolved import marker |
| 81 | `NEST-MOD-003` | [src/app.module.ts:48](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L48) | Unresolved import marker |
| 82 | `NEST-MOD-003` | [src/common/i18n/app-i18n.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/common/i18n/app-i18n.module.ts#L10) | Unresolved import marker |
| 83 | `NEST-MOD-003` | [src/common/logger/app-logger.module.ts:36](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/common/logger/app-logger.module.ts#L36) | Unresolved import marker |
| 84 | `NEST-MOD-003` | [src/modules/audit/audit.module.ts:11](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/audit/audit.module.ts#L11) | Unresolved import marker |
| 85 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:16](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/auth.module.ts#L16) | Unresolved import marker |
| 86 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:17](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/auth.module.ts#L17) | Unresolved import marker |
| 87 | `NEST-MOD-003` | [src/modules/categories/categories.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/categories/categories.module.ts#L10) | Unresolved import marker |
| 88 | `NEST-MOD-003` | [src/modules/health/health.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/health/health.module.ts#L10) | Unresolved import marker |
| 89 | `NEST-MOD-003` | [src/modules/invitations/invitations.module.ts:16](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/invitations/invitations.module.ts#L16) | Unresolved import marker |
| 90 | `NEST-MOD-003` | [src/modules/products/products.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/products/products.module.ts#L10) | Unresolved import marker |
| 91 | `NEST-MOD-003` | [src/modules/roles/roles.module.ts:11](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/roles/roles.module.ts#L11) | Unresolved import marker |
| 92 | `NEST-MOD-003` | [src/modules/roles/roles.module.ts:12](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/roles/roles.module.ts#L12) | Unresolved import marker |
| 93 | `NEST-MOD-003` | [src/modules/sites/sites.module.ts:11](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/sites/sites.module.ts#L11) | Unresolved import marker |
| 94 | `NEST-MOD-003` | [src/modules/users/users.module.ts:12](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/users/users.module.ts#L12) | Unresolved import marker |
| 95 | `NEST-MOD-004` | [src/app.module.ts:33](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L33) | Unresolved collection entry |
| 96 | `NEST-MOD-004` | [src/app.module.ts:41](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L41) | Unresolved collection entry |
| 97 | `NEST-MOD-004` | [src/app.module.ts:43](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L43) | Unresolved collection entry |
| 98 | `NEST-MOD-004` | [src/app.module.ts:47](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L47) | Unresolved collection entry |
| 99 | `NEST-MOD-004` | [src/app.module.ts:48](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L48) | Unresolved collection entry |
| 100 | `NEST-MOD-004` | [src/common/i18n/app-i18n.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/common/i18n/app-i18n.module.ts#L10) | Unresolved collection entry |
| 101 | `NEST-MOD-004` | [src/common/logger/app-logger.module.ts:36](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/common/logger/app-logger.module.ts#L36) | Unresolved collection entry |
| 102 | `NEST-MOD-004` | [src/modules/audit/audit.module.ts:11](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/audit/audit.module.ts#L11) | Unresolved collection entry |
| 103 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:16](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/auth.module.ts#L16) | Unresolved collection entry |
| 104 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:17](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/auth.module.ts#L17) | Unresolved collection entry |
| 105 | `NEST-MOD-004` | [src/modules/categories/categories.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/categories/categories.module.ts#L10) | Unresolved collection entry |
| 106 | `NEST-MOD-004` | [src/modules/health/health.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/health/health.module.ts#L10) | Unresolved collection entry |
| 107 | `NEST-MOD-004` | [src/modules/invitations/invitations.module.ts:16](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/invitations/invitations.module.ts#L16) | Unresolved collection entry |
| 108 | `NEST-MOD-004` | [src/modules/products/products.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/products/products.module.ts#L10) | Unresolved collection entry |
| 109 | `NEST-MOD-004` | [src/modules/roles/roles.module.ts:11](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/roles/roles.module.ts#L11) | Unresolved collection entry |
| 110 | `NEST-MOD-004` | [src/modules/roles/roles.module.ts:12](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/roles/roles.module.ts#L12) | Unresolved collection entry |
| 111 | `NEST-MOD-004` | [src/modules/sites/sites.module.ts:11](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/sites/sites.module.ts#L11) | Unresolved collection entry |
| 112 | `NEST-MOD-004` | [src/modules/users/users.module.ts:12](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/users/users.module.ts#L12) | Unresolved collection entry |
| 113 | `NEST-MOD-005` | [src/app.module.ts:33](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L33) | Unresolved collection entry |
| 114 | `NEST-MOD-005` | [src/app.module.ts:41](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L41) | Unresolved collection entry |
| 115 | `NEST-MOD-005` | [src/app.module.ts:43](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L43) | Unresolved collection entry |
| 116 | `NEST-MOD-005` | [src/app.module.ts:47](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L47) | Unresolved collection entry |
| 117 | `NEST-MOD-005` | [src/app.module.ts:48](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L48) | Unresolved collection entry |
| 118 | `NEST-MOD-005` | [src/common/i18n/app-i18n.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/common/i18n/app-i18n.module.ts#L10) | Unresolved collection entry |
| 119 | `NEST-MOD-005` | [src/common/logger/app-logger.module.ts:36](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/common/logger/app-logger.module.ts#L36) | Unresolved collection entry |
| 120 | `NEST-MOD-005` | [src/modules/audit/audit.module.ts:11](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/audit/audit.module.ts#L11) | Unresolved collection entry |
| 121 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:16](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/auth.module.ts#L16) | Unresolved collection entry |
| 122 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:17](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/auth.module.ts#L17) | Unresolved collection entry |
| 123 | `NEST-MOD-005` | [src/modules/categories/categories.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/categories/categories.module.ts#L10) | Unresolved collection entry |
| 124 | `NEST-MOD-005` | [src/modules/health/health.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/health/health.module.ts#L10) | Unresolved collection entry |
| 125 | `NEST-MOD-005` | [src/modules/invitations/invitations.module.ts:16](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/invitations/invitations.module.ts#L16) | Unresolved collection entry |
| 126 | `NEST-MOD-005` | [src/modules/products/products.module.ts:10](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/products/products.module.ts#L10) | Unresolved collection entry |
| 127 | `NEST-MOD-005` | [src/modules/roles/roles.module.ts:11](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/roles/roles.module.ts#L11) | Unresolved collection entry |
| 128 | `NEST-MOD-005` | [src/modules/roles/roles.module.ts:12](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/roles/roles.module.ts#L12) | Unresolved collection entry |
| 129 | `NEST-MOD-005` | [src/modules/sites/sites.module.ts:11](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/sites/sites.module.ts#L11) | Unresolved collection entry |
| 130 | `NEST-MOD-005` | [src/modules/users/users.module.ts:12](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/users/users.module.ts#L12) | Unresolved collection entry |
| 131 | `NEST-PRV-001` | [src/app.module.ts:67](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/app.module.ts#L67) | Unresolved registration strategy |
| 132 | `NEST-REFLECTOR-001` | [src/modules/auth/jwt-auth.guard.ts:34](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/jwt-auth.guard.ts#L34) | Unresolved argument of @nestjs/core#Reflector |
| 133 | `NEST-REFLECTOR-001` | [src/modules/auth/jwt-auth.guard.ts:72](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/jwt-auth.guard.ts#L72) | Unresolved argument of @nestjs/core#Reflector |
| 134 | `NEST-REFLECTOR-001` | [src/modules/authorization/policies.guard.ts:22](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/authorization/policies.guard.ts#L22) | Unresolved argument of @nestjs/core#Reflector |
| 135 | `NODEMAILER-009` | [src/modules/mail/mail.service.ts:20](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/mail/mail.service.ts#L20) | Cannot verify nodemailer#createTransport secure |
| 136 | `TYPEORM-007` | [src/modules/categories/categories.service.ts:77](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/categories/categories.service.ts#L77) | Cannot verify typeorm#Repository where |
| 137 | `TYPEORM-007` | [src/modules/invitations/invitations.service.ts:66](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/invitations/invitations.service.ts#L66) | Cannot verify typeorm#Repository where |
| 138 | `TYPEORM-007` | [src/modules/products/products.service.ts:124](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/products/products.service.ts#L124) | Cannot verify typeorm#Repository where |
| 139 | `TYPEORM-007` | [src/modules/sites/sites.service.ts:101](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/sites/sites.service.ts#L101) | Cannot verify typeorm#Repository where |
| 140 | `TYPEORM-007` | [src/modules/users/users.service.ts:209](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/users/users.service.ts#L209) | Cannot verify typeorm#Repository where |
| 141 | `TYPEORM-007` | [src/modules/users/users.service.ts:234](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/users/users.service.ts#L234) | Cannot verify typeorm#Repository where |
| 142 | `TYPEORM-009` | [src/modules/auth/email-verification.service.ts:85](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/email-verification.service.ts#L85) | Unresolved argument of typeorm#Repository |
| 143 | `TYPEORM-009` | [src/modules/auth/email-verification.service.ts:108](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/email-verification.service.ts#L108) | Unresolved argument of typeorm#Repository |
| 144 | `TYPEORM-009` | [src/modules/auth/email-verification.service.ts:121](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/email-verification.service.ts#L121) | Unresolved argument of typeorm#Repository |
| 145 | `TYPEORM-009` | [src/modules/auth/mfa.service.ts:64](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/mfa.service.ts#L64) | Unresolved argument of typeorm#Repository |
| 146 | `TYPEORM-009` | [src/modules/auth/mfa.service.ts:115](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/mfa.service.ts#L115) | Unresolved argument of typeorm#Repository |
| 147 | `TYPEORM-009` | [src/modules/auth/mfa.service.ts:134](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/auth/mfa.service.ts#L134) | Unresolved argument of typeorm#Repository |
| 148 | `TYPEORM-009` | [src/modules/invitations/invitations.service.ts:34](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/invitations/invitations.service.ts#L34) | Unresolved argument of typeorm#Repository |
| 149 | `TYPEORM-009` | [src/modules/users/users.service.ts:230](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/users/users.service.ts#L230) | Unresolved argument of typeorm#Repository |
| 150 | `TYPEORM-013` | [src/database/data-source.ts:25](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/database/data-source.ts#L25) | Unresolved argument of typeorm#DataSource |
| 151 | `ZOD-027` | [src/modules/categories/dto/update-category.dto.ts:5](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/categories/dto/update-category.dto.ts#L5) | Unresolved argument of zod#z.object |
| 152 | `ZOD-027` | [src/modules/products/dto/update-product.dto.ts:5](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/products/dto/update-product.dto.ts#L5) | Unresolved argument of zod#z.object |
| 153 | `ZOD-027` | [src/modules/sites/dto/update-site.dto.ts:5](https://github.com/Raj10203/nest-ims/blob/b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957/src/modules/sites/dto/update-site.dto.ts#L5) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.1.2 | 0 | 290 | 130 | 2 |
| `zod` | 4.6.5 | 0 | 89 | 3 | 0 |
| `supertest` | 7.3.1 | 0 | 62 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.2 | 0 | 24 | 0 | 0 |
| `typeorm` | 1.1.1 | 0 | 3 | 15 | 0 |
| `@nestjs/throttler` | 6.7.1 | 0 | 14 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `@nestjs/jwt` | 12.0.2 | 0 | 1 | 4 | 6 |
| `nodemailer` | 10.1.1 | 0 | 3 | 1 | 3 |
| `@nestjs/testing` | 12.1.2 | 0 | 4 | 0 | 0 |
| `@nestjs/event-emitter` | 12.0.1 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.8 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 1 | 0 | 0 |
| `@nestjs/cache-manager` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 0 | 0 |
| `mysql2` | 3.24.5 | 0 | 0 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **494** | **153** | **25** |

<details>
<summary>Results by rule (62 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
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
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 9 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 32 | 29 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 57 | 4 | 0 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 2 | 0 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 7 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 3 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 6 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 28 | 18 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 28 | 18 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 28 | 18 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 28 | 18 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 28 | 18 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 23 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 9 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 8 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 1 | 0 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 3 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 3 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 4 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 7 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 7 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 12 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 12 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 15 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 26 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 15 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 6 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 6 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 8 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 3 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 20 | 3 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 12 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 56 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/cache-manager`, `@nestjs/terminus`, `mysql2`, `pino`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@azure/storage-blob`, `@casl/ability`, `@nestjs/common`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/inquirer`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/supertest`, `@vitest/coverage-v8`, `amqp-connection-manager`, `amqplib`, `cache-manager`, `keyv`, `nest-commander`, `nestjs-cls`, `nestjs-i18n`, `nestjs-pino`, `oxlint`, `oxlint-tsgolint`, `pino-http`, `pino-roll`, `prettier`, `reflect-metadata`, `sharp`, `source-map-support`, `typescript`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Raj10203/nest-ims.git
cd nest-ims
git checkout b78ff806e4cb7791a7194ebde0bfd0dc3e5f2957
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
