# AutanaSoft/autana-nest-fullstack-starter

The scan reported no problems. 70 of the 535 checks stayed open.

| | |
|---|---|
| Project | [AutanaSoft/autana-nest-fullstack-starter](https://github.com/AutanaSoft/autana-nest-fullstack-starter), "Base mínima full stack (API con NestJS, frontend con React y PostgreSQL) para iniciar nuevos proyectos." |
| Commit | [`cc02fcf`](https://github.com/AutanaSoft/autana-nest-fullstack-starter/tree/cc02fcf63e12758e25f538f726fdd1ebfecf9245) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 175 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 535 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 427 | The code follows the rule |
| Open | 70 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 38 | The rule does not concern this place or the installed version |
| **Total** | **535** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AutanaSoft__autana-nest-fullstack-starter.csv](AutanaSoft__autana-nest-fullstack-starter.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 32 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 26 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 12 | Another function builds it. |
| **Total** | **70** | |

<details>
<summary>All 70 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [apps/api/src/modules/auth/auth.ts:14](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/auth/auth.ts#L14) | Cannot verify better-auth#betterAuth secret |
| 2 | `NEST-DI-002` | [apps/api/src/app.setup.ts:18](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/app.setup.ts#L18) | Unresolved lookup lifetime |
| 3 | `NEST-DI-002` | [apps/api/src/app.setup.ts:19](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/app.setup.ts#L19) | Unresolved lookup lifetime |
| 4 | `NEST-DI-003` | [apps/api/src/app.setup.ts:18](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/app.setup.ts#L18) | Unresolved lookup lifetime |
| 5 | `NEST-DI-003` | [apps/api/src/app.setup.ts:19](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/app.setup.ts#L19) | Unresolved lookup lifetime |
| 6 | `NEST-DI-006` | [apps/api/src/modules/health/health.controller.ts:34](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/health/health.controller.ts#L34) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [apps/api/src/modules/health/health.controller.ts:36](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/health/health.controller.ts#L36) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [apps/api/src/modules/health/health.controller.ts:37](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/health/health.controller.ts#L37) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [apps/api/src/modules/health/indicators/database.health.ts:13](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/health/indicators/database.health.ts#L13) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [apps/api/src/modules/health/indicators/database.health.ts:14](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/health/indicators/database.health.ts#L14) | Unsupported or implicit key |
| 11 | `NEST-DI-009` | [apps/api/src/modules/health/indicators/database.health.ts:13](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/health/indicators/database.health.ts#L13) | Unsupported or implicit key |
| 12 | `NEST-GLOBAL-001` | [apps/api/src/app.module.ts:34](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/app.module.ts#L34) | Unresolved shared registration |
| 13 | `NEST-GLOBAL-002` | [apps/api/src/app.module.ts:34](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/app.module.ts#L34) | Unresolved shared registration |
| 14 | `NEST-GLOBAL-003` | [apps/api/src/app.module.ts:34](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/app.module.ts#L34) | Unresolved shared registration |
| 15 | `NEST-HEALTH-002` | [apps/api/src/modules/health/health.controller.ts:68](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/health/health.controller.ts#L68) | Unresolved unit construction |
| 16 | `NEST-HEALTH-002` | [apps/api/src/modules/health/health.controller.ts:69](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/health/health.controller.ts#L69) | Unresolved unit construction |
| 17 | `NEST-HEALTH-004` | [apps/api/src/modules/health/health.controller.ts:70](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/health/health.controller.ts#L70) | Unresolved argument of @nestjs/terminus#DiskHealthIndicator |
| 18 | `NEST-MOD-001` | [apps/api/src/app.module.ts:16](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/app.module.ts#L16) | Unresolved import marker |
| 19 | `NEST-MOD-001` | [apps/api/src/common/modules/rate-limit.module.ts:15](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/common/modules/rate-limit.module.ts#L15) | Unresolved import marker |
| 20 | `NEST-MOD-001` | [apps/api/src/database/database.module.ts:10](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/database/database.module.ts#L10) | Unresolved import marker |
| 21 | `NEST-MOD-001` | [apps/api/src/modules/auth/auth.module.ts:16](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/auth/auth.module.ts#L16) | Unresolved import marker |
| 22 | `NEST-MOD-001` | [apps/api/src/modules/health/health.module.ts:9](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/health/health.module.ts#L9) | Unresolved import marker |
| 23 | `NEST-MOD-002` | [apps/api/src/app.module.ts:16](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/app.module.ts#L16) | Unresolved import marker |
| 24 | `NEST-MOD-002` | [apps/api/src/common/modules/rate-limit.module.ts:15](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/common/modules/rate-limit.module.ts#L15) | Unresolved import marker |
| 25 | `NEST-MOD-002` | [apps/api/src/database/database.module.ts:10](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/database/database.module.ts#L10) | Unresolved import marker |
| 26 | `NEST-MOD-002` | [apps/api/src/modules/auth/auth.module.ts:16](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/auth/auth.module.ts#L16) | Unresolved import marker |
| 27 | `NEST-MOD-002` | [apps/api/src/modules/health/health.module.ts:9](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/health/health.module.ts#L9) | Unresolved import marker |
| 28 | `NEST-MOD-003` | [apps/api/src/app.module.ts:16](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/app.module.ts#L16) | Unresolved import marker |
| 29 | `NEST-MOD-003` | [apps/api/src/common/modules/rate-limit.module.ts:15](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/common/modules/rate-limit.module.ts#L15) | Unresolved import marker |
| 30 | `NEST-MOD-003` | [apps/api/src/database/database.module.ts:10](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/database/database.module.ts#L10) | Unresolved import marker |
| 31 | `NEST-MOD-003` | [apps/api/src/modules/auth/auth.module.ts:16](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/auth/auth.module.ts#L16) | Unresolved import marker |
| 32 | `NEST-MOD-003` | [apps/api/src/modules/health/health.module.ts:9](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/health/health.module.ts#L9) | Unresolved import marker |
| 33 | `NEST-MOD-004` | [apps/api/src/app.module.ts:16](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/app.module.ts#L16) | Unresolved collection entry |
| 34 | `NEST-MOD-004` | [apps/api/src/common/modules/rate-limit.module.ts:15](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/common/modules/rate-limit.module.ts#L15) | Unresolved collection entry |
| 35 | `NEST-MOD-004` | [apps/api/src/database/database.module.ts:10](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/database/database.module.ts#L10) | Unresolved collection entry |
| 36 | `NEST-MOD-004` | [apps/api/src/modules/auth/auth.module.ts:16](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/auth/auth.module.ts#L16) | Unresolved collection entry |
| 37 | `NEST-MOD-004` | [apps/api/src/modules/health/health.module.ts:9](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/health/health.module.ts#L9) | Unresolved collection entry |
| 38 | `NEST-MOD-005` | [apps/api/src/app.module.ts:16](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/app.module.ts#L16) | Unresolved collection entry |
| 39 | `NEST-MOD-005` | [apps/api/src/common/modules/rate-limit.module.ts:15](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/common/modules/rate-limit.module.ts#L15) | Unresolved collection entry |
| 40 | `NEST-MOD-005` | [apps/api/src/database/database.module.ts:10](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/database/database.module.ts#L10) | Unresolved collection entry |
| 41 | `NEST-MOD-005` | [apps/api/src/modules/auth/auth.module.ts:16](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/auth/auth.module.ts#L16) | Unresolved collection entry |
| 42 | `NEST-MOD-005` | [apps/api/src/modules/health/health.module.ts:9](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/modules/health/health.module.ts#L9) | Unresolved collection entry |
| 43 | `NEST-MOD-008` | [apps/api/src/common/modules/rate-limit.module.ts:38](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/common/modules/rate-limit.module.ts#L38) | Unresolved collection entry |
| 44 | `NEST-MOD-009` | [apps/api/src/common/modules/rate-limit.module.ts:38](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/common/modules/rate-limit.module.ts#L38) | Unresolved local export token |
| 45 | `NEST-OAS-006` | [apps/api/src/app.setup.ts:43](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/app.setup.ts#L43) | A condition decides whether @nestjs/swagger#SwaggerModule.setup runs |
| 46 | `NEST-PRV-001` | [apps/api/src/app.module.ts:32](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/app.module.ts#L32) | Unresolved registration strategy |
| 47 | `NEST-PRV-001` | [apps/api/src/app.module.ts:34](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/src/app.module.ts#L34) | Unresolved registration strategy |
| 48 | `PG-001` | [apps/api/test/support/ensure-database.ts:14](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/test/support/ensure-database.ts#L14) | A condition decides whether pg#Client runs |
| 49 | `PG-004` | [apps/api/test/support/ensure-database.ts:14](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/test/support/ensure-database.ts#L14) | A condition decides whether pg#Client runs |
| 50 | `PG-006` | [apps/api/test/support/ensure-database.ts:14](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/test/support/ensure-database.ts#L14) | A condition decides whether pg#Client runs |
| 51 | `PG-008` | [apps/api/test/support/ensure-database.ts:14](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/test/support/ensure-database.ts#L14) | A condition decides whether pg#Client runs |
| 52 | `PG-010` | [apps/api/test/support/ensure-database.ts:14](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/test/support/ensure-database.ts#L14) | A condition decides whether pg#Client runs |
| 53 | `PG-011` | [apps/api/test/database/ensure-database.e2e-spec.ts:16](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/test/database/ensure-database.e2e-spec.ts#L16) | Cannot verify pg#Client sslnegotiation |
| 54 | `PG-011` | [apps/api/test/support/ensure-database.ts:10](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/test/support/ensure-database.ts#L10) | Cannot verify pg#Client sslnegotiation |
| 55 | `PG-011` | [packages/database/src/reset.ts:21](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/packages/database/src/reset.ts#L21) | Cannot verify pg#Client sslnegotiation |
| 56 | `PG-011` | [packages/database/test/reset.test.ts:14](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/packages/database/test/reset.test.ts#L14) | Cannot verify pg#Client sslnegotiation |
| 57 | `REACT-ROUTER-010` | [apps/app/src/app/router.test.tsx:12](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/app/src/app/router.test.tsx#L12) | Cannot verify react-router#RouterProvider router |
| 58 | `REACT-ROUTER-010` | [apps/app/src/features/auth/layouts/auth-layout.test.tsx:19](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/app/src/features/auth/layouts/auth-layout.test.tsx#L19) | Cannot verify react-router#RouterProvider router |
| 59 | `REACT-ROUTER-010` | [apps/app/src/features/auth/pages/sign-in-page.test.tsx:24](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/app/src/features/auth/pages/sign-in-page.test.tsx#L24) | Cannot verify react-router#RouterProvider router |
| 60 | `REACT-ROUTER-010` | [apps/app/src/features/auth/pages/sign-up-page.test.tsx:24](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/app/src/features/auth/pages/sign-up-page.test.tsx#L24) | Cannot verify react-router#RouterProvider router |
| 61 | `REACT-ROUTER-010` | [apps/app/src/features/panel/components/nav-main.test.tsx:32](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/app/src/features/panel/components/nav-main.test.tsx#L32) | Cannot verify react-router#RouterProvider router |
| 62 | `REACT-ROUTER-010` | [apps/app/src/features/panel/components/nav-user.test.tsx:31](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/app/src/features/panel/components/nav-user.test.tsx#L31) | Cannot verify react-router#RouterProvider router |
| 63 | `REACT-ROUTER-010` | [apps/app/src/features/panel/components/site-header.test.tsx:30](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/app/src/features/panel/components/site-header.test.tsx#L30) | Cannot verify react-router#RouterProvider router |
| 64 | `REACT-ROUTER-010` | [apps/app/src/features/panel/layouts/panel-layout.test.tsx:25](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/app/src/features/panel/layouts/panel-layout.test.tsx#L25) | Cannot verify react-router#RouterProvider router |
| 65 | `REACT-ROUTER-010` | [apps/app/src/features/panel/layouts/panel-layout.test.tsx:57](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/app/src/features/panel/layouts/panel-layout.test.tsx#L57) | Cannot verify react-router#RouterProvider router |
| 66 | `REACT-ROUTER-010` | [apps/app/src/main.tsx:12](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/app/src/main.tsx#L12) | Cannot verify react-router#RouterProvider router |
| 67 | `REACT-ROUTER-010` | [apps/app/src/test/render-with-providers.tsx:27](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/app/src/test/render-with-providers.tsx#L27) | Cannot verify react-router#RouterProvider router |
| 68 | `VITE-007` | [apps/api/vitest.config.e2e.ts:8](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/api/vitest.config.e2e.ts#L8) | Unresolved argument of vite#loadEnv |
| 69 | `VITE-007` | [apps/app/vite.config.ts:11](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/apps/app/vite.config.ts#L11) | Unresolved argument of vite#loadEnv |
| 70 | `VITE-007` | [packages/database/vitest.config.ts:8](https://github.com/AutanaSoft/autana-nest-fullstack-starter/blob/cc02fcf63e12758e25f538f726fdd1ebfecf9245/packages/database/vitest.config.ts#L8) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 109 | 0 | 21 |
| `@nestjs/core` | 12.6.0 | 0 | 35 | 42 | 0 |
| `pg` | 8.23.1 | 0 | 54 | 9 | 11 |
| `react-router` | 8.5.2 | 0 | 31 | 11 | 0 |
| `@testing-library/user-event` | 14.6.13 | 0 | 40 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 40 | 0 | 0 |
| `react` | 19.3.1 | 0 | 22 | 0 | 0 |
| `react-hook-form` | 7.92.0 | 0 | 15 | 0 | 0 |
| `@tanstack/react-query` | 5.108.4 | 0 | 14 | 0 | 0 |
| `vitest` | 5.1.1 | 0 | 14 | 0 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 10 | 0 | 2 |
| `@nestjs/config` | 12.1.1 | 0 | 9 | 0 | 1 |
| `axios` | 1.21.1 | 0 | 8 | 0 | 1 |
| `drizzle-orm` | 0.45.4 | 0 | 9 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 9 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 3 | 3 | 0 |
| `@nestjs/terminus` | 12.2.0 | 0 | 0 | 3 | 1 |
| `better-auth` | 1.7.27 | 0 | 1 | 1 | 1 |
| `@nestjs/throttler` | 6.8.0 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.2 | 0 | 0 | 1 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.6.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **427** | **70** | **38** |

<details>
<summary>Results by rule (119 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 6 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 2 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 7 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 2 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 2 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 1 | 5 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 5 | 1 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 2 | 0 |
| [`NEST-HEALTH-003`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 0 | 1 |
| [`NEST-HEALTH-004`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/disk/disk.health.ts#L64-L69) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 4 | 5 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 4 | 5 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 4 | 5 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 4 | 5 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 4 | 5 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 1 | 2 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 7 | 1 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 7 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 7 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 7 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 8 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 7 | 1 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 4 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 4 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 4 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 4 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 1 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 8 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 11 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 10 | 0 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 11 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 11 | 0 | 0 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-013`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L97-L209) | 0 | 9 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 3 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 3 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 3 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 3 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 4 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 2 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 18 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 3 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 18 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 3 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 18 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 0 | 0 | 3 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 9 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 37 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 18 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 3 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 7 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 6 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 3 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 3 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 8 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 8 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 3 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 3 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 13 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 2 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 14 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 19 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/testing`, `rxjs`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 48 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@better-auth/drizzle-adapter`, `@commitlint/cli`, `@commitlint/config-conventional`, `@fontsource-variable/geist`, `@hookform/resolvers`, `@nestjs/common`, `@nestjs/drizzle`, `@nestjs/platform-express`, `@nestjs/schematics`, `@scalar/nestjs-api-reference`, `@swc/cli`, `@swc/core`, `@tailwindcss/vite`, `@testing-library/jest-dom`, `@thallesp/nestjs-better-auth`, `@turbo/gen`, `@types/compression`, `@types/express`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@vitest/coverage-v8`, `class-variance-authority`, `cn`, `compression`, `drizzle-kit`, `husky`, `jsdom`, `lint-staged`, `lucide-react`, `markdownlint-cli2`, `msw`, `nanostores`, `next-themes`, `oxlint`, `oxlint-tsgolint`, `prettier`, `prettier-plugin-tailwindcss`, `reflect-metadata`, `shadcn`, `sonner`, `source-map-support`, `turbo`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AutanaSoft/autana-nest-fullstack-starter.git
cd autana-nest-fullstack-starter
git checkout cc02fcf63e12758e25f538f726fdd1ebfecf9245
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
