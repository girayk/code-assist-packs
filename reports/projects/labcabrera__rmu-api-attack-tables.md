# labcabrera/rmu-api-attack-tables

The scan reported no problems. 79 of the 552 checks stayed open.

| | |
|---|---|
| Project | [labcabrera/rmu-api-attack-tables](https://github.com/labcabrera/rmu-api-attack-tables), "Attack, critical, fumble and spell casting tables API for RMU" |
| Commit | [`04e2532`](https://github.com/labcabrera/rmu-api-attack-tables/tree/04e253295307c57688d358dd06a4e10b6246b83a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 108 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 552 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 443 | The code follows the rule |
| Open | 79 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 30 | The rule does not concern this place or the installed version |
| **Total** | **552** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [labcabrera__rmu-api-attack-tables.csv](labcabrera__rmu-api-attack-tables.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 36 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 25 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 18 | Another function builds it. |
| **Total** | **79** | |

<details>
<summary>All 79 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CONFIG-005` | [src/app.module.ts:13](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/app.module.ts#L13) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 2 | `NEST-CQRS-005` | [src/modules/attack-tables/interfaces/http/attack-table.controller.ts:45](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/attack-tables/interfaces/http/attack-table.controller.ts#L45) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 3 | `NEST-CQRS-005` | [src/modules/attack-tables/interfaces/http/attack-table.controller.ts:60](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/attack-tables/interfaces/http/attack-table.controller.ts#L60) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 4 | `NEST-CQRS-005` | [src/modules/attack-tables/interfaces/http/attack-table.controller.ts:76](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/attack-tables/interfaces/http/attack-table.controller.ts#L76) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 5 | `NEST-CQRS-005` | [src/modules/attack-tables/interfaces/http/attack-table.controller.ts:108](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/attack-tables/interfaces/http/attack-table.controller.ts#L108) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 6 | `NEST-CQRS-005` | [src/modules/critical-tables/interfaces/http/critical-table.controller.ts:47](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/critical-tables/interfaces/http/critical-table.controller.ts#L47) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 7 | `NEST-CQRS-005` | [src/modules/critical-tables/interfaces/http/critical-table.controller.ts:62](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/critical-tables/interfaces/http/critical-table.controller.ts#L62) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 8 | `NEST-CQRS-005` | [src/modules/critical-tables/interfaces/http/critical-table.controller.ts:77](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/critical-tables/interfaces/http/critical-table.controller.ts#L77) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 9 | `NEST-CQRS-005` | [src/modules/critical-tables/interfaces/http/critical-table.controller.ts:122](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/critical-tables/interfaces/http/critical-table.controller.ts#L122) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 10 | `NEST-CQRS-005` | [src/modules/fumble-tables/interfaces/http/fumble-table.controller.ts:43](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/fumble-tables/interfaces/http/fumble-table.controller.ts#L43) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 11 | `NEST-CQRS-005` | [src/modules/fumble-tables/interfaces/http/fumble-table.controller.ts:56](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/fumble-tables/interfaces/http/fumble-table.controller.ts#L56) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 12 | `NEST-CQRS-005` | [src/modules/fumble-tables/interfaces/http/fumble-table.controller.ts:72](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/fumble-tables/interfaces/http/fumble-table.controller.ts#L72) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 13 | `NEST-CQRS-005` | [src/modules/spell-casting-tables/interfaces/http/spell-failure-tables.controller.ts:49](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/spell-casting-tables/interfaces/http/spell-failure-tables.controller.ts#L49) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 14 | `NEST-CQRS-005` | [src/modules/spell-casting-tables/interfaces/http/spell-failure-tables.controller.ts:70](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/spell-casting-tables/interfaces/http/spell-failure-tables.controller.ts#L70) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 15 | `NEST-CQRS-005` | [src/modules/spell-casting-tables/interfaces/http/spellcasting-tables.controller.ts:26](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/spell-casting-tables/interfaces/http/spellcasting-tables.controller.ts#L26) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 16 | `NEST-DI-002` | [src/bootstrap/http.ts:20](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/bootstrap/http.ts#L20) | Unresolved lookup lifetime |
| 17 | `NEST-DI-002` | [src/main.ts:15](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/main.ts#L15) | Unresolved lookup lifetime |
| 18 | `NEST-DI-003` | [src/bootstrap/http.ts:20](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/bootstrap/http.ts#L20) | Unresolved lookup lifetime |
| 19 | `NEST-DI-003` | [src/main.ts:15](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/main.ts#L15) | Unresolved lookup lifetime |
| 20 | `NEST-DI-006` | [src/modules/attack-tables/interfaces/http/attack-table.controller.ts:27](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/attack-tables/interfaces/http/attack-table.controller.ts#L27) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/modules/critical-tables/interfaces/http/critical-table.controller.ts:33](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/critical-tables/interfaces/http/critical-table.controller.ts#L33) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/modules/fumble-tables/interfaces/http/fumble-table.controller.ts:25](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/fumble-tables/interfaces/http/fumble-table.controller.ts#L25) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [src/modules/shared/infrastructure/files/table-paths.ts:26](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/infrastructure/files/table-paths.ts#L26) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [src/modules/shared/infrastructure/security/jwt.strategy.ts:20](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/infrastructure/security/jwt.strategy.ts#L20) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/modules/shared/interfaces/http/health.controller.ts:12](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/interfaces/http/health.controller.ts#L12) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/modules/shared/interfaces/http/health.controller.ts:13](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/interfaces/http/health.controller.ts#L13) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/modules/spell-casting-tables/interfaces/http/spell-failure-tables.controller.ts:20](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/spell-casting-tables/interfaces/http/spell-failure-tables.controller.ts#L20) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/modules/spell-casting-tables/interfaces/http/spellcasting-tables.controller.ts:14](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/spell-casting-tables/interfaces/http/spellcasting-tables.controller.ts#L14) | Unsupported or implicit key |
| 29 | `NEST-GLOBAL-001` | [src/modules/shared/shared.module.ts:29](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L29) | Unresolved shared registration |
| 30 | `NEST-GLOBAL-002` | [src/modules/shared/shared.module.ts:29](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L29) | Unresolved shared registration |
| 31 | `NEST-GLOBAL-003` | [src/modules/shared/shared.module.ts:29](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L29) | Unresolved shared registration |
| 32 | `NEST-HEALTH-002` | [src/modules/shared/interfaces/http/health.controller.ts:21](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/interfaces/http/health.controller.ts#L21) | Unresolved unit value |
| 33 | `NEST-HEALTH-002` | [src/modules/shared/interfaces/http/health.controller.ts:22](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/interfaces/http/health.controller.ts#L22) | Unresolved unit value |
| 34 | `NEST-MOD-001` | [src/app.module.ts:13](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/app.module.ts#L13) | Unresolved import marker |
| 35 | `NEST-MOD-001` | [src/modules/attack-tables/attack-tables.module.ts:14](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/attack-tables/attack-tables.module.ts#L14) | Unresolved import marker |
| 36 | `NEST-MOD-001` | [src/modules/critical-tables/critical-tables.module.ts:14](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/critical-tables/critical-tables.module.ts#L14) | Unresolved import marker |
| 37 | `NEST-MOD-001` | [src/modules/fumble-tables/fumble-tables.module.ts:13](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/fumble-tables/fumble-tables.module.ts#L13) | Unresolved import marker |
| 38 | `NEST-MOD-001` | [src/modules/shared/shared.module.ts:15](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L15) | Unresolved import marker |
| 39 | `NEST-MOD-001` | [src/modules/shared/shared.module.ts:16](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L16) | Unresolved import marker |
| 40 | `NEST-MOD-001` | [src/modules/shared/shared.module.ts:17](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L17) | Unresolved import marker |
| 41 | `NEST-MOD-001` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L19) | Unresolved import marker |
| 42 | `NEST-MOD-001` | [src/modules/spell-casting-tables/spell-casting-tables.module.ts:14](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/spell-casting-tables/spell-casting-tables.module.ts#L14) | Unresolved import marker |
| 43 | `NEST-MOD-002` | [src/app.module.ts:13](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/app.module.ts#L13) | Unresolved import marker |
| 44 | `NEST-MOD-002` | [src/modules/attack-tables/attack-tables.module.ts:14](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/attack-tables/attack-tables.module.ts#L14) | Unresolved import marker |
| 45 | `NEST-MOD-002` | [src/modules/critical-tables/critical-tables.module.ts:14](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/critical-tables/critical-tables.module.ts#L14) | Unresolved import marker |
| 46 | `NEST-MOD-002` | [src/modules/fumble-tables/fumble-tables.module.ts:13](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/fumble-tables/fumble-tables.module.ts#L13) | Unresolved import marker |
| 47 | `NEST-MOD-002` | [src/modules/shared/shared.module.ts:15](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L15) | Unresolved import marker |
| 48 | `NEST-MOD-002` | [src/modules/shared/shared.module.ts:16](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L16) | Unresolved import marker |
| 49 | `NEST-MOD-002` | [src/modules/shared/shared.module.ts:17](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L17) | Unresolved import marker |
| 50 | `NEST-MOD-002` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L19) | Unresolved import marker |
| 51 | `NEST-MOD-002` | [src/modules/spell-casting-tables/spell-casting-tables.module.ts:14](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/spell-casting-tables/spell-casting-tables.module.ts#L14) | Unresolved import marker |
| 52 | `NEST-MOD-003` | [src/app.module.ts:13](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/app.module.ts#L13) | Unresolved import marker |
| 53 | `NEST-MOD-003` | [src/modules/attack-tables/attack-tables.module.ts:14](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/attack-tables/attack-tables.module.ts#L14) | Unresolved import marker |
| 54 | `NEST-MOD-003` | [src/modules/critical-tables/critical-tables.module.ts:14](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/critical-tables/critical-tables.module.ts#L14) | Unresolved import marker |
| 55 | `NEST-MOD-003` | [src/modules/fumble-tables/fumble-tables.module.ts:13](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/fumble-tables/fumble-tables.module.ts#L13) | Unresolved import marker |
| 56 | `NEST-MOD-003` | [src/modules/shared/shared.module.ts:15](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L15) | Unresolved import marker |
| 57 | `NEST-MOD-003` | [src/modules/shared/shared.module.ts:16](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L16) | Unresolved import marker |
| 58 | `NEST-MOD-003` | [src/modules/shared/shared.module.ts:17](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L17) | Unresolved import marker |
| 59 | `NEST-MOD-003` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L19) | Unresolved import marker |
| 60 | `NEST-MOD-003` | [src/modules/spell-casting-tables/spell-casting-tables.module.ts:14](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/spell-casting-tables/spell-casting-tables.module.ts#L14) | Unresolved import marker |
| 61 | `NEST-MOD-004` | [src/app.module.ts:13](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/app.module.ts#L13) | Unresolved collection entry |
| 62 | `NEST-MOD-004` | [src/modules/attack-tables/attack-tables.module.ts:14](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/attack-tables/attack-tables.module.ts#L14) | Unresolved collection entry |
| 63 | `NEST-MOD-004` | [src/modules/critical-tables/critical-tables.module.ts:14](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/critical-tables/critical-tables.module.ts#L14) | Unresolved collection entry |
| 64 | `NEST-MOD-004` | [src/modules/fumble-tables/fumble-tables.module.ts:13](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/fumble-tables/fumble-tables.module.ts#L13) | Unresolved collection entry |
| 65 | `NEST-MOD-004` | [src/modules/shared/shared.module.ts:15](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L15) | Unresolved collection entry |
| 66 | `NEST-MOD-004` | [src/modules/shared/shared.module.ts:16](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L16) | Unresolved collection entry |
| 67 | `NEST-MOD-004` | [src/modules/shared/shared.module.ts:17](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L17) | Unresolved collection entry |
| 68 | `NEST-MOD-004` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L19) | Unresolved collection entry |
| 69 | `NEST-MOD-004` | [src/modules/spell-casting-tables/spell-casting-tables.module.ts:14](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/spell-casting-tables/spell-casting-tables.module.ts#L14) | Unresolved collection entry |
| 70 | `NEST-MOD-005` | [src/app.module.ts:13](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/app.module.ts#L13) | Unresolved collection entry |
| 71 | `NEST-MOD-005` | [src/modules/attack-tables/attack-tables.module.ts:14](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/attack-tables/attack-tables.module.ts#L14) | Unresolved collection entry |
| 72 | `NEST-MOD-005` | [src/modules/critical-tables/critical-tables.module.ts:14](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/critical-tables/critical-tables.module.ts#L14) | Unresolved collection entry |
| 73 | `NEST-MOD-005` | [src/modules/fumble-tables/fumble-tables.module.ts:13](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/fumble-tables/fumble-tables.module.ts#L13) | Unresolved collection entry |
| 74 | `NEST-MOD-005` | [src/modules/shared/shared.module.ts:15](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L15) | Unresolved collection entry |
| 75 | `NEST-MOD-005` | [src/modules/shared/shared.module.ts:16](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L16) | Unresolved collection entry |
| 76 | `NEST-MOD-005` | [src/modules/shared/shared.module.ts:17](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L17) | Unresolved collection entry |
| 77 | `NEST-MOD-005` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/shared.module.ts#L19) | Unresolved collection entry |
| 78 | `NEST-MOD-005` | [src/modules/spell-casting-tables/spell-casting-tables.module.ts:14](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/spell-casting-tables/spell-casting-tables.module.ts#L14) | Unresolved collection entry |
| 79 | `NEST-PASSPORT-001` | [src/modules/shared/infrastructure/security/jwt.strategy.ts:19](https://github.com/labcabrera/rmu-api-attack-tables/blob/04e253295307c57688d358dd06a4e10b6246b83a/src/modules/shared/infrastructure/security/jwt.strategy.ts#L19) | Unresolved argument of @nestjs/passport#PassportStrategy |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.1 | 0 | 237 | 0 | 0 |
| `@nestjs/core` | 12.3.2 | 0 | 169 | 61 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 29 |
| `@nestjs/cqrs` | 12.1.2 | 0 | 14 | 14 | 0 |
| `@nestjs/swagger` | 12.1.0 | 0 | 9 | 0 | 1 |
| `vitest` | 5.1.0 | 0 | 6 | 0 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 2 | 1 | 0 |
| `@nestjs/throttler` | 6.7.1 | 0 | 3 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 2 | 0 |
| `@nestjs/cli` | 12.0.11 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 1 | 0 |
| `@nestjs/testing` | 12.3.2 | 0 | 1 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **443** | **79** | **30** |

<details>
<summary>Results by rule (60 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 2 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 2 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 2 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 2 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 2 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 2 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 2 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 2 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 2 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 2 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 2 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 2 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 2 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 2 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 1 | 0 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 14 | 0 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 14 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 7 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 2 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 2 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 18 | 9 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 27 | 0 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 6 | 0 | 0 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 2 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 15 | 9 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 15 | 9 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 15 | 9 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 15 | 9 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 15 | 9 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 21 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 7 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-002`](https://github.com/nestjs/swagger/blob/37db774e171896d77b61c85e3c8218648a5e835d/lib/document-builder.ts#L153-L171) | 0 | 4 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-004`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L153-L171) | 0 | 4 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 5 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 28 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 115 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 28 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 65 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 4 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 43 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@opentelemetry/api`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-express`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-runtime-node`, `@opentelemetry/instrumentation-undici`, `@opentelemetry/sdk-node`, `@semantic-release/changelog`, `@semantic-release/git`, `@stoplight/spectral-cli`, `@swc/cli`, `@swc/core`, `@types/express`, `@types/node`, `@types/passport-jwt`, `@types/supertest`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `husky`, `import-in-the-middle`, `joi`, `jwks-rsa`, `passport-jwt`, `prettier`, `reflect-metadata`, `semantic-release`, `semver`, `swagger-ui-express`, `typescript`, `typescript-eslint`, `unplugin-swc`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/labcabrera/rmu-api-attack-tables.git
cd rmu-api-attack-tables
git checkout 04e253295307c57688d358dd06a4e10b6246b83a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
