# amirAghayari/E-Commerce-Order-Fulfillment-Engine

The scan reported no problems. 155 of the 536 checks stayed open.

| | |
|---|---|
| Project | [amirAghayari/E-Commerce-Order-Fulfillment-Engine](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine) |
| Commit | [`1af41df`](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/tree/1af41df0f25fb3038ff14b38bf441d3652693ed7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 111 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 536 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 379 | The code follows the rule |
| Open | 155 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **536** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [amirAghayari__E-Commerce-Order-Fulfillment-Engine.csv](amirAghayari__E-Commerce-Order-Fulfillment-Engine.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 95 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 38 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 22 | Another function builds it. |
| **Total** | **155** | |

<details>
<summary>All 155 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-009` | [src/shared/redis/redis.provider.ts:10](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/redis/redis.provider.ts#L10) | Cannot verify ioredis#Redis protocol |
| 2 | `IOREDIS-010` | [src/shared/redis/redis.provider.ts:10](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/redis/redis.provider.ts#L10) | Cannot verify ioredis#Redis sentinels |
| 3 | `IOREDIS-016` | [src/shared/redis/redis.provider.ts:10](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/redis/redis.provider.ts#L10) | Cannot verify ioredis#Redis retryStrategy |
| 4 | `IOREDIS-017` | [src/shared/redis/redis.provider.ts:10](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/redis/redis.provider.ts#L10) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 5 | `IOREDIS-019` | [src/shared/redis/redis.provider.ts:10](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/redis/redis.provider.ts#L10) | Cannot verify ioredis#Redis himportFieldsets |
| 6 | `NEST-CIRC-002` | [src/shared/redis/redis.module.ts:5](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/redis/redis.module.ts#L5) | Unresolved factory cycle |
| 7 | `NEST-CIRC-003` | [src/shared/redis/redis.module.ts:5](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/redis/redis.module.ts#L5) | Unresolved factory cycle |
| 8 | `NEST-DI-001` | [src/shared/redis/redis.provider.ts:8](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/redis/redis.provider.ts#L8) | unavailable value ConfigService at src/shared/redis/redis.provider.ts:8 |
| 9 | `NEST-DI-006` | [src/modules/catalog-inventory/infrastructure/product.repository.ts:9](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/catalog-inventory/infrastructure/product.repository.ts#L9) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/modules/catalog-inventory/infrastructure/stock-reservation.repository.ts:32](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/catalog-inventory/infrastructure/stock-reservation.repository.ts#L32) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/modules/engagement/infrastructure/engagement.repository.ts:17](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/engagement/infrastructure/engagement.repository.ts#L17) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/modules/expirations/application/expirations.service.ts:21](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/expirations/application/expirations.service.ts#L21) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/modules/expirations/application/expirations.service.ts:23](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/expirations/application/expirations.service.ts#L23) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/modules/health/health.controller.ts:16](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/health/health.controller.ts#L16) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/modules/orders/infrastructure/orders.repository.ts:52](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/infrastructure/orders.repository.ts#L52) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/modules/payments-wallet/infrastructure/wallet-payments.repository.ts:33](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/infrastructure/wallet-payments.repository.ts#L33) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/modules/shipping/infrastructure/shipments.repository.ts:11](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/shipping/infrastructure/shipments.repository.ts#L11) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/shared/events/event-bus.service.ts:142](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-bus.service.ts#L142) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/shared/events/event-bus.service.ts:143](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-bus.service.ts#L143) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/shared/idempotency/idempotency.service.ts:6](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/idempotency/idempotency.service.ts#L6) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/shared/redis/redis.provider.ts:8](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/redis/redis.provider.ts#L8) | unavailable value ConfigService at src/shared/redis/redis.provider.ts:8 |
| 22 | `NEST-DI-009` | [src/modules/expirations/application/expirations.service.ts:21](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/expirations/application/expirations.service.ts#L21) | Unsupported or implicit key |
| 23 | `NEST-DI-009` | [src/shared/redis/redis.provider.ts:8](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/redis/redis.provider.ts#L8) | unavailable value ConfigService at src/shared/redis/redis.provider.ts:8 |
| 24 | `NEST-MOD-001` | [src/app.module.ts:28](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/app.module.ts#L28) | Unresolved import marker |
| 25 | `NEST-MOD-001` | [src/app.module.ts:33](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/app.module.ts#L33) | Unresolved import marker |
| 26 | `NEST-MOD-001` | [src/app.module.ts:39](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/app.module.ts#L39) | Unresolved import marker |
| 27 | `NEST-MOD-001` | [src/modules/catalog-inventory/catalog-inventory.module.ts:15](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/catalog-inventory/catalog-inventory.module.ts#L15) | Unresolved import marker |
| 28 | `NEST-MOD-001` | [src/modules/engagement/engagement.module.ts:13](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/engagement/engagement.module.ts#L13) | Unresolved import marker |
| 29 | `NEST-MOD-001` | [src/modules/expirations/expirations.module.ts:11](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/expirations/expirations.module.ts#L11) | Unresolved import marker |
| 30 | `NEST-MOD-001` | [src/modules/orders/orders.module.ts:19](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/orders.module.ts#L19) | Unresolved import marker |
| 31 | `NEST-MOD-001` | [src/modules/payments-wallet/payments-wallet.module.ts:17](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/payments-wallet.module.ts#L17) | Unresolved import marker |
| 32 | `NEST-MOD-001` | [src/modules/shipping/shipping.module.ts:10](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/shipping/shipping.module.ts#L10) | Unresolved import marker |
| 33 | `NEST-MOD-001` | [src/shared/database/database.module.ts:7](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/database/database.module.ts#L7) | Unresolved import marker |
| 34 | `NEST-MOD-001` | [src/shared/events/events.module.ts:6](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/events.module.ts#L6) | Unresolved import marker |
| 35 | `NEST-MOD-002` | [src/app.module.ts:28](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/app.module.ts#L28) | Unresolved import marker |
| 36 | `NEST-MOD-002` | [src/app.module.ts:33](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/app.module.ts#L33) | Unresolved import marker |
| 37 | `NEST-MOD-002` | [src/app.module.ts:39](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/app.module.ts#L39) | Unresolved import marker |
| 38 | `NEST-MOD-002` | [src/modules/catalog-inventory/catalog-inventory.module.ts:15](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/catalog-inventory/catalog-inventory.module.ts#L15) | Unresolved import marker |
| 39 | `NEST-MOD-002` | [src/modules/engagement/engagement.module.ts:13](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/engagement/engagement.module.ts#L13) | Unresolved import marker |
| 40 | `NEST-MOD-002` | [src/modules/expirations/expirations.module.ts:11](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/expirations/expirations.module.ts#L11) | Unresolved import marker |
| 41 | `NEST-MOD-002` | [src/modules/orders/orders.module.ts:19](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/orders.module.ts#L19) | Unresolved import marker |
| 42 | `NEST-MOD-002` | [src/modules/payments-wallet/payments-wallet.module.ts:17](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/payments-wallet.module.ts#L17) | Unresolved import marker |
| 43 | `NEST-MOD-002` | [src/modules/shipping/shipping.module.ts:10](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/shipping/shipping.module.ts#L10) | Unresolved import marker |
| 44 | `NEST-MOD-002` | [src/shared/database/database.module.ts:7](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/database/database.module.ts#L7) | Unresolved import marker |
| 45 | `NEST-MOD-002` | [src/shared/events/events.module.ts:6](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/events.module.ts#L6) | Unresolved import marker |
| 46 | `NEST-MOD-003` | [src/app.module.ts:28](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/app.module.ts#L28) | Unresolved import marker |
| 47 | `NEST-MOD-003` | [src/app.module.ts:33](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/app.module.ts#L33) | Unresolved import marker |
| 48 | `NEST-MOD-003` | [src/app.module.ts:39](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/app.module.ts#L39) | Unresolved import marker |
| 49 | `NEST-MOD-003` | [src/modules/catalog-inventory/catalog-inventory.module.ts:15](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/catalog-inventory/catalog-inventory.module.ts#L15) | Unresolved import marker |
| 50 | `NEST-MOD-003` | [src/modules/engagement/engagement.module.ts:13](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/engagement/engagement.module.ts#L13) | Unresolved import marker |
| 51 | `NEST-MOD-003` | [src/modules/expirations/expirations.module.ts:11](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/expirations/expirations.module.ts#L11) | Unresolved import marker |
| 52 | `NEST-MOD-003` | [src/modules/orders/orders.module.ts:19](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/orders.module.ts#L19) | Unresolved import marker |
| 53 | `NEST-MOD-003` | [src/modules/payments-wallet/payments-wallet.module.ts:17](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/payments-wallet.module.ts#L17) | Unresolved import marker |
| 54 | `NEST-MOD-003` | [src/modules/shipping/shipping.module.ts:10](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/shipping/shipping.module.ts#L10) | Unresolved import marker |
| 55 | `NEST-MOD-003` | [src/shared/database/database.module.ts:7](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/database/database.module.ts#L7) | Unresolved import marker |
| 56 | `NEST-MOD-003` | [src/shared/events/events.module.ts:6](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/events.module.ts#L6) | Unresolved import marker |
| 57 | `NEST-MOD-004` | [src/app.module.ts:28](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/app.module.ts#L28) | Unresolved collection entry |
| 58 | `NEST-MOD-004` | [src/app.module.ts:33](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/app.module.ts#L33) | Unresolved collection entry |
| 59 | `NEST-MOD-004` | [src/app.module.ts:39](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/app.module.ts#L39) | Unresolved collection entry |
| 60 | `NEST-MOD-004` | [src/modules/catalog-inventory/catalog-inventory.module.ts:15](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/catalog-inventory/catalog-inventory.module.ts#L15) | Unresolved collection entry |
| 61 | `NEST-MOD-004` | [src/modules/engagement/engagement.module.ts:13](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/engagement/engagement.module.ts#L13) | Unresolved collection entry |
| 62 | `NEST-MOD-004` | [src/modules/expirations/expirations.module.ts:11](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/expirations/expirations.module.ts#L11) | Unresolved collection entry |
| 63 | `NEST-MOD-004` | [src/modules/orders/orders.module.ts:19](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/orders.module.ts#L19) | Unresolved collection entry |
| 64 | `NEST-MOD-004` | [src/modules/payments-wallet/payments-wallet.module.ts:17](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/payments-wallet.module.ts#L17) | Unresolved collection entry |
| 65 | `NEST-MOD-004` | [src/modules/shipping/shipping.module.ts:10](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/shipping/shipping.module.ts#L10) | Unresolved collection entry |
| 66 | `NEST-MOD-004` | [src/shared/database/database.module.ts:7](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/database/database.module.ts#L7) | Unresolved collection entry |
| 67 | `NEST-MOD-004` | [src/shared/events/events.module.ts:6](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/events.module.ts#L6) | Unresolved collection entry |
| 68 | `NEST-MOD-005` | [src/app.module.ts:28](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/app.module.ts#L28) | Unresolved collection entry |
| 69 | `NEST-MOD-005` | [src/app.module.ts:33](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/app.module.ts#L33) | Unresolved collection entry |
| 70 | `NEST-MOD-005` | [src/app.module.ts:39](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/app.module.ts#L39) | Unresolved collection entry |
| 71 | `NEST-MOD-005` | [src/modules/catalog-inventory/catalog-inventory.module.ts:15](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/catalog-inventory/catalog-inventory.module.ts#L15) | Unresolved collection entry |
| 72 | `NEST-MOD-005` | [src/modules/engagement/engagement.module.ts:13](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/engagement/engagement.module.ts#L13) | Unresolved collection entry |
| 73 | `NEST-MOD-005` | [src/modules/expirations/expirations.module.ts:11](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/expirations/expirations.module.ts#L11) | Unresolved collection entry |
| 74 | `NEST-MOD-005` | [src/modules/orders/orders.module.ts:19](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/orders.module.ts#L19) | Unresolved collection entry |
| 75 | `NEST-MOD-005` | [src/modules/payments-wallet/payments-wallet.module.ts:17](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/payments-wallet.module.ts#L17) | Unresolved collection entry |
| 76 | `NEST-MOD-005` | [src/modules/shipping/shipping.module.ts:10](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/shipping/shipping.module.ts#L10) | Unresolved collection entry |
| 77 | `NEST-MOD-005` | [src/shared/database/database.module.ts:7](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/database/database.module.ts#L7) | Unresolved collection entry |
| 78 | `NEST-MOD-005` | [src/shared/events/events.module.ts:6](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/events.module.ts#L6) | Unresolved collection entry |
| 79 | `NEST-PIPE-001` | [src/modules/catalog-inventory/presentation/catalog-inventory.controller.ts:32](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/catalog-inventory/presentation/catalog-inventory.controller.ts#L32) | Unproven argument context |
| 80 | `NEST-PIPE-001` | [src/modules/orders/presentation/orders.controller.ts:28](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/presentation/orders.controller.ts#L28) | Unproven argument context |
| 81 | `NEST-PIPE-001` | [src/modules/payments-wallet/presentation/payments.controller.ts:24](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/presentation/payments.controller.ts#L24) | Unproven argument context |
| 82 | `NEST-PIPE-001` | [src/modules/payments-wallet/presentation/wallets.controller.ts:25](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/presentation/wallets.controller.ts#L25) | Unproven argument context |
| 83 | `NEST-QUEUE-001` | [src/modules/expirations/processors/order-expiration.processor.ts:13](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/expirations/processors/order-expiration.processor.ts#L13) | Unresolved participant shape |
| 84 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 85 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 86 | `NEST-VALIDATE-002` | [src/modules/catalog-inventory/presentation/catalog-inventory.controller.ts:33](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/catalog-inventory/presentation/catalog-inventory.controller.ts#L33) | Unresolved argument of @nestjs/common#ValidationPipe |
| 87 | `NEST-VALIDATE-002` | [src/modules/orders/presentation/orders.controller.ts:29](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/presentation/orders.controller.ts#L29) | Unresolved argument of @nestjs/common#ValidationPipe |
| 88 | `NEST-VALIDATE-002` | [src/modules/payments-wallet/presentation/payments.controller.ts:25](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/presentation/payments.controller.ts#L25) | Unresolved argument of @nestjs/common#ValidationPipe |
| 89 | `NEST-VALIDATE-002` | [src/modules/payments-wallet/presentation/wallets.controller.ts:26](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/presentation/wallets.controller.ts#L26) | Unresolved argument of @nestjs/common#ValidationPipe |
| 90 | `TYPEORM-007` | [src/modules/orders/infrastructure/orders.repository.ts:179](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/infrastructure/orders.repository.ts#L179) | Cannot verify typeorm#DataSource.getRepository where |
| 91 | `TYPEORM-008` | [src/modules/orders/infrastructure/orders.repository.ts:359](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/infrastructure/orders.repository.ts#L359) | Cannot verify typeorm#EntityManager where |
| 92 | `TYPEORM-009` | [src/modules/catalog-inventory/infrastructure/product.repository.ts:41](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/catalog-inventory/infrastructure/product.repository.ts#L41) | Unresolved argument of typeorm#Repository |
| 93 | `TYPEORM-009` | [src/modules/catalog-inventory/infrastructure/product.repository.ts:48](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/catalog-inventory/infrastructure/product.repository.ts#L48) | Unresolved argument of typeorm#Repository |
| 94 | `TYPEORM-009` | [src/modules/orders/infrastructure/orders.repository.spec.ts:172](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/infrastructure/orders.repository.spec.ts#L172) | Unresolved argument of typeorm#DataSource.getRepository |
| 95 | `TYPEORM-009` | [src/modules/payments-wallet/application/payments-wallet.integration.spec.ts:210](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/application/payments-wallet.integration.spec.ts#L210) | Unresolved argument of typeorm#DataSource.getRepository |
| 96 | `TYPEORM-009` | [src/modules/payments-wallet/application/payments-wallet.integration.spec.ts:224](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/application/payments-wallet.integration.spec.ts#L224) | Unresolved argument of typeorm#DataSource.getRepository |
| 97 | `TYPEORM-010` | [src/modules/orders/infrastructure/orders.repository.ts:383](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/infrastructure/orders.repository.ts#L383) | Unresolved argument of typeorm#EntityManager |
| 98 | `TYPEORM-011` | [src/modules/catalog-inventory/application/catalog-inventory.service.spec.ts:33](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/catalog-inventory/application/catalog-inventory.service.spec.ts#L33) | Unresolved argument of typeorm#DataSource |
| 99 | `TYPEORM-011` | [src/modules/catalog-inventory/application/catalog-inventory.service.spec.ts:75](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/catalog-inventory/application/catalog-inventory.service.spec.ts#L75) | Unresolved argument of typeorm#DataSource |
| 100 | `TYPEORM-011` | [src/modules/catalog-inventory/application/catalog-inventory.service.spec.ts:89](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/catalog-inventory/application/catalog-inventory.service.spec.ts#L89) | Unresolved argument of typeorm#DataSource |
| 101 | `TYPEORM-011` | [src/modules/catalog-inventory/application/catalog-inventory.service.spec.ts:117](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/catalog-inventory/application/catalog-inventory.service.spec.ts#L117) | Unresolved argument of typeorm#DataSource |
| 102 | `TYPEORM-011` | [src/modules/catalog-inventory/application/catalog-inventory.service.spec.ts:185](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/catalog-inventory/application/catalog-inventory.service.spec.ts#L185) | Unresolved argument of typeorm#DataSource |
| 103 | `TYPEORM-011` | [src/modules/expirations/expiration.integration.spec.ts:59](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/expirations/expiration.integration.spec.ts#L59) | Unresolved argument of typeorm#DataSource |
| 104 | `TYPEORM-011` | [src/modules/expirations/expiration.integration.spec.ts:130](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/expirations/expiration.integration.spec.ts#L130) | Unresolved argument of typeorm#DataSource |
| 105 | `TYPEORM-011` | [src/modules/expirations/expiration.integration.spec.ts:153](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/expirations/expiration.integration.spec.ts#L153) | Unresolved argument of typeorm#DataSource |
| 106 | `TYPEORM-011` | [src/modules/health/health.controller.ts:26](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/health/health.controller.ts#L26) | Unresolved argument of typeorm#DataSource |
| 107 | `TYPEORM-011` | [src/modules/orders/application/orders-inventory.integration.spec.ts:47](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/application/orders-inventory.integration.spec.ts#L47) | Unresolved argument of typeorm#DataSource |
| 108 | `TYPEORM-011` | [src/modules/orders/application/orders-inventory.integration.spec.ts:97](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/application/orders-inventory.integration.spec.ts#L97) | Unresolved argument of typeorm#DataSource |
| 109 | `TYPEORM-011` | [src/modules/orders/application/orders-inventory.integration.spec.ts:130](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/application/orders-inventory.integration.spec.ts#L130) | Unresolved argument of typeorm#DataSource |
| 110 | `TYPEORM-011` | [src/modules/orders/application/orders-inventory.integration.spec.ts:154](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/application/orders-inventory.integration.spec.ts#L154) | Unresolved argument of typeorm#DataSource |
| 111 | `TYPEORM-011` | [src/modules/orders/application/orders-inventory.integration.spec.ts:184](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/application/orders-inventory.integration.spec.ts#L184) | Unresolved argument of typeorm#DataSource |
| 112 | `TYPEORM-011` | [src/modules/orders/infrastructure/orders.repository.spec.ts:32](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/infrastructure/orders.repository.spec.ts#L32) | Unresolved argument of typeorm#DataSource |
| 113 | `TYPEORM-011` | [src/modules/orders/infrastructure/orders.repository.spec.ts:72](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/infrastructure/orders.repository.spec.ts#L72) | Unresolved argument of typeorm#DataSource |
| 114 | `TYPEORM-011` | [src/modules/orders/infrastructure/orders.repository.spec.ts:112](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/infrastructure/orders.repository.spec.ts#L112) | Unresolved argument of typeorm#DataSource |
| 115 | `TYPEORM-011` | [src/modules/orders/infrastructure/orders.repository.ts:135](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/orders/infrastructure/orders.repository.ts#L135) | Unresolved argument of typeorm#DataSource |
| 116 | `TYPEORM-011` | [src/modules/payments-wallet/application/payments-wallet.integration.spec.ts:49](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/application/payments-wallet.integration.spec.ts#L49) | Unresolved argument of typeorm#DataSource |
| 117 | `TYPEORM-011` | [src/modules/payments-wallet/application/payments-wallet.integration.spec.ts:111](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/application/payments-wallet.integration.spec.ts#L111) | Unresolved argument of typeorm#DataSource |
| 118 | `TYPEORM-011` | [src/modules/payments-wallet/application/payments-wallet.integration.spec.ts:128](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/application/payments-wallet.integration.spec.ts#L128) | Unresolved argument of typeorm#DataSource |
| 119 | `TYPEORM-011` | [src/modules/payments-wallet/application/payments-wallet.integration.spec.ts:158](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/application/payments-wallet.integration.spec.ts#L158) | Unresolved argument of typeorm#DataSource |
| 120 | `TYPEORM-011` | [src/modules/payments-wallet/application/payments-wallet.integration.spec.ts:189](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/application/payments-wallet.integration.spec.ts#L189) | Unresolved argument of typeorm#DataSource |
| 121 | `TYPEORM-011` | [src/modules/payments-wallet/application/payments-wallet.integration.spec.ts:235](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/application/payments-wallet.integration.spec.ts#L235) | Unresolved argument of typeorm#DataSource |
| 122 | `TYPEORM-011` | [src/modules/payments-wallet/application/payments-wallet.integration.spec.ts:241](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/application/payments-wallet.integration.spec.ts#L241) | Unresolved argument of typeorm#DataSource |
| 123 | `TYPEORM-011` | [src/modules/payments-wallet/application/payments-wallet.integration.spec.ts:278](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/application/payments-wallet.integration.spec.ts#L278) | Unresolved argument of typeorm#DataSource |
| 124 | `TYPEORM-011` | [src/modules/payments-wallet/application/payments-wallet.integration.spec.ts:319](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/application/payments-wallet.integration.spec.ts#L319) | Unresolved argument of typeorm#DataSource |
| 125 | `TYPEORM-011` | [src/modules/payments-wallet/application/payments-wallet.integration.spec.ts:408](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/application/payments-wallet.integration.spec.ts#L408) | Unresolved argument of typeorm#DataSource |
| 126 | `TYPEORM-011` | [src/modules/payments-wallet/application/payments-wallet.integration.spec.ts:431](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/payments-wallet/application/payments-wallet.integration.spec.ts#L431) | Unresolved argument of typeorm#DataSource |
| 127 | `TYPEORM-011` | [src/modules/shipping/application/shipping.integration.spec.ts:46](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/shipping/application/shipping.integration.spec.ts#L46) | Unresolved argument of typeorm#DataSource |
| 128 | `TYPEORM-011` | [src/modules/shipping/application/shipping.integration.spec.ts:109](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/shipping/application/shipping.integration.spec.ts#L109) | Unresolved argument of typeorm#DataSource |
| 129 | `TYPEORM-011` | [src/modules/shipping/application/shipping.integration.spec.ts:115](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/shipping/application/shipping.integration.spec.ts#L115) | Unresolved argument of typeorm#DataSource |
| 130 | `TYPEORM-011` | [src/modules/shipping/application/shipping.integration.spec.ts:142](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/shipping/application/shipping.integration.spec.ts#L142) | Unresolved argument of typeorm#DataSource |
| 131 | `TYPEORM-011` | [src/modules/shipping/application/shipping.integration.spec.ts:183](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/shipping/application/shipping.integration.spec.ts#L183) | Unresolved argument of typeorm#DataSource |
| 132 | `TYPEORM-011` | [src/modules/shipping/application/shipping.integration.spec.ts:196](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/shipping/application/shipping.integration.spec.ts#L196) | Unresolved argument of typeorm#DataSource |
| 133 | `TYPEORM-011` | [src/modules/shipping/application/shipping.integration.spec.ts:201](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/shipping/application/shipping.integration.spec.ts#L201) | Unresolved argument of typeorm#DataSource |
| 134 | `TYPEORM-011` | [src/modules/shipping/application/shipping.integration.spec.ts:268](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/shipping/application/shipping.integration.spec.ts#L268) | Unresolved argument of typeorm#DataSource |
| 135 | `TYPEORM-011` | [src/modules/shipping/application/shipping.integration.spec.ts:299](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/modules/shipping/application/shipping.integration.spec.ts#L299) | Unresolved argument of typeorm#DataSource |
| 136 | `TYPEORM-011` | [src/shared/events/event-bus.service.ts:389](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-bus.service.ts#L389) | Unresolved argument of typeorm#DataSource |
| 137 | `TYPEORM-011` | [src/shared/events/event-delivery.integration.spec.ts:37](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-delivery.integration.spec.ts#L37) | Unresolved argument of typeorm#DataSource |
| 138 | `TYPEORM-011` | [src/shared/events/event-delivery.integration.spec.ts:51](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-delivery.integration.spec.ts#L51) | Unresolved argument of typeorm#DataSource |
| 139 | `TYPEORM-011` | [src/shared/events/event-delivery.integration.spec.ts:67](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-delivery.integration.spec.ts#L67) | Unresolved argument of typeorm#DataSource |
| 140 | `TYPEORM-011` | [src/shared/events/event-delivery.integration.spec.ts:76](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-delivery.integration.spec.ts#L76) | Unresolved argument of typeorm#DataSource |
| 141 | `TYPEORM-011` | [src/shared/events/event-delivery.integration.spec.ts:95](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-delivery.integration.spec.ts#L95) | Unresolved argument of typeorm#DataSource |
| 142 | `TYPEORM-011` | [src/shared/events/event-delivery.integration.spec.ts:96](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-delivery.integration.spec.ts#L96) | Unresolved argument of typeorm#DataSource |
| 143 | `TYPEORM-011` | [src/shared/events/event-delivery.integration.spec.ts:116](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-delivery.integration.spec.ts#L116) | Unresolved argument of typeorm#DataSource |
| 144 | `TYPEORM-011` | [src/shared/events/event-delivery.integration.spec.ts:163](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-delivery.integration.spec.ts#L163) | Unresolved argument of typeorm#DataSource |
| 145 | `TYPEORM-011` | [src/shared/events/event-delivery.integration.spec.ts:215](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-delivery.integration.spec.ts#L215) | Unresolved argument of typeorm#DataSource |
| 146 | `TYPEORM-011` | [src/shared/events/event-delivery.integration.spec.ts:247](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-delivery.integration.spec.ts#L247) | Unresolved argument of typeorm#DataSource |
| 147 | `TYPEORM-011` | [src/shared/events/event-delivery.integration.spec.ts:254](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-delivery.integration.spec.ts#L254) | Unresolved argument of typeorm#DataSource |
| 148 | `TYPEORM-011` | [src/shared/events/event-delivery.integration.spec.ts:318](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-delivery.integration.spec.ts#L318) | Unresolved argument of typeorm#DataSource |
| 149 | `TYPEORM-011` | [src/shared/events/event-delivery.integration.spec.ts:338](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-delivery.integration.spec.ts#L338) | Unresolved argument of typeorm#DataSource |
| 150 | `TYPEORM-011` | [src/shared/events/event-delivery.integration.spec.ts:347](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-delivery.integration.spec.ts#L347) | Unresolved argument of typeorm#DataSource |
| 151 | `TYPEORM-011` | [src/shared/events/event-delivery.integration.spec.ts:361](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-delivery.integration.spec.ts#L361) | Unresolved argument of typeorm#DataSource |
| 152 | `TYPEORM-011` | [src/shared/events/event-delivery.integration.spec.ts:394](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-delivery.integration.spec.ts#L394) | Unresolved argument of typeorm#DataSource |
| 153 | `TYPEORM-011` | [src/shared/events/event-delivery.integration.spec.ts:406](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-delivery.integration.spec.ts#L406) | Unresolved argument of typeorm#DataSource |
| 154 | `TYPEORM-011` | [src/shared/events/event-delivery.integration.spec.ts:413](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-delivery.integration.spec.ts#L413) | Unresolved argument of typeorm#DataSource |
| 155 | `TYPEORM-011` | [src/shared/events/event-delivery.integration.spec.ts:418](https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine/blob/1af41df0f25fb3038ff14b38bf441d3652693ed7/src/shared/events/event-delivery.integration.spec.ts#L418) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 248 | 81 | 0 |
| `typeorm` | 1.1.4 | 0 | 22 | 66 | 0 |
| `supertest` | 7.3.2 | 0 | 51 | 0 | 0 |
| `@nestjs/event-emitter` | 12.0.3 | 0 | 26 | 0 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 18 | 2 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 6 | 0 | 0 |
| `ioredis` | 6.1.1 | 0 | 0 | 5 | 1 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 4 | 1 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 1 |
| `bullmq` | 6.7.12 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **379** | **155** | **2** |

<details>
<summary>Results by rule (50 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 2 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 6 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 35 | 13 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 46 | 2 | 0 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 26 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 2 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 23 | 11 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 23 | 11 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 23 | 11 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 23 | 11 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 23 | 11 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 30 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 6 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 4 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-001`](https://docs.nestjs.com/pipes) | 0 | 0 | 4 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 3 | 0 | 0 |
| [`NEST-QUEUE-001`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.explorer.ts#L112-L113) | 0 | 0 | 1 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 1 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 2 | 0 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 18 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 4 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 8 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 25 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 8 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 10 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 1 | 0 |
| [`TYPEORM-008`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 1 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 5 | 0 |
| [`TYPEORM-010`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 1 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 58 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 22 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `bullmq`, `pg`, `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/mau`, `@nestjs/observe`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `source-map-support`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/amirAghayari/E-Commerce-Order-Fulfillment-Engine.git
cd E-Commerce-Order-Fulfillment-Engine
git checkout 1af41df0f25fb3038ff14b38bf441d3652693ed7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
