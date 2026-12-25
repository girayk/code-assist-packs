# InahJoer/DataNexus

The scan reported no problems. 224 of the 1,897 checks stayed open.

| | |
|---|---|
| Project | [InahJoer/DataNexus](https://github.com/InahJoer/DataNexus) |
| Commit | [`d506cd9`](https://github.com/InahJoer/DataNexus/tree/d506cd9c5f7031504acf4309a83a3e97e863278b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 370 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,897 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,088 | The code follows the rule |
| Open | 224 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 585 | The rule does not concern this place or the installed version |
| **Total** | **1,897** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [InahJoer__DataNexus.csv](InahJoer__DataNexus.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 153 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 45 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 22 | Another function builds it. |
| The call cannot be followed | 4 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **224** | |

<details>
<summary>All 224 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MYSQL2-002` | [backend/src/connections/testing/mysql-connection-tester.ts:28](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/connections/testing/mysql-connection-tester.ts#L28) | Cannot verify mysql2/promise#default.createConnection ssl |
| 2 | `MYSQL2-002` | [backend/src/data-engine/adapters/mysql.adapter.ts:397](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/adapters/mysql.adapter.ts#L397) | Cannot verify mysql2/promise#default.createPool ssl |
| 3 | `NEST-ASYNC-CONTEXT-001` | [backend/src/observability/request-context.ts:18](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/observability/request-context.ts#L18) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 4 | `NEST-CIRC-002` | [backend/src/reports/storage/report-storage.module.ts:10](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/reports/storage/report-storage.module.ts#L10) | Unresolved factory cycle |
| 5 | `NEST-CIRC-003` | [backend/src/reports/storage/report-storage.module.ts:10](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/reports/storage/report-storage.module.ts#L10) | Unresolved factory cycle |
| 6 | `NEST-DI-001` | [backend/src/reports/storage/report-storage.module.ts:12](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/reports/storage/report-storage.module.ts#L12) | unavailable value ConfigService at backend/src/reports/storage/report-storage.module.ts:12 |
| 7 | `NEST-DI-006` | [backend/src/app.controller.ts:6](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/app.controller.ts#L6) | Unresolved registration path declaration:backend/src/app.service.ts#AppService |
| 8 | `NEST-DI-006` | [backend/src/auth/guards/jwt-auth.guard.ts:31](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/guards/jwt-auth.guard.ts#L31) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [backend/src/auth/guards/roles.guard.ts:9](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/guards/roles.guard.ts#L9) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [backend/src/auth/password-reset.service.ts:40](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/password-reset.service.ts#L40) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [backend/src/auth/sessions.service.ts:59](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/sessions.service.ts#L59) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [backend/src/auth/sessions.service.ts:61](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/sessions.service.ts#L61) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [backend/src/auth/strategies/jwt.strategy.ts:14](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/strategies/jwt.strategy.ts#L14) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [backend/src/common/encryption/encryption.service.ts:10](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/common/encryption/encryption.service.ts#L10) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [backend/src/dashboard/platform-health.service.ts:35](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/dashboard/platform-health.service.ts#L35) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [backend/src/data-engine/jobs/join-jobs.service.ts:59](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/jobs/join-jobs.service.ts#L59) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [backend/src/health/health.controller.ts:16](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/health/health.controller.ts#L16) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [backend/src/health/health.indicators.ts:23](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/health/health.indicators.ts#L23) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [backend/src/health/health.indicators.ts:24](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/health/health.indicators.ts#L24) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [backend/src/health/health.indicators.ts:26](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/health/health.indicators.ts#L26) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [backend/src/mailer/mail.service.ts:31](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/mailer/mail.service.ts#L31) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [backend/src/reports/scheduled-reports.service.ts:141](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/reports/scheduled-reports.service.ts#L141) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [backend/src/reports/storage/report-storage.module.ts:12](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/reports/storage/report-storage.module.ts#L12) | unavailable value ConfigService at backend/src/reports/storage/report-storage.module.ts:12 |
| 24 | `NEST-DI-006` | [backend/src/users/invitations.service.ts:71](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/users/invitations.service.ts#L71) | Unsupported or implicit key |
| 25 | `NEST-DI-009` | [backend/src/reports/storage/report-storage.module.ts:12](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/reports/storage/report-storage.module.ts#L12) | unavailable value ConfigService at backend/src/reports/storage/report-storage.module.ts:12 |
| 26 | `NEST-GLOBAL-001` | [backend/src/app.module.ts:69](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/app.module.ts#L69) | Unresolved shared registration |
| 27 | `NEST-GLOBAL-002` | [backend/src/app.module.ts:69](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/app.module.ts#L69) | Unresolved shared registration |
| 28 | `NEST-GLOBAL-003` | [backend/src/app.module.ts:69](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/app.module.ts#L69) | Unresolved shared registration |
| 29 | `NEST-INT-001` | [backend/src/connections/connections.controller.ts:182](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/connections/connections.controller.ts#L182) | Unresolved callable member intercept |
| 30 | `NEST-INT-001` | [backend/src/connections/connections.controller.ts:244](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/connections/connections.controller.ts#L244) | Unresolved callable member intercept |
| 31 | `NEST-INT-001` | [backend/src/excel-sources/excel-sources.controller.ts:99](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/excel-sources/excel-sources.controller.ts#L99) | Unresolved callable member intercept |
| 32 | `NEST-INT-001` | [backend/src/excel-sources/excel-sources.controller.ts:121](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/excel-sources/excel-sources.controller.ts#L121) | Unresolved callable member intercept |
| 33 | `NEST-JWT-001` | [backend/src/auth/sessions.service.ts:269](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/sessions.service.ts#L269) | Unresolved payload or options |
| 34 | `NEST-MOD-001` | [backend/src/app.module.ts:28](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/app.module.ts#L28) | Unresolved import marker |
| 35 | `NEST-MOD-001` | [backend/src/app.module.ts:33](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/app.module.ts#L33) | Unresolved import marker |
| 36 | `NEST-MOD-001` | [backend/src/auth/auth.module.ts:22](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/auth.module.ts#L22) | Unresolved import marker |
| 37 | `NEST-MOD-001` | [backend/src/auth/auth.module.ts:23](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/auth.module.ts#L23) | Unresolved import marker |
| 38 | `NEST-MOD-001` | [backend/src/common/common.module.ts:7](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/common/common.module.ts#L7) | Unresolved import marker |
| 39 | `NEST-MOD-001` | [backend/src/health/health.module.ts:8](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/health/health.module.ts#L8) | Unresolved import marker |
| 40 | `NEST-MOD-001` | [backend/src/mailer/mailer.module.ts:7](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/mailer/mailer.module.ts#L7) | Unresolved import marker |
| 41 | `NEST-MOD-001` | [backend/src/reports/reports.module.ts:18](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/reports/reports.module.ts#L18) | Unresolved import marker |
| 42 | `NEST-MOD-001` | [backend/src/reports/storage/report-storage.module.ts:8](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/reports/storage/report-storage.module.ts#L8) | Unresolved import marker |
| 43 | `NEST-MOD-002` | [backend/src/app.module.ts:28](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/app.module.ts#L28) | Unresolved import marker |
| 44 | `NEST-MOD-002` | [backend/src/app.module.ts:33](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/app.module.ts#L33) | Unresolved import marker |
| 45 | `NEST-MOD-002` | [backend/src/auth/auth.module.ts:22](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/auth.module.ts#L22) | Unresolved import marker |
| 46 | `NEST-MOD-002` | [backend/src/auth/auth.module.ts:23](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/auth.module.ts#L23) | Unresolved import marker |
| 47 | `NEST-MOD-002` | [backend/src/common/common.module.ts:7](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/common/common.module.ts#L7) | Unresolved import marker |
| 48 | `NEST-MOD-002` | [backend/src/health/health.module.ts:8](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/health/health.module.ts#L8) | Unresolved import marker |
| 49 | `NEST-MOD-002` | [backend/src/mailer/mailer.module.ts:7](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/mailer/mailer.module.ts#L7) | Unresolved import marker |
| 50 | `NEST-MOD-002` | [backend/src/reports/reports.module.ts:18](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/reports/reports.module.ts#L18) | Unresolved import marker |
| 51 | `NEST-MOD-002` | [backend/src/reports/storage/report-storage.module.ts:8](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/reports/storage/report-storage.module.ts#L8) | Unresolved import marker |
| 52 | `NEST-MOD-003` | [backend/src/app.module.ts:28](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/app.module.ts#L28) | Unresolved import marker |
| 53 | `NEST-MOD-003` | [backend/src/app.module.ts:33](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/app.module.ts#L33) | Unresolved import marker |
| 54 | `NEST-MOD-003` | [backend/src/auth/auth.module.ts:22](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/auth.module.ts#L22) | Unresolved import marker |
| 55 | `NEST-MOD-003` | [backend/src/auth/auth.module.ts:23](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/auth.module.ts#L23) | Unresolved import marker |
| 56 | `NEST-MOD-003` | [backend/src/common/common.module.ts:7](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/common/common.module.ts#L7) | Unresolved import marker |
| 57 | `NEST-MOD-003` | [backend/src/health/health.module.ts:8](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/health/health.module.ts#L8) | Unresolved import marker |
| 58 | `NEST-MOD-003` | [backend/src/mailer/mailer.module.ts:7](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/mailer/mailer.module.ts#L7) | Unresolved import marker |
| 59 | `NEST-MOD-003` | [backend/src/reports/reports.module.ts:18](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/reports/reports.module.ts#L18) | Unresolved import marker |
| 60 | `NEST-MOD-003` | [backend/src/reports/storage/report-storage.module.ts:8](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/reports/storage/report-storage.module.ts#L8) | Unresolved import marker |
| 61 | `NEST-MOD-004` | [backend/src/app.module.ts:28](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/app.module.ts#L28) | Unresolved collection entry |
| 62 | `NEST-MOD-004` | [backend/src/app.module.ts:33](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/app.module.ts#L33) | Unresolved collection entry |
| 63 | `NEST-MOD-004` | [backend/src/auth/auth.module.ts:22](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/auth.module.ts#L22) | Unresolved collection entry |
| 64 | `NEST-MOD-004` | [backend/src/auth/auth.module.ts:23](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/auth.module.ts#L23) | Unresolved collection entry |
| 65 | `NEST-MOD-004` | [backend/src/common/common.module.ts:7](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/common/common.module.ts#L7) | Unresolved collection entry |
| 66 | `NEST-MOD-004` | [backend/src/health/health.module.ts:8](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/health/health.module.ts#L8) | Unresolved collection entry |
| 67 | `NEST-MOD-004` | [backend/src/mailer/mailer.module.ts:7](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/mailer/mailer.module.ts#L7) | Unresolved collection entry |
| 68 | `NEST-MOD-004` | [backend/src/reports/reports.module.ts:18](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/reports/reports.module.ts#L18) | Unresolved collection entry |
| 69 | `NEST-MOD-004` | [backend/src/reports/storage/report-storage.module.ts:8](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/reports/storage/report-storage.module.ts#L8) | Unresolved collection entry |
| 70 | `NEST-MOD-005` | [backend/src/app.module.ts:28](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/app.module.ts#L28) | Unresolved collection entry |
| 71 | `NEST-MOD-005` | [backend/src/app.module.ts:33](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/app.module.ts#L33) | Unresolved collection entry |
| 72 | `NEST-MOD-005` | [backend/src/auth/auth.module.ts:22](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/auth.module.ts#L22) | Unresolved collection entry |
| 73 | `NEST-MOD-005` | [backend/src/auth/auth.module.ts:23](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/auth.module.ts#L23) | Unresolved collection entry |
| 74 | `NEST-MOD-005` | [backend/src/common/common.module.ts:7](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/common/common.module.ts#L7) | Unresolved collection entry |
| 75 | `NEST-MOD-005` | [backend/src/health/health.module.ts:8](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/health/health.module.ts#L8) | Unresolved collection entry |
| 76 | `NEST-MOD-005` | [backend/src/mailer/mailer.module.ts:7](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/mailer/mailer.module.ts#L7) | Unresolved collection entry |
| 77 | `NEST-MOD-005` | [backend/src/reports/reports.module.ts:18](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/reports/reports.module.ts#L18) | Unresolved collection entry |
| 78 | `NEST-MOD-005` | [backend/src/reports/storage/report-storage.module.ts:8](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/reports/storage/report-storage.module.ts#L8) | Unresolved collection entry |
| 79 | `NEST-MOD-008` | [backend/src/auth/auth.module.ts:45](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/auth.module.ts#L45) | Unresolved collection entry |
| 80 | `NEST-MOD-008` | [backend/src/auth/auth.module.ts:45](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/auth.module.ts#L45) | Unresolved collection entry |
| 81 | `NEST-MOD-009` | [backend/src/auth/auth.module.ts:45](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/auth.module.ts#L45) | Unresolved local export token |
| 82 | `NEST-MOD-009` | [backend/src/auth/auth.module.ts:45](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/auth.module.ts#L45) | Unresolved local export token |
| 83 | `NEST-PASSPORT-001` | [backend/src/auth/strategies/jwt.strategy.ts:12](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/strategies/jwt.strategy.ts#L12) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 84 | `NEST-PRV-001` | [backend/src/app.module.ts:69](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/app.module.ts#L69) | Unresolved registration strategy |
| 85 | `NEST-REFLECTOR-001` | [backend/src/auth/guards/jwt-auth.guard.ts:46](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/guards/jwt-auth.guard.ts#L46) | Unresolved argument of @nestjs/core#Reflector |
| 86 | `NEST-REFLECTOR-001` | [backend/src/auth/guards/roles.guard.ts:12](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/auth/guards/roles.guard.ts#L12) | Unresolved argument of @nestjs/core#Reflector |
| 87 | `NEST-TEST-001` | [backend/src/app.controller.spec.ts:14](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 88 | `NEST-TEST-001` | [backend/src/app.controller.spec.ts:14](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 89 | `NEST-TEST-001` | [backend/src/prisma/prisma.service.spec.ts:13](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/prisma/prisma.service.spec.ts#L13) | Unresolved lookup lifetime |
| 90 | `NEST-TEST-001` | [backend/src/prisma/prisma.service.spec.ts:13](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/prisma/prisma.service.spec.ts#L13) | Unresolved lookup lifetime |
| 91 | `NEST-THROTTLE-005` | [backend/src/app.setup.spec.ts:19](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/app.setup.spec.ts#L19) | Unresolved argument of @nestjs/throttler#Throttle |
| 92 | `NEST-THROTTLE-006` | [backend/src/app.setup.spec.ts:19](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/app.setup.spec.ts#L19) | Cannot verify @nestjs/throttler#Throttle default |
| 93 | `NEXT-LINK-001` | [components/app-shell/app-sidebar.tsx:64](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/components/app-shell/app-sidebar.tsx#L64) | Cannot verify next/link#default href, as |
| 94 | `NEXT-LINK-001` | [components/app-shell/notifications-menu.tsx:83](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/components/app-shell/notifications-menu.tsx#L83) | Cannot verify next/link#default href, as |
| 95 | `NEXT-LINK-001` | [components/app-shell/status-view.tsx:22](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/components/app-shell/status-view.tsx#L22) | Cannot verify next/link#default href, as |
| 96 | `NODEMAILER-002` | [backend/src/mailer/mail.service.ts:39](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/mailer/mail.service.ts#L39) | A condition decides whether nodemailer#default.createTransport runs |
| 97 | `NODEMAILER-003` | [backend/src/mailer/mail.service.ts:39](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/mailer/mail.service.ts#L39) | A condition decides whether nodemailer#default.createTransport runs |
| 98 | `NODEMAILER-004` | [backend/src/mailer/mail.service.ts:39](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/mailer/mail.service.ts#L39) | A condition decides whether nodemailer#default.createTransport runs |
| 99 | `NODEMAILER-007` | [backend/src/mailer/mail.service.ts:39](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/mailer/mail.service.ts#L39) | A condition decides whether nodemailer#default.createTransport runs |
| 100 | `NODEMAILER-008` | [backend/src/mailer/mail.service.ts:39](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/mailer/mail.service.ts#L39) | A condition decides whether nodemailer#default.createTransport runs |
| 101 | `NODEMAILER-009` | [backend/src/mailer/mail.service.ts:39](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/mailer/mail.service.ts#L39) | A condition decides whether nodemailer#default.createTransport runs |
| 102 | `NODEMAILER-010` | [backend/src/mailer/mail.service.ts:39](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/mailer/mail.service.ts#L39) | A condition decides whether nodemailer#default.createTransport runs |
| 103 | `PG-001` | [backend/src/connections/testing/postgres-connection-tester.ts:32](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/connections/testing/postgres-connection-tester.ts#L32) | Unresolved argument of pg#Client |
| 104 | `PG-002` | [backend/src/excel-sources/excel-table-store.ts:328](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/excel-sources/excel-table-store.ts#L328) | Unresolved argument of pg#Pool |
| 105 | `PG-002` | [backend/src/excel-sources/excel-table-store.ts:347](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/excel-sources/excel-table-store.ts#L347) | Unresolved argument of pg#Pool |
| 106 | `PG-004` | [backend/src/connections/testing/postgres-connection-tester.ts:32](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/connections/testing/postgres-connection-tester.ts#L32) | Unresolved argument of pg#Client |
| 107 | `PG-004` | [backend/src/data-engine/advanced-filters.integration.spec.ts:77](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/advanced-filters.integration.spec.ts#L77) | Unresolved condition argument of pg#Client |
| 108 | `PG-004` | [backend/src/data-engine/advanced-filters.integration.spec.ts:81](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/advanced-filters.integration.spec.ts#L81) | Unresolved condition argument of pg#Client |
| 109 | `PG-004` | [backend/src/data-engine/advanced-filters.integration.spec.ts:98](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/advanced-filters.integration.spec.ts#L98) | Unresolved condition argument of pg#Client |
| 110 | `PG-004` | [backend/src/data-engine/advanced-filters.integration.spec.ts:115](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/advanced-filters.integration.spec.ts#L115) | Unresolved condition argument of pg#Client |
| 111 | `PG-004` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:32](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L32) | Unresolved condition argument of pg#Client |
| 112 | `PG-004` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:33](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L33) | Unresolved condition argument of pg#Client |
| 113 | `PG-004` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:36](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L36) | Unresolved condition argument of pg#Client |
| 114 | `PG-004` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:37](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L37) | Unresolved condition argument of pg#Client |
| 115 | `PG-004` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:40](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L40) | Unresolved condition argument of pg#Client |
| 116 | `PG-004` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:45](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L45) | Unresolved condition argument of pg#Client |
| 117 | `PG-004` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:100](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L100) | Unresolved condition argument of pg#Client |
| 118 | `PG-004` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:144](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L144) | Unresolved condition argument of pg#Client |
| 119 | `PG-004` | [backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts:31](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts#L31) | Unresolved condition argument of pg#Client |
| 120 | `PG-004` | [backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts:34](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts#L34) | Unresolved condition argument of pg#Client |
| 121 | `PG-004` | [backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts:53](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts#L53) | Unresolved condition argument of pg#Client |
| 122 | `PG-004` | [backend/test/data-flows.e2e-spec.ts:35](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L35) | Unresolved condition argument of pg#default.Client |
| 123 | `PG-004` | [backend/test/data-flows.e2e-spec.ts:36](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L36) | Unresolved condition argument of pg#default.Client |
| 124 | `PG-004` | [backend/test/data-flows.e2e-spec.ts:37](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L37) | Unresolved condition argument of pg#default.Client |
| 125 | `PG-004` | [backend/test/data-flows.e2e-spec.ts:40](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L40) | Unresolved condition argument of pg#default.Client |
| 126 | `PG-004` | [backend/test/data-flows.e2e-spec.ts:49](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L49) | Unresolved condition argument of pg#default.Client |
| 127 | `PG-004` | [backend/test/e2e/setup.ts:54](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/e2e/setup.ts#L54) | Unresolved condition argument of pg#default.Client |
| 128 | `PG-004` | [backend/test/excel.e2e-spec.ts:46](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/excel.e2e-spec.ts#L46) | Unresolved condition argument of pg#default.Client |
| 129 | `PG-004` | [backend/test/excel.e2e-spec.ts:47](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/excel.e2e-spec.ts#L47) | Unresolved condition argument of pg#default.Client |
| 130 | `PG-004` | [backend/test/excel.e2e-spec.ts:53](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/excel.e2e-spec.ts#L53) | Unresolved condition argument of pg#default.Client |
| 131 | `PG-005` | [backend/src/excel-sources/excel-table-store.ts:328](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/excel-sources/excel-table-store.ts#L328) | Unresolved argument of pg#Pool |
| 132 | `PG-005` | [backend/src/excel-sources/excel-table-store.ts:347](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/excel-sources/excel-table-store.ts#L347) | Unresolved argument of pg#Pool |
| 133 | `PG-006` | [backend/src/connections/testing/postgres-connection-tester.ts:32](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/connections/testing/postgres-connection-tester.ts#L32) | Unresolved argument of pg#Client |
| 134 | `PG-006` | [backend/src/data-engine/advanced-filters.integration.spec.ts:77](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/advanced-filters.integration.spec.ts#L77) | Unresolved argument of pg#Client |
| 135 | `PG-006` | [backend/src/data-engine/advanced-filters.integration.spec.ts:81](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/advanced-filters.integration.spec.ts#L81) | Unresolved argument of pg#Client |
| 136 | `PG-006` | [backend/src/data-engine/advanced-filters.integration.spec.ts:98](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/advanced-filters.integration.spec.ts#L98) | Unresolved argument of pg#Client |
| 137 | `PG-006` | [backend/src/data-engine/advanced-filters.integration.spec.ts:115](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/advanced-filters.integration.spec.ts#L115) | Unresolved argument of pg#Client |
| 138 | `PG-006` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:32](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L32) | Unresolved argument of pg#Client |
| 139 | `PG-006` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:33](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L33) | Unresolved argument of pg#Client |
| 140 | `PG-006` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:36](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L36) | Unresolved argument of pg#Client |
| 141 | `PG-006` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:37](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L37) | Unresolved argument of pg#Client |
| 142 | `PG-006` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:40](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L40) | Unresolved argument of pg#Client |
| 143 | `PG-006` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:45](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L45) | Unresolved argument of pg#Client |
| 144 | `PG-006` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:100](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L100) | Unresolved argument of pg#Client |
| 145 | `PG-006` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:144](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L144) | Unresolved argument of pg#Client |
| 146 | `PG-006` | [backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts:31](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts#L31) | Unresolved argument of pg#Client |
| 147 | `PG-006` | [backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts:34](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts#L34) | Unresolved argument of pg#Client |
| 148 | `PG-006` | [backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts:53](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts#L53) | Unresolved argument of pg#Client |
| 149 | `PG-006` | [backend/src/excel-sources/excel-table-store.ts:328](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/excel-sources/excel-table-store.ts#L328) | Unresolved argument of pg#Pool |
| 150 | `PG-006` | [backend/src/excel-sources/excel-table-store.ts:347](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/excel-sources/excel-table-store.ts#L347) | Unresolved argument of pg#Pool |
| 151 | `PG-006` | [backend/test/data-flows.e2e-spec.ts:35](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L35) | Unresolved argument of pg#default.Client |
| 152 | `PG-006` | [backend/test/data-flows.e2e-spec.ts:36](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L36) | Unresolved argument of pg#default.Client |
| 153 | `PG-006` | [backend/test/data-flows.e2e-spec.ts:37](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L37) | Unresolved argument of pg#default.Client |
| 154 | `PG-006` | [backend/test/data-flows.e2e-spec.ts:40](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L40) | Unresolved argument of pg#default.Client |
| 155 | `PG-006` | [backend/test/data-flows.e2e-spec.ts:49](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L49) | Unresolved argument of pg#default.Client |
| 156 | `PG-006` | [backend/test/e2e/setup.ts:54](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/e2e/setup.ts#L54) | Unresolved argument of pg#default.Client |
| 157 | `PG-006` | [backend/test/excel.e2e-spec.ts:46](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/excel.e2e-spec.ts#L46) | Unresolved argument of pg#default.Client |
| 158 | `PG-006` | [backend/test/excel.e2e-spec.ts:47](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/excel.e2e-spec.ts#L47) | Unresolved argument of pg#default.Client |
| 159 | `PG-006` | [backend/test/excel.e2e-spec.ts:53](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/excel.e2e-spec.ts#L53) | Unresolved argument of pg#default.Client |
| 160 | `PG-008` | [backend/src/connections/testing/postgres-connection-tester.ts:32](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/connections/testing/postgres-connection-tester.ts#L32) | Cannot verify pg#Client text |
| 161 | `PG-008` | [backend/src/data-engine/advanced-filters.integration.spec.ts:77](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/advanced-filters.integration.spec.ts#L77) | Cannot verify pg#Client text |
| 162 | `PG-008` | [backend/src/data-engine/advanced-filters.integration.spec.ts:81](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/advanced-filters.integration.spec.ts#L81) | Cannot verify pg#Client text |
| 163 | `PG-008` | [backend/src/data-engine/advanced-filters.integration.spec.ts:98](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/advanced-filters.integration.spec.ts#L98) | Cannot verify pg#Client text |
| 164 | `PG-008` | [backend/src/data-engine/advanced-filters.integration.spec.ts:115](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/advanced-filters.integration.spec.ts#L115) | Cannot verify pg#Client text |
| 165 | `PG-008` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:32](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L32) | Cannot verify pg#Client text |
| 166 | `PG-008` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:33](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L33) | Cannot verify pg#Client text |
| 167 | `PG-008` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:36](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L36) | Cannot verify pg#Client text |
| 168 | `PG-008` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:37](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L37) | Cannot verify pg#Client text |
| 169 | `PG-008` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:40](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L40) | Cannot verify pg#Client text |
| 170 | `PG-008` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:45](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L45) | Cannot verify pg#Client text |
| 171 | `PG-008` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:100](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L100) | Cannot verify pg#Client text |
| 172 | `PG-008` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:144](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L144) | Cannot verify pg#Client text |
| 173 | `PG-008` | [backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts:31](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts#L31) | Cannot verify pg#Client text |
| 174 | `PG-008` | [backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts:34](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts#L34) | Cannot verify pg#Client text |
| 175 | `PG-008` | [backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts:53](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts#L53) | Cannot verify pg#Client text |
| 176 | `PG-008` | [backend/src/excel-sources/excel-table-store.ts:328](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/excel-sources/excel-table-store.ts#L328) | Cannot verify pg#Pool text |
| 177 | `PG-008` | [backend/src/excel-sources/excel-table-store.ts:347](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/excel-sources/excel-table-store.ts#L347) | Cannot verify pg#Pool text |
| 178 | `PG-008` | [backend/test/data-flows.e2e-spec.ts:35](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L35) | Cannot verify pg#default.Client text |
| 179 | `PG-008` | [backend/test/data-flows.e2e-spec.ts:36](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L36) | Cannot verify pg#default.Client text |
| 180 | `PG-008` | [backend/test/data-flows.e2e-spec.ts:37](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L37) | Cannot verify pg#default.Client text |
| 181 | `PG-008` | [backend/test/data-flows.e2e-spec.ts:40](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L40) | Cannot verify pg#default.Client text |
| 182 | `PG-008` | [backend/test/data-flows.e2e-spec.ts:49](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L49) | Cannot verify pg#default.Client text |
| 183 | `PG-008` | [backend/test/e2e/setup.ts:54](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/e2e/setup.ts#L54) | Cannot verify pg#default.Client text |
| 184 | `PG-008` | [backend/test/excel.e2e-spec.ts:46](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/excel.e2e-spec.ts#L46) | Cannot verify pg#default.Client text |
| 185 | `PG-008` | [backend/test/excel.e2e-spec.ts:47](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/excel.e2e-spec.ts#L47) | Cannot verify pg#default.Client text |
| 186 | `PG-008` | [backend/test/excel.e2e-spec.ts:53](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/excel.e2e-spec.ts#L53) | Cannot verify pg#default.Client text |
| 187 | `PG-010` | [backend/src/connections/testing/postgres-connection-tester.ts:32](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/connections/testing/postgres-connection-tester.ts#L32) | Unresolved argument of pg#Client |
| 188 | `PG-010` | [backend/src/data-engine/advanced-filters.integration.spec.ts:77](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/advanced-filters.integration.spec.ts#L77) | Unresolved condition argument of pg#Client |
| 189 | `PG-010` | [backend/src/data-engine/advanced-filters.integration.spec.ts:81](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/advanced-filters.integration.spec.ts#L81) | Unresolved condition argument of pg#Client |
| 190 | `PG-010` | [backend/src/data-engine/advanced-filters.integration.spec.ts:98](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/advanced-filters.integration.spec.ts#L98) | Unresolved condition argument of pg#Client |
| 191 | `PG-010` | [backend/src/data-engine/advanced-filters.integration.spec.ts:115](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/advanced-filters.integration.spec.ts#L115) | Unresolved condition argument of pg#Client |
| 192 | `PG-010` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:32](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L32) | Unresolved condition argument of pg#Client |
| 193 | `PG-010` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:33](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L33) | Unresolved condition argument of pg#Client |
| 194 | `PG-010` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:36](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L36) | Unresolved condition argument of pg#Client |
| 195 | `PG-010` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:37](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L37) | Unresolved condition argument of pg#Client |
| 196 | `PG-010` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:40](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L40) | Unresolved condition argument of pg#Client |
| 197 | `PG-010` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:45](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L45) | Unresolved condition argument of pg#Client |
| 198 | `PG-010` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:100](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L100) | Unresolved condition argument of pg#Client |
| 199 | `PG-010` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:144](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L144) | Unresolved condition argument of pg#Client |
| 200 | `PG-010` | [backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts:31](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts#L31) | Unresolved condition argument of pg#Client |
| 201 | `PG-010` | [backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts:34](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts#L34) | Unresolved condition argument of pg#Client |
| 202 | `PG-010` | [backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts:53](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts#L53) | Unresolved condition argument of pg#Client |
| 203 | `PG-010` | [backend/src/excel-sources/excel-table-store.ts:328](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/excel-sources/excel-table-store.ts#L328) | Unresolved argument of pg#Pool |
| 204 | `PG-010` | [backend/src/excel-sources/excel-table-store.ts:347](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/excel-sources/excel-table-store.ts#L347) | Unresolved argument of pg#Pool |
| 205 | `PG-010` | [backend/test/data-flows.e2e-spec.ts:35](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L35) | Unresolved condition argument of pg#default.Client |
| 206 | `PG-010` | [backend/test/data-flows.e2e-spec.ts:36](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L36) | Unresolved condition argument of pg#default.Client |
| 207 | `PG-010` | [backend/test/data-flows.e2e-spec.ts:37](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L37) | Unresolved condition argument of pg#default.Client |
| 208 | `PG-010` | [backend/test/data-flows.e2e-spec.ts:40](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L40) | Unresolved condition argument of pg#default.Client |
| 209 | `PG-010` | [backend/test/data-flows.e2e-spec.ts:49](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L49) | Unresolved condition argument of pg#default.Client |
| 210 | `PG-010` | [backend/test/e2e/setup.ts:54](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/e2e/setup.ts#L54) | Unresolved condition argument of pg#default.Client |
| 211 | `PG-010` | [backend/test/excel.e2e-spec.ts:46](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/excel.e2e-spec.ts#L46) | Unresolved condition argument of pg#default.Client |
| 212 | `PG-010` | [backend/test/excel.e2e-spec.ts:47](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/excel.e2e-spec.ts#L47) | Unresolved condition argument of pg#default.Client |
| 213 | `PG-010` | [backend/test/excel.e2e-spec.ts:53](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/excel.e2e-spec.ts#L53) | Unresolved condition argument of pg#default.Client |
| 214 | `PG-011` | [backend/src/connections/testing/postgres-connection-tester.ts:24](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/connections/testing/postgres-connection-tester.ts#L24) | Cannot verify pg#Client sslnegotiation |
| 215 | `PG-011` | [backend/src/data-engine/advanced-filters.integration.spec.ts:66](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/advanced-filters.integration.spec.ts#L66) | Cannot verify pg#Client sslnegotiation |
| 216 | `PG-011` | [backend/src/data-engine/pagination/pagination.integration.spec.ts:25](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pagination/pagination.integration.spec.ts#L25) | Cannot verify pg#Client sslnegotiation |
| 217 | `PG-011` | [backend/src/data-engine/pool/data-source-pool.integration.spec.ts:21](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/pool/data-source-pool.integration.spec.ts#L21) | Cannot verify pg#Client sslnegotiation |
| 218 | `PG-011` | [backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts:20](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/data-engine/postgres-mongodb-cross-join.integration.spec.ts#L20) | Cannot verify pg#Client sslnegotiation |
| 219 | `PG-011` | [backend/test/data-flows.e2e-spec.ts:22](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/data-flows.e2e-spec.ts#L22) | Cannot verify pg#default.Client sslnegotiation |
| 220 | `PG-011` | [backend/test/e2e/setup.ts:51](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/e2e/setup.ts#L51) | Cannot verify pg#default.Client sslnegotiation |
| 221 | `PG-011` | [backend/test/excel.e2e-spec.ts:17](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/test/excel.e2e-spec.ts#L17) | Cannot verify pg#default.Client sslnegotiation |
| 222 | `PG-014` | [backend/src/connections/testing/postgres-connection-tester.ts:24](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/connections/testing/postgres-connection-tester.ts#L24) | Cannot verify pg#Client ssl |
| 223 | `PG-019` | [backend/src/excel-sources/excel-table-store.ts:328](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/excel-sources/excel-table-store.ts#L328) | Unresolved argument of pg#Pool |
| 224 | `PG-019` | [backend/src/excel-sources/excel-table-store.ts:347](https://github.com/InahJoer/DataNexus/blob/d506cd9c5f7031504acf4309a83a3e97e863278b/backend/src/excel-sources/excel-table-store.ts#L347) | Unresolved argument of pg#Pool |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.4.2 | 0 | 649 | 82 | 0 |
| `next` | 16.4.3 | 0 | 130 | 3 | 405 |
| `pg` | 8.23.1 | 0 | 92 | 122 | 20 |
| `react` | 19.3.1 | 0 | 160 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 116 |
| `@nestjs/throttler` | 6.7.1 | 0 | 30 | 2 | 0 |
| `@prisma/client` | 6.4.1 | 0 | 0 | 0 | 14 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `nodemailer` | 10.2.1 | 0 | 4 | 7 | 3 |
| `openapi-fetch` | 0.17.0 | 0 | 11 | 0 | 3 |
| `@nestjs/testing` | 12.4.2 | 0 | 4 | 4 | 0 |
| `bullmq` | 5.81.5 | 0 | 0 | 0 | 8 |
| `mysql2` | 3.24.5 | 0 | 2 | 2 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 2 | 0 | 1 |
| `@nestjs/jwt` | 12.0.2 | 0 | 2 | 1 | 0 |
| `@nestjs/cli` | 12.0.8 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 1 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 0 | 0 | 1 |
| `supertest` | 7.3.1 | 0 | 1 | 0 | 0 |
| `@nestjs/schedule` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,088** | **224** | **585** |

<details>
<summary>Results by rule (133 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 1 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 1 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 0 | 1 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 1 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 0 | 1 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 0 | 1 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 1 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 1 |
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
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 0 | 2 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 2 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 1 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 18 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 6 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 110 | 18 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 127 | 1 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 16 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 4 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 54 | 9 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 54 | 9 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 54 | 9 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 54 | 9 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 54 | 9 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 48 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 18 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 25 | 2 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 2 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 5 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 4 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 4 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 15 | 1 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 15 | 1 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 3 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 162 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 16 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 162 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 18 | 0 | 18 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 9 | 0 | 9 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 16 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 32 | 3 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 18 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 17 | 0 | 9 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 18 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 16 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 1 | 0 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 10 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 25 | 1 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 2 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 25 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 2 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 27 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 27 | 1 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 25 | 0 | 3 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 1 | 27 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 8 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 0 | 0 | 1 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 1 | 7 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 7 | 0 | 1 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 7 | 0 | 1 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 0 | 0 | 1 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 2 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 25 | 0 | 1 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 3 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 2 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 2 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 2 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 2 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 2 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 2 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 2 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 38 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 22 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 98 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 3 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 93 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 8 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 10 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.4.1 (rules cover 7.x), `bullmq` 5.81.5 (rules cover 6.x), `helmet` 8.3.0 (rules cover 9.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/schedule`, `@nestjs/terminus`, `passport`, `react-dom`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 43 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@google-cloud/firestore`, `@google-cloud/storage`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/bcrypt`, `@types/express`, `@types/mssql`, `@types/node`, `@types/nodemailer`, `@types/passport-jwt`, `@types/pdfkit`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/swagger-ui-express`, `@vitest/coverage-v8`, `bcrypt`, `class-transformer`, `class-validator`, `cron`, `docx`, `exceljs`, `firebase-admin`, `handlebars`, `js-yaml`, `mongodb`, `mongodb-memory-server`, `mssql`, `openapi-typescript`, `oxlint`, `oxlint-tsgolint`, `passport-jwt`, `pdfkit`, `prettier`, `prisma`, `reflect-metadata`, `source-map-support`, `swagger-ui-express`, `typescript`, `unzipper`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/InahJoer/DataNexus.git
cd DataNexus
git checkout d506cd9c5f7031504acf4309a83a3e97e863278b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
