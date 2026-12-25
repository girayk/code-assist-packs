# AbdElazizYasser2/Eventify

The scan reported no problems. 102 of the 1,019 checks stayed open.

| | |
|---|---|
| Project | [AbdElazizYasser2/Eventify](https://github.com/AbdElazizYasser2/Eventify) |
| Commit | [`4d35bea`](https://github.com/AbdElazizYasser2/Eventify/tree/4d35bea2e9d18f266305bd3869e69d01ada973bc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 301 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,019 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 890 | The code follows the rule |
| Open | 102 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 27 | The rule does not concern this place or the installed version |
| **Total** | **1,019** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AbdElazizYasser2__Eventify.csv](AbdElazizYasser2__Eventify.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 46 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 28 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 28 | Another function builds it. |
| **Total** | **102** | |

<details>
<summary>All 102 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-002` | [src/main.ts:17](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/main.ts#L17) | Unresolved lookup lifetime |
| 2 | `NEST-DI-003` | [src/main.ts:17](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/main.ts#L17) | Unresolved lookup lifetime |
| 3 | `NEST-DI-006` | [src/common/config/generate-token.service.ts:6](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/common/config/generate-token.service.ts#L6) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/common/guards/gql-auth.guard.ts:21](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/common/guards/gql-auth.guard.ts#L21) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/infrastructure/cache/redis.service.ts:7](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/cache/redis.service.ts#L7) | unavailable value CACHE_MANAGER at src/infrastructure/cache/redis.service.ts:7 |
| 6 | `NEST-DI-006` | [src/infrastructure/mails/mails.service.ts:16](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/mails/mails.service.ts#L16) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/infrastructure/prisma/prisma.service.ts:11](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/prisma/prisma.service.ts#L11) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/infrastructure/queues/send-email.producer.ts:13](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/queues/send-email.producer.ts#L13) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/infrastructure/storage/cloudinary.service.ts:12](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/storage/cloudinary.service.ts#L12) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/modules/admin/services/admin-revenue.service.ts:26](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/admin/services/admin-revenue.service.ts#L26) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/modules/auth/services/auth-token.service.ts:25](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/auth/services/auth-token.service.ts#L25) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/modules/auth/services/password-reset.service.ts:26](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/auth/services/password-reset.service.ts#L26) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/modules/bookings/bookings-expiry.producer.ts:16](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/bookings/bookings-expiry.producer.ts#L16) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/modules/event-lifecycle/event-lifecycle.producer.ts:16](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/event-lifecycle/event-lifecycle.producer.ts#L16) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/modules/notifications/notifications.producer.ts:20](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/notifications/notifications.producer.ts#L20) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/modules/payments/gateway/paymob.gateway.ts:22](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/payments/gateway/paymob.gateway.ts#L22) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/modules/payments/payments-refund.producer.ts:16](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/payments/payments-refund.producer.ts#L16) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/modules/payments/services/payments-webhook.service.ts:29](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/payments/services/payments-webhook.service.ts#L29) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/modules/users/services/users-security.service.ts:43](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/users/services/users-security.service.ts#L43) | Unsupported or implicit key |
| 20 | `NEST-DI-009` | [src/infrastructure/cache/redis.service.ts:7](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/cache/redis.service.ts#L7) | unavailable value CACHE_MANAGER at src/infrastructure/cache/redis.service.ts:7 |
| 21 | `NEST-DI-009` | [src/infrastructure/queues/send-email.producer.ts:13](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/queues/send-email.producer.ts#L13) | Unsupported or implicit key |
| 22 | `NEST-DI-009` | [src/modules/bookings/bookings-expiry.producer.ts:16](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/bookings/bookings-expiry.producer.ts#L16) | Unsupported or implicit key |
| 23 | `NEST-DI-009` | [src/modules/event-lifecycle/event-lifecycle.producer.ts:16](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/event-lifecycle/event-lifecycle.producer.ts#L16) | Unsupported or implicit key |
| 24 | `NEST-DI-009` | [src/modules/notifications/notifications.producer.ts:20](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/notifications/notifications.producer.ts#L20) | Unsupported or implicit key |
| 25 | `NEST-DI-009` | [src/modules/payments/gateway/paymob.gateway.ts:22](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/payments/gateway/paymob.gateway.ts#L22) | Unsupported or implicit key |
| 26 | `NEST-DI-009` | [src/modules/payments/payments-refund.producer.ts:16](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/payments/payments-refund.producer.ts#L16) | Unsupported or implicit key |
| 27 | `NEST-GLOBAL-001` | [src/app.module.ts:76](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/app.module.ts#L76) | Unresolved shared registration |
| 28 | `NEST-GLOBAL-002` | [src/app.module.ts:76](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/app.module.ts#L76) | Unresolved shared registration |
| 29 | `NEST-GLOBAL-003` | [src/app.module.ts:76](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/app.module.ts#L76) | Unresolved shared registration |
| 30 | `NEST-GQL-006` | [src/common/graphql/graphql.module.ts:13](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/common/graphql/graphql.module.ts#L13) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRootAsync |
| 31 | `NEST-JWT-001` | [src/common/config/generate-token.service.ts:9](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/common/config/generate-token.service.ts#L9) | Unresolved payload or options |
| 32 | `NEST-MOD-001` | [src/app.module.ts:44](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/app.module.ts#L44) | Unresolved import marker |
| 33 | `NEST-MOD-001` | [src/app.module.ts:48](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/app.module.ts#L48) | Unresolved import marker |
| 34 | `NEST-MOD-001` | [src/common/graphql/graphql.module.ts:13](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/common/graphql/graphql.module.ts#L13) | Unresolved import marker |
| 35 | `NEST-MOD-001` | [src/common/throttler/throttling.module.ts:8](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/common/throttler/throttling.module.ts#L8) | Unresolved import marker |
| 36 | `NEST-MOD-001` | [src/infrastructure/cache/redis.module.ts:9](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/cache/redis.module.ts#L9) | Unresolved import marker |
| 37 | `NEST-MOD-001` | [src/infrastructure/queues/send-email.module.ts:9](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/queues/send-email.module.ts#L9) | Unresolved import marker |
| 38 | `NEST-MOD-001` | [src/infrastructure/storage/cloudinary.module.ts:6](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/storage/cloudinary.module.ts#L6) | Unresolved import marker |
| 39 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:24](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/auth/auth.module.ts#L24) | Unresolved import marker |
| 40 | `NEST-MOD-001` | [src/modules/bookings/bookings.module.ts:26](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/bookings/bookings.module.ts#L26) | Unresolved import marker |
| 41 | `NEST-MOD-001` | [src/modules/event-lifecycle/event-lifecycle.module.ts:13](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/event-lifecycle/event-lifecycle.module.ts#L13) | Unresolved import marker |
| 42 | `NEST-MOD-001` | [src/modules/notifications/notifications.module.ts:21](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/notifications/notifications.module.ts#L21) | Unresolved import marker |
| 43 | `NEST-MOD-001` | [src/modules/payments/payments.module.ts:26](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/payments/payments.module.ts#L26) | Unresolved import marker |
| 44 | `NEST-MOD-002` | [src/app.module.ts:44](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/app.module.ts#L44) | Unresolved import marker |
| 45 | `NEST-MOD-002` | [src/app.module.ts:48](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/app.module.ts#L48) | Unresolved import marker |
| 46 | `NEST-MOD-002` | [src/common/graphql/graphql.module.ts:13](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/common/graphql/graphql.module.ts#L13) | Unresolved import marker |
| 47 | `NEST-MOD-002` | [src/common/throttler/throttling.module.ts:8](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/common/throttler/throttling.module.ts#L8) | Unresolved import marker |
| 48 | `NEST-MOD-002` | [src/infrastructure/cache/redis.module.ts:9](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/cache/redis.module.ts#L9) | Unresolved import marker |
| 49 | `NEST-MOD-002` | [src/infrastructure/queues/send-email.module.ts:9](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/queues/send-email.module.ts#L9) | Unresolved import marker |
| 50 | `NEST-MOD-002` | [src/infrastructure/storage/cloudinary.module.ts:6](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/storage/cloudinary.module.ts#L6) | Unresolved import marker |
| 51 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:24](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/auth/auth.module.ts#L24) | Unresolved import marker |
| 52 | `NEST-MOD-002` | [src/modules/bookings/bookings.module.ts:26](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/bookings/bookings.module.ts#L26) | Unresolved import marker |
| 53 | `NEST-MOD-002` | [src/modules/event-lifecycle/event-lifecycle.module.ts:13](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/event-lifecycle/event-lifecycle.module.ts#L13) | Unresolved import marker |
| 54 | `NEST-MOD-002` | [src/modules/notifications/notifications.module.ts:21](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/notifications/notifications.module.ts#L21) | Unresolved import marker |
| 55 | `NEST-MOD-002` | [src/modules/payments/payments.module.ts:26](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/payments/payments.module.ts#L26) | Unresolved import marker |
| 56 | `NEST-MOD-003` | [src/app.module.ts:44](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/app.module.ts#L44) | Unresolved import marker |
| 57 | `NEST-MOD-003` | [src/app.module.ts:48](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/app.module.ts#L48) | Unresolved import marker |
| 58 | `NEST-MOD-003` | [src/common/graphql/graphql.module.ts:13](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/common/graphql/graphql.module.ts#L13) | Unresolved import marker |
| 59 | `NEST-MOD-003` | [src/common/throttler/throttling.module.ts:8](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/common/throttler/throttling.module.ts#L8) | Unresolved import marker |
| 60 | `NEST-MOD-003` | [src/infrastructure/cache/redis.module.ts:9](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/cache/redis.module.ts#L9) | Unresolved import marker |
| 61 | `NEST-MOD-003` | [src/infrastructure/queues/send-email.module.ts:9](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/queues/send-email.module.ts#L9) | Unresolved import marker |
| 62 | `NEST-MOD-003` | [src/infrastructure/storage/cloudinary.module.ts:6](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/storage/cloudinary.module.ts#L6) | Unresolved import marker |
| 63 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:24](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/auth/auth.module.ts#L24) | Unresolved import marker |
| 64 | `NEST-MOD-003` | [src/modules/bookings/bookings.module.ts:26](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/bookings/bookings.module.ts#L26) | Unresolved import marker |
| 65 | `NEST-MOD-003` | [src/modules/event-lifecycle/event-lifecycle.module.ts:13](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/event-lifecycle/event-lifecycle.module.ts#L13) | Unresolved import marker |
| 66 | `NEST-MOD-003` | [src/modules/notifications/notifications.module.ts:21](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/notifications/notifications.module.ts#L21) | Unresolved import marker |
| 67 | `NEST-MOD-003` | [src/modules/payments/payments.module.ts:26](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/payments/payments.module.ts#L26) | Unresolved import marker |
| 68 | `NEST-MOD-004` | [src/app.module.ts:44](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/app.module.ts#L44) | Unresolved collection entry |
| 69 | `NEST-MOD-004` | [src/app.module.ts:48](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/app.module.ts#L48) | Unresolved collection entry |
| 70 | `NEST-MOD-004` | [src/common/graphql/graphql.module.ts:13](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/common/graphql/graphql.module.ts#L13) | Unresolved collection entry |
| 71 | `NEST-MOD-004` | [src/common/throttler/throttling.module.ts:8](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/common/throttler/throttling.module.ts#L8) | Unresolved collection entry |
| 72 | `NEST-MOD-004` | [src/infrastructure/cache/redis.module.ts:9](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/cache/redis.module.ts#L9) | Unresolved collection entry |
| 73 | `NEST-MOD-004` | [src/infrastructure/queues/send-email.module.ts:9](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/queues/send-email.module.ts#L9) | Unresolved collection entry |
| 74 | `NEST-MOD-004` | [src/infrastructure/storage/cloudinary.module.ts:6](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/storage/cloudinary.module.ts#L6) | Unresolved collection entry |
| 75 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:24](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/auth/auth.module.ts#L24) | Unresolved collection entry |
| 76 | `NEST-MOD-004` | [src/modules/bookings/bookings.module.ts:26](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/bookings/bookings.module.ts#L26) | Unresolved collection entry |
| 77 | `NEST-MOD-004` | [src/modules/event-lifecycle/event-lifecycle.module.ts:13](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/event-lifecycle/event-lifecycle.module.ts#L13) | Unresolved collection entry |
| 78 | `NEST-MOD-004` | [src/modules/notifications/notifications.module.ts:21](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/notifications/notifications.module.ts#L21) | Unresolved collection entry |
| 79 | `NEST-MOD-004` | [src/modules/payments/payments.module.ts:26](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/payments/payments.module.ts#L26) | Unresolved collection entry |
| 80 | `NEST-MOD-005` | [src/app.module.ts:44](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/app.module.ts#L44) | Unresolved collection entry |
| 81 | `NEST-MOD-005` | [src/app.module.ts:48](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/app.module.ts#L48) | Unresolved collection entry |
| 82 | `NEST-MOD-005` | [src/common/graphql/graphql.module.ts:13](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/common/graphql/graphql.module.ts#L13) | Unresolved collection entry |
| 83 | `NEST-MOD-005` | [src/common/throttler/throttling.module.ts:8](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/common/throttler/throttling.module.ts#L8) | Unresolved collection entry |
| 84 | `NEST-MOD-005` | [src/infrastructure/cache/redis.module.ts:9](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/cache/redis.module.ts#L9) | Unresolved collection entry |
| 85 | `NEST-MOD-005` | [src/infrastructure/queues/send-email.module.ts:9](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/queues/send-email.module.ts#L9) | Unresolved collection entry |
| 86 | `NEST-MOD-005` | [src/infrastructure/storage/cloudinary.module.ts:6](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/storage/cloudinary.module.ts#L6) | Unresolved collection entry |
| 87 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:24](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/auth/auth.module.ts#L24) | Unresolved collection entry |
| 88 | `NEST-MOD-005` | [src/modules/bookings/bookings.module.ts:26](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/bookings/bookings.module.ts#L26) | Unresolved collection entry |
| 89 | `NEST-MOD-005` | [src/modules/event-lifecycle/event-lifecycle.module.ts:13](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/event-lifecycle/event-lifecycle.module.ts#L13) | Unresolved collection entry |
| 90 | `NEST-MOD-005` | [src/modules/notifications/notifications.module.ts:21](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/notifications/notifications.module.ts#L21) | Unresolved collection entry |
| 91 | `NEST-MOD-005` | [src/modules/payments/payments.module.ts:26](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/payments/payments.module.ts#L26) | Unresolved collection entry |
| 92 | `NEST-MOD-008` | [src/common/throttler/throttling.module.ts:20](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/common/throttler/throttling.module.ts#L20) | Unresolved collection entry |
| 93 | `NEST-MOD-008` | [src/modules/auth/auth.module.ts:46](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/auth/auth.module.ts#L46) | Unresolved collection entry |
| 94 | `NEST-MOD-009` | [src/common/throttler/throttling.module.ts:20](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/common/throttler/throttling.module.ts#L20) | Unresolved local export token |
| 95 | `NEST-MOD-009` | [src/modules/auth/auth.module.ts:46](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/auth/auth.module.ts#L46) | Unresolved local export token |
| 96 | `NEST-PIPE-002` | [src/main.ts:47](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/main.ts#L47) | Unproven argument context |
| 97 | `NEST-QUEUE-001` | [src/infrastructure/queues/send-email.processor.ts:8](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/infrastructure/queues/send-email.processor.ts#L8) | Unresolved participant shape |
| 98 | `NEST-QUEUE-001` | [src/modules/bookings/bookings.processor.ts:9](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/bookings/bookings.processor.ts#L9) | Unresolved participant shape |
| 99 | `NEST-QUEUE-001` | [src/modules/event-lifecycle/event-lifecycle.processor.ts:9](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/event-lifecycle/event-lifecycle.processor.ts#L9) | Unresolved participant shape |
| 100 | `NEST-QUEUE-001` | [src/modules/notifications/notifications.processor.ts:10](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/modules/notifications/notifications.processor.ts#L10) | Unresolved participant shape |
| 101 | `NEST-REFLECTOR-001` | [src/common/guards/role.guard.ts:22](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/common/guards/role.guard.ts#L22) | Unresolved argument of @nestjs/core#Reflector |
| 102 | `RXJS-008` | [src/common/interceptors/timeout.interceptor.ts:27](https://github.com/AbdElazizYasser2/Eventify/blob/4d35bea2e9d18f266305bd3869e69d01ada973bc/src/common/interceptors/timeout.interceptor.ts#L27) | A condition decides whether rxjs#throwError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.5.0 | 0 | 808 | 95 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 28 | 0 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 11 | 4 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `@nestjs/graphql` | 14.2.1 | 0 | 12 | 1 | 0 |
| `@prisma/client` | 7.9.1 | 0 | 7 | 0 | 0 |
| `nodemailer` | 10.6.1 | 0 | 4 | 0 | 3 |
| `supertest` | 7.3.2 | 0 | 7 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 2 | 1 | 3 |
| `ioredis` | 6.1.0 | 0 | 3 | 0 | 3 |
| `graphql` | 16.15.0 | 0 | 0 | 0 | 4 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 2 | 1 | 0 |
| `@nestjs/cache-manager` | 12.0.5 | 0 | 1 | 0 | 0 |
| `@nestjs/cli` | 12.0.13 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.5.0 | 0 | 1 | 0 | 0 |
| `@apollo/server` | 5.5.2 | 0 | 0 | 0 | 0 |
| `bullmq` | 6.7.8 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **890** | **102** | **27** |

<details>
<summary>Results by rule (85 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 0 | 0 | 2 |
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
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 1 | 0 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 1 | 0 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 1 | 0 | 0 |
| [`NEST-CACHE-002`](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/cache.module.ts#L61-L73) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 152 | 17 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 162 | 7 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GQL-001`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/register-enum-type.factory.ts#L50-L66) | 0 | 12 | 0 | 0 |
| [`NEST-GQL-006`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L129-L148) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 3 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 73 | 12 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 73 | 12 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 73 | 12 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 73 | 12 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 73 | 12 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 97 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 22 | 2 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 2 | 0 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 1 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 5 | 0 | 0 |
| [`NEST-QUEUE-001`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.explorer.ts#L112-L113) | 0 | 0 | 4 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 5 | 0 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 5 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 13 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 13 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 1 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.2 (rules cover 6.x), `graphql` 16.15.0 (rules cover 17.x), `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `bullmq`, `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@keyv/redis`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@prisma/adapter-pg`, `@types/bcrypt`, `@types/express`, `@types/jest`, `@types/node`, `@types/nodemailer`, `@types/pg`, `@types/supertest`, `bcrypt`, `cache-manager`, `class-transformer`, `class-validator`, `cloudinary`, `dataloader`, `jest`, `oxlint`, `oxlint-tsgolint`, `prettier`, `prisma`, `reflect-metadata`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AbdElazizYasser2/Eventify.git
cd Eventify
git checkout 4d35bea2e9d18f266305bd3869e69d01ada973bc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
