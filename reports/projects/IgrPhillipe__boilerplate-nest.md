# IgrPhillipe/boilerplate-nest

The scan reported no problems. 39 of the 225 checks stayed open.

| | |
|---|---|
| Project | [IgrPhillipe/boilerplate-nest](https://github.com/IgrPhillipe/boilerplate-nest) |
| Commit | [`4540e1e`](https://github.com/IgrPhillipe/boilerplate-nest/tree/4540e1e485aad18682401dbbfb3d5b4525ea0479) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 92 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 225 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 175 | The code follows the rule |
| Open | 39 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11 | The rule does not concern this place or the installed version |
| **Total** | **225** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [IgrPhillipe__boilerplate-nest.csv](IgrPhillipe__boilerplate-nest.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 10 | Another function builds it. |
| **Total** | **39** | |

<details>
<summary>All 39 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [src/infra/prisma/prisma.service.ts:21](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/infra/prisma/prisma.service.ts#L21) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:23](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/auth.service.ts#L23) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:24](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/auth.service.ts#L24) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/modules/auth/guards/jwt-auth.guard.ts:10](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/guards/jwt-auth.guard.ts#L10) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/modules/auth/guards/roles.guard.ts:16](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/guards/roles.guard.ts#L16) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/modules/auth/login-attempts.service.ts:27](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/login-attempts.service.ts#L27) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/modules/auth/strategies/jwt-access.strategy.ts:19](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/strategies/jwt-access.strategy.ts#L19) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/modules/auth/strategies/jwt-refresh.strategy.ts:22](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/strategies/jwt-refresh.strategy.ts#L22) | Unsupported or implicit key |
| 9 | `NEST-DI-009` | [src/modules/auth/guards/jwt-auth.guard.ts:10](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/guards/jwt-auth.guard.ts#L10) | Unsupported or implicit key |
| 10 | `NEST-DI-009` | [src/modules/auth/guards/roles.guard.ts:16](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/guards/roles.guard.ts#L16) | Unsupported or implicit key |
| 11 | `NEST-GLOBAL-001` | [src/modules/auth/auth.module.ts:41](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/auth.module.ts#L41) | Unresolved shared registration |
| 12 | `NEST-GLOBAL-002` | [src/modules/auth/auth.module.ts:41](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/auth.module.ts#L41) | Unresolved shared registration |
| 13 | `NEST-GLOBAL-003` | [src/modules/auth/auth.module.ts:41](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/auth.module.ts#L41) | Unresolved shared registration |
| 14 | `NEST-MOD-001` | [src/app.module.ts:16](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/app.module.ts#L16) | Unresolved import marker |
| 15 | `NEST-MOD-001` | [src/app.module.ts:21](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/app.module.ts#L21) | Unresolved import marker |
| 16 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:20](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/auth.module.ts#L20) | Unresolved import marker |
| 17 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:21](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/auth.module.ts#L21) | Unresolved import marker |
| 18 | `NEST-MOD-002` | [src/app.module.ts:16](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/app.module.ts#L16) | Unresolved import marker |
| 19 | `NEST-MOD-002` | [src/app.module.ts:21](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/app.module.ts#L21) | Unresolved import marker |
| 20 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:20](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/auth.module.ts#L20) | Unresolved import marker |
| 21 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:21](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/auth.module.ts#L21) | Unresolved import marker |
| 22 | `NEST-MOD-003` | [src/app.module.ts:16](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/app.module.ts#L16) | Unresolved import marker |
| 23 | `NEST-MOD-003` | [src/app.module.ts:21](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/app.module.ts#L21) | Unresolved import marker |
| 24 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:20](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/auth.module.ts#L20) | Unresolved import marker |
| 25 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:21](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/auth.module.ts#L21) | Unresolved import marker |
| 26 | `NEST-MOD-004` | [src/app.module.ts:16](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/app.module.ts#L16) | Unresolved collection entry |
| 27 | `NEST-MOD-004` | [src/app.module.ts:21](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/app.module.ts#L21) | Unresolved collection entry |
| 28 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:20](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/auth.module.ts#L20) | Unresolved collection entry |
| 29 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:21](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/auth.module.ts#L21) | Unresolved collection entry |
| 30 | `NEST-MOD-005` | [src/app.module.ts:16](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/app.module.ts#L16) | Unresolved collection entry |
| 31 | `NEST-MOD-005` | [src/app.module.ts:21](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/app.module.ts#L21) | Unresolved collection entry |
| 32 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:20](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/auth.module.ts#L20) | Unresolved collection entry |
| 33 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:21](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/auth.module.ts#L21) | Unresolved collection entry |
| 34 | `NEST-MOD-008` | [src/modules/auth/auth.module.ts:44](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/auth.module.ts#L44) | Unresolved collection entry |
| 35 | `NEST-MOD-009` | [src/modules/auth/auth.module.ts:44](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/auth.module.ts#L44) | Unresolved local export token |
| 36 | `NEST-OAS-006` | [src/app.setup.ts:64](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/app.setup.ts#L64) | A condition decides whether @nestjs/swagger#SwaggerModule.setup runs |
| 37 | `NEST-PASSPORT-001` | [src/modules/auth/strategies/jwt-access.strategy.ts:17](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/strategies/jwt-access.strategy.ts#L17) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 38 | `NEST-PASSPORT-001` | [src/modules/auth/strategies/jwt-refresh.strategy.ts:18](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/modules/auth/strategies/jwt-refresh.strategy.ts#L18) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 39 | `PRISMA-011` | [src/infra/prisma/seed.ts:15](https://github.com/IgrPhillipe/boilerplate-nest/blob/4540e1e485aad18682401dbbfb3d5b4525ea0479/src/infra/prisma/seed.ts#L15) | Unresolved argument of @prisma/client#PrismaClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.7.2 | 0 | 71 | 35 | 2 |
| `zod` | 4.6.7 | 0 | 39 | 0 | 1 |
| `helmet` | 9.0.0 | 0 | 24 | 0 | 5 |
| `vitest` | 5.1.2 | 0 | 16 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 7 | 1 | 0 |
| `supertest` | 7.3.2 | 0 | 7 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 4 | 0 | 2 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 0 | 1 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 2 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 1 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.7.2 | 0 | 1 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **175** | **39** | **11** |

<details>
<summary>Results by rule (71 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 2 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 2 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 2 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 2 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 2 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 2 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 2 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 2 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 2 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 1 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 1 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 1 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 1 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 1 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 3 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 9 | 8 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 15 | 2 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 2 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 4 | 4 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 4 | 4 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 4 | 4 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 4 | 4 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 4 | 4 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 10 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 2 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 1 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 2 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 3 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 2 | 0 | 0 |
| [`NEST-SERIALIZE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/serializer/standard-schema-serializer.interceptor.ts) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 1 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 12 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 11 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 19 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `pino`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@commitlint/cli`, `@commitlint/config-conventional`, `@eslint-community/eslint-plugin-eslint-comments`, `@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@node-rs/argon2`, `@prisma/adapter-pg`, `@types/express`, `@types/node`, `@types/passport-jwt`, `@types/pg`, `@types/supertest`, `@vitest/coverage-v8`, `@vitest/eslint-plugin`, `dotenv`, `eslint`, `eslint-plugin-unused-imports`, `globals`, `husky`, `nestjs-pino`, `passport-jwt`, `pino-http`, `pino-pretty`, `prisma`, `reflect-metadata`, `swagger-ui-express`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/IgrPhillipe/boilerplate-nest.git
cd boilerplate-nest
git checkout 4540e1e485aad18682401dbbfb3d5b4525ea0479
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
