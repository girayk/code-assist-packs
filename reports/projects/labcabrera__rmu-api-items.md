# labcabrera/rmu-api-items

The scan reported no problems. 129 of the 931 checks stayed open.

| | |
|---|---|
| Project | [labcabrera/rmu-api-items](https://github.com/labcabrera/rmu-api-items), "Items API for RMU" |
| Commit | [`21db4c0`](https://github.com/labcabrera/rmu-api-items/tree/21db4c04ed70d4fdb9901531976a7d9573fa7af6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 196 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 931 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 772 | The code follows the rule |
| Open | 129 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 30 | The rule does not concern this place or the installed version |
| **Total** | **931** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [labcabrera__rmu-api-items.csv](labcabrera__rmu-api-items.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 58 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 41 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 30 | Another function builds it. |
| **Total** | **129** | |

<details>
<summary>All 129 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CONFIG-005` | [src/app.module.ts:15](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/app.module.ts#L15) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 2 | `NEST-CQRS-004` | [src/modules/items/interfaces/http/item.controller.ts:83](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/interfaces/http/item.controller.ts#L83) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 3 | `NEST-CQRS-004` | [src/modules/items/interfaces/http/item.controller.ts:103](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/interfaces/http/item.controller.ts#L103) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 4 | `NEST-CQRS-004` | [src/modules/items/interfaces/http/item.controller.ts:121](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/interfaces/http/item.controller.ts#L121) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 5 | `NEST-CQRS-004` | [src/modules/items/interfaces/http/item.controller.ts:140](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/interfaces/http/item.controller.ts#L140) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 6 | `NEST-CQRS-004` | [src/modules/items/interfaces/http/item.controller.ts:158](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/interfaces/http/item.controller.ts#L158) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 7 | `NEST-CQRS-004` | [src/modules/items/interfaces/messaging/kafka.realm-event-consumer.ts:34](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/interfaces/messaging/kafka.realm-event-consumer.ts#L34) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 8 | `NEST-CQRS-005` | [src/modules/items/interfaces/http/item.controller.ts:45](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/interfaces/http/item.controller.ts#L45) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 9 | `NEST-CQRS-005` | [src/modules/items/interfaces/http/item.controller.ts:61](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/interfaces/http/item.controller.ts#L61) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 10 | `NEST-CQRS-005` | [src/modules/materials/interfaces/http/materials.controller.ts:28](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/materials/interfaces/http/materials.controller.ts#L28) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 11 | `NEST-CQRS-005` | [src/modules/materials/interfaces/http/materials.controller.ts:42](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/materials/interfaces/http/materials.controller.ts#L42) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 12 | `NEST-CQRS-005` | [src/modules/trading-tables/interfaces/http/trading-tables.controller.ts:30](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/trading-tables/interfaces/http/trading-tables.controller.ts#L30) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 13 | `NEST-CQRS-005` | [src/modules/treasure-tables/interfaces/http/treasure-tables.controller.ts:30](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/treasure-tables/interfaces/http/treasure-tables.controller.ts#L30) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 14 | `NEST-DI-002` | [src/bootstrap/http.ts:20](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/bootstrap/http.ts#L20) | Unresolved lookup lifetime |
| 15 | `NEST-DI-002` | [src/main.ts:16](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/main.ts#L16) | Unresolved lookup lifetime |
| 16 | `NEST-DI-003` | [src/bootstrap/http.ts:20](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/bootstrap/http.ts#L20) | Unresolved lookup lifetime |
| 17 | `NEST-DI-003` | [src/main.ts:16](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/main.ts#L16) | Unresolved lookup lifetime |
| 18 | `NEST-DI-006` | [src/modules/items/infrastructure/api-clients/api.realm.adapter.ts:12](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/infrastructure/api-clients/api.realm.adapter.ts#L12) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/modules/items/infrastructure/db/mongo.item.repository.ts:16](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/infrastructure/db/mongo.item.repository.ts#L16) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/modules/items/interfaces/http/item.controller.ts:29](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/interfaces/http/item.controller.ts#L29) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/modules/items/interfaces/http/item.controller.ts:30](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/interfaces/http/item.controller.ts#L30) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/modules/items/interfaces/messaging/kafka.realm-event-consumer.ts:18](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/interfaces/messaging/kafka.realm-event-consumer.ts#L18) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [src/modules/materials/infrastructure/db/mongo.material.repository.ts:12](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/materials/infrastructure/db/mongo.material.repository.ts#L12) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [src/modules/materials/interfaces/http/materials.controller.ts:16](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/materials/interfaces/http/materials.controller.ts#L16) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/modules/shared/infrastructure/http/http-client.ts:65](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/infrastructure/http/http-client.ts#L65) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/modules/shared/infrastructure/messaging/kafka-producer.service.ts:17](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/infrastructure/messaging/kafka-producer.service.ts#L17) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/modules/shared/infrastructure/security/jwt.strategy.ts:20](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/infrastructure/security/jwt.strategy.ts#L20) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/modules/shared/infrastructure/security/token.service.ts:16](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/infrastructure/security/token.service.ts#L16) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/modules/shared/interfaces/http/health.controller.ts:12](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/interfaces/http/health.controller.ts#L12) | Unsupported or implicit key |
| 30 | `NEST-DI-006` | [src/modules/shared/interfaces/http/health.controller.ts:13](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/interfaces/http/health.controller.ts#L13) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [src/modules/shared/interfaces/http/health.controller.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/interfaces/http/health.controller.ts#L14) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [src/modules/trading-tables/infrastructure/db/mongo.trading-tables.repository.ts:13](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/trading-tables/infrastructure/db/mongo.trading-tables.repository.ts#L13) | Unsupported or implicit key |
| 33 | `NEST-DI-006` | [src/modules/trading-tables/interfaces/http/trading-tables.controller.ts:16](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/trading-tables/interfaces/http/trading-tables.controller.ts#L16) | Unsupported or implicit key |
| 34 | `NEST-DI-006` | [src/modules/treasure-tables/infrastructure/db/mongo.treasure-tables.repository.ts:22](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/treasure-tables/infrastructure/db/mongo.treasure-tables.repository.ts#L22) | Unsupported or implicit key |
| 35 | `NEST-DI-006` | [src/modules/treasure-tables/interfaces/http/treasure-tables.controller.ts:16](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/treasure-tables/interfaces/http/treasure-tables.controller.ts#L16) | Unsupported or implicit key |
| 36 | `NEST-DI-009` | [src/modules/items/infrastructure/api-clients/api.realm.adapter.ts:12](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/infrastructure/api-clients/api.realm.adapter.ts#L12) | Unsupported or implicit key |
| 37 | `NEST-DI-009` | [src/modules/items/infrastructure/db/mongo.item.repository.ts:16](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/infrastructure/db/mongo.item.repository.ts#L16) | Unsupported or implicit key |
| 38 | `NEST-DI-009` | [src/modules/materials/infrastructure/db/mongo.material.repository.ts:12](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/materials/infrastructure/db/mongo.material.repository.ts#L12) | Unsupported or implicit key |
| 39 | `NEST-DI-009` | [src/modules/trading-tables/infrastructure/db/mongo.trading-tables.repository.ts:13](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/trading-tables/infrastructure/db/mongo.trading-tables.repository.ts#L13) | Unsupported or implicit key |
| 40 | `NEST-DI-009` | [src/modules/treasure-tables/infrastructure/db/mongo.treasure-tables.repository.ts:22](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/treasure-tables/infrastructure/db/mongo.treasure-tables.repository.ts#L22) | Unsupported or implicit key |
| 41 | `NEST-GLOBAL-001` | [src/modules/shared/shared.module.ts:33](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L33) | Unresolved shared registration |
| 42 | `NEST-GLOBAL-002` | [src/modules/shared/shared.module.ts:33](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L33) | Unresolved shared registration |
| 43 | `NEST-GLOBAL-003` | [src/modules/shared/shared.module.ts:33](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L33) | Unresolved shared registration |
| 44 | `NEST-HEALTH-002` | [src/modules/shared/interfaces/http/health.controller.ts:23](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/interfaces/http/health.controller.ts#L23) | Unresolved unit value |
| 45 | `NEST-HEALTH-002` | [src/modules/shared/interfaces/http/health.controller.ts:24](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/interfaces/http/health.controller.ts#L24) | Unresolved unit value |
| 46 | `NEST-MOD-001` | [src/app.module.ts:15](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/app.module.ts#L15) | Unresolved import marker |
| 47 | `NEST-MOD-001` | [src/app.module.ts:20](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/app.module.ts#L20) | Unresolved import marker |
| 48 | `NEST-MOD-001` | [src/modules/items/items.module.ts:30](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/items.module.ts#L30) | Unresolved import marker |
| 49 | `NEST-MOD-001` | [src/modules/items/items.module.ts:31](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/items.module.ts#L31) | Unresolved import marker |
| 50 | `NEST-MOD-001` | [src/modules/items/items.module.ts:32](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/items.module.ts#L32) | Unresolved import marker |
| 51 | `NEST-MOD-001` | [src/modules/materials/materials.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/materials/materials.module.ts#L14) | Unresolved import marker |
| 52 | `NEST-MOD-001` | [src/modules/materials/materials.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/materials/materials.module.ts#L14) | Unresolved import marker |
| 53 | `NEST-MOD-001` | [src/modules/shared/shared.module.ts:18](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L18) | Unresolved import marker |
| 54 | `NEST-MOD-001` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L19) | Unresolved import marker |
| 55 | `NEST-MOD-001` | [src/modules/shared/shared.module.ts:20](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L20) | Unresolved import marker |
| 56 | `NEST-MOD-001` | [src/modules/shared/shared.module.ts:22](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L22) | Unresolved import marker |
| 57 | `NEST-MOD-001` | [src/modules/trading-tables/trading-tables.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/trading-tables/trading-tables.module.ts#L14) | Unresolved import marker |
| 58 | `NEST-MOD-001` | [src/modules/trading-tables/trading-tables.module.ts:15](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/trading-tables/trading-tables.module.ts#L15) | Unresolved import marker |
| 59 | `NEST-MOD-001` | [src/modules/treasure-tables/treasure-tables.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/treasure-tables/treasure-tables.module.ts#L14) | Unresolved import marker |
| 60 | `NEST-MOD-001` | [src/modules/treasure-tables/treasure-tables.module.ts:15](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/treasure-tables/treasure-tables.module.ts#L15) | Unresolved import marker |
| 61 | `NEST-MOD-002` | [src/app.module.ts:15](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/app.module.ts#L15) | Unresolved import marker |
| 62 | `NEST-MOD-002` | [src/app.module.ts:20](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/app.module.ts#L20) | Unresolved import marker |
| 63 | `NEST-MOD-002` | [src/modules/items/items.module.ts:30](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/items.module.ts#L30) | Unresolved import marker |
| 64 | `NEST-MOD-002` | [src/modules/items/items.module.ts:31](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/items.module.ts#L31) | Unresolved import marker |
| 65 | `NEST-MOD-002` | [src/modules/items/items.module.ts:32](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/items.module.ts#L32) | Unresolved import marker |
| 66 | `NEST-MOD-002` | [src/modules/materials/materials.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/materials/materials.module.ts#L14) | Unresolved import marker |
| 67 | `NEST-MOD-002` | [src/modules/materials/materials.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/materials/materials.module.ts#L14) | Unresolved import marker |
| 68 | `NEST-MOD-002` | [src/modules/shared/shared.module.ts:18](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L18) | Unresolved import marker |
| 69 | `NEST-MOD-002` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L19) | Unresolved import marker |
| 70 | `NEST-MOD-002` | [src/modules/shared/shared.module.ts:20](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L20) | Unresolved import marker |
| 71 | `NEST-MOD-002` | [src/modules/shared/shared.module.ts:22](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L22) | Unresolved import marker |
| 72 | `NEST-MOD-002` | [src/modules/trading-tables/trading-tables.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/trading-tables/trading-tables.module.ts#L14) | Unresolved import marker |
| 73 | `NEST-MOD-002` | [src/modules/trading-tables/trading-tables.module.ts:15](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/trading-tables/trading-tables.module.ts#L15) | Unresolved import marker |
| 74 | `NEST-MOD-002` | [src/modules/treasure-tables/treasure-tables.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/treasure-tables/treasure-tables.module.ts#L14) | Unresolved import marker |
| 75 | `NEST-MOD-002` | [src/modules/treasure-tables/treasure-tables.module.ts:15](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/treasure-tables/treasure-tables.module.ts#L15) | Unresolved import marker |
| 76 | `NEST-MOD-003` | [src/app.module.ts:15](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/app.module.ts#L15) | Unresolved import marker |
| 77 | `NEST-MOD-003` | [src/app.module.ts:20](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/app.module.ts#L20) | Unresolved import marker |
| 78 | `NEST-MOD-003` | [src/modules/items/items.module.ts:30](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/items.module.ts#L30) | Unresolved import marker |
| 79 | `NEST-MOD-003` | [src/modules/items/items.module.ts:31](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/items.module.ts#L31) | Unresolved import marker |
| 80 | `NEST-MOD-003` | [src/modules/items/items.module.ts:32](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/items.module.ts#L32) | Unresolved import marker |
| 81 | `NEST-MOD-003` | [src/modules/materials/materials.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/materials/materials.module.ts#L14) | Unresolved import marker |
| 82 | `NEST-MOD-003` | [src/modules/materials/materials.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/materials/materials.module.ts#L14) | Unresolved import marker |
| 83 | `NEST-MOD-003` | [src/modules/shared/shared.module.ts:18](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L18) | Unresolved import marker |
| 84 | `NEST-MOD-003` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L19) | Unresolved import marker |
| 85 | `NEST-MOD-003` | [src/modules/shared/shared.module.ts:20](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L20) | Unresolved import marker |
| 86 | `NEST-MOD-003` | [src/modules/shared/shared.module.ts:22](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L22) | Unresolved import marker |
| 87 | `NEST-MOD-003` | [src/modules/trading-tables/trading-tables.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/trading-tables/trading-tables.module.ts#L14) | Unresolved import marker |
| 88 | `NEST-MOD-003` | [src/modules/trading-tables/trading-tables.module.ts:15](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/trading-tables/trading-tables.module.ts#L15) | Unresolved import marker |
| 89 | `NEST-MOD-003` | [src/modules/treasure-tables/treasure-tables.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/treasure-tables/treasure-tables.module.ts#L14) | Unresolved import marker |
| 90 | `NEST-MOD-003` | [src/modules/treasure-tables/treasure-tables.module.ts:15](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/treasure-tables/treasure-tables.module.ts#L15) | Unresolved import marker |
| 91 | `NEST-MOD-004` | [src/app.module.ts:15](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/app.module.ts#L15) | Unresolved collection entry |
| 92 | `NEST-MOD-004` | [src/app.module.ts:20](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/app.module.ts#L20) | Unresolved collection entry |
| 93 | `NEST-MOD-004` | [src/modules/items/items.module.ts:30](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/items.module.ts#L30) | Unresolved collection entry |
| 94 | `NEST-MOD-004` | [src/modules/items/items.module.ts:31](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/items.module.ts#L31) | Unresolved collection entry |
| 95 | `NEST-MOD-004` | [src/modules/items/items.module.ts:32](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/items.module.ts#L32) | Unresolved collection entry |
| 96 | `NEST-MOD-004` | [src/modules/materials/materials.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/materials/materials.module.ts#L14) | Unresolved collection entry |
| 97 | `NEST-MOD-004` | [src/modules/materials/materials.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/materials/materials.module.ts#L14) | Unresolved collection entry |
| 98 | `NEST-MOD-004` | [src/modules/shared/shared.module.ts:18](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L18) | Unresolved collection entry |
| 99 | `NEST-MOD-004` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L19) | Unresolved collection entry |
| 100 | `NEST-MOD-004` | [src/modules/shared/shared.module.ts:20](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L20) | Unresolved collection entry |
| 101 | `NEST-MOD-004` | [src/modules/shared/shared.module.ts:22](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L22) | Unresolved collection entry |
| 102 | `NEST-MOD-004` | [src/modules/trading-tables/trading-tables.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/trading-tables/trading-tables.module.ts#L14) | Unresolved collection entry |
| 103 | `NEST-MOD-004` | [src/modules/trading-tables/trading-tables.module.ts:15](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/trading-tables/trading-tables.module.ts#L15) | Unresolved collection entry |
| 104 | `NEST-MOD-004` | [src/modules/treasure-tables/treasure-tables.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/treasure-tables/treasure-tables.module.ts#L14) | Unresolved collection entry |
| 105 | `NEST-MOD-004` | [src/modules/treasure-tables/treasure-tables.module.ts:15](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/treasure-tables/treasure-tables.module.ts#L15) | Unresolved collection entry |
| 106 | `NEST-MOD-005` | [src/app.module.ts:15](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/app.module.ts#L15) | Unresolved collection entry |
| 107 | `NEST-MOD-005` | [src/app.module.ts:20](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/app.module.ts#L20) | Unresolved collection entry |
| 108 | `NEST-MOD-005` | [src/modules/items/items.module.ts:30](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/items.module.ts#L30) | Unresolved collection entry |
| 109 | `NEST-MOD-005` | [src/modules/items/items.module.ts:31](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/items.module.ts#L31) | Unresolved collection entry |
| 110 | `NEST-MOD-005` | [src/modules/items/items.module.ts:32](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/items.module.ts#L32) | Unresolved collection entry |
| 111 | `NEST-MOD-005` | [src/modules/materials/materials.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/materials/materials.module.ts#L14) | Unresolved collection entry |
| 112 | `NEST-MOD-005` | [src/modules/materials/materials.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/materials/materials.module.ts#L14) | Unresolved collection entry |
| 113 | `NEST-MOD-005` | [src/modules/shared/shared.module.ts:18](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L18) | Unresolved collection entry |
| 114 | `NEST-MOD-005` | [src/modules/shared/shared.module.ts:19](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L19) | Unresolved collection entry |
| 115 | `NEST-MOD-005` | [src/modules/shared/shared.module.ts:20](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L20) | Unresolved collection entry |
| 116 | `NEST-MOD-005` | [src/modules/shared/shared.module.ts:22](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/shared.module.ts#L22) | Unresolved collection entry |
| 117 | `NEST-MOD-005` | [src/modules/trading-tables/trading-tables.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/trading-tables/trading-tables.module.ts#L14) | Unresolved collection entry |
| 118 | `NEST-MOD-005` | [src/modules/trading-tables/trading-tables.module.ts:15](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/trading-tables/trading-tables.module.ts#L15) | Unresolved collection entry |
| 119 | `NEST-MOD-005` | [src/modules/treasure-tables/treasure-tables.module.ts:14](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/treasure-tables/treasure-tables.module.ts#L14) | Unresolved collection entry |
| 120 | `NEST-MOD-005` | [src/modules/treasure-tables/treasure-tables.module.ts:15](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/treasure-tables/treasure-tables.module.ts#L15) | Unresolved collection entry |
| 121 | `NEST-MONGOOSE-002` | [src/modules/items/infrastructure/db/mongo.item.repository.ts:16](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/infrastructure/db/mongo.item.repository.ts#L16) | Unresolved token in InjectModel |
| 122 | `NEST-MONGOOSE-002` | [src/modules/materials/infrastructure/db/mongo.material.repository.ts:12](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/materials/infrastructure/db/mongo.material.repository.ts#L12) | Unresolved token in InjectModel |
| 123 | `NEST-MONGOOSE-002` | [src/modules/trading-tables/infrastructure/db/mongo.trading-tables.repository.ts:13](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/trading-tables/infrastructure/db/mongo.trading-tables.repository.ts#L13) | Unresolved token in InjectModel |
| 124 | `NEST-MONGOOSE-002` | [src/modules/treasure-tables/infrastructure/db/mongo.treasure-tables.repository.ts:22](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/treasure-tables/infrastructure/db/mongo.treasure-tables.repository.ts#L22) | Unresolved token in InjectModel |
| 125 | `NEST-MONGOOSE-005` | [src/modules/items/infrastructure/db/mongo.item.repository.ts:16](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/items/infrastructure/db/mongo.item.repository.ts#L16) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 126 | `NEST-MONGOOSE-005` | [src/modules/materials/infrastructure/db/mongo.material.repository.ts:12](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/materials/infrastructure/db/mongo.material.repository.ts#L12) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 127 | `NEST-MONGOOSE-005` | [src/modules/trading-tables/infrastructure/db/mongo.trading-tables.repository.ts:13](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/trading-tables/infrastructure/db/mongo.trading-tables.repository.ts#L13) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 128 | `NEST-MONGOOSE-005` | [src/modules/treasure-tables/infrastructure/db/mongo.treasure-tables.repository.ts:22](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/treasure-tables/infrastructure/db/mongo.treasure-tables.repository.ts#L22) | Unresolved argument of @nestjs/mongoose#InjectModel |
| 129 | `NEST-PASSPORT-001` | [src/modules/shared/infrastructure/security/jwt.strategy.ts:19](https://github.com/labcabrera/rmu-api-items/blob/21db4c04ed70d4fdb9901531976a7d9573fa7af6/src/modules/shared/infrastructure/security/jwt.strategy.ts#L19) | Unresolved argument of @nestjs/passport#PassportStrategy |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.1 | 0 | 493 | 0 | 0 |
| `@nestjs/core` | 12.3.2 | 0 | 230 | 105 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 29 |
| `@nestjs/cqrs` | 12.1.2 | 0 | 12 | 12 | 0 |
| `@nestjs/mongoose` | 12.0.0 | 0 | 9 | 8 | 0 |
| `@nestjs/swagger` | 12.1.0 | 0 | 9 | 0 | 1 |
| `vitest` | 5.1.0 | 0 | 6 | 0 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 2 | 1 | 0 |
| `@nestjs/throttler` | 6.7.1 | 0 | 3 | 0 | 0 |
| `mongoose` | 9.13.2 | 0 | 3 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 2 | 0 |
| `@nestjs/testing` | 12.3.2 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.11 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 1 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 1 | 0 | 0 |
| `@nestjs/microservices` | 12.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **772** | **129** | **30** |

<details>
<summary>Results by rule (70 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 2 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 2 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 2 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 2 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 2 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 2 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 2 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 2 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 2 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 2 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 2 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 2 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 2 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 2 |
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 1 | 0 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 12 | 0 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 6 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 6 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 8 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 2 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 2 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 39 | 18 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 52 | 5 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 5 | 0 | 0 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 2 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 15 | 15 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 15 | 15 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 15 | 15 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 15 | 15 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 15 | 15 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 27 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 6 | 0 | 0 |
| [`NEST-MONGOOSE-001`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87) | 0 | 4 | 0 | 0 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 0 | 4 | 0 |
| [`NEST-MONGOOSE-004`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111) | 0 | 1 | 0 | 0 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 0 | 4 | 0 |
| [`NEST-MONGOOSE-006`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/factories/definitions.factory.ts#L18-L23) | 0 | 4 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-002`](https://github.com/nestjs/swagger/blob/37db774e171896d77b61c85e3c8218648a5e835d/lib/document-builder.ts#L153-L171) | 0 | 4 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-004`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L153-L171) | 0 | 4 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 8 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 2 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 132 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 210 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 132 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 18 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 4 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@nestjs/microservices` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 49 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@opentelemetry/api`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-express`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-kafkajs`, `@opentelemetry/instrumentation-mongodb`, `@opentelemetry/instrumentation-mongoose`, `@opentelemetry/instrumentation-runtime-node`, `@opentelemetry/instrumentation-undici`, `@opentelemetry/sdk-node`, `@rsql/parser`, `@semantic-release/changelog`, `@semantic-release/git`, `@stoplight/spectral-cli`, `@swc/cli`, `@swc/core`, `@types/express`, `@types/node`, `@types/passport-jwt`, `@types/supertest`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `husky`, `import-in-the-middle`, `joi`, `jwks-rsa`, `kafkajs`, `mongodb-memory-server`, `passport-jwt`, `prettier`, `reflect-metadata`, `semantic-release`, `semver`, `swagger-ui-express`, `typescript`, `typescript-eslint`, `unplugin-swc`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/labcabrera/rmu-api-items.git
cd rmu-api-items
git checkout 21db4c04ed70d4fdb9901531976a7d9573fa7af6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
