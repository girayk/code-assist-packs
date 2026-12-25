# iamabhi1906/shipment-service

The scan reported no problems. 66 of the 181 checks stayed open.

| | |
|---|---|
| Project | [iamabhi1906/shipment-service](https://github.com/iamabhi1906/shipment-service) |
| Commit | [`4dd3bf1`](https://github.com/iamabhi1906/shipment-service/tree/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 97 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 181 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 111 | The code follows the rule |
| Open | 66 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **181** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [iamabhi1906__shipment-service.csv](iamabhi1906__shipment-service.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 29 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 21 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 16 | Another function builds it. |
| **Total** | **66** | |

<details>
<summary>All 66 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CQRS-004` | [src/notifications/features/process-inbox-event/process-inbox-event.handler.ts:53](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/notifications/features/process-inbox-event/process-inbox-event.handler.ts#L53) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 2 | `NEST-CQRS-004` | [src/notifications/features/send-notification/send-notification.controller.ts:12](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/notifications/features/send-notification/send-notification.controller.ts#L12) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 3 | `NEST-CQRS-004` | [src/notifications/notifications.service.ts:16](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/notifications/notifications.service.ts#L16) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 4 | `NEST-CQRS-004` | [src/shipment/features/arrive-at-stop/arrive-at-stop.controller.ts:13](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/features/arrive-at-stop/arrive-at-stop.controller.ts#L13) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 5 | `NEST-CQRS-004` | [src/shipment/features/create-shipment/create-shipment.controller.ts:12](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/features/create-shipment/create-shipment.controller.ts#L12) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 6 | `NEST-CQRS-004` | [src/shipment/features/deliver-at-stop/deliver-at-stop.controller.ts:13](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/features/deliver-at-stop/deliver-at-stop.controller.ts#L13) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 7 | `NEST-CQRS-004` | [src/shipment/features/pickup-at-stop/pickup-at-stop.controller.ts:13](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/features/pickup-at-stop/pickup-at-stop.controller.ts#L13) | Unresolved argument of @nestjs/cqrs#CommandBus |
| 8 | `NEST-CQRS-005` | [src/shipment/features/get-shipment/get-shipment.controller.ts:13](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/features/get-shipment/get-shipment.controller.ts#L13) | Unresolved argument of @nestjs/cqrs#QueryBus |
| 9 | `NEST-DI-006` | [src/common/rabbitmq/rabbitmq.connection.ts:21](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/common/rabbitmq/rabbitmq.connection.ts#L21) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/notifications/infrastructure/email/nodemailer-smtp-sender.ts:16](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/notifications/infrastructure/email/nodemailer-smtp-sender.ts#L16) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/notifications/infrastructure/messaging/rabbitmq/rabbitmq.consumer.ts:21](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/notifications/infrastructure/messaging/rabbitmq/rabbitmq.consumer.ts#L21) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/notifications/infrastructure/persistence/typeorm/inbox-typeorm.repository.ts:10](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/notifications/infrastructure/persistence/typeorm/inbox-typeorm.repository.ts#L10) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/shipment/features/arrive-at-stop/arrive-at-stop.controller.ts:8](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/features/arrive-at-stop/arrive-at-stop.controller.ts#L8) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/shipment/features/create-shipment/create-shipment.controller.ts:8](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/features/create-shipment/create-shipment.controller.ts#L8) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/shipment/features/deliver-at-stop/deliver-at-stop.controller.ts:8](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/features/deliver-at-stop/deliver-at-stop.controller.ts#L8) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/shipment/features/get-shipment/get-shipment.controller.ts:9](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/features/get-shipment/get-shipment.controller.ts#L9) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/shipment/features/pickup-at-stop/pickup-at-stop.controller.ts:8](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/features/pickup-at-stop/pickup-at-stop.controller.ts#L8) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/shipment/infrastructure/messaging/shipment-outbox.cron.ts:14](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/infrastructure/messaging/shipment-outbox.cron.ts#L14) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/shipment/infrastructure/messaging/shipment-outbox.cron.ts:16](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/infrastructure/messaging/shipment-outbox.cron.ts#L16) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/shipment/infrastructure/messaging/shipment-outbox.service.ts:10](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/infrastructure/messaging/shipment-outbox.service.ts#L10) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/shipment/infrastructure/persistence/typeorm/shipment-typeorm.repository.ts:10](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/infrastructure/persistence/typeorm/shipment-typeorm.repository.ts#L10) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/shipment/infrastructure/persistence/typeorm/shipment-typeorm.repository.ts:10](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/infrastructure/persistence/typeorm/shipment-typeorm.repository.ts#L10) | Unsupported or implicit key |
| 23 | `NEST-DI-009` | [src/notifications/infrastructure/persistence/typeorm/inbox-typeorm.repository.ts:10](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/notifications/infrastructure/persistence/typeorm/inbox-typeorm.repository.ts#L10) | Unsupported or implicit key |
| 24 | `NEST-DI-009` | [src/shipment/infrastructure/persistence/typeorm/shipment-typeorm.repository.ts:10](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/infrastructure/persistence/typeorm/shipment-typeorm.repository.ts#L10) | Unsupported or implicit key |
| 25 | `NEST-MOD-001` | [src/app.module.ts:14](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/app.module.ts#L14) | Unresolved import marker |
| 26 | `NEST-MOD-001` | [src/app.module.ts:17](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/app.module.ts#L17) | Unresolved import marker |
| 27 | `NEST-MOD-001` | [src/app.module.ts:18](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/app.module.ts#L18) | Unresolved import marker |
| 28 | `NEST-MOD-001` | [src/common/rabbitmq/rabbitmq.module.ts:7](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/common/rabbitmq/rabbitmq.module.ts#L7) | Unresolved import marker |
| 29 | `NEST-MOD-001` | [src/notifications/notifications.module.ts:11](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/notifications/notifications.module.ts#L11) | Unresolved import marker |
| 30 | `NEST-MOD-001` | [src/shipment/shipment.module.ts:23](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/shipment.module.ts#L23) | Unresolved import marker |
| 31 | `NEST-MOD-001` | [src/shipment/shipment.module.ts:23](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/shipment.module.ts#L23) | Unresolved import marker |
| 32 | `NEST-MOD-002` | [src/app.module.ts:14](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/app.module.ts#L14) | Unresolved import marker |
| 33 | `NEST-MOD-002` | [src/app.module.ts:17](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/app.module.ts#L17) | Unresolved import marker |
| 34 | `NEST-MOD-002` | [src/app.module.ts:18](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/app.module.ts#L18) | Unresolved import marker |
| 35 | `NEST-MOD-002` | [src/common/rabbitmq/rabbitmq.module.ts:7](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/common/rabbitmq/rabbitmq.module.ts#L7) | Unresolved import marker |
| 36 | `NEST-MOD-002` | [src/notifications/notifications.module.ts:11](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/notifications/notifications.module.ts#L11) | Unresolved import marker |
| 37 | `NEST-MOD-002` | [src/shipment/shipment.module.ts:23](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/shipment.module.ts#L23) | Unresolved import marker |
| 38 | `NEST-MOD-002` | [src/shipment/shipment.module.ts:23](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/shipment.module.ts#L23) | Unresolved import marker |
| 39 | `NEST-MOD-003` | [src/app.module.ts:14](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/app.module.ts#L14) | Unresolved import marker |
| 40 | `NEST-MOD-003` | [src/app.module.ts:17](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/app.module.ts#L17) | Unresolved import marker |
| 41 | `NEST-MOD-003` | [src/app.module.ts:18](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/app.module.ts#L18) | Unresolved import marker |
| 42 | `NEST-MOD-003` | [src/common/rabbitmq/rabbitmq.module.ts:7](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/common/rabbitmq/rabbitmq.module.ts#L7) | Unresolved import marker |
| 43 | `NEST-MOD-003` | [src/notifications/notifications.module.ts:11](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/notifications/notifications.module.ts#L11) | Unresolved import marker |
| 44 | `NEST-MOD-003` | [src/shipment/shipment.module.ts:23](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/shipment.module.ts#L23) | Unresolved import marker |
| 45 | `NEST-MOD-003` | [src/shipment/shipment.module.ts:23](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/shipment.module.ts#L23) | Unresolved import marker |
| 46 | `NEST-MOD-004` | [src/app.module.ts:14](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/app.module.ts#L14) | Unresolved collection entry |
| 47 | `NEST-MOD-004` | [src/app.module.ts:17](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/app.module.ts#L17) | Unresolved collection entry |
| 48 | `NEST-MOD-004` | [src/app.module.ts:18](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/app.module.ts#L18) | Unresolved collection entry |
| 49 | `NEST-MOD-004` | [src/common/rabbitmq/rabbitmq.module.ts:7](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/common/rabbitmq/rabbitmq.module.ts#L7) | Unresolved collection entry |
| 50 | `NEST-MOD-004` | [src/notifications/notifications.module.ts:11](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/notifications/notifications.module.ts#L11) | Unresolved collection entry |
| 51 | `NEST-MOD-004` | [src/shipment/shipment.module.ts:23](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/shipment.module.ts#L23) | Unresolved collection entry |
| 52 | `NEST-MOD-004` | [src/shipment/shipment.module.ts:23](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/shipment.module.ts#L23) | Unresolved collection entry |
| 53 | `NEST-MOD-005` | [src/app.module.ts:14](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/app.module.ts#L14) | Unresolved collection entry |
| 54 | `NEST-MOD-005` | [src/app.module.ts:17](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/app.module.ts#L17) | Unresolved collection entry |
| 55 | `NEST-MOD-005` | [src/app.module.ts:18](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/app.module.ts#L18) | Unresolved collection entry |
| 56 | `NEST-MOD-005` | [src/common/rabbitmq/rabbitmq.module.ts:7](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/common/rabbitmq/rabbitmq.module.ts#L7) | Unresolved collection entry |
| 57 | `NEST-MOD-005` | [src/notifications/notifications.module.ts:11](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/notifications/notifications.module.ts#L11) | Unresolved collection entry |
| 58 | `NEST-MOD-005` | [src/shipment/shipment.module.ts:23](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/shipment.module.ts#L23) | Unresolved collection entry |
| 59 | `NEST-MOD-005` | [src/shipment/shipment.module.ts:23](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/shipment.module.ts#L23) | Unresolved collection entry |
| 60 | `NEST-MOD-008` | [src/shipment/shipment.module.ts:45](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/shipment.module.ts#L45) | Unresolved collection entry |
| 61 | `NEST-MOD-009` | [src/shipment/shipment.module.ts:45](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/shipment.module.ts#L45) | Unresolved local export token |
| 62 | `NEST-PIPE-002` | [src/main.ts:18](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/main.ts#L18) | Unproven argument context |
| 63 | `NODEMAILER-009` | [src/notifications/infrastructure/email/nodemailer-smtp-sender.ts:24](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/notifications/infrastructure/email/nodemailer-smtp-sender.ts#L24) | Cannot verify nodemailer#default.createTransport secure |
| 64 | `TYPEORM-007` | [src/notifications/infrastructure/persistence/typeorm/inbox-typeorm.repository.ts:15](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/notifications/infrastructure/persistence/typeorm/inbox-typeorm.repository.ts#L15) | Cannot verify typeorm#Repository where |
| 65 | `TYPEORM-007` | [src/notifications/infrastructure/persistence/typeorm/notification-typeorm.repository.ts:15](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/notifications/infrastructure/persistence/typeorm/notification-typeorm.repository.ts#L15) | Cannot verify typeorm#Repository where |
| 66 | `TYPEORM-007` | [src/shipment/infrastructure/persistence/typeorm/shipment-typeorm.repository.ts:15](https://github.com/iamabhi1906/shipment-service/blob/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3/src/shipment/infrastructure/persistence/typeorm/shipment-typeorm.repository.ts#L15) | Cannot verify typeorm#Repository where |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.0.1 | 0 | 91 | 54 | 0 |
| `@nestjs/cqrs` | 12.0.0 | 0 | 6 | 8 | 0 |
| `@nestjs/typeorm` | 12.0.1 | 0 | 6 | 0 | 1 |
| `nodemailer` | 10.0.10 | 0 | 3 | 1 | 3 |
| `typeorm` | 1.1.1 | 0 | 1 | 3 | 0 |
| `@nestjs/config` | 12.0.0 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 12.0.0 | 0 | 1 | 0 | 0 |
| `@nestjs/schedule` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 12.0.1 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **111** | **66** | **4** |

<details>
<summary>Results by rule (34 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CQRS-003`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/decorators/command-handler.decorator.ts#L24-L28) | 0 | 6 | 0 | 0 |
| [`NEST-CQRS-004`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/command-bus.ts#L180-L190) | 0 | 0 | 7 | 0 |
| [`NEST-CQRS-005`](https://github.com/nestjs/cqrs/blob/9749fb760a231a10950f86d80292d2797c28f5f8/src/query-bus.ts#L174-L184) | 0 | 0 | 1 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 6 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 13 | 14 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 25 | 2 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 4 | 7 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 4 | 7 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 4 | 7 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 4 | 7 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 4 | 7 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 14 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 6 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 4 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 2 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 3 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 2 | 0 | 1 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 3 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/schedule`, `@nestjs/testing`, `pg`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/amqplib`, `@types/express`, `@types/node`, `@types/nodemailer`, `@types/supertest`, `amqplib`, `class-transformer`, `class-validator`, `dotenv`, `reflect-metadata`, `source-map-support`, `tsc-watch`, `tsx`, `typeorm-extension`, `typescript`, `uuidv4`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/iamabhi1906/shipment-service.git
cd shipment-service
git checkout 4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
