# AtaDevPro/nestjs-api-starter

The scan reported no problems. 69 of the 314 checks stayed open.

| | |
|---|---|
| Project | [AtaDevPro/nestjs-api-starter](https://github.com/AtaDevPro/nestjs-api-starter), "A production-ready NestJS 12 REST API starter." |
| Commit | [`00faf14`](https://github.com/AtaDevPro/nestjs-api-starter/tree/00faf141d6bbf167032f61add45cd523aa453e7a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 39 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 314 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 221 | The code follows the rule |
| Open | 69 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 24 | The rule does not concern this place or the installed version |
| **Total** | **314** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AtaDevPro__nestjs-api-starter.csv](AtaDevPro__nestjs-api-starter.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 28 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 27 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 14 | Another function builds it. |
| **Total** | **69** | |

<details>
<summary>All 69 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-002` | [src/configure-app.ts:29](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/configure-app.ts#L29) | Unresolved lookup lifetime |
| 2 | `NEST-DI-003` | [src/configure-app.ts:29](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/configure-app.ts#L29) | Unresolved lookup lifetime |
| 3 | `NEST-DI-006` | [src/common/jwt-auth.guard.ts:9](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/common/jwt-auth.guard.ts#L9) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/common/rate-limit.guard.ts:36](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/common/rate-limit.guard.ts#L36) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/common/roles.guard.ts:10](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/common/roles.guard.ts#L10) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:55](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.service.ts#L55) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:56](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.service.ts#L56) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:57](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.service.ts#L57) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:59](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.service.ts#L59) | unresolved property at src/modules/auth/auth.service.ts:59 |
| 10 | `NEST-DI-006` | [src/modules/auth/jwt.strategy.ts:27](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/jwt.strategy.ts#L27) | unresolved property at src/modules/auth/jwt.strategy.ts:27 |
| 11 | `NEST-DI-006` | [src/modules/health/health.controller.ts:20](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/health/health.controller.ts#L20) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/modules/health/health.controller.ts:21](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/health/health.controller.ts#L21) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/modules/health/health.controller.ts:22](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/health/health.controller.ts#L22) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/modules/users/users.service.ts:36](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/users/users.service.ts#L36) | Unsupported or implicit key |
| 15 | `NEST-DI-009` | [src/common/jwt-auth.guard.ts:9](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/common/jwt-auth.guard.ts#L9) | Unsupported or implicit key |
| 16 | `NEST-DI-009` | [src/common/rate-limit.guard.ts:36](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/common/rate-limit.guard.ts#L36) | Unsupported or implicit key |
| 17 | `NEST-DI-009` | [src/common/roles.guard.ts:10](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/common/roles.guard.ts#L10) | Unsupported or implicit key |
| 18 | `NEST-DI-009` | [src/modules/auth/auth.service.ts:59](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.service.ts#L59) | unresolved property at src/modules/auth/auth.service.ts:59 |
| 19 | `NEST-DI-009` | [src/modules/auth/jwt.strategy.ts:27](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/jwt.strategy.ts#L27) | unresolved property at src/modules/auth/jwt.strategy.ts:27 |
| 20 | `NEST-GLOBAL-001` | [src/app.module.ts:33](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/app.module.ts#L33) | Unresolved shared registration |
| 21 | `NEST-GLOBAL-002` | [src/app.module.ts:33](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/app.module.ts#L33) | Unresolved shared registration |
| 22 | `NEST-GLOBAL-003` | [src/app.module.ts:33](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/app.module.ts#L33) | Unresolved shared registration |
| 23 | `NEST-JWT-001` | [src/modules/auth/auth.service.ts:179](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.service.ts#L179) | Unresolved payload or options |
| 24 | `NEST-JWT-001` | [src/modules/auth/auth.service.ts:183](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.service.ts#L183) | Unresolved payload or options |
| 25 | `NEST-JWT-006` | [src/modules/auth/auth.module.ts:16](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.module.ts#L16) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 26 | `NEST-MOD-001` | [src/app.module.ts:19](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/app.module.ts#L19) | Unresolved import marker |
| 27 | `NEST-MOD-001` | [src/database/database.module.ts:9](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/database/database.module.ts#L9) | Unresolved import marker |
| 28 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:14](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.module.ts#L14) | Unresolved import marker |
| 29 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:15](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.module.ts#L15) | Unresolved import marker |
| 30 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:16](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.module.ts#L16) | Unresolved import marker |
| 31 | `NEST-MOD-001` | [src/modules/health/health.module.ts:6](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/health/health.module.ts#L6) | Unresolved import marker |
| 32 | `NEST-MOD-001` | [src/modules/users/users.module.ts:8](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/users/users.module.ts#L8) | Unresolved import marker |
| 33 | `NEST-MOD-002` | [src/app.module.ts:19](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/app.module.ts#L19) | Unresolved import marker |
| 34 | `NEST-MOD-002` | [src/database/database.module.ts:9](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/database/database.module.ts#L9) | Unresolved import marker |
| 35 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:14](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.module.ts#L14) | Unresolved import marker |
| 36 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:15](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.module.ts#L15) | Unresolved import marker |
| 37 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:16](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.module.ts#L16) | Unresolved import marker |
| 38 | `NEST-MOD-002` | [src/modules/health/health.module.ts:6](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/health/health.module.ts#L6) | Unresolved import marker |
| 39 | `NEST-MOD-002` | [src/modules/users/users.module.ts:8](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/users/users.module.ts#L8) | Unresolved import marker |
| 40 | `NEST-MOD-003` | [src/app.module.ts:19](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/app.module.ts#L19) | Unresolved import marker |
| 41 | `NEST-MOD-003` | [src/database/database.module.ts:9](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/database/database.module.ts#L9) | Unresolved import marker |
| 42 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:14](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.module.ts#L14) | Unresolved import marker |
| 43 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:15](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.module.ts#L15) | Unresolved import marker |
| 44 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:16](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.module.ts#L16) | Unresolved import marker |
| 45 | `NEST-MOD-003` | [src/modules/health/health.module.ts:6](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/health/health.module.ts#L6) | Unresolved import marker |
| 46 | `NEST-MOD-003` | [src/modules/users/users.module.ts:8](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/users/users.module.ts#L8) | Unresolved import marker |
| 47 | `NEST-MOD-004` | [src/app.module.ts:19](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/app.module.ts#L19) | Unresolved collection entry |
| 48 | `NEST-MOD-004` | [src/database/database.module.ts:9](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/database/database.module.ts#L9) | Unresolved collection entry |
| 49 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:14](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.module.ts#L14) | Unresolved collection entry |
| 50 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:15](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.module.ts#L15) | Unresolved collection entry |
| 51 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:16](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.module.ts#L16) | Unresolved collection entry |
| 52 | `NEST-MOD-004` | [src/modules/health/health.module.ts:6](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/health/health.module.ts#L6) | Unresolved collection entry |
| 53 | `NEST-MOD-004` | [src/modules/users/users.module.ts:8](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/users/users.module.ts#L8) | Unresolved collection entry |
| 54 | `NEST-MOD-005` | [src/app.module.ts:19](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/app.module.ts#L19) | Unresolved collection entry |
| 55 | `NEST-MOD-005` | [src/database/database.module.ts:9](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/database/database.module.ts#L9) | Unresolved collection entry |
| 56 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:14](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.module.ts#L14) | Unresolved collection entry |
| 57 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:15](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.module.ts#L15) | Unresolved collection entry |
| 58 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:16](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/auth.module.ts#L16) | Unresolved collection entry |
| 59 | `NEST-MOD-005` | [src/modules/health/health.module.ts:6](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/health/health.module.ts#L6) | Unresolved collection entry |
| 60 | `NEST-MOD-005` | [src/modules/users/users.module.ts:8](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/users/users.module.ts#L8) | Unresolved collection entry |
| 61 | `NEST-OAS-006` | [src/configure-app.ts:84](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/configure-app.ts#L84) | A condition decides whether @nestjs/swagger#SwaggerModule.setup runs |
| 62 | `NEST-PASSPORT-001` | [src/modules/auth/jwt.strategy.ts:26](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/modules/auth/jwt.strategy.ts#L26) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 63 | `NEST-REFLECTOR-001` | [src/common/jwt-auth.guard.ts:16](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/common/jwt-auth.guard.ts#L16) | Unresolved argument of @nestjs/core#Reflector |
| 64 | `NEST-REFLECTOR-001` | [src/common/rate-limit.guard.ts:40](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/common/rate-limit.guard.ts#L40) | Unresolved argument of @nestjs/core#Reflector |
| 65 | `NEST-REFLECTOR-001` | [src/common/roles.guard.ts:13](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/common/roles.guard.ts#L13) | Unresolved argument of @nestjs/core#Reflector |
| 66 | `TYPEORM-009` | [test/app.e2e-spec.ts:158](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/test/app.e2e-spec.ts#L158) | Unresolved argument of typeorm#DataSource.getRepository |
| 67 | `TYPEORM-011` | [test/app.e2e-spec.ts:46](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/test/app.e2e-spec.ts#L46) | Unresolved argument of typeorm#DataSource |
| 68 | `TYPEORM-011` | [test/app.e2e-spec.ts:47](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/test/app.e2e-spec.ts#L47) | Unresolved argument of typeorm#DataSource |
| 69 | `TYPEORM-013` | [src/database/data-source.ts:14](https://github.com/AtaDevPro/nestjs-api-starter/blob/00faf141d6bbf167032f61add45cd523aa453e7a/src/database/data-source.ts#L14) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 138 | 0 | 0 |
| `@nestjs/core` | 12.0.1 | 0 | 64 | 60 | 4 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 15 |
| `@nestjs/jwt` | 12.0.1 | 0 | 1 | 3 | 3 |
| `@nestjs/config` | 12.0.0 | 0 | 5 | 0 | 1 |
| `@nestjs/typeorm` | 12.0.1 | 0 | 6 | 0 | 0 |
| `typeorm` | 1.1.1 | 0 | 2 | 4 | 0 |
| `@nestjs/swagger` | 12.0.1 | 0 | 1 | 1 | 0 |
| `@nestjs/cli` | 12.0.0 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 1 | 0 |
| `@nestjs/testing` | 12.0.1 | 0 | 1 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 1 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 1 |
| `@nestjs/terminus` | 12.0.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **221** | **69** | **24** |

<details>
<summary>Results by rule (65 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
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
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 3 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 3 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 4 | 12 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 11 | 5 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 2 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 2 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 2 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 2 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 3 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 1 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 5 | 7 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 5 | 7 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 5 | 7 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 5 | 7 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 5 | 7 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 1 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 4 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 3 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 23 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 68 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 23 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 23 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 1 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 2 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 1 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/terminus`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/compression`, `@types/express`, `@types/node`, `@types/passport`, `@types/passport-jwt`, `@types/supertest`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `compression`, `oxlint`, `passport-jwt`, `prettier`, `reflect-metadata`, `source-map-support`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AtaDevPro/nestjs-api-starter.git
cd nestjs-api-starter
git checkout 00faf141d6bbf167032f61add45cd523aa453e7a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
