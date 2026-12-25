# iftiarrafi/Food-Delivery-NestJS-Backend

The scan reported no problems. 49 of the 213 checks stayed open.

| | |
|---|---|
| Project | [iftiarrafi/Food-Delivery-NestJS-Backend](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend) |
| Commit | [`f47c345`](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/tree/f47c3459fcb9e3a17c440597dc6402ae6440a3cf) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 51 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 213 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 152 | The code follows the rule |
| Open | 49 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 12 | The rule does not concern this place or the installed version |
| **Total** | **213** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [iftiarrafi__Food-Delivery-NestJS-Backend.csv](iftiarrafi__Food-Delivery-NestJS-Backend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A configuration value cannot be read | 16 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 11 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 8 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **49** | |

<details>
<summary>All 49 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [src/auth/auth.service.ts:14](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/auth/auth.service.ts#L14) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [src/menu/menu.services.ts:15](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/menu/menu.services.ts#L15) | unavailable value CACHE_MANAGER at src/menu/menu.services.ts:15 |
| 3 | `NEST-DI-006` | [src/orders/orders.gateway.ts:14](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/orders/orders.gateway.ts#L14) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/orders/orders.gateway.ts:14](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/orders/orders.gateway.ts#L14) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/restaurants/restaurants.service.ts:17](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/restaurants/restaurants.service.ts#L17) | unavailable value CACHE_MANAGER at src/restaurants/restaurants.service.ts:17 |
| 6 | `NEST-DI-009` | [src/menu/menu.services.ts:15](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/menu/menu.services.ts#L15) | unavailable value CACHE_MANAGER at src/menu/menu.services.ts:15 |
| 7 | `NEST-DI-009` | [src/restaurants/restaurants.service.ts:17](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/restaurants/restaurants.service.ts#L17) | unavailable value CACHE_MANAGER at src/restaurants/restaurants.service.ts:17 |
| 8 | `NEST-JWT-001` | [src/auth/auth.service.ts:77](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/auth/auth.service.ts#L77) | Unresolved payload or options |
| 9 | `NEST-MOD-001` | [src/app.module.ts:19](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.module.ts#L19) | Unresolved import marker |
| 10 | `NEST-MOD-001` | [src/app.module.ts:20](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.module.ts#L20) | Unresolved import marker |
| 11 | `NEST-MOD-001` | [src/auth/auth.Module.ts:9](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/auth/auth.Module.ts#L9) | Unresolved import marker |
| 12 | `NEST-MOD-002` | [src/app.module.ts:19](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.module.ts#L19) | Unresolved import marker |
| 13 | `NEST-MOD-002` | [src/app.module.ts:20](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.module.ts#L20) | Unresolved import marker |
| 14 | `NEST-MOD-002` | [src/auth/auth.Module.ts:9](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/auth/auth.Module.ts#L9) | Unresolved import marker |
| 15 | `NEST-MOD-003` | [src/app.module.ts:19](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.module.ts#L19) | Unresolved import marker |
| 16 | `NEST-MOD-003` | [src/app.module.ts:20](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.module.ts#L20) | Unresolved import marker |
| 17 | `NEST-MOD-003` | [src/auth/auth.Module.ts:9](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/auth/auth.Module.ts#L9) | Unresolved import marker |
| 18 | `NEST-MOD-004` | [src/app.module.ts:19](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.module.ts#L19) | Unresolved collection entry |
| 19 | `NEST-MOD-004` | [src/app.module.ts:20](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.module.ts#L20) | Unresolved collection entry |
| 20 | `NEST-MOD-004` | [src/auth/auth.Module.ts:9](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/auth/auth.Module.ts#L9) | Unresolved collection entry |
| 21 | `NEST-MOD-005` | [src/app.module.ts:19](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.module.ts#L19) | Unresolved collection entry |
| 22 | `NEST-MOD-005` | [src/app.module.ts:20](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.module.ts#L20) | Unresolved collection entry |
| 23 | `NEST-MOD-005` | [src/auth/auth.Module.ts:9](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/auth/auth.Module.ts#L9) | Unresolved collection entry |
| 24 | `NEST-MOD-008` | [src/auth/auth.Module.ts:18](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/auth/auth.Module.ts#L18) | Unresolved collection entry |
| 25 | `NEST-MOD-009` | [src/auth/auth.Module.ts:18](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/auth/auth.Module.ts#L18) | Unresolved local export token |
| 26 | `NEST-PIPE-002` | [src/main.ts:10](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/main.ts#L10) | Unresolved callable member transform |
| 27 | `NEST-RESP-001` | [src/app.controller.ts:10](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.controller.ts#L10) | Unresolved application route settings |
| 28 | `NEST-RESP-001` | [src/app.controller.ts:17](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.controller.ts#L17) | Unresolved application route settings |
| 29 | `NEST-RESP-001` | [src/auth/auth.controller.ts:16](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/auth/auth.controller.ts#L16) | Unresolved application route settings |
| 30 | `NEST-RESP-001` | [src/auth/auth.controller.ts:21](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/auth/auth.controller.ts#L21) | Unresolved application route settings |
| 31 | `NEST-RESP-002` | [src/app.controller.ts:10](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.controller.ts#L10) | Unresolved application route settings |
| 32 | `NEST-RESP-002` | [src/app.controller.ts:17](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.controller.ts#L17) | Unresolved application route settings |
| 33 | `NEST-RESP-002` | [src/auth/auth.controller.ts:16](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/auth/auth.controller.ts#L16) | Unresolved application route settings |
| 34 | `NEST-RESP-002` | [src/auth/auth.controller.ts:21](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/auth/auth.controller.ts#L21) | Unresolved application route settings |
| 35 | `NEST-ROUTE-001` | [src/app.controller.ts:10](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.controller.ts#L10) | Unresolved application route settings |
| 36 | `NEST-ROUTE-001` | [src/app.controller.ts:17](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.controller.ts#L17) | Unresolved application route settings |
| 37 | `NEST-ROUTE-001` | [src/auth/auth.controller.ts:16](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/auth/auth.controller.ts#L16) | Unresolved application route settings |
| 38 | `NEST-ROUTE-001` | [src/auth/auth.controller.ts:21](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/auth/auth.controller.ts#L21) | Unresolved application route settings |
| 39 | `NEST-ROUTE-002` | [src/app.controller.ts:10](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.controller.ts#L10) | Unresolved application route settings |
| 40 | `NEST-ROUTE-002` | [src/app.controller.ts:17](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.controller.ts#L17) | Unresolved application route settings |
| 41 | `NEST-ROUTE-002` | [src/auth/auth.controller.ts:16](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/auth/auth.controller.ts#L16) | Unresolved application route settings |
| 42 | `NEST-ROUTE-002` | [src/auth/auth.controller.ts:21](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/auth/auth.controller.ts#L21) | Unresolved application route settings |
| 43 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 44 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 45 | `SOCKETIO-001` | [src/orders/orders.gateway.ts:43](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/orders/orders.gateway.ts#L43) | Unresolved argument of socket.io#Server |
| 46 | `SOCKETIO-001` | [src/orders/orders.gateway.ts:46](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/orders/orders.gateway.ts#L46) | Unresolved argument of socket.io#Server |
| 47 | `SOCKETIO-001` | [src/orders/orders.gateway.ts:49](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/orders/orders.gateway.ts#L49) | Unresolved argument of socket.io#Server |
| 48 | `SOCKETIO-001` | [src/orders/orders.gateway.ts:52](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/orders/orders.gateway.ts#L52) | Unresolved argument of socket.io#Server |
| 49 | `SOCKETIO-001` | [src/orders/orders.gateway.ts:64](https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend/blob/f47c3459fcb9e3a17c440597dc6402ae6440a3cf/src/orders/orders.gateway.ts#L64) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 125 | 41 | 0 |
| `@nestjs/cache-manager` | 12.0.5 | 0 | 0 | 0 | 11 |
| `drizzle-orm` | 0.45.4 | 0 | 8 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 7 | 0 | 0 |
| `socket.io` | 4.8.4 | 0 | 0 | 5 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 2 | 1 | 1 |
| `@nestjs/testing` | 12.6.3 | 0 | 2 | 2 | 0 |
| `@nestjs/websockets` | 12.6.3 | 0 | 4 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **152** | **49** | **12** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 8 | 0 | 0 |
| [`NEST-CACHE-001`](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/interceptors/cache.interceptor.ts#L77-L110) | 0 | 0 | 0 | 11 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 6 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 15 | 5 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 18 | 2 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 16 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 10 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 10 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 10 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 10 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 10 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 9 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 6 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 1 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 1 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 1 | 0 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 4 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 4 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 4 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 4 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NEST-WS-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/web-sockets-controller.ts#L116-L126) | 0 | 2 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 5 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@keyv/redis`, `@neondatabase/serverless`, `@nestjs/common`, `@nestjs/mau`, `@nestjs/observe`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@types/bcrypt`, `@types/express`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `bcrypt`, `cache-manager`, `class-transformer`, `class-validator`, `dotenv`, `drizzle-kit`, `keyv`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `source-map-support`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/iftiarrafi/Food-Delivery-NestJS-Backend.git
cd Food-Delivery-NestJS-Backend
git checkout f47c3459fcb9e3a17c440597dc6402ae6440a3cf
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
