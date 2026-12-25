# FelixB69/nocio-api

The scan reported no problems. 72 of the 287 checks stayed open.

| | |
|---|---|
| Project | [FelixB69/nocio-api](https://github.com/FelixB69/nocio-api), "Nocio backend: wedding planning board (NestJS, DDD, CQRS)" |
| Commit | [`7d71cc3`](https://github.com/FelixB69/nocio-api/tree/7d71cc36a29081ef7706b0ea260cbccd77ba3205) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 150 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 287 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 213 | The code follows the rule |
| Open | 72 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **287** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [FelixB69__nocio-api.csv](FelixB69__nocio-api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 40 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 18 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 14 | Another function builds it. |
| **Total** | **72** | |

<details>
<summary>All 72 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [src/contexts/user/infrastructure/auth.ts:8](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/user/infrastructure/auth.ts#L8) | Cannot verify better-auth#betterAuth secret |
| 2 | `NEST-CQRS-004` | [src/contexts/board/category/presentation/controllers/categories.controller.ts:61](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/category/presentation/controllers/categories.controller.ts#L61) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 3 | `NEST-CQRS-004` | [src/contexts/board/category/presentation/controllers/categories.controller.ts:78](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/category/presentation/controllers/categories.controller.ts#L78) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 4 | `NEST-CQRS-004` | [src/contexts/board/category/presentation/controllers/categories.controller.ts:92](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/category/presentation/controllers/categories.controller.ts#L92) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 5 | `NEST-CQRS-004` | [src/contexts/board/ticket/presentation/controllers/tickets.controller.ts:40](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/ticket/presentation/controllers/tickets.controller.ts#L40) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 6 | `NEST-CQRS-004` | [src/contexts/board/ticket/presentation/controllers/tickets.controller.ts:61](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/ticket/presentation/controllers/tickets.controller.ts#L61) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 7 | `NEST-CQRS-004` | [src/contexts/board/ticket/presentation/controllers/tickets.controller.ts:76](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/ticket/presentation/controllers/tickets.controller.ts#L76) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 8 | `NEST-CQRS-004` | [src/contexts/board/ticket/presentation/controllers/tickets.controller.ts:87](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/ticket/presentation/controllers/tickets.controller.ts#L87) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 9 | `NEST-CQRS-004` | [src/contexts/wedding/presentation/controllers/wedding.controller.ts:47](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/wedding/presentation/controllers/wedding.controller.ts#L47) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 10 | `NEST-CQRS-004` | [src/contexts/wedding/presentation/controllers/wedding.controller.ts:62](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/wedding/presentation/controllers/wedding.controller.ts#L62) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 11 | `NEST-CQRS-005` | [src/contexts/board/category/presentation/controllers/categories.controller.ts:49](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/category/presentation/controllers/categories.controller.ts#L49) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 12 | `NEST-CQRS-005` | [src/contexts/board/ticket/presentation/controllers/board.controller.ts:19](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/ticket/presentation/controllers/board.controller.ts#L19) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 13 | `NEST-CQRS-005` | [src/contexts/wedding/presentation/controllers/wedding.controller.ts:38](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/wedding/presentation/controllers/wedding.controller.ts#L38) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 14 | `NEST-DI-006` | [src/contexts/board/category/infrastructure/repositories/categories-read-typeorm.repository.ts:13](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/category/infrastructure/repositories/categories-read-typeorm.repository.ts#L13) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/contexts/board/category/infrastructure/repositories/categories-typeorm.repository.ts:16](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/category/infrastructure/repositories/categories-typeorm.repository.ts#L16) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/contexts/board/category/presentation/controllers/categories.controller.ts:41](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/category/presentation/controllers/categories.controller.ts#L41) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/contexts/board/category/presentation/controllers/categories.controller.ts:42](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/category/presentation/controllers/categories.controller.ts#L42) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/contexts/board/ticket/infrastructure/repositories/board-read-typeorm.repository.ts:21](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/ticket/infrastructure/repositories/board-read-typeorm.repository.ts#L21) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/contexts/board/ticket/infrastructure/repositories/tickets-typeorm.repository.ts:14](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/ticket/infrastructure/repositories/tickets-typeorm.repository.ts#L14) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/contexts/board/ticket/presentation/controllers/board.controller.ts:13](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/ticket/presentation/controllers/board.controller.ts#L13) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/contexts/board/ticket/presentation/controllers/tickets.controller.ts:28](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/ticket/presentation/controllers/tickets.controller.ts#L28) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/contexts/user/user.module.ts:22](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/user/user.module.ts#L22) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [src/contexts/wedding/infrastructure/repositories/weddings-typeorm.repository.ts:15](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/wedding/infrastructure/repositories/weddings-typeorm.repository.ts#L15) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [src/contexts/wedding/infrastructure/repositories/weddings-typeorm.repository.ts:16](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/wedding/infrastructure/repositories/weddings-typeorm.repository.ts#L16) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/contexts/wedding/presentation/controllers/wedding.controller.ts:29](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/wedding/presentation/controllers/wedding.controller.ts#L29) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/contexts/wedding/presentation/controllers/wedding.controller.ts:30](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/wedding/presentation/controllers/wedding.controller.ts#L30) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/shared/infrastructure/domain-event-publisher-event-bus.ts:8](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/shared/infrastructure/domain-event-publisher-event-bus.ts#L8) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/shared/infrastructure/wedding-transaction-typeorm.ts:9](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/shared/infrastructure/wedding-transaction-typeorm.ts#L9) | Unsupported or implicit key |
| 29 | `NEST-DI-009` | [src/contexts/board/category/infrastructure/repositories/categories-read-typeorm.repository.ts:13](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/category/infrastructure/repositories/categories-read-typeorm.repository.ts#L13) | Unsupported or implicit key |
| 30 | `NEST-DI-009` | [src/contexts/board/category/infrastructure/repositories/categories-typeorm.repository.ts:16](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/category/infrastructure/repositories/categories-typeorm.repository.ts#L16) | Unsupported or implicit key |
| 31 | `NEST-DI-009` | [src/contexts/board/ticket/infrastructure/repositories/board-read-typeorm.repository.ts:21](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/ticket/infrastructure/repositories/board-read-typeorm.repository.ts#L21) | Unsupported or implicit key |
| 32 | `NEST-DI-009` | [src/contexts/board/ticket/infrastructure/repositories/tickets-typeorm.repository.ts:14](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/ticket/infrastructure/repositories/tickets-typeorm.repository.ts#L14) | Unsupported or implicit key |
| 33 | `NEST-DI-009` | [src/contexts/wedding/infrastructure/repositories/weddings-typeorm.repository.ts:15](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/wedding/infrastructure/repositories/weddings-typeorm.repository.ts#L15) | Unsupported or implicit key |
| 34 | `NEST-DI-009` | [src/contexts/wedding/infrastructure/repositories/weddings-typeorm.repository.ts:16](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/wedding/infrastructure/repositories/weddings-typeorm.repository.ts#L16) | Unsupported or implicit key |
| 35 | `NEST-DI-009` | [src/shared/infrastructure/domain-event-publisher-event-bus.ts:8](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/shared/infrastructure/domain-event-publisher-event-bus.ts#L8) | Unsupported or implicit key |
| 36 | `NEST-DI-009` | [src/shared/infrastructure/wedding-transaction-typeorm.ts:9](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/shared/infrastructure/wedding-transaction-typeorm.ts#L9) | Unsupported or implicit key |
| 37 | `NEST-MOD-001` | [src/contexts/board/category/category.module.ts:15](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/category/category.module.ts#L15) | Unresolved import marker |
| 38 | `NEST-MOD-001` | [src/contexts/board/ticket/ticket.module.ts:19](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/ticket/ticket.module.ts#L19) | Unresolved import marker |
| 39 | `NEST-MOD-001` | [src/contexts/user/user.module.ts:10](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/user/user.module.ts#L10) | Unresolved import marker |
| 40 | `NEST-MOD-001` | [src/contexts/wedding/wedding.module.ts:13](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/wedding/wedding.module.ts#L13) | Unresolved import marker |
| 41 | `NEST-MOD-001` | [src/database/database.module.ts:13](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/database/database.module.ts#L13) | Unresolved import marker |
| 42 | `NEST-MOD-001` | [src/shared/shared.module.ts:10](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/shared/shared.module.ts#L10) | Unresolved import marker |
| 43 | `NEST-MOD-002` | [src/contexts/board/category/category.module.ts:15](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/category/category.module.ts#L15) | Unresolved import marker |
| 44 | `NEST-MOD-002` | [src/contexts/board/ticket/ticket.module.ts:19](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/ticket/ticket.module.ts#L19) | Unresolved import marker |
| 45 | `NEST-MOD-002` | [src/contexts/user/user.module.ts:10](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/user/user.module.ts#L10) | Unresolved import marker |
| 46 | `NEST-MOD-002` | [src/contexts/wedding/wedding.module.ts:13](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/wedding/wedding.module.ts#L13) | Unresolved import marker |
| 47 | `NEST-MOD-002` | [src/database/database.module.ts:13](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/database/database.module.ts#L13) | Unresolved import marker |
| 48 | `NEST-MOD-002` | [src/shared/shared.module.ts:10](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/shared/shared.module.ts#L10) | Unresolved import marker |
| 49 | `NEST-MOD-003` | [src/contexts/board/category/category.module.ts:15](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/category/category.module.ts#L15) | Unresolved import marker |
| 50 | `NEST-MOD-003` | [src/contexts/board/ticket/ticket.module.ts:19](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/ticket/ticket.module.ts#L19) | Unresolved import marker |
| 51 | `NEST-MOD-003` | [src/contexts/user/user.module.ts:10](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/user/user.module.ts#L10) | Unresolved import marker |
| 52 | `NEST-MOD-003` | [src/contexts/wedding/wedding.module.ts:13](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/wedding/wedding.module.ts#L13) | Unresolved import marker |
| 53 | `NEST-MOD-003` | [src/database/database.module.ts:13](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/database/database.module.ts#L13) | Unresolved import marker |
| 54 | `NEST-MOD-003` | [src/shared/shared.module.ts:10](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/shared/shared.module.ts#L10) | Unresolved import marker |
| 55 | `NEST-MOD-004` | [src/contexts/board/category/category.module.ts:15](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/category/category.module.ts#L15) | Unresolved collection entry |
| 56 | `NEST-MOD-004` | [src/contexts/board/ticket/ticket.module.ts:19](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/ticket/ticket.module.ts#L19) | Unresolved collection entry |
| 57 | `NEST-MOD-004` | [src/contexts/user/user.module.ts:10](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/user/user.module.ts#L10) | Unresolved collection entry |
| 58 | `NEST-MOD-004` | [src/contexts/wedding/wedding.module.ts:13](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/wedding/wedding.module.ts#L13) | Unresolved collection entry |
| 59 | `NEST-MOD-004` | [src/database/database.module.ts:13](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/database/database.module.ts#L13) | Unresolved collection entry |
| 60 | `NEST-MOD-004` | [src/shared/shared.module.ts:10](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/shared/shared.module.ts#L10) | Unresolved collection entry |
| 61 | `NEST-MOD-005` | [src/contexts/board/category/category.module.ts:15](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/category/category.module.ts#L15) | Unresolved collection entry |
| 62 | `NEST-MOD-005` | [src/contexts/board/ticket/ticket.module.ts:19](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/ticket/ticket.module.ts#L19) | Unresolved collection entry |
| 63 | `NEST-MOD-005` | [src/contexts/user/user.module.ts:10](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/user/user.module.ts#L10) | Unresolved collection entry |
| 64 | `NEST-MOD-005` | [src/contexts/wedding/wedding.module.ts:13](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/wedding/wedding.module.ts#L13) | Unresolved collection entry |
| 65 | `NEST-MOD-005` | [src/database/database.module.ts:13](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/database/database.module.ts#L13) | Unresolved collection entry |
| 66 | `NEST-MOD-005` | [src/shared/shared.module.ts:10](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/shared/shared.module.ts#L10) | Unresolved collection entry |
| 67 | `NEST-MOD-008` | [src/shared/shared.module.ts:15](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/shared/shared.module.ts#L15) | Unresolved collection entry |
| 68 | `NEST-MOD-009` | [src/shared/shared.module.ts:15](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/shared/shared.module.ts#L15) | Unresolved local export token |
| 69 | `TYPEORM-009` | [src/contexts/board/category/infrastructure/repositories/categories-typeorm.repository.ts:45](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/category/infrastructure/repositories/categories-typeorm.repository.ts#L45) | Unresolved argument of typeorm#Repository |
| 70 | `TYPEORM-009` | [src/contexts/board/ticket/infrastructure/repositories/tickets-typeorm.repository.ts:43](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/board/ticket/infrastructure/repositories/tickets-typeorm.repository.ts#L43) | Unresolved argument of typeorm#Repository |
| 71 | `TYPEORM-009` | [src/contexts/wedding/infrastructure/repositories/weddings-typeorm.repository.ts:34](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/contexts/wedding/infrastructure/repositories/weddings-typeorm.repository.ts#L34) | Unresolved argument of typeorm#Repository |
| 72 | `TYPEORM-011` | [src/shared/infrastructure/wedding-transaction-typeorm.ts:14](https://github.com/FelixB69/nocio-api/blob/7d71cc36a29081ef7706b0ea260cbccd77ba3205/src/shared/infrastructure/wedding-transaction-typeorm.ts#L14) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.7.4 | 0 | 159 | 55 | 0 |
| `@nestjs/cqrs` | 12.1.3 | 0 | 12 | 12 | 0 |
| `vitest` | 5.1.2 | 0 | 18 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 14 | 0 | 0 |
| `typeorm` | 1.1.4 | 0 | 2 | 4 | 0 |
| `better-auth` | 1.7.31 | 0 | 1 | 1 | 1 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 0 | 1 |
| `supertest` | 7.3.2 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.7.4 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **213** | **72** | **2** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 12 | 0 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 9 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 3 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 5 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 31 | 15 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 38 | 8 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 9 | 6 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 9 | 6 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 9 | 6 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 9 | 6 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 9 | 6 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 21 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 4 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 8 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 6 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 6 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 3 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 1 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 17 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@swc-node/register`, `@swc/core`, `@thallesp/nestjs-better-auth`, `@types/express`, `@types/node`, `@types/pg`, `@types/supertest`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `prettier`, `reflect-metadata`, `typeorm-transactional`, `typescript`, `typescript-eslint`, `unplugin-swc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/FelixB69/nocio-api.git
cd nocio-api
git checkout 7d71cc36a29081ef7706b0ea260cbccd77ba3205
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
