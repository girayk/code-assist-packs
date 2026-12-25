# MonadIAM/notification-service

The scan reported no problems. 70 of the 187 checks stayed open.

| | |
|---|---|
| Project | [MonadIAM/notification-service](https://github.com/MonadIAM/notification-service), "Platform \| Notifications: email via AWS SES, SMS via AWS SNS, in-app notifications, recipient preferences, dispatch retries and message status tracking." |
| Commit | [`2efab16`](https://github.com/MonadIAM/notification-service/tree/2efab1675086e37e8d879370d6f4648be2f0ec7d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 437 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 187 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 63 | The code follows the rule |
| Open | 70 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 54 | The rule does not concern this place or the installed version |
| **Total** | **187** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MonadIAM__notification-service.csv](MonadIAM__notification-service.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 69 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **70** | |

<details>
<summary>All 70 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-005` | [src/context/infrastructure/queues/cleanup/queue.ts:31](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/cleanup/queue.ts#L31) | Cannot verify bullmq#Queue debounce |
| 2 | `BULLMQ-005` | [src/context/infrastructure/queues/cleanup/queue.ts:44](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/cleanup/queue.ts#L44) | Cannot verify bullmq#Queue debounce |
| 3 | `BULLMQ-005` | [src/context/infrastructure/queues/dispatch-delay/queue.ts:28](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/dispatch-delay/queue.ts#L28) | Cannot verify bullmq#Queue debounce |
| 4 | `BULLMQ-005` | [src/context/infrastructure/queues/kafka-retry/queue.ts:29](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/kafka-retry/queue.ts#L29) | Cannot verify bullmq#Queue debounce |
| 5 | `BULLMQ-006` | [src/context/infrastructure/queues/cleanup/queue.ts:31](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/cleanup/queue.ts#L31) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 6 | `BULLMQ-006` | [src/context/infrastructure/queues/cleanup/queue.ts:44](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/cleanup/queue.ts#L44) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 7 | `BULLMQ-006` | [src/context/infrastructure/queues/dispatch-delay/queue.ts:28](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/dispatch-delay/queue.ts#L28) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 8 | `BULLMQ-006` | [src/context/infrastructure/queues/kafka-retry/queue.ts:29](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/kafka-retry/queue.ts#L29) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 9 | `BULLMQ-007` | [src/context/infrastructure/queues/cleanup/queue.ts:31](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/cleanup/queue.ts#L31) | Cannot verify bullmq#Queue priority |
| 10 | `BULLMQ-007` | [src/context/infrastructure/queues/cleanup/queue.ts:44](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/cleanup/queue.ts#L44) | Cannot verify bullmq#Queue priority |
| 11 | `BULLMQ-007` | [src/context/infrastructure/queues/dispatch-delay/queue.ts:28](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/dispatch-delay/queue.ts#L28) | Cannot verify bullmq#Queue priority |
| 12 | `BULLMQ-007` | [src/context/infrastructure/queues/kafka-retry/queue.ts:29](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/kafka-retry/queue.ts#L29) | Cannot verify bullmq#Queue priority |
| 13 | `BULLMQ-008` | [src/context/infrastructure/queues/cleanup/queue.ts:31](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/cleanup/queue.ts#L31) | Cannot verify bullmq#Queue repeat |
| 14 | `BULLMQ-008` | [src/context/infrastructure/queues/cleanup/queue.ts:44](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/cleanup/queue.ts#L44) | Cannot verify bullmq#Queue repeat |
| 15 | `BULLMQ-008` | [src/context/infrastructure/queues/dispatch-delay/queue.ts:28](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/dispatch-delay/queue.ts#L28) | Cannot verify bullmq#Queue repeat |
| 16 | `BULLMQ-008` | [src/context/infrastructure/queues/kafka-retry/queue.ts:29](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/kafka-retry/queue.ts#L29) | Cannot verify bullmq#Queue repeat |
| 17 | `BULLMQ-016` | [src/context/infrastructure/queues/cleanup/queue.ts:31](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/cleanup/queue.ts#L31) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 18 | `BULLMQ-016` | [src/context/infrastructure/queues/cleanup/queue.ts:44](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/cleanup/queue.ts#L44) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 19 | `BULLMQ-016` | [src/context/infrastructure/queues/dispatch-delay/queue.ts:28](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/dispatch-delay/queue.ts#L28) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 20 | `BULLMQ-016` | [src/context/infrastructure/queues/kafka-retry/queue.ts:29](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/kafka-retry/queue.ts#L29) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 21 | `BULLMQ-017` | [src/context/infrastructure/queues/cleanup/queue.ts:31](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/cleanup/queue.ts#L31) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 22 | `BULLMQ-017` | [src/context/infrastructure/queues/cleanup/queue.ts:44](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/cleanup/queue.ts#L44) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 23 | `BULLMQ-017` | [src/context/infrastructure/queues/dispatch-delay/queue.ts:28](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/dispatch-delay/queue.ts#L28) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 24 | `BULLMQ-017` | [src/context/infrastructure/queues/kafka-retry/queue.ts:29](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/queues/kafka-retry/queue.ts#L29) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 25 | `IOREDIS-009` | [src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts:13](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts#L13) | Cannot verify ioredis#default protocol |
| 26 | `IOREDIS-009` | [src/context/infrastructure/scripts/access-cache-read.integration.spec.ts:16](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/scripts/access-cache-read.integration.spec.ts#L16) | Cannot verify ioredis#default protocol |
| 27 | `IOREDIS-009` | [src/context/infrastructure/scripts/access-cache-write.integration.spec.ts:16](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/scripts/access-cache-write.integration.spec.ts#L16) | Cannot verify ioredis#default protocol |
| 28 | `IOREDIS-009` | [src/infrastructure/redis/redis.module.ts:17](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/infrastructure/redis/redis.module.ts#L17) | Cannot verify ioredis#default protocol |
| 29 | `IOREDIS-009` | [src/infrastructure/redis/redis.module.ts:26](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/infrastructure/redis/redis.module.ts#L26) | Cannot verify ioredis#default protocol |
| 30 | `IOREDIS-009` | [src/infrastructure/redis/redis.module.ts:35](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/infrastructure/redis/redis.module.ts#L35) | Cannot verify ioredis#default protocol |
| 31 | `IOREDIS-010` | [src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts:13](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts#L13) | Cannot verify ioredis#default sentinels |
| 32 | `IOREDIS-010` | [src/context/infrastructure/scripts/access-cache-read.integration.spec.ts:16](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/scripts/access-cache-read.integration.spec.ts#L16) | Cannot verify ioredis#default sentinels |
| 33 | `IOREDIS-010` | [src/context/infrastructure/scripts/access-cache-write.integration.spec.ts:16](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/scripts/access-cache-write.integration.spec.ts#L16) | Cannot verify ioredis#default sentinels |
| 34 | `IOREDIS-010` | [src/infrastructure/redis/redis.module.ts:17](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/infrastructure/redis/redis.module.ts#L17) | Cannot verify ioredis#default sentinels |
| 35 | `IOREDIS-010` | [src/infrastructure/redis/redis.module.ts:26](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/infrastructure/redis/redis.module.ts#L26) | Cannot verify ioredis#default sentinels |
| 36 | `IOREDIS-010` | [src/infrastructure/redis/redis.module.ts:35](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/infrastructure/redis/redis.module.ts#L35) | Cannot verify ioredis#default sentinels |
| 37 | `IOREDIS-011` | [src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts:13](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts#L13) | Cannot verify ioredis#default name |
| 38 | `IOREDIS-011` | [src/context/infrastructure/scripts/access-cache-read.integration.spec.ts:16](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/scripts/access-cache-read.integration.spec.ts#L16) | Cannot verify ioredis#default name |
| 39 | `IOREDIS-011` | [src/context/infrastructure/scripts/access-cache-write.integration.spec.ts:16](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/scripts/access-cache-write.integration.spec.ts#L16) | Cannot verify ioredis#default name |
| 40 | `IOREDIS-011` | [src/infrastructure/redis/redis.module.ts:17](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/infrastructure/redis/redis.module.ts#L17) | Cannot verify ioredis#default name |
| 41 | `IOREDIS-011` | [src/infrastructure/redis/redis.module.ts:26](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/infrastructure/redis/redis.module.ts#L26) | Cannot verify ioredis#default name |
| 42 | `IOREDIS-011` | [src/infrastructure/redis/redis.module.ts:35](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/infrastructure/redis/redis.module.ts#L35) | Cannot verify ioredis#default name |
| 43 | `IOREDIS-016` | [src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts:13](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts#L13) | Cannot verify ioredis#default retryStrategy |
| 44 | `IOREDIS-016` | [src/context/infrastructure/scripts/access-cache-read.integration.spec.ts:16](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/scripts/access-cache-read.integration.spec.ts#L16) | Cannot verify ioredis#default retryStrategy |
| 45 | `IOREDIS-016` | [src/context/infrastructure/scripts/access-cache-write.integration.spec.ts:16](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/scripts/access-cache-write.integration.spec.ts#L16) | Cannot verify ioredis#default retryStrategy |
| 46 | `IOREDIS-016` | [src/infrastructure/redis/redis.module.ts:17](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/infrastructure/redis/redis.module.ts#L17) | Cannot verify ioredis#default retryStrategy |
| 47 | `IOREDIS-016` | [src/infrastructure/redis/redis.module.ts:26](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/infrastructure/redis/redis.module.ts#L26) | Cannot verify ioredis#default retryStrategy |
| 48 | `IOREDIS-016` | [src/infrastructure/redis/redis.module.ts:35](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/infrastructure/redis/redis.module.ts#L35) | Cannot verify ioredis#default retryStrategy |
| 49 | `IOREDIS-017` | [src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts:13](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts#L13) | Cannot verify ioredis#default maxRetriesPerRequest |
| 50 | `IOREDIS-017` | [src/context/infrastructure/scripts/access-cache-read.integration.spec.ts:16](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/scripts/access-cache-read.integration.spec.ts#L16) | Cannot verify ioredis#default maxRetriesPerRequest |
| 51 | `IOREDIS-017` | [src/context/infrastructure/scripts/access-cache-write.integration.spec.ts:16](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/scripts/access-cache-write.integration.spec.ts#L16) | Cannot verify ioredis#default maxRetriesPerRequest |
| 52 | `IOREDIS-017` | [src/infrastructure/redis/redis.module.ts:17](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/infrastructure/redis/redis.module.ts#L17) | Cannot verify ioredis#default maxRetriesPerRequest |
| 53 | `IOREDIS-017` | [src/infrastructure/redis/redis.module.ts:26](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/infrastructure/redis/redis.module.ts#L26) | Cannot verify ioredis#default maxRetriesPerRequest |
| 54 | `IOREDIS-017` | [src/infrastructure/redis/redis.module.ts:35](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/infrastructure/redis/redis.module.ts#L35) | Cannot verify ioredis#default maxRetriesPerRequest |
| 55 | `IOREDIS-019` | [src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts:13](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts#L13) | Cannot verify ioredis#default himportFieldsets |
| 56 | `IOREDIS-019` | [src/context/infrastructure/scripts/access-cache-read.integration.spec.ts:16](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/scripts/access-cache-read.integration.spec.ts#L16) | Cannot verify ioredis#default himportFieldsets |
| 57 | `IOREDIS-019` | [src/context/infrastructure/scripts/access-cache-write.integration.spec.ts:16](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/context/infrastructure/scripts/access-cache-write.integration.spec.ts#L16) | Cannot verify ioredis#default himportFieldsets |
| 58 | `IOREDIS-019` | [src/infrastructure/redis/redis.module.ts:17](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/infrastructure/redis/redis.module.ts#L17) | Cannot verify ioredis#default himportFieldsets |
| 59 | `IOREDIS-019` | [src/infrastructure/redis/redis.module.ts:26](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/infrastructure/redis/redis.module.ts#L26) | Cannot verify ioredis#default himportFieldsets |
| 60 | `IOREDIS-019` | [src/infrastructure/redis/redis.module.ts:35](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/infrastructure/redis/redis.module.ts#L35) | Cannot verify ioredis#default himportFieldsets |
| 61 | `JOSE-007` | [src/common/services/jwt.service.ts:27](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/common/services/jwt.service.ts#L27) | Cannot verify jose#createRemoteJWKSet timeoutDuration |
| 62 | `JOSE-007` | [src/common/services/jwt.service.unit.spec.ts:34](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/common/services/jwt.service.unit.spec.ts#L34) | Cannot verify jose#createRemoteJWKSet timeoutDuration |
| 63 | `JOSE-007` | [src/common/services/jwt.service.unit.spec.ts:207](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/common/services/jwt.service.unit.spec.ts#L207) | Cannot verify jose#createRemoteJWKSet timeoutDuration |
| 64 | `JOSE-009` | [src/common/services/jwt.service.ts:27](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/common/services/jwt.service.ts#L27) | Unresolved argument of jose#createRemoteJWKSet |
| 65 | `JOSE-009` | [src/common/services/jwt.service.unit.spec.ts:34](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/common/services/jwt.service.unit.spec.ts#L34) | Unresolved argument of jose#createRemoteJWKSet |
| 66 | `JOSE-009` | [src/common/services/jwt.service.unit.spec.ts:207](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/common/services/jwt.service.unit.spec.ts#L207) | Unresolved argument of jose#createRemoteJWKSet |
| 67 | `JOSE-011` | [src/common/services/jwt.service.unit.spec.ts:53](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/common/services/jwt.service.unit.spec.ts#L53) | Unresolved argument of jose#SignJWT |
| 68 | `JOSE-011` | [src/common/services/jwt.service.unit.spec.ts:128](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/common/services/jwt.service.unit.spec.ts#L128) | Unresolved argument of jose#SignJWT |
| 69 | `JOSE-011` | [src/common/services/jwt.service.unit.spec.ts:146](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/common/services/jwt.service.unit.spec.ts#L146) | Unresolved argument of jose#SignJWT |
| 70 | `RXJS-007` | [src/infrastructure/kafka/server.ts:84](https://github.com/MonadIAM/notification-service/blob/2efab1675086e37e8d879370d6f4648be2f0ec7d/src/infrastructure/kafka/server.ts#L84) | A condition decides whether rxjs#lastValueFrom runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.0.0 | 0 | 4 | 36 | 8 |
| `@nestjs/core` | 11.2.8 | 0 | 0 | 0 | 30 |
| `rxjs` | 7.8.2 | 0 | 26 | 1 | 0 |
| `bullmq` | 6.2.0 | 0 | 1 | 24 | 0 |
| `jose` | 6.2.10 | 0 | 7 | 9 | 0 |
| `kysely` | 0.29.5 | 0 | 10 | 0 | 0 |
| `@mikro-orm/core` | 7.1.13 | 0 | 6 | 0 | 0 |
| `@mikro-orm/postgresql` | 7.1.13 | 0 | 5 | 0 | 0 |
| `@nestjs/bullmq` | 11.0.5 | 0 | 0 | 0 | 5 |
| `@nestjs/terminus` | 11.1.1 | 0 | 0 | 0 | 5 |
| `@nestjs/config` | 4.0.4 | 0 | 0 | 0 | 3 |
| `@nestjs/throttler` | 6.5.0 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 11.4.7 | 0 | 0 | 0 | 2 |
| `@nestjs/cli` | 11.0.24 | 0 | 0 | 0 | 1 |
| `pg` | 8.23.0 | 0 | 1 | 0 | 0 |
| `@mikro-orm/nestjs` | 7.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 11.2.8 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 11.2.8 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 6.1.3 | 0 | 0 | 0 | 0 |
| `fastify` | 5.12.7 | 0 | 0 | 0 | 0 |
| `pino` | 10.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **63** | **70** | **54** |

<details>
<summary>Results by rule (51 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 4 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 4 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 4 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 4 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 4 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 4 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 6 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 6 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 6 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 5 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 1 | 6 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 1 | 6 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 1 | 6 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 3 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 3 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 3 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 4 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 3 | 0 | 0 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 1 | 0 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 8 | 0 | 0 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-006`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/metadata/EntitySchema.ts#L97-L116) | 0 | 5 | 0 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 5 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CONTEXT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/execution-context-host.ts#L38-L55) | 0 | 0 | 0 | 2 |
| [`NEST-HEALTH-006`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-indicator-session.ts#L32-L40) | 0 | 0 | 0 | 5 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-005`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L219-L235) | 0 | 0 | 0 | 1 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 0 | 0 | 3 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 0 | 0 | 1 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 0 | 0 | 1 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 0 | 10 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 0 | 15 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 1 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 5 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 4 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 15 | 1 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/bullmq` 11.0.5 (rules cover 12.x), `@nestjs/cli` 11.0.24 (rules cover 12.x), `@nestjs/config` 4.0.4 (rules cover 12.x), `@nestjs/core` 11.2.8 (rules cover 12.x), `@nestjs/microservices` 11.2.8 (rules cover 12.x), `@nestjs/platform-fastify` 11.2.8 (rules cover 12.x), `@nestjs/schedule` 6.1.3 (rules cover 12.x), `@nestjs/swagger` 11.4.7 (rules cover 12.x), `@nestjs/terminus` 11.1.1 (rules cover 12.x).
- **No matching code.** The rules for `@mikro-orm/nestjs`, `fastify`, `pino` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 67 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-ses`, `@aws-sdk/client-sns`, `@confluentinc/kafka-javascript`, `@confluentinc/schemaregistry`, `@fastify/cookie`, `@fastify/cors`, `@fastify/helmet`, `@fastify/otel`, `@fastify/static`, `@formatjs/intl-localematcher`, `@grpc/grpc-js`, `@jest/globals`, `@libpg-query/parser`, `@mikro-orm/cli`, `@mikro-orm/entity-generator`, `@mikro-orm/migrations`, `@mikro-orm/seeder`, `@monadiam/shared`, `@nest-lab/throttler-storage-redis`, `@nestjs/common`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/core`, `@opentelemetry/exporter-metrics-otlp-grpc`, `@opentelemetry/exporter-trace-otlp-grpc`, `@opentelemetry/instrumentation-aws-sdk`, `@opentelemetry/resources`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace`, `@opentelemetry/semantic-conventions`, `@scalar/fastify-api-reference`, `@testcontainers/postgresql`, `@types/har-format`, `@types/ms`, `@types/node`, `@types/pg`, `@typescript-eslint/parser`, `@willsoto/nestjs-prometheus`, `ajv-formats`, `bullmq-otel`, `class-transformer`, `class-validator`, `dotenv`, `entities`, `eslint`, `eslint-import-resolver-typescript`, `eslint-plugin-import-x`, `eslint-plugin-prettier`, `globals`, `jest`, `knip`, `libphonenumber-js`, `ms`, `nestjs-i18n`, `nestjs-pino`, `pino-loki`, `pino-pretty`, `prettier`, `prom-client`, `reflect-metadata`, `testcontainers`, `ts-jest`, `tsx`, `typescript`, `typescript-eslint`, `undici`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MonadIAM/notification-service.git
cd notification-service
git checkout 2efab1675086e37e8d879370d6f4648be2f0ec7d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
