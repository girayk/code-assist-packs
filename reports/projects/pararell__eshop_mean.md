# pararell/eshop_mean

The scan reported 19 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [pararell/eshop_mean](https://github.com/pararell/eshop_mean), "Ecommerce template" |
| Commit | [`b2ca7db`](https://github.com/pararell/eshop_mean/tree/b2ca7db75ff1dca57e0310e02da1070528a35f8c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 289 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 345 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 19 | Code Assist found that the code breaks the rule |
| Passed | 229 | The code follows the rule |
| Open | 63 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 34 | The rule does not concern this place or the installed version |
| **Total** | **345** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [pararell__eshop_mean.csv](pararell__eshop_mean.csv).

## Findings

### 1. Warning: `RXJS-011`, 19 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script: 18, Confirmed by reading the code: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 19 places</summary>

- [client/src/app/app.component.ts:4](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/app.component.ts#L4)
- [client/src/app/components/auth/jwtToken/jwtToken.component.ts:4](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/components/auth/jwtToken/jwtToken.component.ts#L4)
- [client/src/app/components/auth/signup/signup.component.ts:1](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/components/auth/signup/signup.component.ts#L1)
- [client/src/app/components/eshop/contact/contact.component.ts:6](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/components/eshop/contact/contact.component.ts#L6)
- [client/src/app/components/eshop/page/page.component.ts:5](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/components/eshop/page/page.component.ts#L5)
- [client/src/app/components/home/home.component.ts:3](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/components/home/home.component.ts#L3)
- [client/src/app/modules/cart/cart/cart.component.ts:3](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/modules/cart/cart/cart.component.ts#L3)
- [client/src/app/modules/order/components/order-detail/order-detail.component.ts:1](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/modules/order/components/order-detail/order-detail.component.ts#L1)
- [client/src/app/modules/product/product/product.component.ts:5](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/modules/product/product/product.component.ts#L5)
- [client/src/app/modules/product/products/products.component.ts:2](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/modules/product/products/products.component.ts#L2)
- [client/src/app/pipes/translate.pipe.ts:1](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/pipes/translate.pipe.ts#L1)
- [client/src/app/services/api.service.ts:3](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/services/api.service.ts#L3)
- [client/src/app/services/auth.guard.ts:6](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/services/auth.guard.ts#L6)
- [client/src/app/services/browser-http-interceptor.ts:1](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/services/browser-http-interceptor.ts#L1)
- [client/src/app/services/env-configuration.service.ts:5](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/services/env-configuration.service.ts#L5)
- [client/src/app/services/seo.service.ts:6](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/services/seo.service.ts#L6)
- [client/src/app/services/translate.service.ts:9](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/services/translate.service.ts#L9)
- [client/src/app/shared/components/header/header.component.ts:22](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/shared/components/header/header.component.ts#L22)
- [client/src/app/shared/components/sidebar/sidebar.component.ts:3](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/shared/components/sidebar/sidebar.component.ts#L3)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 32 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 28 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **63** | |

<details>
<summary>All 63 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [server/src/setAppDB.ts:108](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/setAppDB.ts#L108) | Cannot verify cors#default origin |
| 2 | `DRIZZLE-010` | [server/src/db/database.module.ts:32](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/db/database.module.ts#L32) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 3 | `DRIZZLE-010` | [server/src/db/migrate.ts:49](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/db/migrate.ts#L49) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 4 | `NEST-GUARD-001` | [server/src/admin/admin.controller.ts:43](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/admin/admin.controller.ts#L43) | Unresolved callable member canActivate |
| 5 | `NEST-GUARD-001` | [server/src/ai/ai.controller.ts:12](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/ai/ai.controller.ts#L12) | Unresolved callable member canActivate |
| 6 | `NEST-GUARD-001` | [server/src/auth/auth.controller.ts:17](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/auth/auth.controller.ts#L17) | Unresolved callable member canActivate |
| 7 | `NEST-GUARD-001` | [server/src/auth/auth.controller.ts:41](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/auth/auth.controller.ts#L41) | Unresolved callable member canActivate |
| 8 | `NEST-GUARD-001` | [server/src/auth/auth.controller.ts:45](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/auth/auth.controller.ts#L45) | Unresolved callable member canActivate |
| 9 | `NEST-GUARD-001` | [server/src/eshop/eshop.controller.ts:36](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/eshop/eshop.controller.ts#L36) | Unresolved callable member canActivate |
| 10 | `NEST-GUARD-001` | [server/src/eshop/eshop.controller.ts:47](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/eshop/eshop.controller.ts#L47) | Unresolved callable member canActivate |
| 11 | `NEST-GUARD-001` | [server/src/eshop/eshop.controller.ts:58](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/eshop/eshop.controller.ts#L58) | Unresolved callable member canActivate |
| 12 | `NEST-GUARD-001` | [server/src/eshop/eshop.controller.ts:64](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/eshop/eshop.controller.ts#L64) | Unresolved callable member canActivate |
| 13 | `NEST-GUARD-001` | [server/src/eshop/eshop.controller.ts:75](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/eshop/eshop.controller.ts#L75) | Unresolved callable member canActivate |
| 14 | `NEST-GUARD-001` | [server/src/eshop/eshop.controller.ts:81](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/eshop/eshop.controller.ts#L81) | Unresolved callable member canActivate |
| 15 | `NEST-GUARD-001` | [server/src/orders/orders.controller.ts:22](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/orders/orders.controller.ts#L22) | Unresolved callable member canActivate |
| 16 | `NEST-GUARD-001` | [server/src/orders/orders.controller.ts:54](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/orders/orders.controller.ts#L54) | Unresolved callable member canActivate |
| 17 | `NEST-GUARD-001` | [server/src/orders/orders.controller.ts:60](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/orders/orders.controller.ts#L60) | Unresolved callable member canActivate |
| 18 | `NEST-GUARD-001` | [server/src/orders/orders.controller.ts:66](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/orders/orders.controller.ts#L66) | Unresolved callable member canActivate |
| 19 | `NEST-GUARD-001` | [server/src/overview/overview.controller.ts:9](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/overview/overview.controller.ts#L9) | Unresolved callable member canActivate |
| 20 | `NEST-GUARD-001` | [server/src/payments/payments.controller.ts:56](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/payments/payments.controller.ts#L56) | Unresolved callable member canActivate |
| 21 | `NEST-GUARD-001` | [server/src/products/products.controller.ts:33](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/products/products.controller.ts#L33) | Unresolved callable member canActivate |
| 22 | `NEST-GUARD-001` | [server/src/products/products.controller.ts:44](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/products/products.controller.ts#L44) | Unresolved callable member canActivate |
| 23 | `NEST-GUARD-001` | [server/src/products/products.controller.ts:50](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/products/products.controller.ts#L50) | Unresolved callable member canActivate |
| 24 | `NEST-GUARD-001` | [server/src/products/products.controller.ts:56](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/products/products.controller.ts#L56) | Unresolved callable member canActivate |
| 25 | `NEST-GUARD-001` | [server/src/products/products.controller.ts:62](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/products/products.controller.ts#L62) | Unresolved callable member canActivate |
| 26 | `NEST-GUARD-001` | [server/src/products/products.controller.ts:68](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/products/products.controller.ts#L68) | Unresolved callable member canActivate |
| 27 | `NEST-GUARD-001` | [server/src/products/products.controller.ts:74](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/products/products.controller.ts#L74) | Unresolved callable member canActivate |
| 28 | `NEST-GUARD-001` | [server/src/translations/translations.controller.ts:43](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/translations/translations.controller.ts#L43) | Unresolved callable member canActivate |
| 29 | `NEST-GUARD-001` | [server/src/translations/translations.controller.ts:50](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/translations/translations.controller.ts#L50) | Unresolved callable member canActivate |
| 30 | `NEST-GUARD-001` | [server/src/translations/translations.controller.ts:66](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/translations/translations.controller.ts#L66) | Unresolved callable member canActivate |
| 31 | `NEST-INT-001` | [server/src/admin/admin.controller.ts:67](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/admin/admin.controller.ts#L67) | Unresolved callable member intercept |
| 32 | `NEST-JWT-001` | [server/src/auth/auth.service.ts:56](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/auth/auth.service.ts#L56) | Unresolved payload or options |
| 33 | `NEST-JWT-001` | [server/src/auth/auth.service.ts:70](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/auth/auth.service.ts#L70) | Unresolved payload or options |
| 34 | `NEST-JWT-006` | [server/src/auth/auth.module.ts:16](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/auth/auth.module.ts#L16) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 35 | `NEST-PASSPORT-001` | [server/src/auth/strategy/google.strategy.ts:8](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/auth/strategy/google.strategy.ts#L8) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 36 | `NEST-PASSPORT-001` | [server/src/auth/strategy/jwt.strategy.ts:10](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/auth/strategy/jwt.strategy.ts#L10) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 37 | `PG-001` | [server/src/db/migrate.ts:27](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/db/migrate.ts#L27) | Unresolved argument of pg#Client |
| 38 | `PG-001` | [server/src/db/migrate.ts:30](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/db/migrate.ts#L30) | Unresolved argument of pg#Client |
| 39 | `PG-004` | [server/src/db/migrate.ts:27](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/db/migrate.ts#L27) | Unresolved argument of pg#Client |
| 40 | `PG-004` | [server/src/db/migrate.ts:30](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/db/migrate.ts#L30) | Unresolved argument of pg#Client |
| 41 | `PG-006` | [e2e/support/start-server.mjs:93](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/e2e/support/start-server.mjs#L93) | Unresolved argument of pg#default.Pool |
| 42 | `PG-006` | [server/src/db/migrate.ts:27](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/db/migrate.ts#L27) | Unresolved argument of pg#Client |
| 43 | `PG-006` | [server/src/db/migrate.ts:30](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/db/migrate.ts#L30) | Unresolved argument of pg#Client |
| 44 | `PG-006` | [server/test/utils/test-db.ts:36](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/test/utils/test-db.ts#L36) | Unresolved argument of pg#Pool |
| 45 | `PG-006` | [server/test/utils/test-db.ts:49](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/test/utils/test-db.ts#L49) | Unresolved argument of pg#Pool |
| 46 | `PG-008` | [e2e/support/start-server.mjs:93](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/e2e/support/start-server.mjs#L93) | Cannot verify pg#default.Pool text |
| 47 | `PG-008` | [server/src/db/migrate.ts:27](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/db/migrate.ts#L27) | Cannot verify pg#Client text |
| 48 | `PG-008` | [server/src/db/migrate.ts:30](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/db/migrate.ts#L30) | Cannot verify pg#Client text |
| 49 | `PG-008` | [server/test/utils/test-db.ts:36](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/test/utils/test-db.ts#L36) | Cannot verify pg#Pool text |
| 50 | `PG-008` | [server/test/utils/test-db.ts:49](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/test/utils/test-db.ts#L49) | Cannot verify pg#Pool text |
| 51 | `PG-010` | [e2e/support/start-server.mjs:93](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/e2e/support/start-server.mjs#L93) | Unresolved condition argument of pg#default.Pool |
| 52 | `PG-010` | [server/src/db/migrate.ts:27](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/db/migrate.ts#L27) | Unresolved argument of pg#Client |
| 53 | `PG-010` | [server/src/db/migrate.ts:30](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/db/migrate.ts#L30) | Unresolved argument of pg#Client |
| 54 | `PG-010` | [server/test/utils/test-db.ts:36](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/test/utils/test-db.ts#L36) | Unresolved condition argument of pg#Pool |
| 55 | `PG-010` | [server/test/utils/test-db.ts:49](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/test/utils/test-db.ts#L49) | Unresolved condition argument of pg#Pool |
| 56 | `PG-011` | [server/src/db/migrate.ts:43](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/db/migrate.ts#L43) | Cannot verify pg#Client sslnegotiation |
| 57 | `PG-011` | [server/src/db/migrate.ts:60](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/db/migrate.ts#L60) | Cannot verify pg#Client sslnegotiation |
| 58 | `PG-011` | [server/test/db/migrate.spec.ts:14](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/test/db/migrate.spec.ts#L14) | Cannot verify pg#Client sslnegotiation |
| 59 | `PG-019` | [server/test/utils/test-db.ts:36](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/test/utils/test-db.ts#L36) | Unresolved argument of pg#Pool |
| 60 | `RXJS-006` | [client/src/app/modules/dashboard/admin-ui/confirm-dialog.component.ts:49](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/modules/dashboard/admin-ui/confirm-dialog.component.ts#L49) | Unresolved argument of rxjs#firstValueFrom |
| 61 | `RXJS-006` | [client/src/app/modules/dashboard/product-editor/image-gallery/image-gallery.component.ts:102](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/modules/dashboard/product-editor/image-gallery/image-gallery.component.ts#L102) | A condition decides whether rxjs#firstValueFrom runs |
| 62 | `RXJS-006` | [client/src/app/modules/dashboard/theme-edit/upload-photo.ts:12](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/client/src/app/modules/dashboard/theme-edit/upload-photo.ts#L12) | A condition decides whether rxjs#firstValueFrom runs |
| 63 | `STRIPE-002` | [server/src/payments/stripe.client.ts:21](https://github.com/pararell/eshop_mean/blob/b2ca7db75ff1dca57e0310e02da1070528a35f8c/server/src/payments/stripe.client.ts#L21) | Unresolved argument of stripe#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 0 | 63 | 23 | 14 |
| `supertest` | 7.3.1 | 0 | 94 | 0 | 0 |
| `@nestjs/core` | 12.1.3 | 0 | 5 | 28 | 0 |
| `rxjs` | 7.8.2 | 19 | 8 | 3 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 21 | 2 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 15 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 15 |
| `express` | 5.3.0 | 0 | 7 | 0 | 4 |
| `stripe` | 23.0.0 | 0 | 4 | 1 | 1 |
| `@nestjs/jwt` | 12.0.3 | 0 | 1 | 3 | 0 |
| `@nestjs/throttler` | 6.7.1 | 0 | 3 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 2 | 1 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 2 | 0 |
| `@nestjs/testing` | 12.1.3 | 0 | 2 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 2 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `multer` | 2.5.0 | 0 | 1 | 0 | 0 |
| `@nestjs/axios` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/cli` | 12.0.8 | 0 | 0 | 0 | 0 |
| **Total** | | **19** | **229** | **63** | **34** |

<details>
<summary>Results by rule (80 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 15 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 5 | 2 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 2 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 1 | 0 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 2 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 2 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 2 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 1 | 0 | 0 |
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
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 5 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 5 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 5 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 27 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 2 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 3 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PASSPORT-006`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/initialize.js#L48-L63) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 3 | 2 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 4 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 3 | 2 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 4 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 4 | 5 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 5 | 4 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 7 | 0 | 2 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 4 | 5 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 3 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 3 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 3 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 3 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 9 | 0 | 1 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 3 | 1 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 3 | 0 | 2 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 4 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 8 | 0 | 2 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 6 | 3 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 2 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 19 | 0 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 7 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-006`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88) | 0 | 30 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 30 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 25 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@nestjs/axios`, `@nestjs/cli` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 89 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular-devkit/core`, `@angular-devkit/schematics`, `@angular-eslint/builder`, `@angular-eslint/eslint-plugin`, `@angular-eslint/eslint-plugin-template`, `@angular-eslint/schematics`, `@angular-eslint/template-parser`, `@angular/animations`, `@angular/build`, `@angular/cdk`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/language-service`, `@angular/material`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/platform-server`, `@angular/router`, `@angular/service-worker`, `@angular/ssr`, `@axe-core/playwright`, `@eslint/js`, `@fontsource/barlow`, `@fontsource/barlow-condensed`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@playwright/test`, `@stripe/stripe-js`, `@swc/core`, `@swc/jest`, `@testcontainers/postgresql`, `@tinymce/tinymce-angular`, `@types/compression`, `@types/connect-pg-simple`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/express-session`, `@types/jest`, `@types/multer`, `@types/node`, `@types/passport-google-oauth20`, `@types/passport-jwt`, `@types/pg`, `@types/sanitize-html`, `@types/streamifier`, `@types/supertest`, `@types/tinycolor2`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `angular-eslint`, `bcryptjs`, `body-parser`, `class-transformer`, `class-validator`, `cloudinary`, `compression`, `connect-pg-simple`, `drizzle-kit`, `eslint`, `eslint-config-prettier`, `express-session`, `globals`, `husky`, `jest`, `lint-staged`, `ngx-cookie-service`, `passport-google-oauth20`, `passport-jwt`, `postcss-scss`, `prettier`, `sanitize-html`, `sass`, `streamifier`, `stylelint`, `stylelint-config-recommended`, `stylelint-config-standard`, `stylelint-scss`, `tinycolor2`, `tslib`, `tsx`, `typescript`, `typescript-eslint`, `whatwg-url`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/pararell/eshop_mean.git
cd eshop_mean
git checkout b2ca7db75ff1dca57e0310e02da1070528a35f8c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
