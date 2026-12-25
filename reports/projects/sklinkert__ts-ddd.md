# sklinkert/ts-ddd

The scan reported no problems. 76 of the 475 checks stayed open.

| | |
|---|---|
| Project | [sklinkert/ts-ddd](https://github.com/sklinkert/ts-ddd), "TypeScript / NestJS Domain-Driven Design template with CQRS, outbox, and AI-ready layer guardrails" |
| Commit | [`266c529`](https://github.com/sklinkert/ts-ddd/tree/266c5294b82ea43ef6b3b9db3153640928b7fcda) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 98 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 475 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 396 | The code follows the rule |
| Open | 76 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **475** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [sklinkert__ts-ddd.csv](sklinkert__ts-ddd.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 31 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 27 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 18 | Another function builds it. |
| **Total** | **76** | |

<details>
<summary>All 76 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MIKRO-012` | [src/modules/product/infrastructure/persistence/mikro-orm-product.repository.ts:19](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/infrastructure/persistence/mikro-orm-product.repository.ts#L19) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 2 | `MIKRO-012` | [src/modules/product/infrastructure/persistence/mikro-orm-product.repository.ts:27](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/infrastructure/persistence/mikro-orm-product.repository.ts#L27) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 3 | `MIKRO-012` | [src/modules/seller/infrastructure/persistence/mikro-orm-seller.repository.ts:18](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/infrastructure/persistence/mikro-orm-seller.repository.ts#L18) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 4 | `MIKRO-012` | [src/modules/seller/infrastructure/persistence/mikro-orm-seller.repository.ts:23](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/infrastructure/persistence/mikro-orm-seller.repository.ts#L23) | Cannot verify @mikro-orm/postgresql#EntityManager fields, exclude |
| 5 | `NEST-CQRS-004` | [src/modules/product/interface/rest/product.controller.ts:47](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/interface/rest/product.controller.ts#L47) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 6 | `NEST-CQRS-004` | [src/modules/product/interface/rest/product.controller.ts:89](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/interface/rest/product.controller.ts#L89) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 7 | `NEST-CQRS-004` | [src/modules/seller/interface/rest/seller.controller.ts:46](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/interface/rest/seller.controller.ts#L46) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 8 | `NEST-CQRS-004` | [src/modules/seller/interface/rest/seller.controller.ts:88](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/interface/rest/seller.controller.ts#L88) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 9 | `NEST-CQRS-005` | [src/modules/product/interface/rest/product.controller.ts:50](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/interface/rest/product.controller.ts#L50) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 10 | `NEST-CQRS-005` | [src/modules/product/interface/rest/product.controller.ts:59](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/interface/rest/product.controller.ts#L59) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 11 | `NEST-CQRS-005` | [src/modules/product/interface/rest/product.controller.ts:67](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/interface/rest/product.controller.ts#L67) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 12 | `NEST-CQRS-005` | [src/modules/product/interface/rest/product.controller.ts:92](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/interface/rest/product.controller.ts#L92) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 13 | `NEST-CQRS-005` | [src/modules/seller/interface/rest/seller.controller.ts:49](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/interface/rest/seller.controller.ts#L49) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 14 | `NEST-CQRS-005` | [src/modules/seller/interface/rest/seller.controller.ts:58](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/interface/rest/seller.controller.ts#L58) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 15 | `NEST-CQRS-005` | [src/modules/seller/interface/rest/seller.controller.ts:66](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/interface/rest/seller.controller.ts#L66) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 16 | `NEST-CQRS-005` | [src/modules/seller/interface/rest/seller.controller.ts:89](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/interface/rest/seller.controller.ts#L89) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 17 | `NEST-DI-006` | [src/modules/product/application/commands/create-product.handler.ts:17](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/application/commands/create-product.handler.ts#L17) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/modules/product/application/commands/update-product.handler.ts:14](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/application/commands/update-product.handler.ts#L14) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/modules/product/infrastructure/persistence/mikro-orm-product.repository.ts:14](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/infrastructure/persistence/mikro-orm-product.repository.ts#L14) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/modules/product/interface/rest/product.controller.ts:30](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/interface/rest/product.controller.ts#L30) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/modules/product/interface/rest/product.controller.ts:31](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/interface/rest/product.controller.ts#L31) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/modules/seller/application/commands/create-seller.handler.ts:12](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/application/commands/create-seller.handler.ts#L12) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [src/modules/seller/application/commands/rename-seller.handler.ts:12](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/application/commands/rename-seller.handler.ts#L12) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [src/modules/seller/infrastructure/persistence/mikro-orm-seller.repository.ts:13](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/infrastructure/persistence/mikro-orm-seller.repository.ts#L13) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/modules/seller/interface/rest/seller.controller.ts:30](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/interface/rest/seller.controller.ts#L30) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/modules/seller/interface/rest/seller.controller.ts:31](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/interface/rest/seller.controller.ts#L31) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/shared/infrastructure/idempotency/idempotency.service.ts:41](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/shared/infrastructure/idempotency/idempotency.service.ts#L41) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/shared/infrastructure/outbox/outbox.publisher.ts:27](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/shared/infrastructure/outbox/outbox.publisher.ts#L27) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/shared/interface/health/health.controller.ts:13](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/shared/interface/health/health.controller.ts#L13) | Unsupported or implicit key |
| 30 | `NEST-MIKRO-001` | [src/app.module.ts:18](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/app.module.ts#L18) | Unresolved argument of @mikro-orm/nestjs#MikroOrmModule.forRoot |
| 31 | `NEST-MOD-001` | [src/app.module.ts:16](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/app.module.ts#L16) | Unresolved import marker |
| 32 | `NEST-MOD-001` | [src/app.module.ts:17](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/app.module.ts#L17) | Unresolved import marker |
| 33 | `NEST-MOD-001` | [src/app.module.ts:18](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/app.module.ts#L18) | Unresolved import marker |
| 34 | `NEST-MOD-001` | [src/modules/product/product.module.ts:22](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/product.module.ts#L22) | Unresolved import marker |
| 35 | `NEST-MOD-001` | [src/modules/product/product.module.ts:22](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/product.module.ts#L22) | Unresolved import marker |
| 36 | `NEST-MOD-001` | [src/modules/seller/seller.module.ts:16](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/seller.module.ts#L16) | Unresolved import marker |
| 37 | `NEST-MOD-001` | [src/modules/seller/seller.module.ts:16](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/seller.module.ts#L16) | Unresolved import marker |
| 38 | `NEST-MOD-001` | [src/shared/infrastructure/idempotency/idempotency.module.ts:9](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/shared/infrastructure/idempotency/idempotency.module.ts#L9) | Unresolved import marker |
| 39 | `NEST-MOD-001` | [src/shared/infrastructure/outbox/outbox.module.ts:11](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/shared/infrastructure/outbox/outbox.module.ts#L11) | Unresolved import marker |
| 40 | `NEST-MOD-002` | [src/app.module.ts:16](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/app.module.ts#L16) | Unresolved import marker |
| 41 | `NEST-MOD-002` | [src/app.module.ts:17](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/app.module.ts#L17) | Unresolved import marker |
| 42 | `NEST-MOD-002` | [src/app.module.ts:18](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/app.module.ts#L18) | Unresolved import marker |
| 43 | `NEST-MOD-002` | [src/modules/product/product.module.ts:22](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/product.module.ts#L22) | Unresolved import marker |
| 44 | `NEST-MOD-002` | [src/modules/product/product.module.ts:22](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/product.module.ts#L22) | Unresolved import marker |
| 45 | `NEST-MOD-002` | [src/modules/seller/seller.module.ts:16](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/seller.module.ts#L16) | Unresolved import marker |
| 46 | `NEST-MOD-002` | [src/modules/seller/seller.module.ts:16](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/seller.module.ts#L16) | Unresolved import marker |
| 47 | `NEST-MOD-002` | [src/shared/infrastructure/idempotency/idempotency.module.ts:9](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/shared/infrastructure/idempotency/idempotency.module.ts#L9) | Unresolved import marker |
| 48 | `NEST-MOD-002` | [src/shared/infrastructure/outbox/outbox.module.ts:11](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/shared/infrastructure/outbox/outbox.module.ts#L11) | Unresolved import marker |
| 49 | `NEST-MOD-003` | [src/app.module.ts:16](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/app.module.ts#L16) | Unresolved import marker |
| 50 | `NEST-MOD-003` | [src/app.module.ts:17](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/app.module.ts#L17) | Unresolved import marker |
| 51 | `NEST-MOD-003` | [src/app.module.ts:18](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/app.module.ts#L18) | Unresolved import marker |
| 52 | `NEST-MOD-003` | [src/modules/product/product.module.ts:22](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/product.module.ts#L22) | Unresolved import marker |
| 53 | `NEST-MOD-003` | [src/modules/product/product.module.ts:22](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/product.module.ts#L22) | Unresolved import marker |
| 54 | `NEST-MOD-003` | [src/modules/seller/seller.module.ts:16](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/seller.module.ts#L16) | Unresolved import marker |
| 55 | `NEST-MOD-003` | [src/modules/seller/seller.module.ts:16](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/seller.module.ts#L16) | Unresolved import marker |
| 56 | `NEST-MOD-003` | [src/shared/infrastructure/idempotency/idempotency.module.ts:9](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/shared/infrastructure/idempotency/idempotency.module.ts#L9) | Unresolved import marker |
| 57 | `NEST-MOD-003` | [src/shared/infrastructure/outbox/outbox.module.ts:11](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/shared/infrastructure/outbox/outbox.module.ts#L11) | Unresolved import marker |
| 58 | `NEST-MOD-004` | [src/app.module.ts:16](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/app.module.ts#L16) | Unresolved collection entry |
| 59 | `NEST-MOD-004` | [src/app.module.ts:17](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/app.module.ts#L17) | Unresolved collection entry |
| 60 | `NEST-MOD-004` | [src/app.module.ts:18](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/app.module.ts#L18) | Unresolved collection entry |
| 61 | `NEST-MOD-004` | [src/modules/product/product.module.ts:22](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/product.module.ts#L22) | Unresolved collection entry |
| 62 | `NEST-MOD-004` | [src/modules/product/product.module.ts:22](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/product.module.ts#L22) | Unresolved collection entry |
| 63 | `NEST-MOD-004` | [src/modules/seller/seller.module.ts:16](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/seller.module.ts#L16) | Unresolved collection entry |
| 64 | `NEST-MOD-004` | [src/modules/seller/seller.module.ts:16](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/seller.module.ts#L16) | Unresolved collection entry |
| 65 | `NEST-MOD-004` | [src/shared/infrastructure/idempotency/idempotency.module.ts:9](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/shared/infrastructure/idempotency/idempotency.module.ts#L9) | Unresolved collection entry |
| 66 | `NEST-MOD-004` | [src/shared/infrastructure/outbox/outbox.module.ts:11](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/shared/infrastructure/outbox/outbox.module.ts#L11) | Unresolved collection entry |
| 67 | `NEST-MOD-005` | [src/app.module.ts:16](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/app.module.ts#L16) | Unresolved collection entry |
| 68 | `NEST-MOD-005` | [src/app.module.ts:17](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/app.module.ts#L17) | Unresolved collection entry |
| 69 | `NEST-MOD-005` | [src/app.module.ts:18](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/app.module.ts#L18) | Unresolved collection entry |
| 70 | `NEST-MOD-005` | [src/modules/product/product.module.ts:22](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/product.module.ts#L22) | Unresolved collection entry |
| 71 | `NEST-MOD-005` | [src/modules/product/product.module.ts:22](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/product/product.module.ts#L22) | Unresolved collection entry |
| 72 | `NEST-MOD-005` | [src/modules/seller/seller.module.ts:16](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/seller.module.ts#L16) | Unresolved collection entry |
| 73 | `NEST-MOD-005` | [src/modules/seller/seller.module.ts:16](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/modules/seller/seller.module.ts#L16) | Unresolved collection entry |
| 74 | `NEST-MOD-005` | [src/shared/infrastructure/idempotency/idempotency.module.ts:9](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/shared/infrastructure/idempotency/idempotency.module.ts#L9) | Unresolved collection entry |
| 75 | `NEST-MOD-005` | [src/shared/infrastructure/outbox/outbox.module.ts:11](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/src/shared/infrastructure/outbox/outbox.module.ts#L11) | Unresolved collection entry |
| 76 | `PG-011` | [test/integration/setup/jest-global-setup.ts:71](https://github.com/sklinkert/ts-ddd/blob/266c5294b82ea43ef6b3b9db3153640928b7fcda/test/integration/setup/jest-global-setup.ts#L71) | Cannot verify pg#Client sslnegotiation |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 271 | 0 | 0 |
| `@nestjs/core` | 12.7.4 | 0 | 101 | 58 | 0 |
| `@nestjs/cqrs` | 12.1.3 | 0 | 8 | 12 | 0 |
| `pg` | 8.23.1 | 0 | 9 | 1 | 2 |
| `@mikro-orm/core` | 7.2.16 | 0 | 1 | 4 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 0 | 1 |
| `@mikro-orm/nestjs` | 7.1.0 | 0 | 0 | 1 | 0 |
| `@mikro-orm/postgresql` | 7.2.16 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.7.4 | 0 | 1 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **396** | **76** | **3** |

<details>
<summary>Results by rule (45 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 0 | 4 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 8 | 0 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 4 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 8 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 3 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 12 | 13 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 25 | 0 | 0 |
| [`NEST-MIKRO-001`](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L57-L60) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 6 | 9 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 6 | 9 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 6 | 9 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 6 | 9 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 6 | 9 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 15 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 6 | 0 | 0 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 2 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 3 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 0 | 1 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 1 | 0 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 45 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 135 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 45 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 45 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/cli`, `@nestjs/schedule`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@mikro-orm/cli`, `@mikro-orm/decorators`, `@mikro-orm/migrations`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@testcontainers/postgresql`, `@types/express`, `@types/jest`, `@types/node`, `@types/pg`, `@types/supertest`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `globals`, `jest`, `prettier`, `reflect-metadata`, `testcontainers`, `ts-jest`, `ts-node`, `tsx`, `typescript`, `typescript-eslint`, `uuid`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sklinkert/ts-ddd.git
cd ts-ddd
git checkout 266c5294b82ea43ef6b3b9db3153640928b7fcda
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
