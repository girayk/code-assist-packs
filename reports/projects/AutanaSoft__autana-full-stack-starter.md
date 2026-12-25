# AutanaSoft/autana-full-stack-starter

The scan reported no problems. 105 of the 771 checks stayed open.

| | |
|---|---|
| Project | [AutanaSoft/autana-full-stack-starter](https://github.com/AutanaSoft/autana-full-stack-starter), "Base mínima y tipada para iniciar tu próxima aplicación full stack." |
| Commit | [`53217f6`](https://github.com/AutanaSoft/autana-full-stack-starter/tree/53217f655b3105376b3f08aabb1570ae81e5fe93) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 185 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 771 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 658 | The code follows the rule |
| Open | 105 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 8 | The rule does not concern this place or the installed version |
| **Total** | **771** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AutanaSoft__autana-full-stack-starter.csv](AutanaSoft__autana-full-stack-starter.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 58 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 33 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 14 | Another function builds it. |
| **Total** | **105** | |

<details>
<summary>All 105 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [apps/api/src/modules/auth/auth.ts:48](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/auth/auth.ts#L48) | Cannot verify better-auth#betterAuth secret |
| 2 | `NEST-CIRC-002` | [apps/api/src/app.module.ts:43](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L43) | Unresolved factory cycle in open module |
| 3 | `NEST-CIRC-003` | [apps/api/src/app.module.ts:43](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L43) | Unresolved factory cycle in open module |
| 4 | `NEST-CONFIG-005` | [apps/api/src/app.module.ts:23](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L23) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 5 | `NEST-DI-001` | [apps/api/src/app.module.ts:45](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L45) | unavailable value Reflector at apps/api/src/app.module.ts:45 |
| 6 | `NEST-DI-002` | [apps/api/src/app.setup.ts:14](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.setup.ts#L14) | Unresolved lookup lifetime |
| 7 | `NEST-DI-002` | [apps/api/src/app.setup.ts:15](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.setup.ts#L15) | Unresolved lookup lifetime |
| 8 | `NEST-DI-002` | [apps/api/src/app.setup.ts:33](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.setup.ts#L33) | Unresolved lookup lifetime |
| 9 | `NEST-DI-003` | [apps/api/src/app.setup.ts:14](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.setup.ts#L14) | Unresolved lookup lifetime |
| 10 | `NEST-DI-003` | [apps/api/src/app.setup.ts:15](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.setup.ts#L15) | Unresolved lookup lifetime |
| 11 | `NEST-DI-003` | [apps/api/src/app.setup.ts:33](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.setup.ts#L33) | Unresolved lookup lifetime |
| 12 | `NEST-DI-006` | [apps/api/src/app.module.ts:45](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L45) | unavailable value Reflector at apps/api/src/app.module.ts:45 |
| 13 | `NEST-DI-006` | [apps/api/src/modules/email/services/email.service.ts:17](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/email/services/email.service.ts#L17) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [apps/api/src/modules/email/services/email.service.ts:18](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/email/services/email.service.ts#L18) | unresolved property at apps/api/src/modules/email/services/email.service.ts:18 |
| 15 | `NEST-DI-006` | [apps/api/src/modules/health/database.health-indicator.ts:14](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/health/database.health-indicator.ts#L14) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [apps/api/src/modules/health/database.health-indicator.ts:15](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/health/database.health-indicator.ts#L15) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [apps/api/src/modules/health/health.controller.ts:16](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/health/health.controller.ts#L16) | Unsupported or implicit key |
| 18 | `NEST-DI-009` | [apps/api/src/app.module.ts:45](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L45) | unavailable value Reflector at apps/api/src/app.module.ts:45 |
| 19 | `NEST-DI-009` | [apps/api/src/modules/email/services/email.service.ts:18](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/email/services/email.service.ts#L18) | unresolved property at apps/api/src/modules/email/services/email.service.ts:18 |
| 20 | `NEST-DI-009` | [apps/api/src/modules/health/database.health-indicator.ts:15](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/health/database.health-indicator.ts#L15) | Unsupported or implicit key |
| 21 | `NEST-GLOBAL-001` | [apps/api/src/app.module.ts:39](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L39) | Unresolved shared registration |
| 22 | `NEST-GLOBAL-002` | [apps/api/src/app.module.ts:39](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L39) | Unresolved shared registration |
| 23 | `NEST-GLOBAL-003` | [apps/api/src/app.module.ts:39](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L39) | Unresolved shared registration |
| 24 | `NEST-MOD-001` | [apps/api/src/app.module.ts:23](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L23) | Unresolved import marker |
| 25 | `NEST-MOD-001` | [apps/api/src/app.module.ts:28](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L28) | Unresolved import marker |
| 26 | `NEST-MOD-001` | [apps/api/src/app.module.ts:33](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L33) | Unresolved import marker |
| 27 | `NEST-MOD-001` | [apps/api/src/database/database.module.ts:9](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/database/database.module.ts#L9) | Unresolved import marker |
| 28 | `NEST-MOD-001` | [apps/api/src/modules/auth/auth.module.ts:22](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/auth/auth.module.ts#L22) | Unresolved import marker |
| 29 | `NEST-MOD-001` | [apps/api/src/modules/email/email.module.ts:10](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/email/email.module.ts#L10) | Unresolved import marker |
| 30 | `NEST-MOD-001` | [apps/api/src/modules/health/health.module.ts:9](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/health/health.module.ts#L9) | Unresolved import marker |
| 31 | `NEST-MOD-002` | [apps/api/src/app.module.ts:23](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L23) | Unresolved import marker |
| 32 | `NEST-MOD-002` | [apps/api/src/app.module.ts:28](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L28) | Unresolved import marker |
| 33 | `NEST-MOD-002` | [apps/api/src/app.module.ts:33](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L33) | Unresolved import marker |
| 34 | `NEST-MOD-002` | [apps/api/src/database/database.module.ts:9](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/database/database.module.ts#L9) | Unresolved import marker |
| 35 | `NEST-MOD-002` | [apps/api/src/modules/auth/auth.module.ts:22](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/auth/auth.module.ts#L22) | Unresolved import marker |
| 36 | `NEST-MOD-002` | [apps/api/src/modules/email/email.module.ts:10](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/email/email.module.ts#L10) | Unresolved import marker |
| 37 | `NEST-MOD-002` | [apps/api/src/modules/health/health.module.ts:9](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/health/health.module.ts#L9) | Unresolved import marker |
| 38 | `NEST-MOD-003` | [apps/api/src/app.module.ts:23](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L23) | Unresolved import marker |
| 39 | `NEST-MOD-003` | [apps/api/src/app.module.ts:28](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L28) | Unresolved import marker |
| 40 | `NEST-MOD-003` | [apps/api/src/app.module.ts:33](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L33) | Unresolved import marker |
| 41 | `NEST-MOD-003` | [apps/api/src/database/database.module.ts:9](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/database/database.module.ts#L9) | Unresolved import marker |
| 42 | `NEST-MOD-003` | [apps/api/src/modules/auth/auth.module.ts:22](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/auth/auth.module.ts#L22) | Unresolved import marker |
| 43 | `NEST-MOD-003` | [apps/api/src/modules/email/email.module.ts:10](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/email/email.module.ts#L10) | Unresolved import marker |
| 44 | `NEST-MOD-003` | [apps/api/src/modules/health/health.module.ts:9](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/health/health.module.ts#L9) | Unresolved import marker |
| 45 | `NEST-MOD-004` | [apps/api/src/app.module.ts:23](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L23) | Unresolved collection entry |
| 46 | `NEST-MOD-004` | [apps/api/src/app.module.ts:28](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L28) | Unresolved collection entry |
| 47 | `NEST-MOD-004` | [apps/api/src/app.module.ts:33](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L33) | Unresolved collection entry |
| 48 | `NEST-MOD-004` | [apps/api/src/database/database.module.ts:9](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/database/database.module.ts#L9) | Unresolved collection entry |
| 49 | `NEST-MOD-004` | [apps/api/src/modules/auth/auth.module.ts:22](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/auth/auth.module.ts#L22) | Unresolved collection entry |
| 50 | `NEST-MOD-004` | [apps/api/src/modules/email/email.module.ts:10](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/email/email.module.ts#L10) | Unresolved collection entry |
| 51 | `NEST-MOD-004` | [apps/api/src/modules/health/health.module.ts:9](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/health/health.module.ts#L9) | Unresolved collection entry |
| 52 | `NEST-MOD-005` | [apps/api/src/app.module.ts:23](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L23) | Unresolved collection entry |
| 53 | `NEST-MOD-005` | [apps/api/src/app.module.ts:28](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L28) | Unresolved collection entry |
| 54 | `NEST-MOD-005` | [apps/api/src/app.module.ts:33](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L33) | Unresolved collection entry |
| 55 | `NEST-MOD-005` | [apps/api/src/database/database.module.ts:9](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/database/database.module.ts#L9) | Unresolved collection entry |
| 56 | `NEST-MOD-005` | [apps/api/src/modules/auth/auth.module.ts:22](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/auth/auth.module.ts#L22) | Unresolved collection entry |
| 57 | `NEST-MOD-005` | [apps/api/src/modules/email/email.module.ts:10](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/email/email.module.ts#L10) | Unresolved collection entry |
| 58 | `NEST-MOD-005` | [apps/api/src/modules/health/health.module.ts:9](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/modules/health/health.module.ts#L9) | Unresolved collection entry |
| 59 | `NEST-PRV-001` | [apps/api/src/app.module.ts:39](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L39) | Unresolved registration strategy |
| 60 | `NEST-SERIALIZE-002` | [apps/api/src/app.module.ts:46](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/api/src/app.module.ts#L46) | Unresolved argument of @nestjs/common#StandardSchemaSerializerInterceptor |
| 61 | `REACT-ROUTER-010` | [apps/app/src/main.tsx:15](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/main.tsx#L15) | Cannot verify react-router#RouterProvider router |
| 62 | `TQ-QUERY-001` | [apps/app/src/app/dashboard-layout.tsx:25](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/app/dashboard-layout.tsx#L25) | Unresolved argument of @tanstack/react-query#useQuery |
| 63 | `TQ-QUERY-001` | [apps/app/src/features/auth/pages/layout.tsx:13](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/auth/pages/layout.tsx#L13) | Unresolved argument of @tanstack/react-query#useQuery |
| 64 | `TQ-QUERY-001` | [apps/app/src/features/health/hooks/use-system-health.ts:15](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/health/hooks/use-system-health.ts#L15) | Unresolved argument of @tanstack/react-query#useQuery |
| 65 | `TQ-QUERY-001` | [apps/app/src/features/health/hooks/use-system-health.ts:16](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/health/hooks/use-system-health.ts#L16) | Unresolved argument of @tanstack/react-query#useQuery |
| 66 | `TQ-QUERY-003` | [apps/app/src/features/account/pages/account-page.tsx:12](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/account/pages/account-page.tsx#L12) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 67 | `TQ-QUERY-003` | [apps/app/src/features/home/pages/home-page.tsx:41](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/home/pages/home-page.tsx#L41) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 68 | `TQ-QUERY-006` | [apps/app/src/app/dashboard-layout.tsx:25](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/app/dashboard-layout.tsx#L25) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 69 | `TQ-QUERY-006` | [apps/app/src/features/account/pages/account-page.tsx:12](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/account/pages/account-page.tsx#L12) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 70 | `TQ-QUERY-006` | [apps/app/src/features/auth/pages/layout.tsx:13](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/auth/pages/layout.tsx#L13) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 71 | `TQ-QUERY-006` | [apps/app/src/features/health/hooks/use-system-health.ts:15](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/health/hooks/use-system-health.ts#L15) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 72 | `TQ-QUERY-006` | [apps/app/src/features/health/hooks/use-system-health.ts:16](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/health/hooks/use-system-health.ts#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 73 | `TQ-QUERY-006` | [apps/app/src/features/home/pages/home-page.tsx:41](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/home/pages/home-page.tsx#L41) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 74 | `TQ-QUERY-012` | [apps/app/src/app/dashboard-layout.tsx:25](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/app/dashboard-layout.tsx#L25) | Cannot verify @tanstack/react-query#useQuery enabled |
| 75 | `TQ-QUERY-012` | [apps/app/src/features/auth/pages/layout.tsx:13](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/auth/pages/layout.tsx#L13) | Cannot verify @tanstack/react-query#useQuery enabled |
| 76 | `TQ-QUERY-012` | [apps/app/src/features/health/hooks/use-system-health.ts:15](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/health/hooks/use-system-health.ts#L15) | Cannot verify @tanstack/react-query#useQuery enabled |
| 77 | `TQ-QUERY-012` | [apps/app/src/features/health/hooks/use-system-health.ts:16](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/health/hooks/use-system-health.ts#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 78 | `TQ-QUERY-014` | [apps/app/src/app/dashboard-layout.tsx:25](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/app/dashboard-layout.tsx#L25) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 79 | `TQ-QUERY-014` | [apps/app/src/features/account/pages/account-page.tsx:12](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/account/pages/account-page.tsx#L12) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 80 | `TQ-QUERY-014` | [apps/app/src/features/auth/pages/layout.tsx:13](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/auth/pages/layout.tsx#L13) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 81 | `TQ-QUERY-014` | [apps/app/src/features/health/hooks/use-system-health.ts:15](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/health/hooks/use-system-health.ts#L15) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 82 | `TQ-QUERY-014` | [apps/app/src/features/health/hooks/use-system-health.ts:16](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/health/hooks/use-system-health.ts#L16) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 83 | `TQ-QUERY-014` | [apps/app/src/features/home/pages/home-page.tsx:41](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/home/pages/home-page.tsx#L41) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 84 | `TQ-QUERY-015` | [apps/app/src/app/dashboard-layout.tsx:25](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/app/dashboard-layout.tsx#L25) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 85 | `TQ-QUERY-015` | [apps/app/src/features/account/pages/account-page.tsx:12](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/account/pages/account-page.tsx#L12) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 86 | `TQ-QUERY-015` | [apps/app/src/features/auth/pages/layout.tsx:13](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/auth/pages/layout.tsx#L13) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 87 | `TQ-QUERY-015` | [apps/app/src/features/health/hooks/use-system-health.ts:15](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/health/hooks/use-system-health.ts#L15) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 88 | `TQ-QUERY-015` | [apps/app/src/features/health/hooks/use-system-health.ts:16](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/health/hooks/use-system-health.ts#L16) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 89 | `TQ-QUERY-015` | [apps/app/src/features/home/pages/home-page.tsx:41](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/home/pages/home-page.tsx#L41) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 90 | `TQ-QUERY-016` | [apps/app/src/app/dashboard-layout.tsx:25](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/app/dashboard-layout.tsx#L25) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 91 | `TQ-QUERY-016` | [apps/app/src/features/account/pages/account-page.tsx:12](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/account/pages/account-page.tsx#L12) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 92 | `TQ-QUERY-016` | [apps/app/src/features/auth/pages/layout.tsx:13](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/auth/pages/layout.tsx#L13) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 93 | `TQ-QUERY-016` | [apps/app/src/features/health/hooks/use-system-health.ts:15](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/health/hooks/use-system-health.ts#L15) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 94 | `TQ-QUERY-016` | [apps/app/src/features/health/hooks/use-system-health.ts:16](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/health/hooks/use-system-health.ts#L16) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 95 | `TQ-QUERY-016` | [apps/app/src/features/home/pages/home-page.tsx:41](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/home/pages/home-page.tsx#L41) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 96 | `TQ-QUERY-017` | [apps/app/src/app/dashboard-layout.tsx:25](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/app/dashboard-layout.tsx#L25) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 97 | `TQ-QUERY-017` | [apps/app/src/features/account/pages/account-page.tsx:12](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/account/pages/account-page.tsx#L12) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 98 | `TQ-QUERY-017` | [apps/app/src/features/auth/pages/layout.tsx:13](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/auth/pages/layout.tsx#L13) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 99 | `TQ-QUERY-017` | [apps/app/src/features/health/hooks/use-system-health.ts:15](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/health/hooks/use-system-health.ts#L15) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 100 | `TQ-QUERY-017` | [apps/app/src/features/health/hooks/use-system-health.ts:16](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/health/hooks/use-system-health.ts#L16) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 101 | `TQ-QUERY-017` | [apps/app/src/features/home/pages/home-page.tsx:41](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/home/pages/home-page.tsx#L41) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 102 | `TQ-QUERY-019` | [apps/app/src/app/dashboard-layout.tsx:25](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/app/dashboard-layout.tsx#L25) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 103 | `TQ-QUERY-019` | [apps/app/src/features/auth/pages/layout.tsx:13](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/auth/pages/layout.tsx#L13) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 104 | `TQ-QUERY-019` | [apps/app/src/features/health/hooks/use-system-health.ts:15](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/health/hooks/use-system-health.ts#L15) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 105 | `TQ-QUERY-019` | [apps/app/src/features/health/hooks/use-system-health.ts:16](https://github.com/AutanaSoft/autana-full-stack-starter/blob/53217f655b3105376b3f08aabb1570ae81e5fe93/apps/app/src/features/health/hooks/use-system-health.ts#L16) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 440 | 0 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 41 | 58 | 3 |
| `@tanstack/react-query` | 5.108.4 | 0 | 31 | 44 | 0 |
| `zod` | 4.6.7 | 0 | 54 | 0 | 0 |
| `react-hook-form` | 7.92.0 | 0 | 33 | 0 | 0 |
| `react` | 19.3.1 | 0 | 24 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 9 | 1 | 0 |
| `axios` | 1.21.1 | 0 | 6 | 0 | 2 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 5 | 0 | 1 |
| `react-router` | 8.5.3 | 0 | 3 | 1 | 0 |
| `@nestjs/event-emitter` | 12.0.3 | 0 | 3 | 0 | 0 |
| `better-auth` | 1.7.29 | 0 | 1 | 1 | 1 |
| `@nestjs/cli` | 12.0.15 | 0 | 2 | 0 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 2 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 2 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 1 |
| `astro` | 7.4.13 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `@nestjs/terminus` | 12.2.0 | 0 | 0 | 0 | 0 |
| `drizzle-orm` | 1.0.0-rc.6 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.0 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **658** | **105** | **8** |

<details>
<summary>Results by rule (90 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 2 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 7 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 1 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 1 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 3 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 3 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 2 | 6 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 5 | 3 | 0 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 3 | 0 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-HTTP-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L692-L714) | 0 | 0 | 0 | 2 |
| [`NEST-HTTP-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L692-L714) | 0 | 1 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 4 | 7 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 4 | 7 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 4 | 7 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 4 | 7 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 4 | 7 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 7 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 3 | 1 | 0 |
| [`NEST-SERIALIZE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/serializer/standard-schema-serializer.interceptor.ts) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/standard-schema-validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 5 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 12 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 9 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 3 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 3 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 3 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 3 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 3 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 9 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 79 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 200 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 79 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 82 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 5 | 4 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 3 | 6 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 4 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 6 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 6 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 6 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 6 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 4 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 23 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 19 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.6 (rules cover 0.x).
- **No matching code.** The rules for `@nestjs/terminus`, `pg`, `rxjs`, `tailwindcss`, `vite`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 51 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/react`, `@babel/core`, `@base-ui/react`, `@better-auth/drizzle-adapter`, `@commitlint/cli`, `@commitlint/config-conventional`, `@fontsource-variable/inter`, `@hookform/resolvers`, `@nestjs/common`, `@nestjs/drizzle`, `@nestjs/mail`, `@nestjs/platform-express`, `@nestjs/schematics`, `@rolldown/plugin-babel`, `@scalar/nestjs-api-reference`, `@swc/cli`, `@swc/core`, `@tailwindcss/vite`, `@thallesp/nestjs-better-auth`, `@turbo/gen`, `@types/compression`, `@types/express`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@vitest/coverage-v8`, `auth`, `babel-plugin-react-compiler`, `class-variance-authority`, `cn`, `compression`, `drizzle-kit`, `esbuild`, `husky`, `lint-staged`, `lucide-react`, `oxlint`, `oxlint-tsgolint`, `postject`, `prettier`, `prettier-plugin-astro`, `prettier-plugin-tailwindcss`, `reflect-metadata`, `shadcn`, `source-map-support`, `turbo`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AutanaSoft/autana-full-stack-starter.git
cd autana-full-stack-starter
git checkout 53217f655b3105376b3f08aabb1570ae81e5fe93
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
