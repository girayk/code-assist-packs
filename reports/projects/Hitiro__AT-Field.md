# Hitiro/AT-Field

The scan reported no problems. 64 of the 619 checks stayed open.

| | |
|---|---|
| Project | [Hitiro/AT-Field](https://github.com/Hitiro/AT-Field) |
| Commit | [`7a31fc5`](https://github.com/Hitiro/AT-Field/tree/7a31fc5be3b8805b68ad5d933427694cc8247abf) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 206 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 619 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 517 | The code follows the rule |
| Open | 64 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 38 | The rule does not concern this place or the installed version |
| **Total** | **619** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Hitiro__AT-Field.csv](Hitiro__AT-Field.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 30 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 10 | Another function builds it. |
| **Total** | **64** | |

<details>
<summary>All 64 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-ASYNC-CONTEXT-001` | [apps/api/src/common/logging/request-context.ts:29](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/common/logging/request-context.ts#L29) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 2 | `NEST-CIRC-002` | [apps/api/src/app.module.ts:48](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/app.module.ts#L48) | Unresolved factory cycle in open module |
| 3 | `NEST-CIRC-002` | [apps/api/src/common/logging/logging.module.ts:9](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/common/logging/logging.module.ts#L9) | Unresolved factory cycle |
| 4 | `NEST-CIRC-003` | [apps/api/src/app.module.ts:48](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/app.module.ts#L48) | Unresolved factory cycle in open module |
| 5 | `NEST-CIRC-003` | [apps/api/src/common/logging/logging.module.ts:9](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/common/logging/logging.module.ts#L9) | Unresolved factory cycle |
| 6 | `NEST-DI-001` | [apps/api/src/app.module.ts:50](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/app.module.ts#L50) | unavailable value ConfigService at apps/api/src/app.module.ts:50 |
| 7 | `NEST-DI-001` | [apps/api/src/common/logging/logging.module.ts:11](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/common/logging/logging.module.ts#L11) | unavailable value ConfigService at apps/api/src/common/logging/logging.module.ts:11 |
| 8 | `NEST-DI-002` | [apps/api/src/common/configure-app.ts:10](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/common/configure-app.ts#L10) | Unresolved lookup lifetime |
| 9 | `NEST-DI-003` | [apps/api/src/common/configure-app.ts:10](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/common/configure-app.ts#L10) | Unresolved lookup lifetime |
| 10 | `NEST-DI-006` | [apps/api/src/app.controller.ts:6](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/app.controller.ts#L6) | Unresolved registration path declaration:apps/api/src/app.service.ts#AppService |
| 11 | `NEST-DI-006` | [apps/api/src/app.module.ts:50](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/app.module.ts#L50) | unavailable value ConfigService at apps/api/src/app.module.ts:50 |
| 12 | `NEST-DI-006` | [apps/api/src/common/logging/logging.module.ts:11](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/common/logging/logging.module.ts#L11) | unavailable value ConfigService at apps/api/src/common/logging/logging.module.ts:11 |
| 13 | `NEST-DI-006` | [apps/api/src/geo/geo.service.ts:39](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/geo/geo.service.ts#L39) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [apps/api/src/roles/permissions-sync.service.ts:12](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/roles/permissions-sync.service.ts#L12) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [apps/api/src/roles/roles.service.ts:14](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/roles/roles.service.ts#L14) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [apps/api/src/roles/roles.service.ts:15](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/roles/roles.service.ts#L15) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [apps/api/src/roles/roles.service.ts:17](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/roles/roles.service.ts#L17) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [apps/api/src/tenants/tenants.service.ts:16](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/tenants/tenants.service.ts#L16) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [apps/api/src/tenants/tenants.service.ts:18](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/tenants/tenants.service.ts#L18) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [apps/api/src/users/members.service.ts:32](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/users/members.service.ts#L32) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [apps/api/src/users/members.service.ts:33](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/users/members.service.ts#L33) | Unsupported or implicit key |
| 22 | `NEST-DI-009` | [apps/api/src/app.module.ts:50](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/app.module.ts#L50) | unavailable value ConfigService at apps/api/src/app.module.ts:50 |
| 23 | `NEST-DI-009` | [apps/api/src/common/logging/logging.module.ts:11](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/common/logging/logging.module.ts#L11) | unavailable value ConfigService at apps/api/src/common/logging/logging.module.ts:11 |
| 24 | `NEST-LOG-001` | [apps/api/src/common/logging/app-logger.spec.ts:95](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/common/logging/app-logger.spec.ts#L95) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 25 | `NEST-LOG-001` | [apps/api/src/common/logging/app-logger.spec.ts:101](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/common/logging/app-logger.spec.ts#L101) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 26 | `NEST-MOD-001` | [apps/api/src/app.module.ts:20](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/app.module.ts#L20) | Unresolved import marker |
| 27 | `NEST-MOD-001` | [apps/api/src/app.module.ts:22](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/app.module.ts#L22) | Unresolved import marker |
| 28 | `NEST-MOD-001` | [apps/api/src/roles/roles.module.ts:12](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/roles/roles.module.ts#L12) | Unresolved import marker |
| 29 | `NEST-MOD-001` | [apps/api/src/tenants/tenants.module.ts:9](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/tenants/tenants.module.ts#L9) | Unresolved import marker |
| 30 | `NEST-MOD-001` | [apps/api/src/users/users.module.ts:8](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/users/users.module.ts#L8) | Unresolved import marker |
| 31 | `NEST-MOD-002` | [apps/api/src/app.module.ts:20](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/app.module.ts#L20) | Unresolved import marker |
| 32 | `NEST-MOD-002` | [apps/api/src/app.module.ts:22](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/app.module.ts#L22) | Unresolved import marker |
| 33 | `NEST-MOD-002` | [apps/api/src/roles/roles.module.ts:12](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/roles/roles.module.ts#L12) | Unresolved import marker |
| 34 | `NEST-MOD-002` | [apps/api/src/tenants/tenants.module.ts:9](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/tenants/tenants.module.ts#L9) | Unresolved import marker |
| 35 | `NEST-MOD-002` | [apps/api/src/users/users.module.ts:8](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/users/users.module.ts#L8) | Unresolved import marker |
| 36 | `NEST-MOD-003` | [apps/api/src/app.module.ts:20](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/app.module.ts#L20) | Unresolved import marker |
| 37 | `NEST-MOD-003` | [apps/api/src/app.module.ts:22](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/app.module.ts#L22) | Unresolved import marker |
| 38 | `NEST-MOD-003` | [apps/api/src/roles/roles.module.ts:12](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/roles/roles.module.ts#L12) | Unresolved import marker |
| 39 | `NEST-MOD-003` | [apps/api/src/tenants/tenants.module.ts:9](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/tenants/tenants.module.ts#L9) | Unresolved import marker |
| 40 | `NEST-MOD-003` | [apps/api/src/users/users.module.ts:8](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/users/users.module.ts#L8) | Unresolved import marker |
| 41 | `NEST-MOD-004` | [apps/api/src/app.module.ts:20](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/app.module.ts#L20) | Unresolved collection entry |
| 42 | `NEST-MOD-004` | [apps/api/src/app.module.ts:22](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/app.module.ts#L22) | Unresolved collection entry |
| 43 | `NEST-MOD-004` | [apps/api/src/roles/roles.module.ts:12](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/roles/roles.module.ts#L12) | Unresolved collection entry |
| 44 | `NEST-MOD-004` | [apps/api/src/tenants/tenants.module.ts:9](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/tenants/tenants.module.ts#L9) | Unresolved collection entry |
| 45 | `NEST-MOD-004` | [apps/api/src/users/users.module.ts:8](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/users/users.module.ts#L8) | Unresolved collection entry |
| 46 | `NEST-MOD-005` | [apps/api/src/app.module.ts:20](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/app.module.ts#L20) | Unresolved collection entry |
| 47 | `NEST-MOD-005` | [apps/api/src/app.module.ts:22](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/app.module.ts#L22) | Unresolved collection entry |
| 48 | `NEST-MOD-005` | [apps/api/src/roles/roles.module.ts:12](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/roles/roles.module.ts#L12) | Unresolved collection entry |
| 49 | `NEST-MOD-005` | [apps/api/src/tenants/tenants.module.ts:9](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/tenants/tenants.module.ts#L9) | Unresolved collection entry |
| 50 | `NEST-MOD-005` | [apps/api/src/users/users.module.ts:8](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/users/users.module.ts#L8) | Unresolved collection entry |
| 51 | `NEST-PRV-001` | [apps/api/src/app.module.ts:47](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/app.module.ts#L47) | Unresolved registration strategy |
| 52 | `NEST-TEST-001` | [apps/api/src/app.controller.spec.ts:15](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/app.controller.spec.ts#L15) | Unresolved lookup lifetime |
| 53 | `NEST-TEST-001` | [apps/api/src/app.controller.spec.ts:15](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/app.controller.spec.ts#L15) | Unresolved lookup lifetime |
| 54 | `PG-001` | [apps/api/test/global-setup.ts:21](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/test/global-setup.ts#L21) | A condition decides whether pg#Client runs |
| 55 | `PG-004` | [apps/api/test/global-setup.ts:21](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/test/global-setup.ts#L21) | A condition decides whether pg#Client runs |
| 56 | `PG-006` | [apps/api/test/global-setup.ts:21](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/test/global-setup.ts#L21) | A condition decides whether pg#Client runs |
| 57 | `PG-008` | [apps/api/test/global-setup.ts:21](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/test/global-setup.ts#L21) | A condition decides whether pg#Client runs |
| 58 | `PG-010` | [apps/api/test/global-setup.ts:21](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/test/global-setup.ts#L21) | A condition decides whether pg#Client runs |
| 59 | `TYPEORM-007` | [apps/api/src/geo/geo.service.ts:94](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/geo/geo.service.ts#L94) | Cannot verify typeorm#DataSource.getRepository where |
| 60 | `TYPEORM-007` | [apps/api/src/roles/roles.service.ts:57](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/roles/roles.service.ts#L57) | Cannot verify typeorm#Repository where |
| 61 | `TYPEORM-008` | [apps/api/src/users/members.service.ts:112](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/users/members.service.ts#L112) | Cannot verify typeorm#EntityManager where |
| 62 | `TYPEORM-008` | [apps/api/src/users/people.ts:13](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/users/people.ts#L13) | Cannot verify typeorm#EntityManager where |
| 63 | `TYPEORM-011` | [apps/api/src/geo/geo.service.ts:76](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/geo/geo.service.ts#L76) | Unresolved argument of typeorm#DataSource |
| 64 | `TYPEORM-013` | [apps/api/src/database/data-source.ts:9](https://github.com/Hitiro/AT-Field/blob/7a31fc5be3b8805b68ad5d933427694cc8247abf/apps/api/src/database/data-source.ts#L9) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.1 | 0 | 265 | 0 | 0 |
| `@nestjs/core` | 12.2.0 | 0 | 90 | 51 | 2 |
| `zod` | 4.6.7 | 0 | 57 | 0 | 0 |
| `next` | 16.4.2 | 0 | 10 | 0 | 32 |
| `vitest` | 5.0.5 | 0 | 39 | 0 | 0 |
| `react` | 19.3.0, 19.3.1 | 0 | 23 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 11 | 5 | 2 |
| `@nestjs/typeorm` | 12.0.2 | 0 | 13 | 0 | 0 |
| `typeorm` | 1.1.2 | 0 | 0 | 6 | 0 |
| `@nestjs/testing` | 12.2.0 | 0 | 2 | 2 | 0 |
| `rxjs` | 7.8.2 | 0 | 4 | 0 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 2 | 0 | 1 |
| `@nestjs/cli` | 12.0.10 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.0.3 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.3.0, 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **517** | **64** | **38** |

<details>
<summary>Results by rule (91 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 2 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 7 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 2 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 7 | 12 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 17 | 2 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 4 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 2 | 0 | 0 |
| [`NEST-LOG-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309) | 0 | 0 | 2 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 6 | 5 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 6 | 5 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 6 | 5 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 6 | 5 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 6 | 5 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 10 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 7 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 2 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 3 | 1 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 6 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 6 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 6 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 1 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 6 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 1 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 5 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 2 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 2 | 0 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 2 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 1 | 1 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 1 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 1 | 1 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 1 | 0 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 9 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 3 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 7 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 157 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 74 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 27 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 2 | 0 |
| [`TYPEORM-008`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 2 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 1 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 0 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 12 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 27 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 14 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 5 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 30 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 52 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/eslintrc`, `@eslint/js`, `@expo-google-fonts/inter`, `@expo-google-fonts/saira`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@scalar/nestjs-api-reference`, `@tailwindcss/postcss`, `@testing-library/react-native`, `@types/express`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@vitest/coverage-v8`, `eas-cli`, `eslint`, `eslint-config-expo`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-prettier`, `expo`, `expo-constants`, `expo-font`, `expo-linking`, `expo-router`, `expo-splash-screen`, `expo-status-bar`, `expo-symbols`, `expo-system-ui`, `globals`, `husky`, `jest`, `jest-expo`, `nestjs-zod`, `prettier`, `react-native`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-web`, `react-native-worklets`, `reflect-metadata`, `source-map-support`, `turbo`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Hitiro/AT-Field.git
cd AT-Field
git checkout 7a31fc5be3b8805b68ad5d933427694cc8247abf
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
