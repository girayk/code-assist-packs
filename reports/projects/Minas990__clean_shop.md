# Minas990/clean_shop

The scan reported no problems. 134 of the 387 checks stayed open.

| | |
|---|---|
| Project | [Minas990/clean_shop](https://github.com/Minas990/clean_shop) |
| Commit | [`032758e`](https://github.com/Minas990/clean_shop/tree/032758ef3c172b523c09513743615528cbea3fd4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 126 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 387 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 240 | The code follows the rule |
| Open | 134 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 13 | The rule does not concern this place or the installed version |
| **Total** | **387** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Minas990__clean_shop.csv](Minas990__clean_shop.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A configuration value cannot be read | 64 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 45 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 8 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **134** | |

<details>
<summary>All 134 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CIRC-002` | [src/shared/infrastructure/database/mongodb/mongo.module.ts:7](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/shared/infrastructure/database/mongodb/mongo.module.ts#L7) | Unresolved factory cycle |
| 2 | `NEST-CIRC-002` | [src/shared/infrastructure/database/postgres/drizzle.module.ts:7](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/shared/infrastructure/database/postgres/drizzle.module.ts#L7) | Unresolved factory cycle |
| 3 | `NEST-CIRC-003` | [src/shared/infrastructure/database/mongodb/mongo.module.ts:7](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/shared/infrastructure/database/mongodb/mongo.module.ts#L7) | Unresolved factory cycle |
| 4 | `NEST-CIRC-003` | [src/shared/infrastructure/database/postgres/drizzle.module.ts:7](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/shared/infrastructure/database/postgres/drizzle.module.ts#L7) | Unresolved factory cycle |
| 5 | `NEST-CQRS-004` | [src/customers/presentation/customer.controller.ts:23](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L23) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 6 | `NEST-CQRS-004` | [src/customers/presentation/customer.controller.ts:48](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L48) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 7 | `NEST-CQRS-004` | [src/order/presentation/order.controller.ts:25](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L25) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 8 | `NEST-CQRS-004` | [src/order/presentation/order.controller.ts:55](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L55) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 9 | `NEST-CQRS-004` | [src/order/presentation/order.controller.ts:60](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L60) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 10 | `NEST-CQRS-004` | [src/order/presentation/order.controller.ts:65](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L65) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 11 | `NEST-CQRS-004` | [src/order/presentation/order.controller.ts:72](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L72) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 12 | `NEST-CQRS-004` | [src/payment/presentation/payment.controller.ts:19](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/payment/presentation/payment.controller.ts#L19) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 13 | `NEST-CQRS-004` | [src/product/presentation/product.controller.ts:30](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L30) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 14 | `NEST-CQRS-004` | [src/product/presentation/product.controller.ts:57](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L57) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 15 | `NEST-CQRS-005` | [src/customers/presentation/customer.controller.ts:30](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L30) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 16 | `NEST-CQRS-005` | [src/customers/presentation/customer.controller.ts:39](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L39) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 17 | `NEST-CQRS-005` | [src/order/presentation/order.controller.ts:40](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L40) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 18 | `NEST-CQRS-005` | [src/order/presentation/order.controller.ts:48](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L48) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 19 | `NEST-CQRS-005` | [src/product/presentation/product.controller.ts:37](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L37) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 20 | `NEST-CQRS-005` | [src/product/presentation/product.controller.ts:50](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L50) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 21 | `NEST-DI-001` | [src/product/product.module.ts:25](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/product.module.ts#L25) | unavailable value ConfigService at src/product/product.module.ts:25 |
| 22 | `NEST-DI-001` | [src/shared/infrastructure/database/mongodb/mongo.provider.ts:8](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/shared/infrastructure/database/mongodb/mongo.provider.ts#L8) | unavailable value ConfigService at src/shared/infrastructure/database/mongodb/mongo.provider.ts:8 |
| 23 | `NEST-DI-001` | [src/shared/infrastructure/database/postgres/drizzle.provider.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/shared/infrastructure/database/postgres/drizzle.provider.ts#L14) | unavailable value ConfigService at src/shared/infrastructure/database/postgres/drizzle.provider.ts:14 |
| 24 | `NEST-DI-006` | [src/customers/application/use-cases/register-customer/register-customer.handler.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/application/use-cases/register-customer/register-customer.handler.ts#L14) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/customers/infrastructure/adapters/nodemailer-notification.adapter.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/infrastructure/adapters/nodemailer-notification.adapter.ts#L14) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/customers/presentation/customer.controller.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L14) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/customers/presentation/customer.controller.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L14) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/order/application/events/order-confirmed.handler.ts:13](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/application/events/order-confirmed.handler.ts#L13) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/order/application/events/order-shipped.handler.ts:13](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/application/events/order-shipped.handler.ts#L13) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/order/application/use-cases/cancel-order/cancel-order.handler.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/application/use-cases/cancel-order/cancel-order.handler.ts#L14) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [src/order/application/use-cases/confirm-order/confirm-order.handler.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/application/use-cases/confirm-order/confirm-order.handler.ts#L14) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [src/order/application/use-cases/deliver-order/deliver.handler.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/application/use-cases/deliver-order/deliver.handler.ts#L14) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [src/order/application/use-cases/place-order/place-order.handler.ts:22](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/application/use-cases/place-order/place-order.handler.ts#L22) | Unsupported or implicit key |
| 34 | `NEST-DI-006` | [src/order/application/use-cases/ship-order/ship-order.handler.ts:15](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/application/use-cases/ship-order/ship-order.handler.ts#L15) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [src/order/presentation/order.controller.ts:19](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L19) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [src/order/presentation/order.controller.ts:19](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L19) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [src/payment/application/use-cases/create-payment/create-payment.handler.ts:23](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/payment/application/use-cases/create-payment/create-payment.handler.ts#L23) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [src/payment/infrastructure/adapters/stripe-payment.adapter.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/payment/infrastructure/adapters/stripe-payment.adapter.ts#L14) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [src/payment/presentation/payment.controller.ts:11](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/payment/presentation/payment.controller.ts#L11) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [src/product/presentation/product.controller.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L14) | Unsupported or implicit key |
| 41 | `NEST-DI-006` | [src/product/presentation/product.controller.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L14) | Unsupported or implicit key |
| 42 | `NEST-DI-006` | [src/product/product.module.ts:25](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/product.module.ts#L25) | unavailable value ConfigService at src/product/product.module.ts:25 |
| 43 | `NEST-DI-006` | [src/shared/infrastructure/database/mongodb/mongo.provider.ts:8](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/shared/infrastructure/database/mongodb/mongo.provider.ts#L8) | unavailable value ConfigService at src/shared/infrastructure/database/mongodb/mongo.provider.ts:8 |
| 44 | `NEST-DI-006` | [src/shared/infrastructure/database/postgres/drizzle.provider.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/shared/infrastructure/database/postgres/drizzle.provider.ts#L14) | unavailable value ConfigService at src/shared/infrastructure/database/postgres/drizzle.provider.ts:14 |
| 45 | `NEST-DI-009` | [src/customers/infrastructure/adapters/nodemailer-notification.adapter.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/infrastructure/adapters/nodemailer-notification.adapter.ts#L14) | Unsupported or implicit key |
| 46 | `NEST-DI-009` | [src/payment/infrastructure/adapters/stripe-payment.adapter.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/payment/infrastructure/adapters/stripe-payment.adapter.ts#L14) | Unsupported or implicit key |
| 47 | `NEST-DI-009` | [src/product/product.module.ts:25](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/product.module.ts#L25) | unavailable value ConfigService at src/product/product.module.ts:25 |
| 48 | `NEST-DI-009` | [src/shared/infrastructure/database/mongodb/mongo.provider.ts:8](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/shared/infrastructure/database/mongodb/mongo.provider.ts#L8) | unavailable value ConfigService at src/shared/infrastructure/database/mongodb/mongo.provider.ts:8 |
| 49 | `NEST-DI-009` | [src/shared/infrastructure/database/postgres/drizzle.provider.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/shared/infrastructure/database/postgres/drizzle.provider.ts#L14) | unavailable value ConfigService at src/shared/infrastructure/database/postgres/drizzle.provider.ts:14 |
| 50 | `NEST-MOD-001` | [src/app.module.ts:13](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/app.module.ts#L13) | Unresolved import marker |
| 51 | `NEST-MOD-001` | [src/app.module.ts:16](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/app.module.ts#L16) | Unresolved import marker |
| 52 | `NEST-MOD-001` | [src/customers/customer.module.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/customer.module.ts#L14) | Unresolved import marker |
| 53 | `NEST-MOD-001` | [src/product/product.module.ts:13](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/product.module.ts#L13) | Unresolved import marker |
| 54 | `NEST-MOD-002` | [src/app.module.ts:13](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/app.module.ts#L13) | Unresolved import marker |
| 55 | `NEST-MOD-002` | [src/app.module.ts:16](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/app.module.ts#L16) | Unresolved import marker |
| 56 | `NEST-MOD-002` | [src/customers/customer.module.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/customer.module.ts#L14) | Unresolved import marker |
| 57 | `NEST-MOD-002` | [src/product/product.module.ts:13](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/product.module.ts#L13) | Unresolved import marker |
| 58 | `NEST-MOD-003` | [src/app.module.ts:13](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/app.module.ts#L13) | Unresolved import marker |
| 59 | `NEST-MOD-003` | [src/app.module.ts:16](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/app.module.ts#L16) | Unresolved import marker |
| 60 | `NEST-MOD-003` | [src/customers/customer.module.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/customer.module.ts#L14) | Unresolved import marker |
| 61 | `NEST-MOD-003` | [src/product/product.module.ts:13](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/product.module.ts#L13) | Unresolved import marker |
| 62 | `NEST-MOD-004` | [src/app.module.ts:13](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/app.module.ts#L13) | Unresolved collection entry |
| 63 | `NEST-MOD-004` | [src/app.module.ts:16](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/app.module.ts#L16) | Unresolved collection entry |
| 64 | `NEST-MOD-004` | [src/customers/customer.module.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/customer.module.ts#L14) | Unresolved collection entry |
| 65 | `NEST-MOD-004` | [src/product/product.module.ts:13](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/product.module.ts#L13) | Unresolved collection entry |
| 66 | `NEST-MOD-005` | [src/app.module.ts:13](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/app.module.ts#L13) | Unresolved collection entry |
| 67 | `NEST-MOD-005` | [src/app.module.ts:16](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/app.module.ts#L16) | Unresolved collection entry |
| 68 | `NEST-MOD-005` | [src/customers/customer.module.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/customer.module.ts#L14) | Unresolved collection entry |
| 69 | `NEST-MOD-005` | [src/product/product.module.ts:13](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/product.module.ts#L13) | Unresolved collection entry |
| 70 | `NEST-PIPE-002` | [src/main.ts:9](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/main.ts#L9) | Unresolved callable member transform |
| 71 | `NEST-RESP-001` | [src/customers/presentation/customer.controller.ts:19](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L19) | Unresolved application route settings |
| 72 | `NEST-RESP-001` | [src/customers/presentation/customer.controller.ts:27](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L27) | Unresolved application route settings |
| 73 | `NEST-RESP-001` | [src/customers/presentation/customer.controller.ts:34](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L34) | Unresolved application route settings |
| 74 | `NEST-RESP-001` | [src/customers/presentation/customer.controller.ts:43](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L43) | Unresolved application route settings |
| 75 | `NEST-RESP-001` | [src/order/presentation/order.controller.ts:22](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L22) | Unresolved application route settings |
| 76 | `NEST-RESP-001` | [src/order/presentation/order.controller.ts:37](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L37) | Unresolved application route settings |
| 77 | `NEST-RESP-001` | [src/order/presentation/order.controller.ts:45](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L45) | Unresolved application route settings |
| 78 | `NEST-RESP-001` | [src/order/presentation/order.controller.ts:52](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L52) | Unresolved application route settings |
| 79 | `NEST-RESP-001` | [src/order/presentation/order.controller.ts:58](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L58) | Unresolved application route settings |
| 80 | `NEST-RESP-001` | [src/order/presentation/order.controller.ts:63](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L63) | Unresolved application route settings |
| 81 | `NEST-RESP-001` | [src/order/presentation/order.controller.ts:68](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L68) | Unresolved application route settings |
| 82 | `NEST-RESP-001` | [src/payment/presentation/payment.controller.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/payment/presentation/payment.controller.ts#L14) | Unresolved application route settings |
| 83 | `NEST-RESP-001` | [src/product/presentation/product.controller.ts:19](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L19) | Unresolved application route settings |
| 84 | `NEST-RESP-001` | [src/product/presentation/product.controller.ts:34](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L34) | Unresolved application route settings |
| 85 | `NEST-RESP-001` | [src/product/presentation/product.controller.ts:47](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L47) | Unresolved application route settings |
| 86 | `NEST-RESP-001` | [src/product/presentation/product.controller.ts:54](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L54) | Unresolved application route settings |
| 87 | `NEST-RESP-002` | [src/customers/presentation/customer.controller.ts:19](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L19) | Unresolved application route settings |
| 88 | `NEST-RESP-002` | [src/customers/presentation/customer.controller.ts:27](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L27) | Unresolved application route settings |
| 89 | `NEST-RESP-002` | [src/customers/presentation/customer.controller.ts:34](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L34) | Unresolved application route settings |
| 90 | `NEST-RESP-002` | [src/customers/presentation/customer.controller.ts:43](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L43) | Unresolved application route settings |
| 91 | `NEST-RESP-002` | [src/order/presentation/order.controller.ts:22](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L22) | Unresolved application route settings |
| 92 | `NEST-RESP-002` | [src/order/presentation/order.controller.ts:37](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L37) | Unresolved application route settings |
| 93 | `NEST-RESP-002` | [src/order/presentation/order.controller.ts:45](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L45) | Unresolved application route settings |
| 94 | `NEST-RESP-002` | [src/order/presentation/order.controller.ts:52](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L52) | Unresolved application route settings |
| 95 | `NEST-RESP-002` | [src/order/presentation/order.controller.ts:58](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L58) | Unresolved application route settings |
| 96 | `NEST-RESP-002` | [src/order/presentation/order.controller.ts:63](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L63) | Unresolved application route settings |
| 97 | `NEST-RESP-002` | [src/order/presentation/order.controller.ts:68](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L68) | Unresolved application route settings |
| 98 | `NEST-RESP-002` | [src/payment/presentation/payment.controller.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/payment/presentation/payment.controller.ts#L14) | Unresolved application route settings |
| 99 | `NEST-RESP-002` | [src/product/presentation/product.controller.ts:19](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L19) | Unresolved application route settings |
| 100 | `NEST-RESP-002` | [src/product/presentation/product.controller.ts:34](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L34) | Unresolved application route settings |
| 101 | `NEST-RESP-002` | [src/product/presentation/product.controller.ts:47](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L47) | Unresolved application route settings |
| 102 | `NEST-RESP-002` | [src/product/presentation/product.controller.ts:54](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L54) | Unresolved application route settings |
| 103 | `NEST-ROUTE-001` | [src/customers/presentation/customer.controller.ts:19](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L19) | Unresolved application route settings |
| 104 | `NEST-ROUTE-001` | [src/customers/presentation/customer.controller.ts:27](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L27) | Unresolved application route settings |
| 105 | `NEST-ROUTE-001` | [src/customers/presentation/customer.controller.ts:34](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L34) | Unresolved application route settings |
| 106 | `NEST-ROUTE-001` | [src/customers/presentation/customer.controller.ts:43](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L43) | Unresolved application route settings |
| 107 | `NEST-ROUTE-001` | [src/order/presentation/order.controller.ts:22](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L22) | Unresolved application route settings |
| 108 | `NEST-ROUTE-001` | [src/order/presentation/order.controller.ts:37](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L37) | Unresolved application route settings |
| 109 | `NEST-ROUTE-001` | [src/order/presentation/order.controller.ts:45](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L45) | Unresolved application route settings |
| 110 | `NEST-ROUTE-001` | [src/order/presentation/order.controller.ts:52](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L52) | Unresolved application route settings |
| 111 | `NEST-ROUTE-001` | [src/order/presentation/order.controller.ts:58](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L58) | Unresolved application route settings |
| 112 | `NEST-ROUTE-001` | [src/order/presentation/order.controller.ts:63](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L63) | Unresolved application route settings |
| 113 | `NEST-ROUTE-001` | [src/order/presentation/order.controller.ts:68](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L68) | Unresolved application route settings |
| 114 | `NEST-ROUTE-001` | [src/payment/presentation/payment.controller.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/payment/presentation/payment.controller.ts#L14) | Unresolved application route settings |
| 115 | `NEST-ROUTE-001` | [src/product/presentation/product.controller.ts:19](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L19) | Unresolved application route settings |
| 116 | `NEST-ROUTE-001` | [src/product/presentation/product.controller.ts:34](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L34) | Unresolved application route settings |
| 117 | `NEST-ROUTE-001` | [src/product/presentation/product.controller.ts:47](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L47) | Unresolved application route settings |
| 118 | `NEST-ROUTE-001` | [src/product/presentation/product.controller.ts:54](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L54) | Unresolved application route settings |
| 119 | `NEST-ROUTE-002` | [src/customers/presentation/customer.controller.ts:19](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L19) | Unresolved application route settings |
| 120 | `NEST-ROUTE-002` | [src/customers/presentation/customer.controller.ts:27](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L27) | Unresolved application route settings |
| 121 | `NEST-ROUTE-002` | [src/customers/presentation/customer.controller.ts:34](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L34) | Unresolved application route settings |
| 122 | `NEST-ROUTE-002` | [src/customers/presentation/customer.controller.ts:43](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/customers/presentation/customer.controller.ts#L43) | Unresolved application route settings |
| 123 | `NEST-ROUTE-002` | [src/order/presentation/order.controller.ts:22](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L22) | Unresolved application route settings |
| 124 | `NEST-ROUTE-002` | [src/order/presentation/order.controller.ts:37](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L37) | Unresolved application route settings |
| 125 | `NEST-ROUTE-002` | [src/order/presentation/order.controller.ts:45](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L45) | Unresolved application route settings |
| 126 | `NEST-ROUTE-002` | [src/order/presentation/order.controller.ts:52](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L52) | Unresolved application route settings |
| 127 | `NEST-ROUTE-002` | [src/order/presentation/order.controller.ts:58](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L58) | Unresolved application route settings |
| 128 | `NEST-ROUTE-002` | [src/order/presentation/order.controller.ts:63](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L63) | Unresolved application route settings |
| 129 | `NEST-ROUTE-002` | [src/order/presentation/order.controller.ts:68](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/order/presentation/order.controller.ts#L68) | Unresolved application route settings |
| 130 | `NEST-ROUTE-002` | [src/payment/presentation/payment.controller.ts:14](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/payment/presentation/payment.controller.ts#L14) | Unresolved application route settings |
| 131 | `NEST-ROUTE-002` | [src/product/presentation/product.controller.ts:19](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L19) | Unresolved application route settings |
| 132 | `NEST-ROUTE-002` | [src/product/presentation/product.controller.ts:34](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L34) | Unresolved application route settings |
| 133 | `NEST-ROUTE-002` | [src/product/presentation/product.controller.ts:47](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L47) | Unresolved application route settings |
| 134 | `NEST-ROUTE-002` | [src/product/presentation/product.controller.ts:54](https://github.com/Minas990/clean_shop/blob/032758ef3c172b523c09513743615528cbea3fd4/src/product/presentation/product.controller.ts#L54) | Unresolved application route settings |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.0.1 | 0 | 200 | 118 | 0 |
| `@nestjs/cqrs` | 12.0.0 | 0 | 16 | 16 | 0 |
| `stripe` | 22.6.2 | 0 | 0 | 0 | 10 |
| `drizzle-orm` | 0.45.2 | 0 | 8 | 0 | 0 |
| `nodemailer` | 10.0.9 | 0 | 4 | 0 | 3 |
| `supertest` | 7.2.2 | 0 | 7 | 0 | 0 |
| `@nestjs/config` | 12.0.0 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 12.0.0 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.0.1 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **240** | **134** | **13** |

<details>
<summary>Results by rule (53 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 5 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 1 | 0 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 2 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 16 | 0 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 10 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 6 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 4 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 2 | 3 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 37 | 21 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 53 | 5 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 9 | 4 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 9 | 4 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 9 | 4 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 9 | 4 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 9 | 4 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 35 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 4 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 6 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 11 | 0 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 16 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 16 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 16 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 16 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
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

- **Other major versions.** The rules do not cover these installed versions: `stripe` 22.6.2 (rules cover 23.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/jest`, `@types/node`, `@types/nodemailer`, `@types/supertest`, `class-transformer`, `class-validator`, `drizzle-kit`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `inquirer`, `jest`, `mongodb`, `postgres`, `prettier`, `reflect-metadata`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Minas990/clean_shop.git
cd clean_shop
git checkout 032758ef3c172b523c09513743615528cbea3fd4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
