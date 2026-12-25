# carlosmoliv/ddd-nestjs

The scan reported no problems. 140 of the 395 checks stayed open.

| | |
|---|---|
| Project | [carlosmoliv/ddd-nestjs](https://github.com/carlosmoliv/ddd-nestjs) |
| Commit | [`5cc388b`](https://github.com/carlosmoliv/ddd-nestjs/tree/5cc388b99da9ad960f76fa92af02a4a262e0d3a2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 131 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 395 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 250 | The code follows the rule |
| Open | 140 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **395** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [carlosmoliv__ddd-nestjs.csv](carlosmoliv__ddd-nestjs.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A configuration value cannot be read | 68 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 53 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 13 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 6 | Another function builds it. |
| **Total** | **140** | |

<details>
<summary>All 140 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CIRC-002` | [src/shared/infra/database/mongo/mongo.module.ts:6](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/shared/infra/database/mongo/mongo.module.ts#L6) | Unresolved factory cycle |
| 2 | `NEST-CIRC-002` | [src/shared/infra/database/postgres/drizzle.module.ts:6](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/shared/infra/database/postgres/drizzle.module.ts#L6) | Unresolved factory cycle |
| 3 | `NEST-CIRC-003` | [src/shared/infra/database/mongo/mongo.module.ts:6](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/shared/infra/database/mongo/mongo.module.ts#L6) | Unresolved factory cycle |
| 4 | `NEST-CIRC-003` | [src/shared/infra/database/postgres/drizzle.module.ts:6](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/shared/infra/database/postgres/drizzle.module.ts#L6) | Unresolved factory cycle |
| 5 | `NEST-CQRS-004` | [src/customer/presentation/customer.controller.ts:27](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L27) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 6 | `NEST-CQRS-004` | [src/customer/presentation/customer.controller.ts:58](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L58) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 7 | `NEST-CQRS-004` | [src/order/presentation/order.controller.ts:33](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L33) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 8 | `NEST-CQRS-004` | [src/order/presentation/order.controller.ts:76](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L76) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 9 | `NEST-CQRS-004` | [src/order/presentation/order.controller.ts:86](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L86) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 10 | `NEST-CQRS-004` | [src/order/presentation/order.controller.ts:93](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L93) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 11 | `NEST-CQRS-004` | [src/order/presentation/order.controller.ts:103](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L103) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 12 | `NEST-CQRS-004` | [src/payment/presentation/payment.controller.ts:32](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/presentation/payment.controller.ts#L32) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 13 | `NEST-CQRS-004` | [src/payment/presentation/payment.controller.ts:55](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/presentation/payment.controller.ts#L55) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 14 | `NEST-CQRS-004` | [src/product/presentation/product.controller.ts:29](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L29) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 15 | `NEST-CQRS-004` | [src/product/presentation/product.controller.ts:69](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L69) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 16 | `NEST-CQRS-005` | [src/customer/presentation/customer.controller.ts:39](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L39) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 17 | `NEST-CQRS-005` | [src/customer/presentation/customer.controller.ts:50](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L50) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 18 | `NEST-CQRS-005` | [src/order/presentation/order.controller.ts:57](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L57) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 19 | `NEST-CQRS-005` | [src/order/presentation/order.controller.ts:68](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L68) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 20 | `NEST-CQRS-005` | [src/product/presentation/product.controller.ts:47](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L47) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 21 | `NEST-CQRS-005` | [src/product/presentation/product.controller.ts:61](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L61) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 22 | `NEST-DI-001` | [src/product/product.module.ts:30](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/product.module.ts#L30) | unavailable value ConfigService at src/product/product.module.ts:30 |
| 23 | `NEST-DI-001` | [src/shared/infra/database/mongo/mongo.provider.ts:8](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/shared/infra/database/mongo/mongo.provider.ts#L8) | unavailable value ConfigService at src/shared/infra/database/mongo/mongo.provider.ts:8 |
| 24 | `NEST-DI-001` | [src/shared/infra/database/postgres/drizzle.provider.ts:14](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/shared/infra/database/postgres/drizzle.provider.ts#L14) | unavailable value ConfigService at src/shared/infra/database/postgres/drizzle.provider.ts:14 |
| 25 | `NEST-DI-006` | [src/customer/application/use-cases/register-customer/register-customer.handler.ts:23](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/application/use-cases/register-customer/register-customer.handler.ts#L23) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/customer/infra/adapters/node-mailer-notification.adapter.ts:24](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/infra/adapters/node-mailer-notification.adapter.ts#L24) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/customer/presentation/customer.controller.ts:21](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L21) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/customer/presentation/customer.controller.ts:22](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L22) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/order/application/events/order-confirmed.handler.ts:15](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/application/events/order-confirmed.handler.ts#L15) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/order/application/use-cases/cancel-order/cancel-order.handler.ts:22](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/application/use-cases/cancel-order/cancel-order.handler.ts#L22) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [src/order/application/use-cases/confirm-order/confirm-order.handler.ts:22](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/application/use-cases/confirm-order/confirm-order.handler.ts#L22) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [src/order/application/use-cases/deliver-order/deliver-order.handler.ts:22](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/application/use-cases/deliver-order/deliver-order.handler.ts#L22) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [src/order/application/use-cases/place-order/place-order.handler.ts:28](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/application/use-cases/place-order/place-order.handler.ts#L28) | Unsupported or implicit key |
| 34 | `NEST-DI-006` | [src/order/application/use-cases/ship-order/ship-order.handler.ts:22](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/application/use-cases/ship-order/ship-order.handler.ts#L22) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [src/order/presentation/order.controller.ts:27](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L27) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [src/order/presentation/order.controller.ts:28](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L28) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [src/payment/application/use-cases/confirm-payment/confirm-payment.handler.ts:22](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/application/use-cases/confirm-payment/confirm-payment.handler.ts#L22) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [src/payment/application/use-cases/create-payment/create-payment.handler.ts:40](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/application/use-cases/create-payment/create-payment.handler.ts#L40) | Unsupported or implicit key |
| 39 | `NEST-DI-006` | [src/payment/infra/adapters/stripe-payment.adapter.ts:15](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/infra/adapters/stripe-payment.adapter.ts#L15) | Unsupported or implicit key |
| 40 | `NEST-DI-006` | [src/payment/presentation/payment.controller.ts:25](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/presentation/payment.controller.ts#L25) | Unsupported or implicit key |
| 41 | `NEST-DI-006` | [src/product/presentation/product.controller.ts:23](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L23) | Unsupported or implicit key |
| 42 | `NEST-DI-006` | [src/product/presentation/product.controller.ts:24](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L24) | Unsupported or implicit key |
| 43 | `NEST-DI-006` | [src/product/product.module.ts:30](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/product.module.ts#L30) | unavailable value ConfigService at src/product/product.module.ts:30 |
| 44 | `NEST-DI-006` | [src/shared/infra/database/mongo/mongo.provider.ts:8](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/shared/infra/database/mongo/mongo.provider.ts#L8) | unavailable value ConfigService at src/shared/infra/database/mongo/mongo.provider.ts:8 |
| 45 | `NEST-DI-006` | [src/shared/infra/database/postgres/drizzle.provider.ts:14](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/shared/infra/database/postgres/drizzle.provider.ts#L14) | unavailable value ConfigService at src/shared/infra/database/postgres/drizzle.provider.ts:14 |
| 46 | `NEST-DI-009` | [src/customer/infra/adapters/node-mailer-notification.adapter.ts:24](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/infra/adapters/node-mailer-notification.adapter.ts#L24) | Unsupported or implicit key |
| 47 | `NEST-DI-009` | [src/payment/infra/adapters/stripe-payment.adapter.ts:15](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/infra/adapters/stripe-payment.adapter.ts#L15) | Unsupported or implicit key |
| 48 | `NEST-DI-009` | [src/product/product.module.ts:30](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/product.module.ts#L30) | unavailable value ConfigService at src/product/product.module.ts:30 |
| 49 | `NEST-DI-009` | [src/shared/infra/database/mongo/mongo.provider.ts:8](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/shared/infra/database/mongo/mongo.provider.ts#L8) | unavailable value ConfigService at src/shared/infra/database/mongo/mongo.provider.ts:8 |
| 50 | `NEST-DI-009` | [src/shared/infra/database/postgres/drizzle.provider.ts:14](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/shared/infra/database/postgres/drizzle.provider.ts#L14) | unavailable value ConfigService at src/shared/infra/database/postgres/drizzle.provider.ts:14 |
| 51 | `NEST-MOD-001` | [src/app.module.ts:21](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/app.module.ts#L21) | Unresolved import marker |
| 52 | `NEST-MOD-001` | [src/app.module.ts:24](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/app.module.ts#L24) | Unresolved import marker |
| 53 | `NEST-MOD-001` | [src/product/product.module.ts:12](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/product.module.ts#L12) | Unresolved import marker |
| 54 | `NEST-MOD-002` | [src/app.module.ts:21](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/app.module.ts#L21) | Unresolved import marker |
| 55 | `NEST-MOD-002` | [src/app.module.ts:24](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/app.module.ts#L24) | Unresolved import marker |
| 56 | `NEST-MOD-002` | [src/product/product.module.ts:12](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/product.module.ts#L12) | Unresolved import marker |
| 57 | `NEST-MOD-003` | [src/app.module.ts:21](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/app.module.ts#L21) | Unresolved import marker |
| 58 | `NEST-MOD-003` | [src/app.module.ts:24](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/app.module.ts#L24) | Unresolved import marker |
| 59 | `NEST-MOD-003` | [src/product/product.module.ts:12](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/product.module.ts#L12) | Unresolved import marker |
| 60 | `NEST-MOD-004` | [src/app.module.ts:21](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/app.module.ts#L21) | Unresolved collection entry |
| 61 | `NEST-MOD-004` | [src/app.module.ts:24](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/app.module.ts#L24) | Unresolved collection entry |
| 62 | `NEST-MOD-004` | [src/product/product.module.ts:12](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/product.module.ts#L12) | Unresolved collection entry |
| 63 | `NEST-MOD-005` | [src/app.module.ts:21](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/app.module.ts#L21) | Unresolved collection entry |
| 64 | `NEST-MOD-005` | [src/app.module.ts:24](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/app.module.ts#L24) | Unresolved collection entry |
| 65 | `NEST-MOD-005` | [src/product/product.module.ts:12](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/product.module.ts#L12) | Unresolved collection entry |
| 66 | `NEST-PIPE-002` | [src/main.ts:12](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/main.ts#L12) | Unproven argument context |
| 67 | `NEST-RESP-001` | [src/customer/presentation/customer.controller.ts:25](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L25) | Unresolved application route settings |
| 68 | `NEST-RESP-001` | [src/customer/presentation/customer.controller.ts:37](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L37) | Unresolved application route settings |
| 69 | `NEST-RESP-001` | [src/customer/presentation/customer.controller.ts:46](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L46) | Unresolved application route settings |
| 70 | `NEST-RESP-001` | [src/customer/presentation/customer.controller.ts:56](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L56) | Unresolved application route settings |
| 71 | `NEST-RESP-001` | [src/order/presentation/order.controller.ts:31](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L31) | Unresolved application route settings |
| 72 | `NEST-RESP-001` | [src/order/presentation/order.controller.ts:53](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L53) | Unresolved application route settings |
| 73 | `NEST-RESP-001` | [src/order/presentation/order.controller.ts:64](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L64) | Unresolved application route settings |
| 74 | `NEST-RESP-001` | [src/order/presentation/order.controller.ts:74](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L74) | Unresolved application route settings |
| 75 | `NEST-RESP-001` | [src/order/presentation/order.controller.ts:81](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L81) | Unresolved application route settings |
| 76 | `NEST-RESP-001` | [src/order/presentation/order.controller.ts:91](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L91) | Unresolved application route settings |
| 77 | `NEST-RESP-001` | [src/order/presentation/order.controller.ts:98](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L98) | Unresolved application route settings |
| 78 | `NEST-RESP-001` | [src/payment/presentation/payment.controller.ts:30](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/presentation/payment.controller.ts#L30) | Unresolved application route settings |
| 79 | `NEST-RESP-001` | [src/payment/presentation/payment.controller.ts:37](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/presentation/payment.controller.ts#L37) | Unresolved application route settings |
| 80 | `NEST-RESP-001` | [src/product/presentation/product.controller.ts:27](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L27) | Unresolved application route settings |
| 81 | `NEST-RESP-001` | [src/product/presentation/product.controller.ts:41](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L41) | Unresolved application route settings |
| 82 | `NEST-RESP-001` | [src/product/presentation/product.controller.ts:57](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L57) | Unresolved application route settings |
| 83 | `NEST-RESP-001` | [src/product/presentation/product.controller.ts:67](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L67) | Unresolved application route settings |
| 84 | `NEST-RESP-002` | [src/customer/presentation/customer.controller.ts:25](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L25) | Unresolved application route settings |
| 85 | `NEST-RESP-002` | [src/customer/presentation/customer.controller.ts:37](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L37) | Unresolved application route settings |
| 86 | `NEST-RESP-002` | [src/customer/presentation/customer.controller.ts:46](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L46) | Unresolved application route settings |
| 87 | `NEST-RESP-002` | [src/customer/presentation/customer.controller.ts:56](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L56) | Unresolved application route settings |
| 88 | `NEST-RESP-002` | [src/order/presentation/order.controller.ts:31](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L31) | Unresolved application route settings |
| 89 | `NEST-RESP-002` | [src/order/presentation/order.controller.ts:53](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L53) | Unresolved application route settings |
| 90 | `NEST-RESP-002` | [src/order/presentation/order.controller.ts:64](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L64) | Unresolved application route settings |
| 91 | `NEST-RESP-002` | [src/order/presentation/order.controller.ts:74](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L74) | Unresolved application route settings |
| 92 | `NEST-RESP-002` | [src/order/presentation/order.controller.ts:81](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L81) | Unresolved application route settings |
| 93 | `NEST-RESP-002` | [src/order/presentation/order.controller.ts:91](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L91) | Unresolved application route settings |
| 94 | `NEST-RESP-002` | [src/order/presentation/order.controller.ts:98](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L98) | Unresolved application route settings |
| 95 | `NEST-RESP-002` | [src/payment/presentation/payment.controller.ts:30](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/presentation/payment.controller.ts#L30) | Unresolved application route settings |
| 96 | `NEST-RESP-002` | [src/payment/presentation/payment.controller.ts:37](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/presentation/payment.controller.ts#L37) | Unresolved application route settings |
| 97 | `NEST-RESP-002` | [src/product/presentation/product.controller.ts:27](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L27) | Unresolved application route settings |
| 98 | `NEST-RESP-002` | [src/product/presentation/product.controller.ts:41](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L41) | Unresolved application route settings |
| 99 | `NEST-RESP-002` | [src/product/presentation/product.controller.ts:57](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L57) | Unresolved application route settings |
| 100 | `NEST-RESP-002` | [src/product/presentation/product.controller.ts:67](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L67) | Unresolved application route settings |
| 101 | `NEST-ROUTE-001` | [src/customer/presentation/customer.controller.ts:25](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L25) | Unresolved application route settings |
| 102 | `NEST-ROUTE-001` | [src/customer/presentation/customer.controller.ts:37](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L37) | Unresolved application route settings |
| 103 | `NEST-ROUTE-001` | [src/customer/presentation/customer.controller.ts:46](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L46) | Unresolved application route settings |
| 104 | `NEST-ROUTE-001` | [src/customer/presentation/customer.controller.ts:56](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L56) | Unresolved application route settings |
| 105 | `NEST-ROUTE-001` | [src/order/presentation/order.controller.ts:31](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L31) | Unresolved application route settings |
| 106 | `NEST-ROUTE-001` | [src/order/presentation/order.controller.ts:53](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L53) | Unresolved application route settings |
| 107 | `NEST-ROUTE-001` | [src/order/presentation/order.controller.ts:64](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L64) | Unresolved application route settings |
| 108 | `NEST-ROUTE-001` | [src/order/presentation/order.controller.ts:74](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L74) | Unresolved application route settings |
| 109 | `NEST-ROUTE-001` | [src/order/presentation/order.controller.ts:81](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L81) | Unresolved application route settings |
| 110 | `NEST-ROUTE-001` | [src/order/presentation/order.controller.ts:91](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L91) | Unresolved application route settings |
| 111 | `NEST-ROUTE-001` | [src/order/presentation/order.controller.ts:98](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L98) | Unresolved application route settings |
| 112 | `NEST-ROUTE-001` | [src/payment/presentation/payment.controller.ts:30](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/presentation/payment.controller.ts#L30) | Unresolved application route settings |
| 113 | `NEST-ROUTE-001` | [src/payment/presentation/payment.controller.ts:37](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/presentation/payment.controller.ts#L37) | Unresolved application route settings |
| 114 | `NEST-ROUTE-001` | [src/product/presentation/product.controller.ts:27](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L27) | Unresolved application route settings |
| 115 | `NEST-ROUTE-001` | [src/product/presentation/product.controller.ts:41](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L41) | Unresolved application route settings |
| 116 | `NEST-ROUTE-001` | [src/product/presentation/product.controller.ts:57](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L57) | Unresolved application route settings |
| 117 | `NEST-ROUTE-001` | [src/product/presentation/product.controller.ts:67](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L67) | Unresolved application route settings |
| 118 | `NEST-ROUTE-002` | [src/customer/presentation/customer.controller.ts:25](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L25) | Unresolved application route settings |
| 119 | `NEST-ROUTE-002` | [src/customer/presentation/customer.controller.ts:37](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L37) | Unresolved application route settings |
| 120 | `NEST-ROUTE-002` | [src/customer/presentation/customer.controller.ts:46](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L46) | Unresolved application route settings |
| 121 | `NEST-ROUTE-002` | [src/customer/presentation/customer.controller.ts:56](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/customer/presentation/customer.controller.ts#L56) | Unresolved application route settings |
| 122 | `NEST-ROUTE-002` | [src/order/presentation/order.controller.ts:31](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L31) | Unresolved application route settings |
| 123 | `NEST-ROUTE-002` | [src/order/presentation/order.controller.ts:53](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L53) | Unresolved application route settings |
| 124 | `NEST-ROUTE-002` | [src/order/presentation/order.controller.ts:64](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L64) | Unresolved application route settings |
| 125 | `NEST-ROUTE-002` | [src/order/presentation/order.controller.ts:74](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L74) | Unresolved application route settings |
| 126 | `NEST-ROUTE-002` | [src/order/presentation/order.controller.ts:81](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L81) | Unresolved application route settings |
| 127 | `NEST-ROUTE-002` | [src/order/presentation/order.controller.ts:91](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L91) | Unresolved application route settings |
| 128 | `NEST-ROUTE-002` | [src/order/presentation/order.controller.ts:98](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/order/presentation/order.controller.ts#L98) | Unresolved application route settings |
| 129 | `NEST-ROUTE-002` | [src/payment/presentation/payment.controller.ts:30](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/presentation/payment.controller.ts#L30) | Unresolved application route settings |
| 130 | `NEST-ROUTE-002` | [src/payment/presentation/payment.controller.ts:37](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/presentation/payment.controller.ts#L37) | Unresolved application route settings |
| 131 | `NEST-ROUTE-002` | [src/product/presentation/product.controller.ts:27](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L27) | Unresolved application route settings |
| 132 | `NEST-ROUTE-002` | [src/product/presentation/product.controller.ts:41](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L41) | Unresolved application route settings |
| 133 | `NEST-ROUTE-002` | [src/product/presentation/product.controller.ts:57](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L57) | Unresolved application route settings |
| 134 | `NEST-ROUTE-002` | [src/product/presentation/product.controller.ts:67](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/product/presentation/product.controller.ts#L67) | Unresolved application route settings |
| 135 | `STRIPE-002` | [src/payment/infra/adapters/stripe-payment.adapter.ts:16](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/infra/adapters/stripe-payment.adapter.ts#L16) | Unresolved argument of stripe#default |
| 136 | `STRIPE-011` | [src/payment/infra/adapters/stripe-payment.adapter.ts:52](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/infra/adapters/stripe-payment.adapter.ts#L52) | Unresolved argument of stripe#default |
| 137 | `STRIPE-012` | [src/payment/infra/adapters/stripe-payment.adapter.ts:52](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/infra/adapters/stripe-payment.adapter.ts#L52) | Unresolved argument of stripe#default |
| 138 | `STRIPE-013` | [src/payment/infra/adapters/stripe-payment.adapter.ts:52](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/infra/adapters/stripe-payment.adapter.ts#L52) | Unresolved argument of stripe#default |
| 139 | `STRIPE-015` | [src/payment/infra/adapters/stripe-payment.adapter.ts:26](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/infra/adapters/stripe-payment.adapter.ts#L26) | Unresolved argument of stripe#default |
| 140 | `STRIPE-018` | [src/payment/infra/adapters/stripe-payment.adapter.ts:26](https://github.com/carlosmoliv/ddd-nestjs/blob/5cc388b99da9ad960f76fa92af02a4a262e0d3a2/src/payment/infra/adapters/stripe-payment.adapter.ts#L26) | Cannot verify stripe#default payment_method_types |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.0.1 | 0 | 207 | 117 | 0 |
| `@nestjs/cqrs` | 12.0.0 | 0 | 17 | 17 | 0 |
| `stripe` | 23.2.0 | 0 | 2 | 6 | 2 |
| `drizzle-orm` | 0.45.2 | 0 | 8 | 0 | 0 |
| `nodemailer` | 10.1.7 | 0 | 4 | 0 | 3 |
| `supertest` | 7.2.2 | 0 | 7 | 0 | 0 |
| `@nestjs/config` | 12.0.0 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 12.0.0 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.0.1 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **250** | **140** | **5** |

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
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 17 | 0 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 11 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 6 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 4 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 2 | 3 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 39 | 21 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 55 | 5 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 9 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 9 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 9 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 9 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 9 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 37 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 4 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 7 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 11 | 0 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 17 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 17 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 17 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 17 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 1 | 0 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 1 | 0 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 1 | 0 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 1 | 0 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/mau`, `@nestjs/observe`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/node`, `@types/nodemailer`, `@types/supertest`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `drizzle-kit`, `mongodb`, `oxlint`, `postgres`, `prettier`, `reflect-metadata`, `source-map-support`, `typescript`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/carlosmoliv/ddd-nestjs.git
cd ddd-nestjs
git checkout 5cc388b99da9ad960f76fa92af02a4a262e0d3a2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
