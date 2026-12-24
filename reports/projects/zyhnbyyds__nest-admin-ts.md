# zyhnbyyds/nest-admin-ts

The scan reported no problems. 27 of the 1,145 checks stayed open.

| | |
|---|---|
| Project | [zyhnbyyds/nest-admin-ts](https://github.com/zyhnbyyds/nest-admin-ts), "Administration API built with NestJS, Fastify and Drizzle ORM." |
| Commit | [`9acaa30`](https://github.com/zyhnbyyds/nest-admin-ts/tree/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 219 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,145 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 998 | The code follows the rule |
| Open | 27 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 120 | The rule does not concern this place or the installed version |
| **Total** | **1,145** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [zyhnbyyds__nest-admin-ts.csv](zyhnbyyds__nest-admin-ts.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 17 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 4 | Another function builds it. |
| **Total** | **27** | |

<details>
<summary>All 27 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-011` | [src/modules/auth/auth.service.ts:397](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/modules/auth/auth.service.ts#L397) | Unresolved argument of jose#SignJWT |
| 2 | `MYSQL2-002` | [src/database/migrate.ts:9](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/database/migrate.ts#L9) | Cannot verify mysql2/promise#default.createConnection ssl |
| 3 | `MYSQL2-002` | [src/database/seed/index.ts:12](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/database/seed/index.ts#L12) | Cannot verify mysql2/promise#default.createPool ssl |
| 4 | `MYSQL2-002` | [src/database/seed/menus.ts:221](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/database/seed/menus.ts#L221) | Cannot verify mysql2/promise#default.createPool ssl |
| 5 | `MYSQL2-003` | [src/database/database.service.ts:27](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/database/database.service.ts#L27) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 6 | `MYSQL2-003` | [src/database/migrate.ts:9](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/database/migrate.ts#L9) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 7 | `MYSQL2-003` | [src/database/seed/index.ts:12](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/database/seed/index.ts#L12) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 8 | `MYSQL2-003` | [src/database/seed/menus.ts:221](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/database/seed/menus.ts#L221) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 9 | `NEST-DI-006` | [src/common/auth/access-token.guard.ts:27](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/common/auth/access-token.guard.ts#L27) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/modules/jobs/jobs.service.ts:44](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/modules/jobs/jobs.service.ts#L44) | Unsupported or implicit key |
| 11 | `NEST-DI-009` | [src/common/auth/access-token.guard.ts:27](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/common/auth/access-token.guard.ts#L27) | Unsupported or implicit key |
| 12 | `NEST-MOD-001` | [src/app.module.ts:33](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/app.module.ts#L33) | Unresolved import marker |
| 13 | `NEST-MOD-001` | [src/app.module.ts:34](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/app.module.ts#L34) | Unresolved import marker |
| 14 | `NEST-MOD-002` | [src/app.module.ts:33](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/app.module.ts#L33) | Unresolved import marker |
| 15 | `NEST-MOD-002` | [src/app.module.ts:34](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/app.module.ts#L34) | Unresolved import marker |
| 16 | `NEST-MOD-003` | [src/app.module.ts:33](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/app.module.ts#L33) | Unresolved import marker |
| 17 | `NEST-MOD-003` | [src/app.module.ts:34](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/app.module.ts#L34) | Unresolved import marker |
| 18 | `NEST-MOD-004` | [src/app.module.ts:33](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/app.module.ts#L33) | Unresolved collection entry |
| 19 | `NEST-MOD-004` | [src/app.module.ts:34](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/app.module.ts#L34) | Unresolved collection entry |
| 20 | `NEST-MOD-005` | [src/app.module.ts:33](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/app.module.ts#L33) | Unresolved collection entry |
| 21 | `NEST-MOD-005` | [src/app.module.ts:34](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/app.module.ts#L34) | Unresolved collection entry |
| 22 | `NEST-OAS-006` | [src/main.ts:62](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/main.ts#L62) | Cannot verify @nestjs/swagger#SwaggerModule.setup patchDocumentOnRequest |
| 23 | `NEST-REFLECTOR-001` | [src/common/auth/access-token.guard.ts:32](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/common/auth/access-token.guard.ts#L32) | Unresolved argument of @nestjs/core#Reflector |
| 24 | `NEST-REFLECTOR-001` | [src/common/auth/access-token.guard.ts:70](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/src/common/auth/access-token.guard.ts#L70) | Unresolved argument of @nestjs/core#Reflector |
| 25 | `VUE-005` | [web/src/main.ts:14](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/web/src/main.ts#L14) | Unresolved argument of vue#createApp |
| 26 | `VUE-007` | [web/src/main.ts:17](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/web/src/main.ts#L17) | Unresolved argument of vue#createApp |
| 27 | `VUE-007` | [web/src/main.ts:18](https://github.com/zyhnbyyds/nest-admin-ts/blob/9acaa30d56ce992b43f1d3e08696353a1ba8c1b9/web/src/main.ts#L18) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.0.1 | 0 | 796 | 15 | 3 |
| `zod` | 4.4.3 | 0 | 161 | 0 | 0 |
| `drizzle-orm` | 1.0.0-rc.3 | 0 | 0 | 0 | 102 |
| `vue` | 3.5.42 | 0 | 13 | 3 | 0 |
| `axios` | 1.20.0 | 0 | 11 | 0 | 2 |
| `mysql2` | 3.24.2 | 0 | 4 | 7 | 1 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 10 |
| `jose` | 6.2.10 | 0 | 4 | 1 | 0 |
| `rxjs` | 7.8.2 | 0 | 5 | 0 | 0 |
| `@nestjs/config` | 12.0.0 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.0.0 | 0 | 0 | 1 | 1 |
| `@nestjs/cli` | 12.0.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.2.2 | 0 | 0 | 0 | 1 |
| `@nestjs/platform-fastify` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 12.0.1 | 0 | 0 | 0 | 0 |
| `pino` | 10.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **998** | **27** | **120** |

<details>
<summary>Results by rule (66 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 6 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 0 | 0 | 25 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 0 | 4 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 21 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 6 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-021`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/query-builders/insert.ts#L273-L279) | 0 | 0 | 0 | 4 |
| [`DRIZZLE-023`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 0 | 0 | 20 |
| [`DRIZZLE-024`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 0 | 0 | 20 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 3 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 0 | 0 | 1 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 1 | 3 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 4 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 3 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 22 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 1 | 0 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 1 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 207 | 2 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 208 | 1 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 42 | 2 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 42 | 2 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 42 | 2 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 42 | 2 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 42 | 2 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 102 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 22 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 19 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 2 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 4 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 2 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 6 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 2 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 3 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 8 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 26 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 14 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 6 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 115 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.3 (rules cover 0.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/platform-fastify`, `@nestjs/schedule`, `@nestjs/testing`, `pino` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 35 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@asteasolutions/zod-to-openapi`, `@fastify/cookie`, `@fastify/helmet`, `@fastify/multipart`, `@fastify/rate-limit`, `@fastify/static`, `@nestjs/common`, `@nestjs/schematics`, `@swc/cli`, `@swc/core`, `@types/bun`, `@types/dompurify`, `@types/node`, `@unocss/reset`, `@vitejs/plugin-vue`, `@vueuse/core`, `cron`, `dayjs`, `dompurify`, `drizzle-kit`, `echarts`, `lew-ui`, `lucide-vue-next`, `marked`, `oxfmt`, `oxlint`, `pinia`, `pino-pretty`, `reflect-metadata`, `typescript`, `unocss`, `unplugin-auto-import`, `unplugin-vue-components`, `vue-router`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/zyhnbyyds/nest-admin-ts.git
cd nest-admin-ts
git checkout 9acaa30d56ce992b43f1d3e08696353a1ba8c1b9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
