# KoZsombat/money-management-app

The scan reported no problems. 108 of the 559 checks stayed open.

| | |
|---|---|
| Project | [KoZsombat/money-management-app](https://github.com/KoZsombat/money-management-app) |
| Commit | [`d32c11c`](https://github.com/KoZsombat/money-management-app/tree/d32c11ce8a0b9a51dde287203c9e54f01f5c6763) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 121 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 559 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 434 | The code follows the rule |
| Open | 108 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 17 | The rule does not concern this place or the installed version |
| **Total** | **559** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [KoZsombat__money-management-app.csv](KoZsombat__money-management-app.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 69 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 33 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 6 | Another function builds it. |
| **Total** | **108** | |

<details>
<summary>All 108 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-003` | [apps/api/src/auth/auth.module.ts:33](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/auth/auth.module.ts#L33) | Unresolved argument of better-auth#betterAuth |
| 2 | `BETTER-AUTH-004` | [apps/api/src/auth/auth.module.ts:33](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/auth/auth.module.ts#L33) | Cannot verify better-auth#betterAuth secret |
| 3 | `BETTER-AUTH-005` | [apps/api/src/auth/auth.module.ts:33](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/auth/auth.module.ts#L33) | Cannot verify better-auth#betterAuth secrets |
| 4 | `DRIZZLE-005` | [apps/api/src/sync/sync.service.ts:317](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/sync/sync.service.ts#L317) | Unresolved argument of drizzle-orm#sql.join |
| 5 | `DRIZZLE-005` | [apps/api/src/sync/sync.service.ts:317](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/sync/sync.service.ts#L317) | Unresolved argument of drizzle-orm#sql.join |
| 6 | `DRIZZLE-005` | [apps/api/src/sync/sync.service.ts:317](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/sync/sync.service.ts#L317) | Unresolved argument of drizzle-orm#sql.join |
| 7 | `DRIZZLE-010` | [apps/api/src/db/db.module.ts:29](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/db/db.module.ts#L29) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 8 | `I18NEXT-003` | [apps/web/src/i18n/index.ts:44](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/web/src/i18n/index.ts#L44) | Unresolved argument of i18next#default.addResourceBundle |
| 9 | `NEST-CIRC-002` | [apps/api/src/app.module.ts:88](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L88) | Unresolved factory cycle in open module |
| 10 | `NEST-CIRC-002` | [apps/api/src/app.module.ts:98](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L98) | Unresolved factory cycle in open module |
| 11 | `NEST-CIRC-002` | [apps/api/src/db/db.module.ts:15](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/db/db.module.ts#L15) | Unresolved factory cycle |
| 12 | `NEST-CIRC-003` | [apps/api/src/app.module.ts:88](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L88) | Unresolved factory cycle in open module |
| 13 | `NEST-CIRC-003` | [apps/api/src/app.module.ts:98](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L98) | Unresolved factory cycle in open module |
| 14 | `NEST-CIRC-003` | [apps/api/src/db/db.module.ts:15](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/db/db.module.ts#L15) | Unresolved factory cycle |
| 15 | `NEST-DI-001` | [apps/api/src/app.module.ts:90](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L90) | unavailable value ConfigService at apps/api/src/app.module.ts:90 |
| 16 | `NEST-DI-001` | [apps/api/src/app.module.ts:100](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L100) | unavailable value Logger at apps/api/src/app.module.ts:100 |
| 17 | `NEST-DI-001` | [apps/api/src/auth/auth.module.ts:23](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/auth/auth.module.ts#L23) | unavailable value ConfigService at apps/api/src/auth/auth.module.ts:23 |
| 18 | `NEST-DI-001` | [apps/api/src/db/db.module.ts:17](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/db/db.module.ts#L17) | unavailable value ConfigService at apps/api/src/db/db.module.ts:17 |
| 19 | `NEST-DI-002` | [apps/api/src/main.ts:81](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/main.ts#L81) | Unresolved lookup lifetime |
| 20 | `NEST-DI-002` | [apps/api/src/main.ts:88](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/main.ts#L88) | Unresolved lookup lifetime |
| 21 | `NEST-DI-003` | [apps/api/src/main.ts:81](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/main.ts#L81) | Unresolved lookup lifetime |
| 22 | `NEST-DI-003` | [apps/api/src/main.ts:88](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/main.ts#L88) | Unresolved lookup lifetime |
| 23 | `NEST-DI-006` | [apps/api/src/app.module.ts:90](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L90) | unavailable value ConfigService at apps/api/src/app.module.ts:90 |
| 24 | `NEST-DI-006` | [apps/api/src/app.module.ts:100](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L100) | unavailable value Logger at apps/api/src/app.module.ts:100 |
| 25 | `NEST-DI-006` | [apps/api/src/auth/auth-throttler.guard.ts:27](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/auth/auth-throttler.guard.ts#L27) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [apps/api/src/auth/auth.module.ts:23](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/auth/auth.module.ts#L23) | unavailable value ConfigService at apps/api/src/auth/auth.module.ts:23 |
| 27 | `NEST-DI-006` | [apps/api/src/bank/bank.controller.ts:30](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/bank/bank.controller.ts#L30) | Unresolved registration path symbol:apps/api/src/bank/bank-provider.ts#BANK_PROVIDER |
| 28 | `NEST-DI-006` | [apps/api/src/crypto/user-key.service.ts:48](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/crypto/user-key.service.ts#L48) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [apps/api/src/db/db.module.ts:17](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/db/db.module.ts#L17) | unavailable value ConfigService at apps/api/src/db/db.module.ts:17 |
| 30 | `NEST-DI-006` | [apps/api/src/sync/tombstone-cleanup.service.ts:38](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/sync/tombstone-cleanup.service.ts#L38) | Unsupported or implicit key |
| 31 | `NEST-DI-009` | [apps/api/src/app.module.ts:90](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L90) | unavailable value ConfigService at apps/api/src/app.module.ts:90 |
| 32 | `NEST-DI-009` | [apps/api/src/app.module.ts:100](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L100) | unavailable value Logger at apps/api/src/app.module.ts:100 |
| 33 | `NEST-DI-009` | [apps/api/src/auth/auth-throttler.guard.ts:27](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/auth/auth-throttler.guard.ts#L27) | Unsupported or implicit key |
| 34 | `NEST-DI-009` | [apps/api/src/auth/auth.module.ts:23](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/auth/auth.module.ts#L23) | unavailable value ConfigService at apps/api/src/auth/auth.module.ts:23 |
| 35 | `NEST-DI-009` | [apps/api/src/db/db.module.ts:17](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/db/db.module.ts#L17) | unavailable value ConfigService at apps/api/src/db/db.module.ts:17 |
| 36 | `NEST-GLOBAL-001` | [apps/api/src/app.module.ts:83](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L83) | Unresolved shared registration |
| 37 | `NEST-GLOBAL-002` | [apps/api/src/app.module.ts:83](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L83) | Unresolved shared registration |
| 38 | `NEST-GLOBAL-003` | [apps/api/src/app.module.ts:83](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L83) | Unresolved shared registration |
| 39 | `NEST-MOD-001` | [apps/api/src/app.module.ts:24](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L24) | Unresolved import marker |
| 40 | `NEST-MOD-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved import marker |
| 41 | `NEST-MOD-001` | [apps/api/src/config/config.module.ts:8](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/config/config.module.ts#L8) | Unresolved import marker |
| 42 | `NEST-MOD-002` | [apps/api/src/app.module.ts:24](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L24) | Unresolved import marker |
| 43 | `NEST-MOD-002` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved import marker |
| 44 | `NEST-MOD-002` | [apps/api/src/config/config.module.ts:8](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/config/config.module.ts#L8) | Unresolved import marker |
| 45 | `NEST-MOD-003` | [apps/api/src/app.module.ts:24](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L24) | Unresolved import marker |
| 46 | `NEST-MOD-003` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved import marker |
| 47 | `NEST-MOD-003` | [apps/api/src/config/config.module.ts:8](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/config/config.module.ts#L8) | Unresolved import marker |
| 48 | `NEST-MOD-004` | [apps/api/src/app.module.ts:24](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L24) | Unresolved collection entry |
| 49 | `NEST-MOD-004` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved collection entry |
| 50 | `NEST-MOD-004` | [apps/api/src/config/config.module.ts:8](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/config/config.module.ts#L8) | Unresolved collection entry |
| 51 | `NEST-MOD-005` | [apps/api/src/app.module.ts:24](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L24) | Unresolved collection entry |
| 52 | `NEST-MOD-005` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved collection entry |
| 53 | `NEST-MOD-005` | [apps/api/src/config/config.module.ts:8](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/config/config.module.ts#L8) | Unresolved collection entry |
| 54 | `NEST-PRV-001` | [apps/api/src/app.module.ts:83](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L83) | Unresolved registration strategy |
| 55 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 56 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 57 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 58 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 59 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 60 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 61 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 62 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 63 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 64 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 65 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 66 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 67 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 68 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 69 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 70 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 71 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 72 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 73 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 74 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 75 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 76 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 77 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 78 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 79 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 80 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 81 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 82 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 83 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 84 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 85 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 86 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 87 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 88 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 89 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 90 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 91 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 92 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 93 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 94 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 95 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 96 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 97 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 98 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 99 | `NEST-THROTTLE-001` | [apps/api/src/app.module.ts:63](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/api/src/app.module.ts#L63) | Unresolved numeric registration |
| 100 | `VITE-007` | [apps/web/vite.config.ts:10](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/apps/web/vite.config.ts#L10) | Unresolved argument of vite#loadEnv |
| 101 | `ZOD-027` | [packages/shared/src/schemas/accounts.ts:19](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/packages/shared/src/schemas/accounts.ts#L19) | Unresolved argument of zod#z.object |
| 102 | `ZOD-027` | [packages/shared/src/schemas/big-costs.ts:25](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/packages/shared/src/schemas/big-costs.ts#L25) | Unresolved argument of zod#z.object |
| 103 | `ZOD-027` | [packages/shared/src/schemas/categories.ts:19](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/packages/shared/src/schemas/categories.ts#L19) | Unresolved argument of zod#z.object |
| 104 | `ZOD-027` | [packages/shared/src/schemas/goals.ts:21](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/packages/shared/src/schemas/goals.ts#L21) | Unresolved argument of zod#z.object |
| 105 | `ZOD-027` | [packages/shared/src/schemas/income-sources.ts:20](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/packages/shared/src/schemas/income-sources.ts#L20) | Unresolved argument of zod#z.object |
| 106 | `ZOD-027` | [packages/shared/src/schemas/periods.ts:17](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/packages/shared/src/schemas/periods.ts#L17) | Unresolved argument of zod#z.object |
| 107 | `ZOD-027` | [packages/shared/src/schemas/recurring-items.ts:29](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/packages/shared/src/schemas/recurring-items.ts#L29) | Unresolved argument of zod#z.object |
| 108 | `ZOD-027` | [packages/shared/src/schemas/user-settings.ts:16](https://github.com/KoZsombat/money-management-app/blob/d32c11ce8a0b9a51dde287203c9e54f01f5c6763/packages/shared/src/schemas/user-settings.ts#L16) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 146 | 46 | 0 |
| `zod` | 4.6.7 | 0 | 162 | 8 | 0 |
| `react-i18next` | 18.0.3 | 0 | 49 | 0 | 0 |
| `react` | 19.3.1 | 0 | 48 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 0 | 45 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 14 | 4 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 5 | 0 | 1 |
| `i18next` | 27.2.10 | 0 | 4 | 1 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 0 | 1 |
| `better-auth` | 1.7.29 | 0 | 0 | 3 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 1 |
| `vite` | 8.4.0 | 0 | 1 | 1 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **434** | **108** | **17** |

<details>
<summary>Results by rule (75 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 14 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 3 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 1 | 0 |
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
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`I18NEXT-003`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L105-L113) | 0 | 0 | 1 | 0 |
| [`I18NEXT-008`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L520-L534) | 0 | 2 | 0 | 0 |
| [`I18NEXT-016`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24) | 0 | 1 | 0 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 2 | 3 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 2 | 3 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 6 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 3 | 4 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 2 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 2 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 17 | 8 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 20 | 5 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 5 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 12 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 12 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 12 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 12 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 12 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 14 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 6 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 5 | 0 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 5 | 1 | 0 |
| [`NEST-THROTTLE-001`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.guard.ts#L328-L349) | 0 | 0 | 45 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 1 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 10 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 13 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 23 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 49 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 38 | 8 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 17 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 7 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 97 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `pino`, `rxjs`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@tailwindcss/vite`, `@types/compression`, `@types/express`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `compression`, `concurrently`, `dexie`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-plugin-react-hooks`, `i18next-browser-languagedetector`, `lucide-react`, `nestjs-pino`, `pino-http`, `prettier`, `react-router-dom`, `reflect-metadata`, `typescript`, `typescript-eslint`, `vite-plugin-pwa`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/KoZsombat/money-management-app.git
cd money-management-app
git checkout d32c11ce8a0b9a51dde287203c9e54f01f5c6763
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
