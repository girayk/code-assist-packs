# maurolores92/rbac-auth-system-backend

The scan reported no problems. 64 of the 317 checks stayed open.

| | |
|---|---|
| Project | [maurolores92/rbac-auth-system-backend](https://github.com/maurolores92/rbac-auth-system-backend), "API de autenticación y control de acceso por roles para sistemas multi-equipo." |
| Commit | [`dbdb2c8`](https://github.com/maurolores92/rbac-auth-system-backend/tree/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 68 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 317 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 243 | The code follows the rule |
| Open | 64 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 10 | The rule does not concern this place or the installed version |
| **Total** | **317** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [maurolores92__rbac-auth-system-backend.csv](maurolores92__rbac-auth-system-backend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 34 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 20 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 10 | Another function builds it. |
| **Total** | **64** | |

<details>
<summary>All 64 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-002` | [src/configure-app.ts:10](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/configure-app.ts#L10) | Unresolved lookup lifetime |
| 2 | `NEST-DI-003` | [src/configure-app.ts:10](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/configure-app.ts#L10) | Unresolved lookup lifetime |
| 3 | `NEST-DI-006` | [src/modules/audit/audit.service.ts:16](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/audit/audit.service.ts#L16) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/modules/auth/access-token.service.ts:17](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/access-token.service.ts#L17) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/modules/auth/access-token.service.ts:18](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/access-token.service.ts#L18) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/modules/auth/access.guard.ts:14](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/access.guard.ts#L14) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/modules/auth/access.guard.ts:15](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/access.guard.ts#L15) | Unresolved registration path declaration:src/modules/auth/access-token.service.ts#AccessTokenService |
| 8 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:17](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/auth.service.ts#L17) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:18](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/auth.service.ts#L18) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/modules/auth/sessions.service.ts:29](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/sessions.service.ts#L29) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/modules/dashboard/dashboard.controller.ts:11](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/dashboard/dashboard.controller.ts#L11) | Unresolved registration path declaration:src/modules/dashboard/dashboard.service.ts#DashboardService |
| 12 | `NEST-DI-006` | [src/modules/dashboard/dashboard.service.ts:16](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/dashboard/dashboard.service.ts#L16) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/modules/dashboard/dashboard.service.ts:17](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/dashboard/dashboard.service.ts#L17) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/modules/dashboard/dashboard.service.ts:18](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/dashboard/dashboard.service.ts#L18) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/modules/dashboard/dashboard.service.ts:19](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/dashboard/dashboard.service.ts#L19) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/modules/health/health.controller.ts:10](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/health/health.controller.ts#L10) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/modules/roles/roles.service.ts:27](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/roles/roles.service.ts#L27) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/modules/roles/roles.service.ts:28](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/roles/roles.service.ts#L28) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/modules/teams/teams.service.ts:21](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/teams/teams.service.ts#L21) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/modules/users/users.service.ts:22](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/users/users.service.ts#L22) | Unsupported or implicit key |
| 21 | `NEST-DI-009` | [src/modules/audit/audit.service.ts:16](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/audit/audit.service.ts#L16) | Unsupported or implicit key |
| 22 | `NEST-DI-009` | [src/modules/auth/access-token.service.ts:17](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/access-token.service.ts#L17) | Unsupported or implicit key |
| 23 | `NEST-DI-009` | [src/modules/auth/access.guard.ts:14](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/access.guard.ts#L14) | Unsupported or implicit key |
| 24 | `NEST-DI-009` | [src/modules/auth/auth.service.ts:17](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/auth.service.ts#L17) | Unsupported or implicit key |
| 25 | `NEST-DI-009` | [src/modules/auth/auth.service.ts:18](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/auth.service.ts#L18) | Unsupported or implicit key |
| 26 | `NEST-DI-009` | [src/modules/auth/sessions.service.ts:29](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/sessions.service.ts#L29) | Unsupported or implicit key |
| 27 | `NEST-DI-009` | [src/modules/dashboard/dashboard.service.ts:16](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/dashboard/dashboard.service.ts#L16) | Unsupported or implicit key |
| 28 | `NEST-DI-009` | [src/modules/dashboard/dashboard.service.ts:17](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/dashboard/dashboard.service.ts#L17) | Unsupported or implicit key |
| 29 | `NEST-DI-009` | [src/modules/dashboard/dashboard.service.ts:18](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/dashboard/dashboard.service.ts#L18) | Unsupported or implicit key |
| 30 | `NEST-DI-009` | [src/modules/dashboard/dashboard.service.ts:19](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/dashboard/dashboard.service.ts#L19) | Unsupported or implicit key |
| 31 | `NEST-DI-009` | [src/modules/roles/roles.service.ts:27](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/roles/roles.service.ts#L27) | Unsupported or implicit key |
| 32 | `NEST-DI-009` | [src/modules/roles/roles.service.ts:28](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/roles/roles.service.ts#L28) | Unsupported or implicit key |
| 33 | `NEST-DI-009` | [src/modules/teams/teams.service.ts:21](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/teams/teams.service.ts#L21) | Unsupported or implicit key |
| 34 | `NEST-DI-009` | [src/modules/users/users.service.ts:22](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/users/users.service.ts#L22) | Unsupported or implicit key |
| 35 | `NEST-GLOBAL-001` | [src/app.module.ts:39](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/app.module.ts#L39) | Unresolved shared registration |
| 36 | `NEST-GLOBAL-002` | [src/app.module.ts:39](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/app.module.ts#L39) | Unresolved shared registration |
| 37 | `NEST-GLOBAL-003` | [src/app.module.ts:39](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/app.module.ts#L39) | Unresolved shared registration |
| 38 | `NEST-JWT-001` | [src/modules/auth/access-token.service.ts:22](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/access-token.service.ts#L22) | Unresolved payload or options |
| 39 | `NEST-MOD-001` | [src/app.module.ts:22](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/app.module.ts#L22) | Unresolved import marker |
| 40 | `NEST-MOD-001` | [src/database/database.module.ts:25](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/database/database.module.ts#L25) | Unresolved import marker |
| 41 | `NEST-MOD-001` | [src/database/database.module.ts:25](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/database/database.module.ts#L25) | Unresolved import marker |
| 42 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:12](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/auth.module.ts#L12) | Unresolved import marker |
| 43 | `NEST-MOD-002` | [src/app.module.ts:22](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/app.module.ts#L22) | Unresolved import marker |
| 44 | `NEST-MOD-002` | [src/database/database.module.ts:25](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/database/database.module.ts#L25) | Unresolved import marker |
| 45 | `NEST-MOD-002` | [src/database/database.module.ts:25](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/database/database.module.ts#L25) | Unresolved import marker |
| 46 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:12](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/auth.module.ts#L12) | Unresolved import marker |
| 47 | `NEST-MOD-003` | [src/app.module.ts:22](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/app.module.ts#L22) | Unresolved import marker |
| 48 | `NEST-MOD-003` | [src/database/database.module.ts:25](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/database/database.module.ts#L25) | Unresolved import marker |
| 49 | `NEST-MOD-003` | [src/database/database.module.ts:25](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/database/database.module.ts#L25) | Unresolved import marker |
| 50 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:12](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/auth.module.ts#L12) | Unresolved import marker |
| 51 | `NEST-MOD-004` | [src/app.module.ts:22](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/app.module.ts#L22) | Unresolved collection entry |
| 52 | `NEST-MOD-004` | [src/database/database.module.ts:25](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/database/database.module.ts#L25) | Unresolved collection entry |
| 53 | `NEST-MOD-004` | [src/database/database.module.ts:25](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/database/database.module.ts#L25) | Unresolved collection entry |
| 54 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:12](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/auth.module.ts#L12) | Unresolved collection entry |
| 55 | `NEST-MOD-005` | [src/app.module.ts:22](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/app.module.ts#L22) | Unresolved collection entry |
| 56 | `NEST-MOD-005` | [src/database/database.module.ts:25](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/database/database.module.ts#L25) | Unresolved collection entry |
| 57 | `NEST-MOD-005` | [src/database/database.module.ts:25](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/database/database.module.ts#L25) | Unresolved collection entry |
| 58 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:12](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/auth.module.ts#L12) | Unresolved collection entry |
| 59 | `NEST-MOD-008` | [src/database/database.module.ts:26](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/database/database.module.ts#L26) | Unresolved collection entry |
| 60 | `NEST-MOD-009` | [src/database/database.module.ts:26](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/database/database.module.ts#L26) | Unresolved local export token |
| 61 | `NEST-PRV-001` | [src/app.module.ts:39](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/app.module.ts#L39) | Unresolved registration strategy |
| 62 | `NEST-REFLECTOR-001` | [src/modules/auth/access.guard.ts:20](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/access.guard.ts#L20) | Unresolved argument of @nestjs/core#Reflector |
| 63 | `NEST-REFLECTOR-001` | [src/modules/auth/access.guard.ts:26](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/src/modules/auth/access.guard.ts#L26) | Unresolved argument of @nestjs/core#Reflector |
| 64 | `SUPERTEST-001` | [test/helpers.ts:28](https://github.com/maurolores92/rbac-auth-system-backend/blob/dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994/test/helpers.ts#L28) | Unresolved argument of supertest#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.7.6 | 0 | 122 | 62 | 2 |
| `supertest` | 7.3.2 | 0 | 47 | 1 | 0 |
| `@nestjs/sequelize` | 12.0.2 | 0 | 26 | 0 | 0 |
| `helmet` | 9.0.0 | 0 | 10 | 0 | 5 |
| `vitest` | 5.1.2 | 0 | 10 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 9 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 9 | 0 | 0 |
| `@nestjs/jwt` | 12.0.6 | 0 | 2 | 1 | 2 |
| `sequelize` | 6.37.8 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.2.0 | 0 | 1 | 0 | 1 |
| `@nestjs/cli` | 12.1.0 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.7.6 | 0 | 1 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **243** | **64** | **10** |

<details>
<summary>Results by rule (66 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 7 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 17 | 18 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 21 | 14 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 9 | 4 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 9 | 4 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 9 | 4 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 9 | 4 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 9 | 4 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 13 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 7 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 5 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 3 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`NEST-SEQUELIZE-002`](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/common/sequelize.utils.ts#L20-L28) | 0 | 13 | 0 | 0 |
| [`NEST-SEQUELIZE-003`](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/sequelize.module.ts#L24-L35) | 0 | 13 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 3 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 3 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-001`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/package.json#L41-L43) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-006`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1050-L1061) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 6 | 1 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 23 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 6 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 11 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 9 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@swc/core`, `@types/bcrypt`, `@types/cookie-parser`, `@types/express`, `@types/node`, `@types/supertest`, `@types/validator`, `bcrypt`, `class-transformer`, `class-validator`, `embedded-postgres`, `eslint`, `eslint-config-prettier`, `prettier`, `reflect-metadata`, `sequelize-typescript`, `typescript`, `typescript-eslint`, `unplugin-swc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/maurolores92/rbac-auth-system-backend.git
cd rbac-auth-system-backend
git checkout dbdb2c86e7ba48c2325b8e15e1a18ae2bb4ea994
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
