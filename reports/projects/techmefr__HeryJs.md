# techmefr/HeryJs

The scan reported no problems. 281 of the 5,711 checks stayed open.

| | |
|---|---|
| Project | [techmefr/HeryJs](https://github.com/techmefr/HeryJs), "The batteries-included framework for NestJS: generate secured, multi-tenant resources from a blueprint, then own every line. Auth, RBAC, Postgres RLS, jobs, real time, vector search, OpenAPI." |
| Commit | [`43cab96`](https://github.com/techmefr/HeryJs/tree/43cab961cfa2d197be6622910daec3501a8821a6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,611 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5,711 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 5,339 | The code follows the rule |
| Open | 281 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 91 | The rule does not concern this place or the installed version |
| **Total** | **5,711** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [techmefr__HeryJs.csv.gz](techmefr__HeryJs.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 275 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **281** | |

<details>
<summary>All 281 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [packages/storage/src/runtime/s3-storage.driver.ts:70](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/storage/src/runtime/s3-storage.driver.ts#L70) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [packages/storage/src/runtime/s3-storage.driver.ts:85](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/storage/src/runtime/s3-storage.driver.ts#L85) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [packages/storage/src/runtime/s3-storage.driver.ts:98](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/storage/src/runtime/s3-storage.driver.ts#L98) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 4 | `AWS-S3-004` | [packages/storage/src/runtime/s3-storage.driver.ts:109](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/storage/src/runtime/s3-storage.driver.ts#L109) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 5 | `AWS-S3-004` | [packages/storage/src/runtime/s3-storage.driver.ts:123](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/storage/src/runtime/s3-storage.driver.ts#L123) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 6 | `AWS-S3-004` | [packages/storage/src/runtime/s3-storage.driver.ts:143](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/storage/src/runtime/s3-storage.driver.ts#L143) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 7 | `AWS-S3-004` | [packages/storage/src/runtime/s3-storage.driver.ts:167](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/storage/src/runtime/s3-storage.driver.ts#L167) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 8 | `AWS-S3-004` | [packages/storage/test/s3-storage.driver.integration-spec.ts:75](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/storage/test/s3-storage.driver.integration-spec.ts#L75) | Cannot verify @aws-sdk/client-s3#CreateBucketCommand Bucket |
| 9 | `AWS-S3-005` | [packages/storage/src/runtime/s3-storage.driver.ts:70](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/storage/src/runtime/s3-storage.driver.ts#L70) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 10 | `AWS-S3-005` | [packages/storage/src/runtime/s3-storage.driver.ts:85](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/storage/src/runtime/s3-storage.driver.ts#L85) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 11 | `AWS-S3-005` | [packages/storage/src/runtime/s3-storage.driver.ts:98](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/storage/src/runtime/s3-storage.driver.ts#L98) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 12 | `AWS-S3-005` | [packages/storage/src/runtime/s3-storage.driver.ts:109](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/storage/src/runtime/s3-storage.driver.ts#L109) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 13 | `AWS-S3-005` | [packages/storage/src/runtime/s3-storage.driver.ts:123](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/storage/src/runtime/s3-storage.driver.ts#L123) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 14 | `AWS-S3-005` | [packages/storage/src/runtime/s3-storage.driver.ts:143](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/storage/src/runtime/s3-storage.driver.ts#L143) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 15 | `BULLMQ-002` | [src/technical/jobs/bull-board.ts:44](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/jobs/bull-board.ts#L44) | Unresolved argument of bullmq#Queue |
| 16 | `BULLMQ-003` | [src/technical/job-flows/job-flows.spec.ts:54](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/job-flows/job-flows.spec.ts#L54) | Unresolved argument of bullmq#Worker |
| 17 | `BULLMQ-004` | [src/devtools/dashboard/dev-dashboard.job-watcher.ts:94](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/devtools/dashboard/dev-dashboard.job-watcher.ts#L94) | Unresolved argument of bullmq#QueueEvents |
| 18 | `IOREDIS-009` | [packages/oauth/src/runtime/oauth-replay.guard.ts:17](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/oauth/src/runtime/oauth-replay.guard.ts#L17) | Cannot verify ioredis#default protocol |
| 19 | `IOREDIS-009` | [packages/sse/src/runtime/sse-stream.service.ts:57](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/sse/src/runtime/sse-stream.service.ts#L57) | Cannot verify ioredis#default protocol |
| 20 | `IOREDIS-009` | [packages/sse/src/runtime/sse-stream.service.ts:148](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/sse/src/runtime/sse-stream.service.ts#L148) | Cannot verify ioredis#default protocol |
| 21 | `IOREDIS-009` | [src/devtools/dashboard/dev-dashboard.job-watcher.ts:86](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/devtools/dashboard/dev-dashboard.job-watcher.ts#L86) | Cannot verify ioredis#default protocol |
| 22 | `IOREDIS-009` | [src/technical/auth/login-throttle.ts:17](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/auth/login-throttle.ts#L17) | Cannot verify ioredis#default protocol |
| 23 | `IOREDIS-009` | [src/technical/cache/cache.service.ts:19](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/cache/cache.service.ts#L19) | Cannot verify ioredis#default protocol |
| 24 | `IOREDIS-009` | [src/technical/change-feed/redis-change-feed.backend.ts:50](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/change-feed/redis-change-feed.backend.ts#L50) | Cannot verify ioredis#default protocol |
| 25 | `IOREDIS-009` | [src/technical/change-feed/redis-change-feed.backend.ts:155](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/change-feed/redis-change-feed.backend.ts#L155) | Cannot verify ioredis#default protocol |
| 26 | `IOREDIS-009` | [src/technical/job-flows/job-flows.service.ts:70](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/job-flows/job-flows.service.ts#L70) | Cannot verify ioredis#default protocol |
| 27 | `IOREDIS-009` | [src/technical/job-flows/job-flows.spec.ts:91](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/job-flows/job-flows.spec.ts#L91) | Cannot verify ioredis#default protocol |
| 28 | `IOREDIS-009` | [src/technical/jobs/bull-board.ts:42](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/jobs/bull-board.ts#L42) | Cannot verify ioredis#default protocol |
| 29 | `IOREDIS-009` | [src/technical/jobs/jobs.module.ts:30](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/jobs/jobs.module.ts#L30) | Cannot verify ioredis#default protocol |
| 30 | `IOREDIS-009` | [src/technical/lock/lock.service.ts:107](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/lock/lock.service.ts#L107) | Cannot verify ioredis#default protocol |
| 31 | `IOREDIS-009` | [src/technical/maintenance/maintenance-store.ts:17](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/maintenance/maintenance-store.ts#L17) | Cannot verify ioredis#default protocol |
| 32 | `IOREDIS-009` | [src/technical/outbox/outbox.runner.ts:54](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/outbox/outbox.runner.ts#L54) | Cannot verify ioredis#default protocol |
| 33 | `IOREDIS-009` | [src/technical/rate-limit/rate-limit-store.ts:23](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/rate-limit/rate-limit-store.ts#L23) | Cannot verify ioredis#default protocol |
| 34 | `IOREDIS-009` | [src/technical/signal/signal.controller.ts:73](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/signal/signal.controller.ts#L73) | Cannot verify ioredis#default protocol |
| 35 | `IOREDIS-009` | [src/technical/signal/signal.service.ts:9](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/signal/signal.service.ts#L9) | Cannot verify ioredis#default protocol |
| 36 | `IOREDIS-010` | [packages/oauth/src/runtime/oauth-replay.guard.ts:17](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/oauth/src/runtime/oauth-replay.guard.ts#L17) | Cannot verify ioredis#default sentinels |
| 37 | `IOREDIS-010` | [packages/sse/src/runtime/sse-stream.service.ts:57](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/sse/src/runtime/sse-stream.service.ts#L57) | Cannot verify ioredis#default sentinels |
| 38 | `IOREDIS-010` | [packages/sse/src/runtime/sse-stream.service.ts:148](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/sse/src/runtime/sse-stream.service.ts#L148) | Cannot verify ioredis#default sentinels |
| 39 | `IOREDIS-010` | [src/devtools/dashboard/dev-dashboard.job-watcher.ts:86](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/devtools/dashboard/dev-dashboard.job-watcher.ts#L86) | Cannot verify ioredis#default sentinels |
| 40 | `IOREDIS-010` | [src/technical/auth/login-throttle.ts:17](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/auth/login-throttle.ts#L17) | Cannot verify ioredis#default sentinels |
| 41 | `IOREDIS-010` | [src/technical/cache/cache.service.ts:19](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/cache/cache.service.ts#L19) | Cannot verify ioredis#default sentinels |
| 42 | `IOREDIS-010` | [src/technical/change-feed/redis-change-feed.backend.ts:50](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/change-feed/redis-change-feed.backend.ts#L50) | Cannot verify ioredis#default sentinels |
| 43 | `IOREDIS-010` | [src/technical/change-feed/redis-change-feed.backend.ts:155](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/change-feed/redis-change-feed.backend.ts#L155) | Cannot verify ioredis#default sentinels |
| 44 | `IOREDIS-010` | [src/technical/job-flows/job-flows.service.ts:70](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/job-flows/job-flows.service.ts#L70) | Cannot verify ioredis#default sentinels |
| 45 | `IOREDIS-010` | [src/technical/job-flows/job-flows.spec.ts:91](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/job-flows/job-flows.spec.ts#L91) | Cannot verify ioredis#default sentinels |
| 46 | `IOREDIS-010` | [src/technical/jobs/bull-board.ts:42](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/jobs/bull-board.ts#L42) | Cannot verify ioredis#default sentinels |
| 47 | `IOREDIS-010` | [src/technical/jobs/jobs.module.ts:30](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/jobs/jobs.module.ts#L30) | Cannot verify ioredis#default sentinels |
| 48 | `IOREDIS-010` | [src/technical/lock/lock.service.ts:107](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/lock/lock.service.ts#L107) | Cannot verify ioredis#default sentinels |
| 49 | `IOREDIS-010` | [src/technical/maintenance/maintenance-store.ts:17](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/maintenance/maintenance-store.ts#L17) | Cannot verify ioredis#default sentinels |
| 50 | `IOREDIS-010` | [src/technical/outbox/outbox.runner.ts:54](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/outbox/outbox.runner.ts#L54) | Cannot verify ioredis#default sentinels |
| 51 | `IOREDIS-010` | [src/technical/rate-limit/rate-limit-store.ts:23](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/rate-limit/rate-limit-store.ts#L23) | Cannot verify ioredis#default sentinels |
| 52 | `IOREDIS-010` | [src/technical/signal/signal.controller.ts:73](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/signal/signal.controller.ts#L73) | Cannot verify ioredis#default sentinels |
| 53 | `IOREDIS-010` | [src/technical/signal/signal.service.ts:9](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/signal/signal.service.ts#L9) | Cannot verify ioredis#default sentinels |
| 54 | `IOREDIS-011` | [packages/sse/src/runtime/sse-stream.service.ts:57](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/sse/src/runtime/sse-stream.service.ts#L57) | Cannot verify ioredis#default name |
| 55 | `IOREDIS-011` | [packages/sse/src/runtime/sse-stream.service.ts:148](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/sse/src/runtime/sse-stream.service.ts#L148) | Cannot verify ioredis#default name |
| 56 | `IOREDIS-011` | [src/technical/auth/login-throttle.ts:17](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/auth/login-throttle.ts#L17) | Cannot verify ioredis#default name |
| 57 | `IOREDIS-011` | [src/technical/cache/cache.service.ts:19](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/cache/cache.service.ts#L19) | Cannot verify ioredis#default name |
| 58 | `IOREDIS-011` | [src/technical/change-feed/redis-change-feed.backend.ts:50](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/change-feed/redis-change-feed.backend.ts#L50) | Cannot verify ioredis#default name |
| 59 | `IOREDIS-011` | [src/technical/change-feed/redis-change-feed.backend.ts:155](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/change-feed/redis-change-feed.backend.ts#L155) | Cannot verify ioredis#default name |
| 60 | `IOREDIS-011` | [src/technical/jobs/jobs.module.ts:30](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/jobs/jobs.module.ts#L30) | Cannot verify ioredis#default name |
| 61 | `IOREDIS-011` | [src/technical/lock/lock.service.ts:107](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/lock/lock.service.ts#L107) | Cannot verify ioredis#default name |
| 62 | `IOREDIS-011` | [src/technical/rate-limit/rate-limit-store.ts:23](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/rate-limit/rate-limit-store.ts#L23) | Cannot verify ioredis#default name |
| 63 | `IOREDIS-011` | [src/technical/signal/signal.controller.ts:73](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/signal/signal.controller.ts#L73) | Cannot verify ioredis#default name |
| 64 | `IOREDIS-011` | [src/technical/signal/signal.service.ts:9](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/signal/signal.service.ts#L9) | Cannot verify ioredis#default name |
| 65 | `IOREDIS-016` | [packages/oauth/src/runtime/oauth-replay.guard.ts:17](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/oauth/src/runtime/oauth-replay.guard.ts#L17) | Cannot verify ioredis#default retryStrategy |
| 66 | `IOREDIS-016` | [packages/sse/src/runtime/sse-stream.service.ts:57](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/sse/src/runtime/sse-stream.service.ts#L57) | Cannot verify ioredis#default retryStrategy |
| 67 | `IOREDIS-016` | [packages/sse/src/runtime/sse-stream.service.ts:148](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/sse/src/runtime/sse-stream.service.ts#L148) | Cannot verify ioredis#default retryStrategy |
| 68 | `IOREDIS-016` | [src/devtools/dashboard/dev-dashboard.job-watcher.ts:86](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/devtools/dashboard/dev-dashboard.job-watcher.ts#L86) | Cannot verify ioredis#default retryStrategy |
| 69 | `IOREDIS-016` | [src/technical/auth/login-throttle.ts:17](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/auth/login-throttle.ts#L17) | Cannot verify ioredis#default retryStrategy |
| 70 | `IOREDIS-016` | [src/technical/cache/cache.service.ts:19](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/cache/cache.service.ts#L19) | Cannot verify ioredis#default retryStrategy |
| 71 | `IOREDIS-016` | [src/technical/change-feed/redis-change-feed.backend.ts:50](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/change-feed/redis-change-feed.backend.ts#L50) | Cannot verify ioredis#default retryStrategy |
| 72 | `IOREDIS-016` | [src/technical/change-feed/redis-change-feed.backend.ts:155](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/change-feed/redis-change-feed.backend.ts#L155) | Cannot verify ioredis#default retryStrategy |
| 73 | `IOREDIS-016` | [src/technical/job-flows/job-flows.service.ts:70](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/job-flows/job-flows.service.ts#L70) | Cannot verify ioredis#default retryStrategy |
| 74 | `IOREDIS-016` | [src/technical/job-flows/job-flows.spec.ts:91](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/job-flows/job-flows.spec.ts#L91) | Cannot verify ioredis#default retryStrategy |
| 75 | `IOREDIS-016` | [src/technical/jobs/bull-board.ts:42](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/jobs/bull-board.ts#L42) | Cannot verify ioredis#default retryStrategy |
| 76 | `IOREDIS-016` | [src/technical/jobs/jobs.module.ts:30](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/jobs/jobs.module.ts#L30) | Cannot verify ioredis#default retryStrategy |
| 77 | `IOREDIS-016` | [src/technical/lock/lock.service.ts:107](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/lock/lock.service.ts#L107) | Cannot verify ioredis#default retryStrategy |
| 78 | `IOREDIS-016` | [src/technical/maintenance/maintenance-store.ts:17](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/maintenance/maintenance-store.ts#L17) | Cannot verify ioredis#default retryStrategy |
| 79 | `IOREDIS-016` | [src/technical/outbox/outbox.runner.ts:54](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/outbox/outbox.runner.ts#L54) | Cannot verify ioredis#default retryStrategy |
| 80 | `IOREDIS-016` | [src/technical/rate-limit/rate-limit-store.ts:23](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/rate-limit/rate-limit-store.ts#L23) | Cannot verify ioredis#default retryStrategy |
| 81 | `IOREDIS-016` | [src/technical/signal/signal.controller.ts:73](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/signal/signal.controller.ts#L73) | Cannot verify ioredis#default retryStrategy |
| 82 | `IOREDIS-016` | [src/technical/signal/signal.service.ts:9](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/signal/signal.service.ts#L9) | Cannot verify ioredis#default retryStrategy |
| 83 | `IOREDIS-017` | [packages/oauth/src/runtime/oauth-replay.guard.ts:17](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/oauth/src/runtime/oauth-replay.guard.ts#L17) | Cannot verify ioredis#default maxRetriesPerRequest |
| 84 | `IOREDIS-017` | [packages/sse/src/runtime/sse-stream.service.ts:57](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/sse/src/runtime/sse-stream.service.ts#L57) | Cannot verify ioredis#default maxRetriesPerRequest |
| 85 | `IOREDIS-017` | [packages/sse/src/runtime/sse-stream.service.ts:148](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/sse/src/runtime/sse-stream.service.ts#L148) | Cannot verify ioredis#default maxRetriesPerRequest |
| 86 | `IOREDIS-017` | [src/devtools/dashboard/dev-dashboard.job-watcher.ts:86](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/devtools/dashboard/dev-dashboard.job-watcher.ts#L86) | Cannot verify ioredis#default maxRetriesPerRequest |
| 87 | `IOREDIS-017` | [src/technical/auth/login-throttle.ts:17](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/auth/login-throttle.ts#L17) | Cannot verify ioredis#default maxRetriesPerRequest |
| 88 | `IOREDIS-017` | [src/technical/cache/cache.service.ts:19](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/cache/cache.service.ts#L19) | Cannot verify ioredis#default maxRetriesPerRequest |
| 89 | `IOREDIS-017` | [src/technical/change-feed/redis-change-feed.backend.ts:50](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/change-feed/redis-change-feed.backend.ts#L50) | Cannot verify ioredis#default maxRetriesPerRequest |
| 90 | `IOREDIS-017` | [src/technical/change-feed/redis-change-feed.backend.ts:155](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/change-feed/redis-change-feed.backend.ts#L155) | Cannot verify ioredis#default maxRetriesPerRequest |
| 91 | `IOREDIS-017` | [src/technical/job-flows/job-flows.service.ts:70](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/job-flows/job-flows.service.ts#L70) | Cannot verify ioredis#default maxRetriesPerRequest |
| 92 | `IOREDIS-017` | [src/technical/job-flows/job-flows.spec.ts:91](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/job-flows/job-flows.spec.ts#L91) | Cannot verify ioredis#default maxRetriesPerRequest |
| 93 | `IOREDIS-017` | [src/technical/jobs/bull-board.ts:42](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/jobs/bull-board.ts#L42) | Cannot verify ioredis#default maxRetriesPerRequest |
| 94 | `IOREDIS-017` | [src/technical/jobs/jobs.module.ts:30](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/jobs/jobs.module.ts#L30) | Cannot verify ioredis#default maxRetriesPerRequest |
| 95 | `IOREDIS-017` | [src/technical/lock/lock.service.ts:107](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/lock/lock.service.ts#L107) | Cannot verify ioredis#default maxRetriesPerRequest |
| 96 | `IOREDIS-017` | [src/technical/maintenance/maintenance-store.ts:17](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/maintenance/maintenance-store.ts#L17) | Cannot verify ioredis#default maxRetriesPerRequest |
| 97 | `IOREDIS-017` | [src/technical/outbox/outbox.runner.ts:54](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/outbox/outbox.runner.ts#L54) | Cannot verify ioredis#default maxRetriesPerRequest |
| 98 | `IOREDIS-017` | [src/technical/rate-limit/rate-limit-store.ts:23](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/rate-limit/rate-limit-store.ts#L23) | Cannot verify ioredis#default maxRetriesPerRequest |
| 99 | `IOREDIS-017` | [src/technical/signal/signal.controller.ts:73](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/signal/signal.controller.ts#L73) | Cannot verify ioredis#default maxRetriesPerRequest |
| 100 | `IOREDIS-017` | [src/technical/signal/signal.service.ts:9](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/signal/signal.service.ts#L9) | Cannot verify ioredis#default maxRetriesPerRequest |
| 101 | `IOREDIS-019` | [packages/oauth/src/runtime/oauth-replay.guard.ts:17](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/oauth/src/runtime/oauth-replay.guard.ts#L17) | Cannot verify ioredis#default himportFieldsets |
| 102 | `IOREDIS-019` | [packages/sse/src/runtime/sse-stream.service.ts:57](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/sse/src/runtime/sse-stream.service.ts#L57) | Cannot verify ioredis#default himportFieldsets |
| 103 | `IOREDIS-019` | [packages/sse/src/runtime/sse-stream.service.ts:148](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/sse/src/runtime/sse-stream.service.ts#L148) | Cannot verify ioredis#default himportFieldsets |
| 104 | `IOREDIS-019` | [src/devtools/dashboard/dev-dashboard.job-watcher.ts:86](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/devtools/dashboard/dev-dashboard.job-watcher.ts#L86) | Cannot verify ioredis#default himportFieldsets |
| 105 | `IOREDIS-019` | [src/technical/auth/login-throttle.ts:17](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/auth/login-throttle.ts#L17) | Cannot verify ioredis#default himportFieldsets |
| 106 | `IOREDIS-019` | [src/technical/cache/cache.service.ts:19](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/cache/cache.service.ts#L19) | Cannot verify ioredis#default himportFieldsets |
| 107 | `IOREDIS-019` | [src/technical/change-feed/redis-change-feed.backend.ts:50](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/change-feed/redis-change-feed.backend.ts#L50) | Cannot verify ioredis#default himportFieldsets |
| 108 | `IOREDIS-019` | [src/technical/change-feed/redis-change-feed.backend.ts:155](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/change-feed/redis-change-feed.backend.ts#L155) | Cannot verify ioredis#default himportFieldsets |
| 109 | `IOREDIS-019` | [src/technical/job-flows/job-flows.service.ts:70](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/job-flows/job-flows.service.ts#L70) | Cannot verify ioredis#default himportFieldsets |
| 110 | `IOREDIS-019` | [src/technical/job-flows/job-flows.spec.ts:91](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/job-flows/job-flows.spec.ts#L91) | Cannot verify ioredis#default himportFieldsets |
| 111 | `IOREDIS-019` | [src/technical/jobs/bull-board.ts:42](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/jobs/bull-board.ts#L42) | Cannot verify ioredis#default himportFieldsets |
| 112 | `IOREDIS-019` | [src/technical/jobs/jobs.module.ts:30](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/jobs/jobs.module.ts#L30) | Cannot verify ioredis#default himportFieldsets |
| 113 | `IOREDIS-019` | [src/technical/lock/lock.service.ts:107](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/lock/lock.service.ts#L107) | Cannot verify ioredis#default himportFieldsets |
| 114 | `IOREDIS-019` | [src/technical/maintenance/maintenance-store.ts:17](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/maintenance/maintenance-store.ts#L17) | Cannot verify ioredis#default himportFieldsets |
| 115 | `IOREDIS-019` | [src/technical/outbox/outbox.runner.ts:54](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/outbox/outbox.runner.ts#L54) | Cannot verify ioredis#default himportFieldsets |
| 116 | `IOREDIS-019` | [src/technical/rate-limit/rate-limit-store.ts:23](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/rate-limit/rate-limit-store.ts#L23) | Cannot verify ioredis#default himportFieldsets |
| 117 | `IOREDIS-019` | [src/technical/signal/signal.controller.ts:73](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/signal/signal.controller.ts#L73) | Cannot verify ioredis#default himportFieldsets |
| 118 | `IOREDIS-019` | [src/technical/signal/signal.service.ts:9](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/signal/signal.service.ts#L9) | Cannot verify ioredis#default himportFieldsets |
| 119 | `NEST-ASYNC-CONTEXT-001` | [src/technical/error-reporter/error-request-context.ts:8](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/error-reporter/error-request-context.ts#L8) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 120 | `NEST-ASYNC-CONTEXT-001` | [src/technical/history/history-operation.ts:13](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/history/history-operation.ts#L13) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 121 | `NEST-ASYNC-CONTEXT-001` | [src/technical/i18n/locale-context.ts:14](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/i18n/locale-context.ts#L14) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 122 | `NEST-ASYNC-CONTEXT-001` | [src/technical/prisma/transaction-context.ts:15](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/prisma/transaction-context.ts#L15) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 123 | `NEST-ASYNC-CONTEXT-001` | [src/technical/tenancy/tenant-context.ts:19](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/tenancy/tenant-context.ts#L19) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 124 | `NEST-ASYNC-CONTEXT-001` | [src/technical/tracing/telemetry-bus.ts:117](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/tracing/telemetry-bus.ts#L117) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 125 | `NEST-ASYNC-CONTEXT-001` | [src/technical/tracing/telemetry-bus.ts:126](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/tracing/telemetry-bus.ts#L126) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 126 | `NEST-ASYNC-CONTEXT-001` | [src/technical/tracing/trace-context.ts:29](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/tracing/trace-context.ts#L29) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 127 | `NEST-GQL-005` | [packages/graphql/src/runtime/graphql/graphql.module.ts:8](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/graphql/src/runtime/graphql/graphql.module.ts#L8) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 128 | `NEST-GUARD-001` | [examples/blog-post/blog-post.controller.ts:206](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/examples/blog-post/blog-post.controller.ts#L206) | Unresolved callable member canActivate |
| 129 | `NEST-GUARD-001` | [examples/snippet/snippet.controller.ts:183](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/examples/snippet/snippet.controller.ts#L183) | Unresolved callable member canActivate |
| 130 | `NEST-GUARD-001` | [src/modules/two-factor/two-factor.spec.ts:25](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/modules/two-factor/two-factor.spec.ts#L25) | Unresolved callable member canActivate |
| 131 | `NEST-GUARD-001` | [src/technical/auth/passwordless.http.spec.ts:42](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/auth/passwordless.http.spec.ts#L42) | Unproven argument context |
| 132 | `NEST-REFLECTOR-001` | [src/technical/http/etag.interceptor.ts:23](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/http/etag.interceptor.ts#L23) | Unresolved argument of @nestjs/core#Reflector |
| 133 | `NEST-REFLECTOR-001` | [src/technical/rate-limit/rate-limit.guard.ts:44](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/rate-limit/rate-limit.guard.ts#L44) | Unresolved argument of @nestjs/core#Reflector |
| 134 | `NEST-REFLECTOR-001` | [src/technical/rate-limit/rate-limit.guard.ts:54](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/rate-limit/rate-limit.guard.ts#L54) | Unresolved argument of @nestjs/core#Reflector |
| 135 | `NEST-REFLECTOR-002` | [src/technical/admin/admin-audit.interceptor.ts:33](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/admin/admin-audit.interceptor.ts#L33) | Unresolved argument of @nestjs/core#Reflector |
| 136 | `NEST-REFLECTOR-002` | [src/technical/capabilities/capabilities.guard.ts:32](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/capabilities/capabilities.guard.ts#L32) | Unresolved argument of @nestjs/core#Reflector |
| 137 | `NEST-REFLECTOR-002` | [src/technical/capabilities/capabilities.guard.ts:46](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/capabilities/capabilities.guard.ts#L46) | Unresolved argument of @nestjs/core#Reflector |
| 138 | `NEST-REFLECTOR-002` | [src/technical/capabilities/capabilities.guard.ts:68](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/capabilities/capabilities.guard.ts#L68) | Unresolved argument of @nestjs/core#Reflector |
| 139 | `NEST-REFLECTOR-002` | [src/technical/output-cache/output-cache.interceptor.ts:45](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/output-cache/output-cache.interceptor.ts#L45) | Unresolved argument of @nestjs/core#Reflector |
| 140 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 141 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 142 | `NODEMAILER-009` | [packages/mail-smtp/src/runtime/smtp-mail.driver.ts:32](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/mail-smtp/src/runtime/smtp-mail.driver.ts#L32) | Cannot verify nodemailer#createTransport secure |
| 143 | `PG-001` | [packages/cli/src/lib/database-branch.spec.ts:36](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L36) | Unresolved argument of pg#Client |
| 144 | `PG-001` | [packages/cli/src/lib/database-branch.spec.ts:48](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L48) | Unresolved argument of pg#Client |
| 145 | `PG-001` | [packages/cli/src/lib/database-branch.spec.ts:60](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L60) | Unresolved argument of pg#Client |
| 146 | `PG-001` | [packages/cli/src/lib/database-branch.spec.ts:63](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L63) | Unresolved argument of pg#Client |
| 147 | `PG-001` | [src/technical/backup/database-backup.postgres.spec.ts:101](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L101) | Unresolved argument of pg#Client |
| 148 | `PG-001` | [src/technical/backup/database-backup.postgres.spec.ts:102](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L102) | Unresolved argument of pg#Client |
| 149 | `PG-001` | [src/technical/backup/database-backup.postgres.spec.ts:103](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L103) | Unresolved argument of pg#Client |
| 150 | `PG-001` | [src/technical/backup/database-backup.postgres.spec.ts:111](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L111) | Unresolved argument of pg#Client |
| 151 | `PG-001` | [src/technical/backup/database-backup.postgres.spec.ts:112](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L112) | Unresolved argument of pg#Client |
| 152 | `PG-001` | [src/technical/backup/database-backup.postgres.spec.ts:113](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L113) | Unresolved argument of pg#Client |
| 153 | `PG-001` | [test/parallel-setup.ts:59](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L59) | Unresolved argument of pg#Client |
| 154 | `PG-001` | [test/parallel-setup.ts:96](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L96) | Unresolved argument of pg#Client |
| 155 | `PG-001` | [test/parallel-setup.ts:102](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L102) | Unresolved argument of pg#Client |
| 156 | `PG-001` | [test/parallel-setup.ts:107](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L107) | Unresolved argument of pg#Client |
| 157 | `PG-001` | [test/parallel-setup.ts:112](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L112) | Unresolved argument of pg#Client |
| 158 | `PG-004` | [packages/cli/src/lib/database-branch.spec.ts:36](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L36) | Unresolved argument of pg#Client |
| 159 | `PG-004` | [packages/cli/src/lib/database-branch.spec.ts:48](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L48) | Unresolved argument of pg#Client |
| 160 | `PG-004` | [packages/cli/src/lib/database-branch.spec.ts:60](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L60) | Unresolved argument of pg#Client |
| 161 | `PG-004` | [packages/cli/src/lib/database-branch.spec.ts:63](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L63) | Unresolved argument of pg#Client |
| 162 | `PG-004` | [src/technical/backup/database-backup.postgres.spec.ts:101](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L101) | Unresolved argument of pg#Client |
| 163 | `PG-004` | [src/technical/backup/database-backup.postgres.spec.ts:102](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L102) | Unresolved argument of pg#Client |
| 164 | `PG-004` | [src/technical/backup/database-backup.postgres.spec.ts:103](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L103) | Unresolved argument of pg#Client |
| 165 | `PG-004` | [src/technical/backup/database-backup.postgres.spec.ts:111](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L111) | Unresolved argument of pg#Client |
| 166 | `PG-004` | [src/technical/backup/database-backup.postgres.spec.ts:112](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L112) | Unresolved argument of pg#Client |
| 167 | `PG-004` | [src/technical/backup/database-backup.postgres.spec.ts:113](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L113) | Unresolved argument of pg#Client |
| 168 | `PG-004` | [src/technical/backup/database-backup.ts:260](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.ts#L260) | Unresolved condition argument of pg#Client |
| 169 | `PG-004` | [test/parallel-setup.ts:59](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L59) | Unresolved argument of pg#Client |
| 170 | `PG-004` | [test/parallel-setup.ts:96](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L96) | Unresolved argument of pg#Client |
| 171 | `PG-004` | [test/parallel-setup.ts:102](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L102) | Unresolved argument of pg#Client |
| 172 | `PG-004` | [test/parallel-setup.ts:107](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L107) | Unresolved argument of pg#Client |
| 173 | `PG-004` | [test/parallel-setup.ts:112](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L112) | Unresolved argument of pg#Client |
| 174 | `PG-004` | [test/parallel-setup.ts:150](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L150) | Unresolved condition argument of pg#Client |
| 175 | `PG-004` | [test/parallel-setup.ts:151](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L151) | Unresolved condition argument of pg#Client |
| 176 | `PG-004` | [test/parallel-teardown.ts:34](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-teardown.ts#L34) | Unresolved condition argument of pg#Client |
| 177 | `PG-006` | [packages/cli/src/lib/database-branch.spec.ts:36](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L36) | Unresolved argument of pg#Client |
| 178 | `PG-006` | [packages/cli/src/lib/database-branch.spec.ts:48](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L48) | Unresolved argument of pg#Client |
| 179 | `PG-006` | [packages/cli/src/lib/database-branch.spec.ts:60](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L60) | Unresolved argument of pg#Client |
| 180 | `PG-006` | [packages/cli/src/lib/database-branch.spec.ts:63](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L63) | Unresolved argument of pg#Client |
| 181 | `PG-006` | [src/technical/backup/database-backup.postgres.spec.ts:101](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L101) | Unresolved argument of pg#Client |
| 182 | `PG-006` | [src/technical/backup/database-backup.postgres.spec.ts:102](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L102) | Unresolved argument of pg#Client |
| 183 | `PG-006` | [src/technical/backup/database-backup.postgres.spec.ts:103](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L103) | Unresolved argument of pg#Client |
| 184 | `PG-006` | [src/technical/backup/database-backup.postgres.spec.ts:111](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L111) | Unresolved argument of pg#Client |
| 185 | `PG-006` | [src/technical/backup/database-backup.postgres.spec.ts:112](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L112) | Unresolved argument of pg#Client |
| 186 | `PG-006` | [src/technical/backup/database-backup.postgres.spec.ts:113](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L113) | Unresolved argument of pg#Client |
| 187 | `PG-006` | [src/technical/backup/database-backup.ts:260](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.ts#L260) | Unresolved argument of pg#Client |
| 188 | `PG-006` | [test/parallel-setup.ts:59](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L59) | Unresolved argument of pg#Client |
| 189 | `PG-006` | [test/parallel-setup.ts:96](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L96) | Unresolved argument of pg#Client |
| 190 | `PG-006` | [test/parallel-setup.ts:102](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L102) | Unresolved argument of pg#Client |
| 191 | `PG-006` | [test/parallel-setup.ts:107](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L107) | Unresolved argument of pg#Client |
| 192 | `PG-006` | [test/parallel-setup.ts:112](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L112) | Unresolved argument of pg#Client |
| 193 | `PG-006` | [test/parallel-setup.ts:150](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L150) | Unresolved argument of pg#Client |
| 194 | `PG-006` | [test/parallel-setup.ts:151](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L151) | Unresolved argument of pg#Client |
| 195 | `PG-006` | [test/parallel-teardown.ts:34](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-teardown.ts#L34) | Unresolved argument of pg#Client |
| 196 | `PG-008` | [packages/cli/src/lib/database-branch.spec.ts:36](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L36) | Cannot verify pg#Client text |
| 197 | `PG-008` | [packages/cli/src/lib/database-branch.spec.ts:48](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L48) | Cannot verify pg#Client text |
| 198 | `PG-008` | [packages/cli/src/lib/database-branch.spec.ts:60](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L60) | Cannot verify pg#Client text |
| 199 | `PG-008` | [packages/cli/src/lib/database-branch.spec.ts:63](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L63) | Cannot verify pg#Client text |
| 200 | `PG-008` | [src/technical/backup/database-backup.postgres.spec.ts:101](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L101) | Cannot verify pg#Client text |
| 201 | `PG-008` | [src/technical/backup/database-backup.postgres.spec.ts:102](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L102) | Cannot verify pg#Client text |
| 202 | `PG-008` | [src/technical/backup/database-backup.postgres.spec.ts:103](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L103) | Cannot verify pg#Client text |
| 203 | `PG-008` | [src/technical/backup/database-backup.postgres.spec.ts:111](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L111) | Cannot verify pg#Client text |
| 204 | `PG-008` | [src/technical/backup/database-backup.postgres.spec.ts:112](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L112) | Cannot verify pg#Client text |
| 205 | `PG-008` | [src/technical/backup/database-backup.postgres.spec.ts:113](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L113) | Cannot verify pg#Client text |
| 206 | `PG-008` | [src/technical/backup/database-backup.ts:260](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.ts#L260) | Cannot verify pg#Client text |
| 207 | `PG-008` | [test/parallel-setup.ts:59](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L59) | Cannot verify pg#Client text |
| 208 | `PG-008` | [test/parallel-setup.ts:96](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L96) | Cannot verify pg#Client text |
| 209 | `PG-008` | [test/parallel-setup.ts:102](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L102) | Cannot verify pg#Client text |
| 210 | `PG-008` | [test/parallel-setup.ts:107](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L107) | Cannot verify pg#Client text |
| 211 | `PG-008` | [test/parallel-setup.ts:112](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L112) | Cannot verify pg#Client text |
| 212 | `PG-008` | [test/parallel-setup.ts:150](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L150) | Cannot verify pg#Client text |
| 213 | `PG-008` | [test/parallel-setup.ts:151](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L151) | Cannot verify pg#Client text |
| 214 | `PG-008` | [test/parallel-teardown.ts:34](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-teardown.ts#L34) | Cannot verify pg#Client text |
| 215 | `PG-010` | [packages/cli/src/lib/database-branch.spec.ts:36](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L36) | Unresolved argument of pg#Client |
| 216 | `PG-010` | [packages/cli/src/lib/database-branch.spec.ts:48](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L48) | Unresolved argument of pg#Client |
| 217 | `PG-010` | [packages/cli/src/lib/database-branch.spec.ts:60](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L60) | Unresolved argument of pg#Client |
| 218 | `PG-010` | [packages/cli/src/lib/database-branch.spec.ts:63](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L63) | Unresolved argument of pg#Client |
| 219 | `PG-010` | [src/technical/backup/database-backup.postgres.spec.ts:101](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L101) | Unresolved argument of pg#Client |
| 220 | `PG-010` | [src/technical/backup/database-backup.postgres.spec.ts:102](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L102) | Unresolved argument of pg#Client |
| 221 | `PG-010` | [src/technical/backup/database-backup.postgres.spec.ts:103](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L103) | Unresolved argument of pg#Client |
| 222 | `PG-010` | [src/technical/backup/database-backup.postgres.spec.ts:111](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L111) | Unresolved argument of pg#Client |
| 223 | `PG-010` | [src/technical/backup/database-backup.postgres.spec.ts:112](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L112) | Unresolved argument of pg#Client |
| 224 | `PG-010` | [src/technical/backup/database-backup.postgres.spec.ts:113](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L113) | Unresolved argument of pg#Client |
| 225 | `PG-010` | [src/technical/backup/database-backup.ts:260](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.ts#L260) | Unresolved condition argument of pg#Client |
| 226 | `PG-010` | [test/parallel-setup.ts:59](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L59) | Unresolved argument of pg#Client |
| 227 | `PG-010` | [test/parallel-setup.ts:96](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L96) | Unresolved argument of pg#Client |
| 228 | `PG-010` | [test/parallel-setup.ts:102](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L102) | Unresolved argument of pg#Client |
| 229 | `PG-010` | [test/parallel-setup.ts:107](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L107) | Unresolved argument of pg#Client |
| 230 | `PG-010` | [test/parallel-setup.ts:112](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L112) | Unresolved argument of pg#Client |
| 231 | `PG-010` | [test/parallel-setup.ts:150](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L150) | Unresolved condition argument of pg#Client |
| 232 | `PG-010` | [test/parallel-setup.ts:151](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L151) | Unresolved condition argument of pg#Client |
| 233 | `PG-010` | [test/parallel-teardown.ts:34](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-teardown.ts#L34) | Unresolved condition argument of pg#Client |
| 234 | `PG-011` | [packages/cli/src/lib/database-branch.spec.ts:46](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L46) | Cannot verify pg#Client sslnegotiation |
| 235 | `PG-011` | [packages/cli/src/lib/database-branch.spec.ts:50](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L50) | Cannot verify pg#Client sslnegotiation |
| 236 | `PG-011` | [packages/cli/src/lib/database-branch.spec.ts:74](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L74) | Cannot verify pg#Client sslnegotiation |
| 237 | `PG-011` | [packages/cli/src/lib/database-branch.spec.ts:98](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L98) | Cannot verify pg#Client sslnegotiation |
| 238 | `PG-011` | [packages/cli/src/lib/database-branch.spec.ts:119](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-branch.spec.ts#L119) | Cannot verify pg#Client sslnegotiation |
| 239 | `PG-011` | [packages/cli/src/lib/database-session.ts:21](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/database-session.ts#L21) | Cannot verify pg#Client sslnegotiation |
| 240 | `PG-011` | [packages/cli/src/lib/infra-checks.ts:89](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/packages/cli/src/lib/infra-checks.ts#L89) | Cannot verify pg#Client sslnegotiation |
| 241 | `PG-011` | [src/technical/backup/database-backup.postgres.spec.ts:25](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L25) | Cannot verify pg#Client sslnegotiation |
| 242 | `PG-011` | [src/technical/backup/database-backup.postgres.spec.ts:99](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.postgres.spec.ts#L99) | Cannot verify pg#Client sslnegotiation |
| 243 | `PG-011` | [src/technical/backup/database-backup.ts:247](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/backup/database-backup.ts#L247) | Cannot verify pg#Client sslnegotiation |
| 244 | `PG-011` | [test/parallel-setup.ts:134](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-setup.ts#L134) | Cannot verify pg#Client sslnegotiation |
| 245 | `PG-011` | [test/parallel-teardown.ts:24](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/test/parallel-teardown.ts#L24) | Cannot verify pg#Client sslnegotiation |
| 246 | `PRISMA-001` | [src/technical/prisma/prisma.client.ts:295](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/prisma/prisma.client.ts#L295) | A condition decides whether @prisma/client#PrismaClient runs |
| 247 | `PRISMA-001` | [src/technical/prisma/tenant-rls.spec.ts:78](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/prisma/tenant-rls.spec.ts#L78) | Unresolved argument of @prisma/client#PrismaClient |
| 248 | `PRISMA-001` | [src/technical/prisma/tenant-rls.spec.ts:87](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/prisma/tenant-rls.spec.ts#L87) | Unresolved argument of @prisma/client#PrismaClient |
| 249 | `PRISMA-001` | [src/technical/prisma/tenant-rls.spec.ts:99](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/prisma/tenant-rls.spec.ts#L99) | Unresolved argument of @prisma/client#PrismaClient |
| 250 | `PRISMA-001` | [src/technical/privacy/privacy-retention.task.ts:45](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/privacy/privacy-retention.task.ts#L45) | Unresolved argument of @prisma/client#PrismaClient |
| 251 | `PRISMA-004` | [src/technical/vector/vector-store.spec.ts:318](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/vector/vector-store.spec.ts#L318) | Unresolved argument of @prisma/client#PrismaClient |
| 252 | `PRISMA-009` | [src/technical/vector/vector-store.spec.ts:302](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/vector/vector-store.spec.ts#L302) | Unresolved argument of @prisma/client#PrismaClient |
| 253 | `PRISMA-009` | [src/technical/vector/vector-store.spec.ts:318](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/vector/vector-store.spec.ts#L318) | Unresolved argument of @prisma/client#PrismaClient |
| 254 | `PRISMA-010` | [src/technical/outbox/outbox-atomicity.spec.ts:98](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/outbox/outbox-atomicity.spec.ts#L98) | Unresolved argument of @prisma/client#PrismaClient |
| 255 | `PRISMA-010` | [src/technical/outbox/outbox-atomicity.spec.ts:101](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/outbox/outbox-atomicity.spec.ts#L101) | Unresolved argument of @prisma/client#PrismaClient |
| 256 | `PRISMA-010` | [src/technical/outbox/outbox-atomicity.spec.ts:110](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/outbox/outbox-atomicity.spec.ts#L110) | Unresolved argument of @prisma/client#PrismaClient |
| 257 | `PRISMA-010` | [src/technical/outbox/outbox-atomicity.spec.ts:113](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/outbox/outbox-atomicity.spec.ts#L113) | Unresolved argument of @prisma/client#PrismaClient |
| 258 | `PRISMA-010` | [src/technical/prisma/tenant-rls.spec.ts:35](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/prisma/tenant-rls.spec.ts#L35) | Unresolved argument of @prisma/client#PrismaClient |
| 259 | `PRISMA-010` | [src/technical/prisma/tenant-rls.spec.ts:38](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/prisma/tenant-rls.spec.ts#L38) | Unresolved argument of @prisma/client#PrismaClient |
| 260 | `PRISMA-010` | [src/technical/prisma/tenant-rls.spec.ts:41](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/prisma/tenant-rls.spec.ts#L41) | Unresolved argument of @prisma/client#PrismaClient |
| 261 | `PRISMA-010` | [src/technical/prisma/tenant-rls.spec.ts:59](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/prisma/tenant-rls.spec.ts#L59) | Unresolved argument of @prisma/client#PrismaClient |
| 262 | `PRISMA-010` | [src/technical/prisma/tenant-rls.spec.ts:62](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/prisma/tenant-rls.spec.ts#L62) | Unresolved argument of @prisma/client#PrismaClient |
| 263 | `PRISMA-010` | [src/technical/prisma/tenant-rls.spec.ts:65](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/prisma/tenant-rls.spec.ts#L65) | Unresolved argument of @prisma/client#PrismaClient |
| 264 | `PRISMA-010` | [src/technical/vector/vector-store.spec.ts:44](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/vector/vector-store.spec.ts#L44) | Unresolved argument of @prisma/client#PrismaClient |
| 265 | `PRISMA-010` | [src/technical/vector/vector-store.spec.ts:79](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/vector/vector-store.spec.ts#L79) | Unresolved argument of @prisma/client#PrismaClient |
| 266 | `PRISMA-010` | [src/technical/vector/vector-store.spec.ts:90](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/vector/vector-store.spec.ts#L90) | Unresolved argument of @prisma/client#PrismaClient |
| 267 | `PRISMA-010` | [src/technical/vector/vector-store.spec.ts:93](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/vector/vector-store.spec.ts#L93) | Unresolved argument of @prisma/client#PrismaClient |
| 268 | `PRISMA-010` | [src/technical/vector/vector-store.spec.ts:96](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/vector/vector-store.spec.ts#L96) | Unresolved argument of @prisma/client#PrismaClient |
| 269 | `PRISMA-010` | [src/technical/vector/vector-store.spec.ts:102](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/vector/vector-store.spec.ts#L102) | Unresolved argument of @prisma/client#PrismaClient |
| 270 | `PRISMA-010` | [src/technical/vector/vector-store.spec.ts:105](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/vector/vector-store.spec.ts#L105) | Unresolved argument of @prisma/client#PrismaClient |
| 271 | `PRISMA-010` | [src/technical/vector/vector-store.spec.ts:108](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/vector/vector-store.spec.ts#L108) | Unresolved argument of @prisma/client#PrismaClient |
| 272 | `PRISMA-010` | [src/technical/vector/vector-store.spec.ts:122](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/vector/vector-store.spec.ts#L122) | Unresolved argument of @prisma/client#PrismaClient |
| 273 | `PRISMA-010` | [src/technical/vector/vector-store.spec.ts:123](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/vector/vector-store.spec.ts#L123) | Unresolved argument of @prisma/client#PrismaClient |
| 274 | `PRISMA-010` | [src/technical/vector/vector-store.spec.ts:124](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/vector/vector-store.spec.ts#L124) | Unresolved argument of @prisma/client#PrismaClient |
| 275 | `PRISMA-010` | [src/technical/vector/vector-store.spec.ts:130](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/vector/vector-store.spec.ts#L130) | Unresolved argument of @prisma/client#PrismaClient |
| 276 | `PRISMA-010` | [src/technical/vector/vector-store.spec.ts:267](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/vector/vector-store.spec.ts#L267) | Unresolved argument of @prisma/client#PrismaClient |
| 277 | `SUPERTEST-001` | [src/modules/notifier/notification-preferences.http.spec.ts:85](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/modules/notifier/notification-preferences.http.spec.ts#L85) | Unresolved argument of supertest#default |
| 278 | `SUPERTEST-001` | [src/modules/scim/scim.http.spec.ts:77](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/modules/scim/scim.http.spec.ts#L77) | Unresolved argument of supertest#default |
| 279 | `SUPERTEST-001` | [src/modules/scim/scim.http.spec.ts:281](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/modules/scim/scim.http.spec.ts#L281) | Unresolved argument of supertest#default |
| 280 | `SUPERTEST-001` | [src/modules/two-factor/two-factor.spec.ts:65](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/modules/two-factor/two-factor.spec.ts#L65) | Unresolved argument of supertest#default |
| 281 | `ZOD-027` | [src/technical/config/module-env.ts:20](https://github.com/techmefr/HeryJs/blob/43cab961cfa2d197be6622910daec3501a8821a6/src/technical/config/module-env.ts#L20) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 4,258 | 4 | 0 |
| `zod` | 4.6.7 | 0 | 484 | 1 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 300 | 31 | 1 |
| `pg` | 8.23.1 | 0 | 74 | 103 | 54 |
| `ioredis` | 6.1.1 | 0 | 14 | 101 | 9 |
| `@nestjs/testing` | 12.6.3 | 0 | 77 | 2 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 34 | 20 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 34 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1186.0 | 0 | 4 | 14 | 3 |
| `helmet` | 8.3.1 | 0 | 0 | 0 | 16 |
| `vitest` | 5.1.2 | 0 | 14 | 0 | 0 |
| `express` | 5.3.0 | 0 | 13 | 0 | 0 |
| `bullmq` | 6.7.13 | 0 | 8 | 3 | 0 |
| `nodemailer` | 10.6.4 | 0 | 5 | 1 | 4 |
| `pino` | 10.4.0 | 0 | 5 | 0 | 2 |
| `astro` | 7.4.14 | 0 | 5 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 5 | 0 | 0 |
| `socket.io` | 4.8.4 | 0 | 4 | 0 | 0 |
| `@apollo/server` | 5.5.4 | 0 | 0 | 0 | 1 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/graphql` | 14.2.2 | 0 | 0 | 1 | 0 |
| `graphql` | 16.15.0 | 0 | 0 | 0 | 1 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 0 | 0 |
| `@nestjs/websockets` | 12.6.3 | 0 | 0 | 0 | 0 |
| `better-auth` | 1.7.30 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **5,339** | **281** | **91** |

<details>
<summary>Results by rule (115 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 1 | 0 | 0 |
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 2 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 2 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 8 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 6 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 1 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 2 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 2 |
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 7 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 1 | 1 | 0 |
| [`BULLMQ-004`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 12 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 2 |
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
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 4 | 0 | 0 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 2 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 18 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 18 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 11 | 7 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 8 | 0 | 2 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 18 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 18 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 18 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 8 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 28 | 4 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 6 | 0 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 22 | 0 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 11 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 3 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 5 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 2 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 75 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 11 | 15 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 3 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 7 | 19 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 7 | 19 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 19 | 7 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 11 | 0 | 15 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 7 | 19 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 12 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 12 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 10 | 0 | 2 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 7 | 0 | 3 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 11 | 0 | 15 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 1 | 0 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 1 | 0 | 0 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 11 | 5 | 0 |
| [`PRISMA-004`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766) | 0 | 1 | 1 | 0 |
| [`PRISMA-005`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658) | 0 | 25 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 11 | 0 | 0 |
| [`PRISMA-009`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766) | 0 | 0 | 2 | 0 |
| [`PRISMA-010`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658) | 0 | 2 | 23 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 32 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 32 | 0 | 0 |
| [`PRISMA-014`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/core/request/createPrismaPromise.ts#L24-L74) | 0 | 26 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 32 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 32 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 32 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 32 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 32 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 2 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 3 | 0 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 4 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 639 | 4 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 2,266 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 640 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 712 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 11 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 5 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 6 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 88 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 34 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 49 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 300 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.4 (rules cover 6.x), `graphql` 16.15.0 (rules cover 17.x), `helmet` 8.3.1 (rules cover 9.x).
- **No matching code.** The rules for `@nestjs/schedule`, `@nestjs/terminus`, `@nestjs/websockets`, `better-auth` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/bullmq`, `@nestjs/schedule`, `@nestjs/websockets`, `astro`, `vitest`, so their rules did not run.
- **No rule pack.** 86 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@astrojs/mdx`, `@astrojs/starlight`, `@aws-sdk/s3-request-presigner`, `@better-auth/passkey`, `@bull-board/api`, `@bull-board/express`, `@elastic/elasticsearch`, `@eslint/eslintrc`, `@eslint/js`, `@faker-js/faker`, `@fontsource-variable/familjen-grotesk`, `@fontsource-variable/jetbrains-mono`, `@modelcontextprotocol/sdk`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/observe`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@node-saml/node-saml`, `@opentelemetry/api`, `@opentelemetry/api-logs`, `@opentelemetry/context-async-hooks`, `@opentelemetry/core`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace`, `@opentelemetry/sdk-trace-base`, `@prisma/adapter-pg`, `@prometheus-io/client`, `@swc/cli`, `@swc/core`, `@types/express`, `@types/jest`, `@types/node`, `@types/nodemailer`, `@types/pdfkit`, `@types/pg`, `@types/prompts`, `@types/sanitize-html`, `@types/semver`, `@types/supertest`, `@xmldom/xmldom`, `commander`, `cron`, `dependency-cruiser`, `eslint`, `eslint-config-prettier`, `eslint-plugin-astro`, `eslint-plugin-prettier`, `exceljs`, `globals`, `jest`, `js-yaml`, `jsdom`, `livekit-server-sdk`, `lucide`, `lucide-static`, `meilisearch`, `nestjs-pino`, `ofetch`, `oxlint`, `oxlint-tsgolint`, `pdfkit`, `picocolors`, `pino-http`, `pino-pretty`, `prettier`, `prettier-plugin-astro`, `prisma`, `prompts`, `reflect-metadata`, `sanitize-html`, `semver`, `sharp`, `socket.io-client`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`, `xml-crypto`, `xpath`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/techmefr/HeryJs.git
cd HeryJs
git checkout 43cab961cfa2d197be6622910daec3501a8821a6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
