# sandeshpangrekar9/nest-mysql-sequelize-app

The scan reported no problems. 36 of the 139 checks stayed open.

| | |
|---|---|
| Project | [sandeshpangrekar9/nest-mysql-sequelize-app](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app) |
| Commit | [`b2f8385`](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/tree/b2f8385e665d097270946e1968aa80fda5f012f4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 55 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 139 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 99 | The code follows the rule |
| Open | 36 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **139** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [sandeshpangrekar9__nest-mysql-sequelize-app.csv](sandeshpangrekar9__nest-mysql-sequelize-app.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 15 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 8 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **36** | |

<details>
<summary>All 36 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [src/common/guards/jwt-auth.guard.ts:9](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/common/guards/jwt-auth.guard.ts#L9) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [src/common/guards/permissions.guard.ts:14](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/common/guards/permissions.guard.ts#L14) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:15](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/modules/auth/auth.service.ts#L15) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:16](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/modules/auth/auth.service.ts#L16) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/modules/auth/strategies/jwt.strategy.ts:24](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/modules/auth/strategies/jwt.strategy.ts#L24) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/modules/users/users.service.ts:25](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/modules/users/users.service.ts#L25) | Unsupported or implicit key |
| 7 | `NEST-DI-009` | [src/common/guards/jwt-auth.guard.ts:9](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/common/guards/jwt-auth.guard.ts#L9) | Unsupported or implicit key |
| 8 | `NEST-DI-009` | [src/common/guards/permissions.guard.ts:14](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/common/guards/permissions.guard.ts#L14) | Unsupported or implicit key |
| 9 | `NEST-GLOBAL-001` | [src/app.module.ts:35](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/app.module.ts#L35) | Unresolved shared registration |
| 10 | `NEST-GLOBAL-002` | [src/app.module.ts:35](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/app.module.ts#L35) | Unresolved shared registration |
| 11 | `NEST-GLOBAL-003` | [src/app.module.ts:35](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/app.module.ts#L35) | Unresolved shared registration |
| 12 | `NEST-JWT-001` | [src/modules/auth/auth.service.ts:42](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/modules/auth/auth.service.ts#L42) | Unresolved payload or options |
| 13 | `NEST-MOD-001` | [src/app.module.ts:20](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/app.module.ts#L20) | Unresolved import marker |
| 14 | `NEST-MOD-001` | [src/database/database.module.ts:13](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/database/database.module.ts#L13) | Unresolved import marker |
| 15 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:12](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/modules/auth/auth.module.ts#L12) | Unresolved import marker |
| 16 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:13](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/modules/auth/auth.module.ts#L13) | Unresolved import marker |
| 17 | `NEST-MOD-002` | [src/app.module.ts:20](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/app.module.ts#L20) | Unresolved import marker |
| 18 | `NEST-MOD-002` | [src/database/database.module.ts:13](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/database/database.module.ts#L13) | Unresolved import marker |
| 19 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:12](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/modules/auth/auth.module.ts#L12) | Unresolved import marker |
| 20 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:13](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/modules/auth/auth.module.ts#L13) | Unresolved import marker |
| 21 | `NEST-MOD-003` | [src/app.module.ts:20](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/app.module.ts#L20) | Unresolved import marker |
| 22 | `NEST-MOD-003` | [src/database/database.module.ts:13](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/database/database.module.ts#L13) | Unresolved import marker |
| 23 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:12](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/modules/auth/auth.module.ts#L12) | Unresolved import marker |
| 24 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:13](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/modules/auth/auth.module.ts#L13) | Unresolved import marker |
| 25 | `NEST-MOD-004` | [src/app.module.ts:20](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/app.module.ts#L20) | Unresolved collection entry |
| 26 | `NEST-MOD-004` | [src/database/database.module.ts:13](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/database/database.module.ts#L13) | Unresolved collection entry |
| 27 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:12](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/modules/auth/auth.module.ts#L12) | Unresolved collection entry |
| 28 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:13](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/modules/auth/auth.module.ts#L13) | Unresolved collection entry |
| 29 | `NEST-MOD-005` | [src/app.module.ts:20](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/app.module.ts#L20) | Unresolved collection entry |
| 30 | `NEST-MOD-005` | [src/database/database.module.ts:13](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/database/database.module.ts#L13) | Unresolved collection entry |
| 31 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:12](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/modules/auth/auth.module.ts#L12) | Unresolved collection entry |
| 32 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:13](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/modules/auth/auth.module.ts#L13) | Unresolved collection entry |
| 33 | `NEST-PASSPORT-001` | [src/modules/auth/strategies/jwt.strategy.ts:23](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/modules/auth/strategies/jwt.strategy.ts#L23) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 34 | `NEST-PIPE-002` | [src/main.ts:35](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/main.ts#L35) | Unresolved callable member transform |
| 35 | `NEST-REFLECTOR-001` | [src/common/guards/jwt-auth.guard.ts:14](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/common/guards/jwt-auth.guard.ts#L14) | Unresolved argument of @nestjs/core#Reflector |
| 36 | `NEST-REFLECTOR-001` | [src/common/guards/permissions.guard.ts:17](https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app/blob/b2f8385e665d097270946e1968aa80fda5f012f4/src/common/guards/permissions.guard.ts#L17) | Unresolved argument of @nestjs/core#Reflector |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.7.3 | 0 | 71 | 34 | 2 |
| `helmet` | 9.0.0 | 0 | 14 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 7 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 2 | 1 | 1 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 1 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 1 |
| `@nestjs/testing` | 12.7.3 | 0 | 1 | 0 | 0 |
| `@nestjs/sequelize` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 0 | 0 | 0 |
| `mysql2` | 3.27.0 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `sequelize` | 6.37.8 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **99** | **36** | **4** |

<details>
<summary>Results by rule (47 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 1 | 0 | 0 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 1 | 0 | 0 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 1 | 0 | 0 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 1 | 0 | 0 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 5 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 5 | 6 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 9 | 2 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 6 | 4 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 6 | 4 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 6 | 4 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 6 | 4 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 6 | 4 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 5 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 2 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/sequelize`, `@nestjs/throttler`, `mysql2`, `passport`, `rxjs`, `sequelize`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/bcrypt`, `@types/express`, `@types/node`, `@types/passport-jwt`, `@types/supertest`, `@types/validator`, `@vitest/coverage-v8`, `bcrypt`, `class-transformer`, `class-validator`, `dotenv`, `oxlint`, `oxlint-tsgolint`, `passport-jwt`, `prettier`, `reflect-metadata`, `sequelize-cli`, `sequelize-typescript`, `source-map-support`, `tsx`, `typescript`, `umzug`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sandeshpangrekar9/nest-mysql-sequelize-app.git
cd nest-mysql-sequelize-app
git checkout b2f8385e665d097270946e1968aa80fda5f012f4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
