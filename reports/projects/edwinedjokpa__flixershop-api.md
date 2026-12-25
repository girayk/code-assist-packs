# edwinedjokpa/flixershop-api

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [edwinedjokpa/flixershop-api](https://github.com/edwinedjokpa/flixershop-api) |
| Commit | [`a3d0194`](https://github.com/edwinedjokpa/flixershop-api/tree/a3d01949c455f113c7a9a7862be46c47c4410412) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 216 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 572 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 411 | The code follows the rule |
| Open | 137 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 22 | The rule does not concern this place or the installed version |
| **Total** | **572** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [edwinedjokpa__flixershop-api.csv](edwinedjokpa__flixershop-api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 2 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 2 places</summary>

- [src/common/interceptors/exclude-null.interceptor.ts:8](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/common/interceptors/exclude-null.interceptor.ts#L8)
- [src/common/interceptors/transform.interceptor.ts:9](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/common/interceptors/transform.interceptor.ts#L9)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 89 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 21 | It is added in a way that the source does not show completely. |
| A configuration value cannot be read | 16 | For example, a function builds the configuration. |
| An export or result cannot be read | 10 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **137** | |

<details>
<summary>All 137 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CIRC-002` | [src/shared/infrastructure/database/database.module.ts:9](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/shared/infrastructure/database/database.module.ts#L9) | Unresolved factory cycle |
| 2 | `NEST-CIRC-002` | [src/shared/infrastructure/database/database.module.ts:9](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/shared/infrastructure/database/database.module.ts#L9) | Unresolved factory cycle |
| 3 | `NEST-CIRC-003` | [src/shared/infrastructure/database/database.module.ts:9](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/shared/infrastructure/database/database.module.ts#L9) | Unresolved factory cycle |
| 4 | `NEST-CIRC-003` | [src/shared/infrastructure/database/database.module.ts:9](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/shared/infrastructure/database/database.module.ts#L9) | Unresolved factory cycle |
| 5 | `NEST-CQRS-004` | [src/modules/customer/presentation/http/controllers/customer.controller.ts:35](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/customer/presentation/http/controllers/customer.controller.ts#L35) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 6 | `NEST-CQRS-004` | [src/modules/customer/presentation/http/controllers/customer.controller.ts:76](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/customer/presentation/http/controllers/customer.controller.ts#L76) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 7 | `NEST-CQRS-004` | [src/modules/order/presentation/http/controllers/order.controller.ts:43](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/order/presentation/http/controllers/order.controller.ts#L43) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 8 | `NEST-CQRS-004` | [src/modules/order/presentation/http/controllers/order.controller.ts:86](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/order/presentation/http/controllers/order.controller.ts#L86) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 9 | `NEST-CQRS-004` | [src/modules/order/presentation/http/controllers/order.controller.ts:98](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/order/presentation/http/controllers/order.controller.ts#L98) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 10 | `NEST-CQRS-004` | [src/modules/order/presentation/http/controllers/order.controller.ts:109](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/order/presentation/http/controllers/order.controller.ts#L109) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 11 | `NEST-CQRS-004` | [src/modules/order/presentation/http/controllers/order.controller.ts:120](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/order/presentation/http/controllers/order.controller.ts#L120) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 12 | `NEST-CQRS-004` | [src/modules/payment/application/commands/process-webhook/process-webhook.handler.ts:30](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/application/commands/process-webhook/process-webhook.handler.ts#L30) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 13 | `NEST-CQRS-004` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:13](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L13) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 14 | `NEST-CQRS-004` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:28](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L28) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 15 | `NEST-CQRS-004` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:44](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L44) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 16 | `NEST-CQRS-004` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:60](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L60) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 17 | `NEST-CQRS-004` | [src/modules/product/presentation/http/controllers/product.controller.ts:35](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/product/presentation/http/controllers/product.controller.ts#L35) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 18 | `NEST-CQRS-004` | [src/modules/product/presentation/http/controllers/product.controller.ts:81](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/product/presentation/http/controllers/product.controller.ts#L81) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 19 | `NEST-CQRS-004` | [src/modules/wallet/application/events/open-wallet-on-customer-registered.handler.ts:29](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/wallet/application/events/open-wallet-on-customer-registered.handler.ts#L29) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 20 | `NEST-CQRS-004` | [src/modules/wallet/presentation/http/controllers/wallet.controller.ts:39](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/wallet/presentation/http/controllers/wallet.controller.ts#L39) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 21 | `NEST-CQRS-004` | [src/modules/wallet/presentation/http/controllers/wallet.controller.ts:85](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/wallet/presentation/http/controllers/wallet.controller.ts#L85) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 22 | `NEST-CQRS-005` | [src/modules/customer/presentation/http/controllers/customer.controller.ts:52](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/customer/presentation/http/controllers/customer.controller.ts#L52) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 23 | `NEST-CQRS-005` | [src/modules/customer/presentation/http/controllers/customer.controller.ts:66](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/customer/presentation/http/controllers/customer.controller.ts#L66) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 24 | `NEST-CQRS-005` | [src/modules/order/presentation/http/controllers/order.controller.ts:59](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/order/presentation/http/controllers/order.controller.ts#L59) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 25 | `NEST-CQRS-005` | [src/modules/order/presentation/http/controllers/order.controller.ts:75](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/order/presentation/http/controllers/order.controller.ts#L75) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 26 | `NEST-CQRS-005` | [src/modules/product/presentation/http/controllers/product.controller.ts:52](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/product/presentation/http/controllers/product.controller.ts#L52) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 27 | `NEST-CQRS-005` | [src/modules/product/presentation/http/controllers/product.controller.ts:69](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/product/presentation/http/controllers/product.controller.ts#L69) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 28 | `NEST-CQRS-005` | [src/modules/wallet/presentation/http/controllers/wallet.controller.ts:53](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/wallet/presentation/http/controllers/wallet.controller.ts#L53) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 29 | `NEST-CQRS-005` | [src/modules/wallet/presentation/http/controllers/wallet.controller.ts:69](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/wallet/presentation/http/controllers/wallet.controller.ts#L69) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 30 | `NEST-DI-001` | [src/modules/customer/customer.module.ts:31](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/customer/customer.module.ts#L31) | unavailable value ConfigService at src/modules/customer/customer.module.ts:31 |
| 31 | `NEST-DI-001` | [src/modules/order/order.module.ts:40](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/order/order.module.ts#L40) | unavailable value ConfigService at src/modules/order/order.module.ts:40 |
| 32 | `NEST-DI-001` | [src/modules/payment/payment.module.ts:40](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/payment.module.ts#L40) | unavailable value ConfigService at src/modules/payment/payment.module.ts:40 |
| 33 | `NEST-DI-001` | [src/modules/product/product.module.ts:28](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/product/product.module.ts#L28) | unavailable value ConfigService at src/modules/product/product.module.ts:28 |
| 34 | `NEST-DI-001` | [src/modules/wallet/wallet.module.ts:31](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/wallet/wallet.module.ts#L31) | unavailable value ConfigService at src/modules/wallet/wallet.module.ts:31 |
| 35 | `NEST-DI-001` | [src/shared/infrastructure/database/mongodb/mongo.provider.ts:10](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/shared/infrastructure/database/mongodb/mongo.provider.ts#L10) | unavailable value ConfigService at src/shared/infrastructure/database/mongodb/mongo.provider.ts:10 |
| 36 | `NEST-DI-001` | [src/shared/infrastructure/database/postgress/drizzle.provider.ts:14](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/shared/infrastructure/database/postgress/drizzle.provider.ts#L14) | unavailable value ConfigService at src/shared/infrastructure/database/postgress/drizzle.provider.ts:14 |
| 37 | `NEST-DI-002` | [src/main.ts:17](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/main.ts#L17) | Unresolved lookup lifetime |
| 38 | `NEST-DI-003` | [src/main.ts:17](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/main.ts#L17) | Unresolved lookup lifetime |
| 39 | `NEST-DI-006` | [src/common/interceptors/transform.interceptor.ts:20](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/common/interceptors/transform.interceptor.ts#L20) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [src/modules/customer/application/commands/register-customer/register-customer.handler.ts:20](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/customer/application/commands/register-customer/register-customer.handler.ts#L20) | Unsupported or implicit key |
| 41 | `NEST-DI-006` | [src/modules/customer/customer.module.ts:31](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/customer/customer.module.ts#L31) | unavailable value ConfigService at src/modules/customer/customer.module.ts:31 |
| 42 | `NEST-DI-006` | [src/modules/customer/presentation/http/controllers/customer.controller.ts:27](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/customer/presentation/http/controllers/customer.controller.ts#L27) | Unsupported or implicit key |
| 43 | `NEST-DI-006` | [src/modules/customer/presentation/http/controllers/customer.controller.ts:28](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/customer/presentation/http/controllers/customer.controller.ts#L28) | Unsupported or implicit key |
| 44 | `NEST-DI-006` | [src/modules/order/application/commands/cancel-order/cancel-order.handler.ts:19](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/order/application/commands/cancel-order/cancel-order.handler.ts#L19) | Unsupported or implicit key |
| 45 | `NEST-DI-006` | [src/modules/order/application/commands/confirm-order/confirm-order.handler.ts:19](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/order/application/commands/confirm-order/confirm-order.handler.ts#L19) | Unsupported or implicit key |
| 46 | `NEST-DI-006` | [src/modules/order/application/commands/deliver-order/deliver-order.handler.ts:19](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/order/application/commands/deliver-order/deliver-order.handler.ts#L19) | Unsupported or implicit key |
| 47 | `NEST-DI-006` | [src/modules/order/application/commands/place-order/place-order.handler.ts:34](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/order/application/commands/place-order/place-order.handler.ts#L34) | Unsupported or implicit key |
| 48 | `NEST-DI-006` | [src/modules/order/application/commands/ship-order/ship-order.handler.ts:19](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/order/application/commands/ship-order/ship-order.handler.ts#L19) | Unsupported or implicit key |
| 49 | `NEST-DI-006` | [src/modules/order/application/events/order-confirmed.handler.ts:15](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/order/application/events/order-confirmed.handler.ts#L15) | Unsupported or implicit key |
| 50 | `NEST-DI-006` | [src/modules/order/order.module.ts:40](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/order/order.module.ts#L40) | unavailable value ConfigService at src/modules/order/order.module.ts:40 |
| 51 | `NEST-DI-006` | [src/modules/order/presentation/http/controllers/order.controller.ts:32](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/order/presentation/http/controllers/order.controller.ts#L32) | Unsupported or implicit key |
| 52 | `NEST-DI-006` | [src/modules/order/presentation/http/controllers/order.controller.ts:33](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/order/presentation/http/controllers/order.controller.ts#L33) | Unsupported or implicit key |
| 53 | `NEST-DI-006` | [src/modules/payment/application/commands/confirm-payment/confirm-payment.handler.ts:19](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/application/commands/confirm-payment/confirm-payment.handler.ts#L19) | Unsupported or implicit key |
| 54 | `NEST-DI-006` | [src/modules/payment/application/commands/create-payment/create-payment.handler.ts:46](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/application/commands/create-payment/create-payment.handler.ts#L46) | Unsupported or implicit key |
| 55 | `NEST-DI-006` | [src/modules/payment/application/commands/process-webhook/process-webhook.handler.ts:16](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/application/commands/process-webhook/process-webhook.handler.ts#L16) | Unsupported or implicit key |
| 56 | `NEST-DI-006` | [src/modules/payment/infrastructure/adapters/exchange-rate.adapter.ts:32](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/infrastructure/adapters/exchange-rate.adapter.ts#L32) | unavailable value CACHE_MANAGER at src/modules/payment/infrastructure/adapters/exchange-rate.adapter.ts:32 |
| 57 | `NEST-DI-006` | [src/modules/payment/infrastructure/adapters/exchange-rate.adapter.ts:34](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/infrastructure/adapters/exchange-rate.adapter.ts#L34) | Unsupported or implicit key |
| 58 | `NEST-DI-006` | [src/modules/payment/infrastructure/adapters/exchange-rate.adapter.ts:35](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/infrastructure/adapters/exchange-rate.adapter.ts#L35) | Unsupported or implicit key |
| 59 | `NEST-DI-006` | [src/modules/payment/infrastructure/gateways/monnify.gateway.ts:82](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/infrastructure/gateways/monnify.gateway.ts#L82) | unavailable value CACHE_MANAGER at src/modules/payment/infrastructure/gateways/monnify.gateway.ts:82 |
| 60 | `NEST-DI-006` | [src/modules/payment/infrastructure/gateways/monnify.gateway.ts:84](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/infrastructure/gateways/monnify.gateway.ts#L84) | Unsupported or implicit key |
| 61 | `NEST-DI-006` | [src/modules/payment/infrastructure/gateways/monnify.gateway.ts:85](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/infrastructure/gateways/monnify.gateway.ts#L85) | Unsupported or implicit key |
| 62 | `NEST-DI-006` | [src/modules/payment/infrastructure/gateways/paystack.gateway.ts:59](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/infrastructure/gateways/paystack.gateway.ts#L59) | Unsupported or implicit key |
| 63 | `NEST-DI-006` | [src/modules/payment/infrastructure/gateways/paystack.gateway.ts:60](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/infrastructure/gateways/paystack.gateway.ts#L60) | Unsupported or implicit key |
| 64 | `NEST-DI-006` | [src/modules/payment/infrastructure/gateways/stripe.gateway.ts:20](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/infrastructure/gateways/stripe.gateway.ts#L20) | Unsupported or implicit key |
| 65 | `NEST-DI-006` | [src/modules/payment/payment.module.ts:40](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/payment.module.ts#L40) | unavailable value ConfigService at src/modules/payment/payment.module.ts:40 |
| 66 | `NEST-DI-006` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:9](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L9) | Unsupported or implicit key |
| 67 | `NEST-DI-006` | [src/modules/product/application/commands/create-product/create-product.handler.ts:21](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/product/application/commands/create-product/create-product.handler.ts#L21) | Unsupported or implicit key |
| 68 | `NEST-DI-006` | [src/modules/product/presentation/http/controllers/product.controller.ts:27](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/product/presentation/http/controllers/product.controller.ts#L27) | Unsupported or implicit key |
| 69 | `NEST-DI-006` | [src/modules/product/presentation/http/controllers/product.controller.ts:28](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/product/presentation/http/controllers/product.controller.ts#L28) | Unsupported or implicit key |
| 70 | `NEST-DI-006` | [src/modules/product/product.module.ts:28](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/product/product.module.ts#L28) | unavailable value ConfigService at src/modules/product/product.module.ts:28 |
| 71 | `NEST-DI-006` | [src/modules/wallet/application/events/open-wallet-on-customer-registered.handler.ts:14](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/wallet/application/events/open-wallet-on-customer-registered.handler.ts#L14) | Unsupported or implicit key |
| 72 | `NEST-DI-006` | [src/modules/wallet/application/events/open-wallet-on-customer-registered.handler.ts:15](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/wallet/application/events/open-wallet-on-customer-registered.handler.ts#L15) | Unsupported or implicit key |
| 73 | `NEST-DI-006` | [src/modules/wallet/application/events/open-wallet-on-customer-registered.handler.ts:16](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/wallet/application/events/open-wallet-on-customer-registered.handler.ts#L16) | Unsupported or implicit key |
| 74 | `NEST-DI-006` | [src/modules/wallet/presentation/http/controllers/wallet.controller.ts:28](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/wallet/presentation/http/controllers/wallet.controller.ts#L28) | Unsupported or implicit key |
| 75 | `NEST-DI-006` | [src/modules/wallet/presentation/http/controllers/wallet.controller.ts:29](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/wallet/presentation/http/controllers/wallet.controller.ts#L29) | Unsupported or implicit key |
| 76 | `NEST-DI-006` | [src/modules/wallet/wallet.module.ts:31](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/wallet/wallet.module.ts#L31) | unavailable value ConfigService at src/modules/wallet/wallet.module.ts:31 |
| 77 | `NEST-DI-006` | [src/shared/infrastructure/database/mongodb/mongo.provider.ts:10](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/shared/infrastructure/database/mongodb/mongo.provider.ts#L10) | unavailable value ConfigService at src/shared/infrastructure/database/mongodb/mongo.provider.ts:10 |
| 78 | `NEST-DI-006` | [src/shared/infrastructure/database/postgress/drizzle.provider.ts:14](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/shared/infrastructure/database/postgress/drizzle.provider.ts#L14) | unavailable value ConfigService at src/shared/infrastructure/database/postgress/drizzle.provider.ts:14 |
| 79 | `NEST-DI-006` | [src/shared/infrastructure/notification/email/adapters/nodemailer.adapter.ts:29](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/shared/infrastructure/notification/email/adapters/nodemailer.adapter.ts#L29) | Unsupported or implicit key |
| 80 | `NEST-DI-009` | [src/common/interceptors/transform.interceptor.ts:20](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/common/interceptors/transform.interceptor.ts#L20) | Unsupported or implicit key |
| 81 | `NEST-DI-009` | [src/modules/customer/customer.module.ts:31](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/customer/customer.module.ts#L31) | unavailable value ConfigService at src/modules/customer/customer.module.ts:31 |
| 82 | `NEST-DI-009` | [src/modules/order/order.module.ts:40](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/order/order.module.ts#L40) | unavailable value ConfigService at src/modules/order/order.module.ts:40 |
| 83 | `NEST-DI-009` | [src/modules/payment/infrastructure/adapters/exchange-rate.adapter.ts:32](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/infrastructure/adapters/exchange-rate.adapter.ts#L32) | unavailable value CACHE_MANAGER at src/modules/payment/infrastructure/adapters/exchange-rate.adapter.ts:32 |
| 84 | `NEST-DI-009` | [src/modules/payment/infrastructure/adapters/exchange-rate.adapter.ts:34](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/infrastructure/adapters/exchange-rate.adapter.ts#L34) | Unsupported or implicit key |
| 85 | `NEST-DI-009` | [src/modules/payment/infrastructure/adapters/exchange-rate.adapter.ts:35](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/infrastructure/adapters/exchange-rate.adapter.ts#L35) | Unsupported or implicit key |
| 86 | `NEST-DI-009` | [src/modules/payment/infrastructure/gateways/monnify.gateway.ts:82](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/infrastructure/gateways/monnify.gateway.ts#L82) | unavailable value CACHE_MANAGER at src/modules/payment/infrastructure/gateways/monnify.gateway.ts:82 |
| 87 | `NEST-DI-009` | [src/modules/payment/payment.module.ts:40](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/payment.module.ts#L40) | unavailable value ConfigService at src/modules/payment/payment.module.ts:40 |
| 88 | `NEST-DI-009` | [src/modules/product/product.module.ts:28](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/product/product.module.ts#L28) | unavailable value ConfigService at src/modules/product/product.module.ts:28 |
| 89 | `NEST-DI-009` | [src/modules/wallet/wallet.module.ts:31](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/wallet/wallet.module.ts#L31) | unavailable value ConfigService at src/modules/wallet/wallet.module.ts:31 |
| 90 | `NEST-DI-009` | [src/shared/infrastructure/database/mongodb/mongo.provider.ts:10](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/shared/infrastructure/database/mongodb/mongo.provider.ts#L10) | unavailable value ConfigService at src/shared/infrastructure/database/mongodb/mongo.provider.ts:10 |
| 91 | `NEST-DI-009` | [src/shared/infrastructure/database/postgress/drizzle.provider.ts:14](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/shared/infrastructure/database/postgress/drizzle.provider.ts#L14) | unavailable value ConfigService at src/shared/infrastructure/database/postgress/drizzle.provider.ts:14 |
| 92 | `NEST-DI-009` | [src/shared/infrastructure/notification/email/adapters/nodemailer.adapter.ts:29](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/shared/infrastructure/notification/email/adapters/nodemailer.adapter.ts#L29) | Unsupported or implicit key |
| 93 | `NEST-MOD-001` | [src/app.module.ts:21](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L21) | Unresolved import marker |
| 94 | `NEST-MOD-001` | [src/app.module.ts:22](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L22) | Unresolved import marker |
| 95 | `NEST-MOD-001` | [src/app.module.ts:23](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L23) | Unresolved import marker |
| 96 | `NEST-MOD-001` | [src/app.module.ts:35](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L35) | Unresolved import marker |
| 97 | `NEST-MOD-001` | [src/shared/infrastructure/logging/logging.module.ts:10](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/shared/infrastructure/logging/logging.module.ts#L10) | Unresolved import marker |
| 98 | `NEST-MOD-002` | [src/app.module.ts:21](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L21) | Unresolved import marker |
| 99 | `NEST-MOD-002` | [src/app.module.ts:22](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L22) | Unresolved import marker |
| 100 | `NEST-MOD-002` | [src/app.module.ts:23](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L23) | Unresolved import marker |
| 101 | `NEST-MOD-002` | [src/app.module.ts:35](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L35) | Unresolved import marker |
| 102 | `NEST-MOD-002` | [src/shared/infrastructure/logging/logging.module.ts:10](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/shared/infrastructure/logging/logging.module.ts#L10) | Unresolved import marker |
| 103 | `NEST-MOD-003` | [src/app.module.ts:21](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L21) | Unresolved import marker |
| 104 | `NEST-MOD-003` | [src/app.module.ts:22](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L22) | Unresolved import marker |
| 105 | `NEST-MOD-003` | [src/app.module.ts:23](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L23) | Unresolved import marker |
| 106 | `NEST-MOD-003` | [src/app.module.ts:35](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L35) | Unresolved import marker |
| 107 | `NEST-MOD-003` | [src/shared/infrastructure/logging/logging.module.ts:10](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/shared/infrastructure/logging/logging.module.ts#L10) | Unresolved import marker |
| 108 | `NEST-MOD-004` | [src/app.module.ts:21](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L21) | Unresolved collection entry |
| 109 | `NEST-MOD-004` | [src/app.module.ts:22](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L22) | Unresolved collection entry |
| 110 | `NEST-MOD-004` | [src/app.module.ts:23](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L23) | Unresolved collection entry |
| 111 | `NEST-MOD-004` | [src/app.module.ts:35](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L35) | Unresolved collection entry |
| 112 | `NEST-MOD-004` | [src/shared/infrastructure/logging/logging.module.ts:10](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/shared/infrastructure/logging/logging.module.ts#L10) | Unresolved collection entry |
| 113 | `NEST-MOD-005` | [src/app.module.ts:21](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L21) | Unresolved collection entry |
| 114 | `NEST-MOD-005` | [src/app.module.ts:22](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L22) | Unresolved collection entry |
| 115 | `NEST-MOD-005` | [src/app.module.ts:23](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L23) | Unresolved collection entry |
| 116 | `NEST-MOD-005` | [src/app.module.ts:35](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/app.module.ts#L35) | Unresolved collection entry |
| 117 | `NEST-MOD-005` | [src/shared/infrastructure/logging/logging.module.ts:10](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/shared/infrastructure/logging/logging.module.ts#L10) | Unresolved collection entry |
| 118 | `NEST-PIPE-002` | [src/main.ts:19](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/main.ts#L19) | Unresolved callable member transform |
| 119 | `NEST-REFLECTOR-002` | [src/common/interceptors/transform.interceptor.ts:28](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/common/interceptors/transform.interceptor.ts#L28) | Unresolved argument of @nestjs/core#Reflector |
| 120 | `NEST-RESP-001` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:11](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L11) | Unresolved application route settings |
| 121 | `NEST-RESP-001` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:23](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L23) | Unresolved application route settings |
| 122 | `NEST-RESP-001` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:39](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L39) | Unresolved application route settings |
| 123 | `NEST-RESP-001` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:55](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L55) | Unresolved application route settings |
| 124 | `NEST-RESP-002` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:11](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L11) | Unresolved application route settings |
| 125 | `NEST-RESP-002` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:23](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L23) | Unresolved application route settings |
| 126 | `NEST-RESP-002` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:39](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L39) | Unresolved application route settings |
| 127 | `NEST-RESP-002` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:55](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L55) | Unresolved application route settings |
| 128 | `NEST-ROUTE-001` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:11](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L11) | Unresolved application route settings |
| 129 | `NEST-ROUTE-001` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:23](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L23) | Unresolved application route settings |
| 130 | `NEST-ROUTE-001` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:39](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L39) | Unresolved application route settings |
| 131 | `NEST-ROUTE-001` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:55](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L55) | Unresolved application route settings |
| 132 | `NEST-ROUTE-002` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:11](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L11) | Unresolved application route settings |
| 133 | `NEST-ROUTE-002` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:23](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L23) | Unresolved application route settings |
| 134 | `NEST-ROUTE-002` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:39](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L39) | Unresolved application route settings |
| 135 | `NEST-ROUTE-002` | [src/modules/payment/presentation/http/controllers/payment.controller.ts:55](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/modules/payment/presentation/http/controllers/payment.controller.ts#L55) | Unresolved application route settings |
| 136 | `RESEND-004` | [src/shared/infrastructure/notification/email/adapters/resend.adapter.ts:32](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/shared/infrastructure/notification/email/adapters/resend.adapter.ts#L32) | Unresolved argument of resend#Resend |
| 137 | `RESEND-005` | [src/shared/infrastructure/notification/email/adapters/resend.adapter.ts:51](https://github.com/edwinedjokpa/flixershop-api/blob/a3d01949c455f113c7a9a7862be46c47c4410412/src/shared/infrastructure/notification/email/adapters/resend.adapter.ts#L51) | Cannot verify resend#Resend idempotencyKey |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.0.4 | 0 | 361 | 110 | 0 |
| `@nestjs/cqrs` | 12.0.0 | 0 | 24 | 25 | 0 |
| `stripe` | 22.6.2 | 0 | 0 | 0 | 10 |
| `@nestjs/cache-manager` | 12.0.0 | 0 | 1 | 0 | 8 |
| `drizzle-orm` | 0.45.3 | 0 | 9 | 0 | 0 |
| `nodemailer` | 10.0.10 | 0 | 4 | 0 | 3 |
| `supertest` | 7.3.0 | 0 | 7 | 0 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 3 | 0 | 0 |
| `resend` | 6.28.1 | 0 | 0 | 2 | 1 |
| `rxjs` | 7.8.2 | 2 | 0 | 0 | 0 |
| `@nestjs/cli` | 12.0.5 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.0.4 | 0 | 1 | 0 | 0 |
| `pino` | 10.3.1 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **411** | **137** | **22** |

<details>
<summary>Results by rule (63 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 6 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 1 | 0 | 0 |
| [`NEST-CACHE-001`](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/interceptors/cache.interceptor.ts#L77-L110) | 0 | 0 | 0 | 8 |
| [`NEST-CACHE-002`](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/cache.module.ts#L61-L73) | 0 | 1 | 0 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 5 | 2 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 5 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 24 | 0 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 17 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 8 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 5 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 10 | 7 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 67 | 41 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 95 | 13 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 15 | 5 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 15 | 5 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 15 | 5 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 15 | 5 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 15 | 5 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 64 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 9 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 19 | 0 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 1 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 4 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 4 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 4 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 4 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 0 | 0 | 1 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 0 | 1 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 2 | 0 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 0 | 1 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 0 | 1 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 0 | 1 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 1 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `stripe` 22.6.2 (rules cover 23.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `pino` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@keyv/redis`, `@nestjs/common`, `@nestjs/http-client`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/mjml`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `cache-manager`, `class-transformer`, `class-validator`, `decimal.js`, `dotenv`, `drizzle-kit`, `mjml`, `mongodb`, `nanoid`, `nestjs-pino`, `oxlint`, `oxlint-tsgolint`, `pino-http`, `pino-pretty`, `postgres`, `prettier`, `reflect-metadata`, `source-map-support`, `typescript`, `uuid`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/edwinedjokpa/flixershop-api.git
cd flixershop-api
git checkout a3d01949c455f113c7a9a7862be46c47c4410412
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
