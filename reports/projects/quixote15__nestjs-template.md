# quixote15/nestjs-template

The scan reported no problems. 95 of the 357 checks stayed open.

| | |
|---|---|
| Project | [quixote15/nestjs-template](https://github.com/quixote15/nestjs-template) |
| Commit | [`33bbd99`](https://github.com/quixote15/nestjs-template/tree/33bbd990a701c2fa8d31abc954a6a941c455d15d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 54 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 357 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 231 | The code follows the rule |
| Open | 95 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 31 | The rule does not concern this place or the installed version |
| **Total** | **357** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [quixote15__nestjs-template.csv](quixote15__nestjs-template.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 35 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 28 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 16 | Another function builds it. |
| A configuration value cannot be read | 16 | For example, a function builds the configuration. |
| **Total** | **95** | |

<details>
<summary>All 95 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [src/app.controller.ts:6](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.controller.ts#L6) | Unresolved registration path declaration:src/app.service.ts#AppService |
| 2 | `NEST-DI-006` | [src/auth/auth.service.ts:29](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/auth/auth.service.ts#L29) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [src/auth/auth.service.ts:30](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/auth/auth.service.ts#L30) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/auth/jwt-auth.guard.ts:19](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/auth/jwt-auth.guard.ts#L19) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/fulfilment/fulfilment-cancellation.consumer.ts:10](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/fulfilment/fulfilment-cancellation.consumer.ts#L10) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/fulfilment/fulfilment.controller.ts:7](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/fulfilment/fulfilment.controller.ts#L7) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/health/database.health.ts:11](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/health/database.health.ts#L11) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/health/database.health.ts:12](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/health/database.health.ts#L12) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/health/health.controller.ts:10](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/health/health.controller.ts#L10) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/health/kafka.health.ts:10](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/health/kafka.health.ts#L10) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/health/kafka.health.ts:11](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/health/kafka.health.ts#L11) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/health/kafka.health.ts:12](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/health/kafka.health.ts#L12) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/health/outbox.health.ts:11](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/health/outbox.health.ts#L11) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/health/outbox.health.ts:12](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/health/outbox.health.ts#L12) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/infra/database/drizzle-outbox.store.ts:31](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/infra/database/drizzle-outbox.store.ts#L31) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/infra/database/drizzle-outbox.store.ts:32](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/infra/database/drizzle-outbox.store.ts#L32) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/infra/database/unit-of-work.ts:10](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/infra/database/unit-of-work.ts#L10) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/infra/database/unit-of-work.ts:10](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/infra/database/unit-of-work.ts#L10) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/infra/database/unit-of-work.ts:11](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/infra/database/unit-of-work.ts#L11) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/infra/database/unit-of-work.ts:11](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/infra/database/unit-of-work.ts#L11) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/inventory/stock-reservation.consumer.ts:22](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/inventory/stock-reservation.consumer.ts#L22) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/inventory/stock-reservation.consumer.ts:23](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/inventory/stock-reservation.consumer.ts#L23) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [src/notifications/order-emails.consumer.ts:11](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/notifications/order-emails.consumer.ts#L11) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [src/orders/orders.service.ts:16](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/orders/orders.service.ts#L16) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/orders/orders.service.ts:17](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/orders/orders.service.ts#L17) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/outbox-admin/admin.guard.ts:10](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/outbox-admin/admin.guard.ts#L10) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/outbox-admin/outbox-admin.controller.ts:10](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/outbox-admin/outbox-admin.controller.ts#L10) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/outbox-admin/outbox-metrics.service.ts:11](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/outbox-admin/outbox-metrics.service.ts#L11) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/outbox-admin/outbox-metrics.service.ts:12](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/outbox-admin/outbox-metrics.service.ts#L12) | Unsupported or implicit key |
| 30 | `NEST-DI-009` | [src/auth/auth.service.ts:29](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/auth/auth.service.ts#L29) | Unsupported or implicit key |
| 31 | `NEST-DI-009` | [src/health/database.health.ts:11](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/health/database.health.ts#L11) | Unsupported or implicit key |
| 32 | `NEST-DI-009` | [src/infra/database/drizzle-outbox.store.ts:31](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/infra/database/drizzle-outbox.store.ts#L31) | Unsupported or implicit key |
| 33 | `NEST-DI-009` | [src/infra/database/unit-of-work.ts:10](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/infra/database/unit-of-work.ts#L10) | Unsupported or implicit key |
| 34 | `NEST-DI-009` | [src/infra/database/unit-of-work.ts:10](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/infra/database/unit-of-work.ts#L10) | Unsupported or implicit key |
| 35 | `NEST-GLOBAL-001` | [src/app.module.ts:75](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L75) | Unresolved shared token |
| 36 | `NEST-GLOBAL-002` | [src/app.module.ts:75](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L75) | Unresolved shared token |
| 37 | `NEST-GLOBAL-003` | [src/app.module.ts:75](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L75) | Unresolved shared token |
| 38 | `NEST-HEALTH-006` | [src/health/outbox.health.ts:27](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/health/outbox.health.ts#L27) | Cannot verify @nestjs/terminus#HealthIndicatorService.check status |
| 39 | `NEST-JWT-001` | [src/auth/auth.service.ts:72](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/auth/auth.service.ts#L72) | Unresolved payload or options |
| 40 | `NEST-MOD-001` | [src/app.module.ts:23](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L23) | Unresolved import marker |
| 41 | `NEST-MOD-001` | [src/app.module.ts:25](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L25) | Unresolved import marker |
| 42 | `NEST-MOD-001` | [src/app.module.ts:30](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L30) | Unresolved import marker |
| 43 | `NEST-MOD-001` | [src/app.module.ts:33](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L33) | Unresolved import marker |
| 44 | `NEST-MOD-001` | [src/app.module.ts:51](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L51) | Unresolved import marker |
| 45 | `NEST-MOD-001` | [src/auth/auth.module.ts:10](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/auth/auth.module.ts#L10) | Unresolved import marker |
| 46 | `NEST-MOD-001` | [src/health/health.module.ts:11](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/health/health.module.ts#L11) | Unresolved import marker |
| 47 | `NEST-MOD-002` | [src/app.module.ts:23](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L23) | Unresolved import marker |
| 48 | `NEST-MOD-002` | [src/app.module.ts:25](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L25) | Unresolved import marker |
| 49 | `NEST-MOD-002` | [src/app.module.ts:30](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L30) | Unresolved import marker |
| 50 | `NEST-MOD-002` | [src/app.module.ts:33](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L33) | Unresolved import marker |
| 51 | `NEST-MOD-002` | [src/app.module.ts:51](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L51) | Unresolved import marker |
| 52 | `NEST-MOD-002` | [src/auth/auth.module.ts:10](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/auth/auth.module.ts#L10) | Unresolved import marker |
| 53 | `NEST-MOD-002` | [src/health/health.module.ts:11](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/health/health.module.ts#L11) | Unresolved import marker |
| 54 | `NEST-MOD-003` | [src/app.module.ts:23](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L23) | Unresolved import marker |
| 55 | `NEST-MOD-003` | [src/app.module.ts:25](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L25) | Unresolved import marker |
| 56 | `NEST-MOD-003` | [src/app.module.ts:30](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L30) | Unresolved import marker |
| 57 | `NEST-MOD-003` | [src/app.module.ts:33](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L33) | Unresolved import marker |
| 58 | `NEST-MOD-003` | [src/app.module.ts:51](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L51) | Unresolved import marker |
| 59 | `NEST-MOD-003` | [src/auth/auth.module.ts:10](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/auth/auth.module.ts#L10) | Unresolved import marker |
| 60 | `NEST-MOD-003` | [src/health/health.module.ts:11](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/health/health.module.ts#L11) | Unresolved import marker |
| 61 | `NEST-MOD-004` | [src/app.module.ts:23](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L23) | Unresolved collection entry |
| 62 | `NEST-MOD-004` | [src/app.module.ts:25](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L25) | Unresolved collection entry |
| 63 | `NEST-MOD-004` | [src/app.module.ts:30](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L30) | Unresolved collection entry |
| 64 | `NEST-MOD-004` | [src/app.module.ts:33](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L33) | Unresolved collection entry |
| 65 | `NEST-MOD-004` | [src/app.module.ts:51](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L51) | Unresolved collection entry |
| 66 | `NEST-MOD-004` | [src/auth/auth.module.ts:10](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/auth/auth.module.ts#L10) | Unresolved collection entry |
| 67 | `NEST-MOD-004` | [src/health/health.module.ts:11](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/health/health.module.ts#L11) | Unresolved collection entry |
| 68 | `NEST-MOD-005` | [src/app.module.ts:23](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L23) | Unresolved collection entry |
| 69 | `NEST-MOD-005` | [src/app.module.ts:25](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L25) | Unresolved collection entry |
| 70 | `NEST-MOD-005` | [src/app.module.ts:30](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L30) | Unresolved collection entry |
| 71 | `NEST-MOD-005` | [src/app.module.ts:33](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L33) | Unresolved collection entry |
| 72 | `NEST-MOD-005` | [src/app.module.ts:51](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L51) | Unresolved collection entry |
| 73 | `NEST-MOD-005` | [src/auth/auth.module.ts:10](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/auth/auth.module.ts#L10) | Unresolved collection entry |
| 74 | `NEST-MOD-005` | [src/health/health.module.ts:11](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/health/health.module.ts#L11) | Unresolved collection entry |
| 75 | `NEST-MOD-008` | [src/auth/auth.module.ts:27](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/auth/auth.module.ts#L27) | Unresolved collection entry |
| 76 | `NEST-MOD-009` | [src/auth/auth.module.ts:27](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/auth/auth.module.ts#L27) | Unresolved local export token |
| 77 | `NEST-PRV-001` | [src/app.module.ts:75](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.module.ts#L75) | Unresolved registration token |
| 78 | `NEST-RESP-001` | [src/app.controller.ts:8](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.controller.ts#L8) | Unresolved application route settings |
| 79 | `NEST-RESP-001` | [src/auth/auth.controller.ts:18](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/auth/auth.controller.ts#L18) | Unresolved application route settings |
| 80 | `NEST-RESP-001` | [src/fulfilment/fulfilment.controller.ts:9](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/fulfilment/fulfilment.controller.ts#L9) | Unresolved application route settings |
| 81 | `NEST-RESP-001` | [src/orders/orders.controller.ts:9](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/orders/orders.controller.ts#L9) | Unresolved application route settings |
| 82 | `NEST-RESP-002` | [src/app.controller.ts:8](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.controller.ts#L8) | Unresolved application route settings |
| 83 | `NEST-RESP-002` | [src/auth/auth.controller.ts:18](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/auth/auth.controller.ts#L18) | Unresolved application route settings |
| 84 | `NEST-RESP-002` | [src/fulfilment/fulfilment.controller.ts:9](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/fulfilment/fulfilment.controller.ts#L9) | Unresolved application route settings |
| 85 | `NEST-RESP-002` | [src/orders/orders.controller.ts:9](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/orders/orders.controller.ts#L9) | Unresolved application route settings |
| 86 | `NEST-ROUTE-001` | [src/app.controller.ts:8](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.controller.ts#L8) | Unresolved application route settings |
| 87 | `NEST-ROUTE-001` | [src/auth/auth.controller.ts:18](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/auth/auth.controller.ts#L18) | Unresolved application route settings |
| 88 | `NEST-ROUTE-001` | [src/fulfilment/fulfilment.controller.ts:9](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/fulfilment/fulfilment.controller.ts#L9) | Unresolved application route settings |
| 89 | `NEST-ROUTE-001` | [src/orders/orders.controller.ts:9](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/orders/orders.controller.ts#L9) | Unresolved application route settings |
| 90 | `NEST-ROUTE-002` | [src/app.controller.ts:8](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.controller.ts#L8) | Unresolved application route settings |
| 91 | `NEST-ROUTE-002` | [src/auth/auth.controller.ts:18](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/auth/auth.controller.ts#L18) | Unresolved application route settings |
| 92 | `NEST-ROUTE-002` | [src/fulfilment/fulfilment.controller.ts:9](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/fulfilment/fulfilment.controller.ts#L9) | Unresolved application route settings |
| 93 | `NEST-ROUTE-002` | [src/orders/orders.controller.ts:9](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/orders/orders.controller.ts#L9) | Unresolved application route settings |
| 94 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 95 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/quixote15/nestjs-template/blob/33bbd990a701c2fa8d31abc954a6a941c455d15d/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.1.0 | 0 | 125 | 91 | 0 |
| `supertest` | 7.3.0 | 0 | 95 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 16 |
| `drizzle-orm` | 1.0.0-rc.4 | 0 | 0 | 0 | 13 |
| `@nestjs/testing` | 12.1.0 | 0 | 5 | 2 | 0 |
| `@nestjs/jwt` | 12.0.2 | 0 | 2 | 1 | 2 |
| `@nestjs/config` | 12.0.1 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 12.0.7 | 0 | 1 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 1 | 0 |
| `@nestjs/microservices` | 12.1.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **231** | **95** | **31** |

<details>
<summary>Results by rule (43 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 6 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 5 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 9 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 11 | 29 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 35 | 5 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 2 | 0 | 0 |
| [`NEST-HEALTH-006`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-indicator-session.ts#L32-L40) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 8 | 7 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 8 | 7 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 8 | 7 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 8 | 7 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 8 | 7 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 16 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 9 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 2 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 1 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 4 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 4 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 4 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 4 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 5 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 6 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 51 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 19 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 19 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 4 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 12 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.4 (rules cover 0.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/microservices`, `pg`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@electric-sql/pglite`, `@nestjs/common`, `@nestjs/drizzle`, `@nestjs/mau`, `@nestjs/observe`, `@nestjs/outbox`, `@nestjs/platform-express`, `@nestjs/schematics`, `@nestjs/workflows`, `@types/express`, `@types/node`, `@types/pg`, `@types/supertest`, `@vitest/coverage-v8`, `drizzle-kit`, `eslint`, `kafkajs`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `source-map-support`, `tsarch`, `tsx`, `typescript`, `typescript-eslint`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/quixote15/nestjs-template.git
cd nestjs-template
git checkout 33bbd990a701c2fa8d31abc954a6a941c455d15d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
