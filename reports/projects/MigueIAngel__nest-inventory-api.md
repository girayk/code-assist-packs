# MigueIAngel/nest-inventory-api

The scan reported no problems. 57 of the 271 checks stayed open.

| | |
|---|---|
| Project | [MigueIAngel/nest-inventory-api](https://github.com/MigueIAngel/nest-inventory-api), "Inventory management REST API built with NestJS, TypeORM and PostgreSQL" |
| Commit | [`d8a5ec1`](https://github.com/MigueIAngel/nest-inventory-api/tree/d8a5ec1190472893c6c312f17657097fd16c4ac2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 53 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 271 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 207 | The code follows the rule |
| Open | 57 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **271** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MigueIAngel__nest-inventory-api.csv](MigueIAngel__nest-inventory-api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 21 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 21 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 14 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **57** | |

<details>
<summary>All 57 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [src/auth/auth.service.ts:12](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/auth/auth.service.ts#L12) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [src/auth/guards/jwt-auth.guard.ts:16](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/auth/guards/jwt-auth.guard.ts#L16) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [src/auth/guards/jwt-auth.guard.ts:17](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/auth/guards/jwt-auth.guard.ts#L17) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/auth/guards/roles.guard.ts:14](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/auth/guards/roles.guard.ts#L14) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/dashboard/dashboard.service.ts:17](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/dashboard/dashboard.service.ts#L17) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/movements/movements.service.ts:20](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/movements/movements.service.ts#L20) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/movements/movements.service.ts:22](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/movements/movements.service.ts#L22) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/products/products.service.ts:18](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/products/products.service.ts#L18) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/seed/seed.service.ts:120](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/seed/seed.service.ts#L120) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/seed/seed.service.ts:121](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/seed/seed.service.ts#L121) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/suppliers/suppliers.service.ts:15](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/suppliers/suppliers.service.ts#L15) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/users/users.service.ts:11](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/users/users.service.ts#L11) | Unsupported or implicit key |
| 13 | `NEST-DI-009` | [src/auth/guards/jwt-auth.guard.ts:16](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/auth/guards/jwt-auth.guard.ts#L16) | Unsupported or implicit key |
| 14 | `NEST-DI-009` | [src/auth/guards/jwt-auth.guard.ts:17](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/auth/guards/jwt-auth.guard.ts#L17) | Unsupported or implicit key |
| 15 | `NEST-DI-009` | [src/auth/guards/roles.guard.ts:14](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/auth/guards/roles.guard.ts#L14) | Unsupported or implicit key |
| 16 | `NEST-JWT-001` | [src/auth/auth.service.ts:24](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/auth/auth.service.ts#L24) | Unresolved payload or options |
| 17 | `NEST-MOD-001` | [src/app.module.ts:16](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/app.module.ts#L16) | Unresolved import marker |
| 18 | `NEST-MOD-001` | [src/app.module.ts:17](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/app.module.ts#L17) | Unresolved import marker |
| 19 | `NEST-MOD-001` | [src/auth/auth.module.ts:14](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/auth/auth.module.ts#L14) | Unresolved import marker |
| 20 | `NEST-MOD-001` | [src/movements/movements.module.ts:8](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/movements/movements.module.ts#L8) | Unresolved import marker |
| 21 | `NEST-MOD-001` | [src/products/products.module.ts:9](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/products/products.module.ts#L9) | Unresolved import marker |
| 22 | `NEST-MOD-001` | [src/suppliers/suppliers.module.ts:8](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/suppliers/suppliers.module.ts#L8) | Unresolved import marker |
| 23 | `NEST-MOD-001` | [src/users/users.module.ts:8](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/users/users.module.ts#L8) | Unresolved import marker |
| 24 | `NEST-MOD-002` | [src/app.module.ts:16](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/app.module.ts#L16) | Unresolved import marker |
| 25 | `NEST-MOD-002` | [src/app.module.ts:17](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/app.module.ts#L17) | Unresolved import marker |
| 26 | `NEST-MOD-002` | [src/auth/auth.module.ts:14](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/auth/auth.module.ts#L14) | Unresolved import marker |
| 27 | `NEST-MOD-002` | [src/movements/movements.module.ts:8](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/movements/movements.module.ts#L8) | Unresolved import marker |
| 28 | `NEST-MOD-002` | [src/products/products.module.ts:9](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/products/products.module.ts#L9) | Unresolved import marker |
| 29 | `NEST-MOD-002` | [src/suppliers/suppliers.module.ts:8](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/suppliers/suppliers.module.ts#L8) | Unresolved import marker |
| 30 | `NEST-MOD-002` | [src/users/users.module.ts:8](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/users/users.module.ts#L8) | Unresolved import marker |
| 31 | `NEST-MOD-003` | [src/app.module.ts:16](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/app.module.ts#L16) | Unresolved import marker |
| 32 | `NEST-MOD-003` | [src/app.module.ts:17](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/app.module.ts#L17) | Unresolved import marker |
| 33 | `NEST-MOD-003` | [src/auth/auth.module.ts:14](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/auth/auth.module.ts#L14) | Unresolved import marker |
| 34 | `NEST-MOD-003` | [src/movements/movements.module.ts:8](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/movements/movements.module.ts#L8) | Unresolved import marker |
| 35 | `NEST-MOD-003` | [src/products/products.module.ts:9](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/products/products.module.ts#L9) | Unresolved import marker |
| 36 | `NEST-MOD-003` | [src/suppliers/suppliers.module.ts:8](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/suppliers/suppliers.module.ts#L8) | Unresolved import marker |
| 37 | `NEST-MOD-003` | [src/users/users.module.ts:8](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/users/users.module.ts#L8) | Unresolved import marker |
| 38 | `NEST-MOD-004` | [src/app.module.ts:16](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/app.module.ts#L16) | Unresolved collection entry |
| 39 | `NEST-MOD-004` | [src/app.module.ts:17](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/app.module.ts#L17) | Unresolved collection entry |
| 40 | `NEST-MOD-004` | [src/auth/auth.module.ts:14](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/auth/auth.module.ts#L14) | Unresolved collection entry |
| 41 | `NEST-MOD-004` | [src/movements/movements.module.ts:8](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/movements/movements.module.ts#L8) | Unresolved collection entry |
| 42 | `NEST-MOD-004` | [src/products/products.module.ts:9](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/products/products.module.ts#L9) | Unresolved collection entry |
| 43 | `NEST-MOD-004` | [src/suppliers/suppliers.module.ts:8](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/suppliers/suppliers.module.ts#L8) | Unresolved collection entry |
| 44 | `NEST-MOD-004` | [src/users/users.module.ts:8](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/users/users.module.ts#L8) | Unresolved collection entry |
| 45 | `NEST-MOD-005` | [src/app.module.ts:16](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/app.module.ts#L16) | Unresolved collection entry |
| 46 | `NEST-MOD-005` | [src/app.module.ts:17](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/app.module.ts#L17) | Unresolved collection entry |
| 47 | `NEST-MOD-005` | [src/auth/auth.module.ts:14](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/auth/auth.module.ts#L14) | Unresolved collection entry |
| 48 | `NEST-MOD-005` | [src/movements/movements.module.ts:8](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/movements/movements.module.ts#L8) | Unresolved collection entry |
| 49 | `NEST-MOD-005` | [src/products/products.module.ts:9](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/products/products.module.ts#L9) | Unresolved collection entry |
| 50 | `NEST-MOD-005` | [src/suppliers/suppliers.module.ts:8](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/suppliers/suppliers.module.ts#L8) | Unresolved collection entry |
| 51 | `NEST-MOD-005` | [src/users/users.module.ts:8](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/users/users.module.ts#L8) | Unresolved collection entry |
| 52 | `NEST-PIPE-002` | [src/main.ts:10](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/main.ts#L10) | Unresolved callable member transform |
| 53 | `NEST-REFLECTOR-001` | [src/auth/guards/jwt-auth.guard.ts:21](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/auth/guards/jwt-auth.guard.ts#L21) | Unresolved argument of @nestjs/core#Reflector |
| 54 | `NEST-REFLECTOR-001` | [src/auth/guards/roles.guard.ts:17](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/auth/guards/roles.guard.ts#L17) | Unresolved argument of @nestjs/core#Reflector |
| 55 | `TYPEORM-007` | [src/products/products.service.ts:53](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/products/products.service.ts#L53) | Cannot verify typeorm#Repository where |
| 56 | `TYPEORM-007` | [src/suppliers/suppliers.service.ts:30](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/suppliers/suppliers.service.ts#L30) | Cannot verify typeorm#Repository where |
| 57 | `TYPEORM-007` | [src/users/users.service.ts:15](https://github.com/MigueIAngel/nest-inventory-api/blob/d8a5ec1190472893c6c312f17657097fd16c4ac2/src/users/users.service.ts#L15) | Cannot verify typeorm#Repository where |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.1.0 | 0 | 104 | 53 | 4 |
| `supertest` | 7.3.0 | 0 | 84 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.1 | 0 | 10 | 0 | 0 |
| `@nestjs/jwt` | 12.0.2 | 0 | 2 | 1 | 2 |
| `@nestjs/config` | 12.0.1 | 0 | 3 | 0 | 0 |
| `typeorm` | 1.1.1 | 0 | 0 | 3 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 1 | 0 | 1 |
| `@nestjs/testing` | 12.1.0 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.7 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **207** | **57** | **7** |

<details>
<summary>Results by rule (38 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 7 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 9 | 12 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 18 | 3 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 2 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 2 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 2 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 9 | 7 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 9 | 7 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 9 | 7 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 9 | 7 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 9 | 7 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 9 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 7 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 3 | 0 | 0 |
| [`NEST-OAS-005`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L219-L235) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 2 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 4 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 4 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 14 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 44 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 14 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 12 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 3 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `pg`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/better-sqlite3`, `@types/express`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `bcryptjs`, `better-sqlite3`, `class-transformer`, `class-validator`, `oxlint`, `prettier`, `reflect-metadata`, `source-map-support`, `typescript`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MigueIAngel/nest-inventory-api.git
cd nest-inventory-api
git checkout d8a5ec1190472893c6c312f17657097fd16c4ac2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
