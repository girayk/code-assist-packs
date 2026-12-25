# nestjs/example-ecommerce-backend

The scan reported no problems. 67 of the 197 checks stayed open.

| | |
|---|---|
| Project | [nestjs/example-ecommerce-backend](https://github.com/nestjs/example-ecommerce-backend) |
| Commit | [`bbcce72`](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 36 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 197 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 113 | The code follows the rule |
| Open | 67 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 17 | The rule does not concern this place or the installed version |
| **Total** | **197** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nestjs__example-ecommerce-backend.csv](nestjs__example-ecommerce-backend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 28 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 25 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 14 | Another function builds it. |
| **Total** | **67** | |

<details>
<summary>All 67 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CONFIG-005` | [src/app.module.ts:30](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L30) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 2 | `NEST-DI-002` | [src/main.ts:22](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/main.ts#L22) | Unresolved lookup lifetime |
| 3 | `NEST-DI-003` | [src/main.ts:22](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/main.ts#L22) | Unresolved lookup lifetime |
| 4 | `NEST-DI-006` | [src/auth/auth.controller.ts:23](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/auth/auth.controller.ts#L23) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/auth/credentials.service.ts:10](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/auth/credentials.service.ts#L10) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/auth/drizzle-refresh-token.store.ts:12](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/auth/drizzle-refresh-token.store.ts#L12) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/auth/drizzle-refresh-token.store.ts:13](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/auth/drizzle-refresh-token.store.ts#L13) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/auth/jwt-auth.provider.ts:10](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/auth/jwt-auth.provider.ts#L10) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/cart/cart.service.ts:24](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/cart/cart.service.ts#L24) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/health/database.health.ts:10](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/health/database.health.ts#L10) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/health/database.health.ts:11](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/health/database.health.ts#L11) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/health/health.controller.ts:14](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/health/health.controller.ts#L14) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/orders/orders.service.ts:11](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/orders/orders.service.ts#L11) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/products/products.service.ts:10](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/products/products.service.ts#L10) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/users/users.repository.ts:13](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/users/users.repository.ts#L13) | Unsupported or implicit key |
| 16 | `NEST-DI-009` | [src/auth/drizzle-refresh-token.store.ts:12](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/auth/drizzle-refresh-token.store.ts#L12) | Unsupported or implicit key |
| 17 | `NEST-DI-009` | [src/cart/cart.service.ts:24](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/cart/cart.service.ts#L24) | Unsupported or implicit key |
| 18 | `NEST-DI-009` | [src/health/database.health.ts:11](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/health/database.health.ts#L11) | Unsupported or implicit key |
| 19 | `NEST-DI-009` | [src/orders/orders.service.ts:11](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/orders/orders.service.ts#L11) | Unsupported or implicit key |
| 20 | `NEST-DI-009` | [src/products/products.service.ts:10](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/products/products.service.ts#L10) | Unsupported or implicit key |
| 21 | `NEST-DI-009` | [src/users/users.repository.ts:13](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/users/users.repository.ts#L13) | Unsupported or implicit key |
| 22 | `NEST-GLOBAL-001` | [src/app.module.ts:73](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L73) | Unresolved shared registration |
| 23 | `NEST-GLOBAL-002` | [src/app.module.ts:73](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L73) | Unresolved shared registration |
| 24 | `NEST-GLOBAL-003` | [src/app.module.ts:73](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L73) | Unresolved shared registration |
| 25 | `NEST-MOD-001` | [src/app.module.ts:24](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L24) | Unresolved import marker |
| 26 | `NEST-MOD-001` | [src/app.module.ts:30](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L30) | Unresolved import marker |
| 27 | `NEST-MOD-001` | [src/app.module.ts:31](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L31) | Unresolved import marker |
| 28 | `NEST-MOD-001` | [src/app.module.ts:38](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L38) | Unresolved import marker |
| 29 | `NEST-MOD-001` | [src/app.module.ts:51](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L51) | Unresolved import marker |
| 30 | `NEST-MOD-001` | [src/app.module.ts:52](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L52) | Unresolved import marker |
| 31 | `NEST-MOD-001` | [src/health/health.module.ts:7](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/health/health.module.ts#L7) | Unresolved import marker |
| 32 | `NEST-MOD-002` | [src/app.module.ts:24](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L24) | Unresolved import marker |
| 33 | `NEST-MOD-002` | [src/app.module.ts:30](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L30) | Unresolved import marker |
| 34 | `NEST-MOD-002` | [src/app.module.ts:31](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L31) | Unresolved import marker |
| 35 | `NEST-MOD-002` | [src/app.module.ts:38](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L38) | Unresolved import marker |
| 36 | `NEST-MOD-002` | [src/app.module.ts:51](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L51) | Unresolved import marker |
| 37 | `NEST-MOD-002` | [src/app.module.ts:52](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L52) | Unresolved import marker |
| 38 | `NEST-MOD-002` | [src/health/health.module.ts:7](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/health/health.module.ts#L7) | Unresolved import marker |
| 39 | `NEST-MOD-003` | [src/app.module.ts:24](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L24) | Unresolved import marker |
| 40 | `NEST-MOD-003` | [src/app.module.ts:30](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L30) | Unresolved import marker |
| 41 | `NEST-MOD-003` | [src/app.module.ts:31](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L31) | Unresolved import marker |
| 42 | `NEST-MOD-003` | [src/app.module.ts:38](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L38) | Unresolved import marker |
| 43 | `NEST-MOD-003` | [src/app.module.ts:51](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L51) | Unresolved import marker |
| 44 | `NEST-MOD-003` | [src/app.module.ts:52](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L52) | Unresolved import marker |
| 45 | `NEST-MOD-003` | [src/health/health.module.ts:7](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/health/health.module.ts#L7) | Unresolved import marker |
| 46 | `NEST-MOD-004` | [src/app.module.ts:24](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L24) | Unresolved collection entry |
| 47 | `NEST-MOD-004` | [src/app.module.ts:30](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L30) | Unresolved collection entry |
| 48 | `NEST-MOD-004` | [src/app.module.ts:31](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L31) | Unresolved collection entry |
| 49 | `NEST-MOD-004` | [src/app.module.ts:38](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L38) | Unresolved collection entry |
| 50 | `NEST-MOD-004` | [src/app.module.ts:51](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L51) | Unresolved collection entry |
| 51 | `NEST-MOD-004` | [src/app.module.ts:52](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L52) | Unresolved collection entry |
| 52 | `NEST-MOD-004` | [src/health/health.module.ts:7](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/health/health.module.ts#L7) | Unresolved collection entry |
| 53 | `NEST-MOD-005` | [src/app.module.ts:24](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L24) | Unresolved collection entry |
| 54 | `NEST-MOD-005` | [src/app.module.ts:30](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L30) | Unresolved collection entry |
| 55 | `NEST-MOD-005` | [src/app.module.ts:31](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L31) | Unresolved collection entry |
| 56 | `NEST-MOD-005` | [src/app.module.ts:38](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L38) | Unresolved collection entry |
| 57 | `NEST-MOD-005` | [src/app.module.ts:51](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L51) | Unresolved collection entry |
| 58 | `NEST-MOD-005` | [src/app.module.ts:52](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L52) | Unresolved collection entry |
| 59 | `NEST-MOD-005` | [src/health/health.module.ts:7](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/health/health.module.ts#L7) | Unresolved collection entry |
| 60 | `NEST-PRV-001` | [src/app.module.ts:72](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L72) | Unresolved registration strategy |
| 61 | `NEST-PRV-001` | [src/app.module.ts:73](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/src/app.module.ts#L73) | Unresolved registration strategy |
| 62 | `PG-002` | [test/refresh-token.store.e2e-spec.ts:23](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/test/refresh-token.store.e2e-spec.ts#L23) | Unresolved argument of pg#Pool |
| 63 | `PG-005` | [test/refresh-token.store.e2e-spec.ts:23](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/test/refresh-token.store.e2e-spec.ts#L23) | Unresolved argument of pg#Pool |
| 64 | `PG-006` | [test/refresh-token.store.e2e-spec.ts:23](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/test/refresh-token.store.e2e-spec.ts#L23) | Unresolved argument of pg#Pool |
| 65 | `PG-008` | [test/refresh-token.store.e2e-spec.ts:23](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/test/refresh-token.store.e2e-spec.ts#L23) | Cannot verify pg#Pool text |
| 66 | `PG-010` | [test/refresh-token.store.e2e-spec.ts:23](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/test/refresh-token.store.e2e-spec.ts#L23) | Unresolved argument of pg#Pool |
| 67 | `PG-019` | [test/refresh-token.store.e2e-spec.ts:23](https://github.com/nestjs/example-ecommerce-backend/blob/bbcce72d905843861c2215bb804324a10a376519/test/refresh-token.store.e2e-spec.ts#L23) | Unresolved argument of pg#Pool |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.5.1 | 0 | 81 | 60 | 0 |
| `zod` | 4.6.7 | 0 | 22 | 0 | 0 |
| `drizzle-orm` | 1.0.0-rc.5 | 0 | 0 | 0 | 14 |
| `pg` | 8.23.1 | 0 | 2 | 6 | 2 |
| `@nestjs/throttler` | 6.8.0 | 0 | 4 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 1 | 0 |
| `@nestjs/swagger` | 12.1.2 | 0 | 1 | 0 | 1 |
| `@nestjs/testing` | 12.5.1 | 0 | 1 | 0 | 0 |
| `@nestjs/cli` | 12.0.13 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.2.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **113** | **67** | **17** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 6 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 5 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 1 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 6 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 7 | 12 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 13 | 6 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 7 | 7 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 7 | 7 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 7 | 7 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 7 | 7 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 7 | 7 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 12 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 6 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-005`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L219-L235) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 2 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 2 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 1 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 1 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 1 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 1 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 1 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 12 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.5 (rules cover 0.x).
- **No matching code.** The rules for `@nestjs/cli`, `@nestjs/terminus`, `rxjs`, `vite`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/authentication`, `@nestjs/authorization`, `@nestjs/common`, `@nestjs/drizzle`, `@nestjs/observe`, `@nestjs/platform-node`, `@nestjs/schematics`, `@types/node`, `@types/pg`, `drizzle-kit`, `reflect-metadata`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nestjs/example-ecommerce-backend.git
cd example-ecommerce-backend
git checkout bbcce72d905843861c2215bb804324a10a376519
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
