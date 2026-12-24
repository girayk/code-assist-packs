# bimtheon-studio/ardha-app

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [bimtheon-studio/ardha-app](https://github.com/bimtheon-studio/ardha-app) |
| Commit | [`edceb92`](https://github.com/bimtheon-studio/ardha-app/tree/edceb921c13e8711fead8a01d51af6bde238663f) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 286 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,162 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 2,041 | The code follows the rule |
| Open | 98 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 22 | The rule does not concern this place or the installed version |
| **Total** | **2,162** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bimtheon-studio__ardha-app.csv](bimtheon-studio__ardha-app.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `NEST-QUEUE-004`, 1 place

| | |
|---|---|
| Rule | `NEST-QUEUE-004` ([source](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209)) |
| Severity | Warning |
| Library | `@nestjs/bullmq` 12.0.0 |
| Review | Not reviewed |

**Problem.** "lookups" (context: default) is not registered via BullModule.registerQueue in GeoModule.

**Fix.** Register the queue with BullModule.registerQueue in the owning module, or import a module that exports the queue provider.

<details>
<summary>The place</summary>

- [src/geo/lookups.ts:38](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/geo/lookups.ts#L38)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 65 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 19 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 14 | Another function builds it. |
| **Total** | **98** | |

<details>
<summary>All 98 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/shared/files.ts:89](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/shared/files.ts#L89) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/shared/files.ts:94](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/shared/files.ts#L94) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/shared/files.ts:103](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/shared/files.ts#L103) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 4 | `AWS-S3-005` | [src/shared/files.ts:89](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/shared/files.ts#L89) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 5 | `AWS-S3-005` | [src/shared/files.ts:94](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/shared/files.ts#L94) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 6 | `AWS-S3-005` | [src/shared/files.ts:103](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/shared/files.ts#L103) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 7 | `BULLMQ-004` | [src/geo/lookups.ts:49](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/geo/lookups.ts#L49) | Unresolved argument of bullmq#QueueEvents |
| 8 | `DRIZZLE-005` | [src/geo/market.repository.ts:108](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/geo/market.repository.ts#L108) | Unresolved argument of drizzle-orm#sql.join |
| 9 | `DRIZZLE-005` | [src/geo/market.repository.ts:127](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/geo/market.repository.ts#L127) | Unresolved argument of drizzle-orm#sql.join |
| 10 | `DRIZZLE-005` | [src/geo/source-states.repository.ts:34](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/geo/source-states.repository.ts#L34) | Unresolved argument of drizzle-orm#sql.join |
| 11 | `IOREDIS-009` | [e2e/stack.ts:34](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/e2e/stack.ts#L34) | Cannot verify ioredis#Redis protocol |
| 12 | `IOREDIS-009` | [src/shared/redis.ts:14](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/shared/redis.ts#L14) | Cannot verify ioredis#Redis protocol |
| 13 | `IOREDIS-009` | [test/market-cli.test.ts:30](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/test/market-cli.test.ts#L30) | Cannot verify ioredis#Redis protocol |
| 14 | `IOREDIS-009` | [test/study-cli.test.ts:37](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/test/study-cli.test.ts#L37) | Cannot verify ioredis#Redis protocol |
| 15 | `IOREDIS-010` | [e2e/stack.ts:34](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/e2e/stack.ts#L34) | Cannot verify ioredis#Redis sentinels |
| 16 | `IOREDIS-010` | [src/shared/redis.ts:14](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/shared/redis.ts#L14) | Cannot verify ioredis#Redis sentinels |
| 17 | `IOREDIS-010` | [test/market-cli.test.ts:30](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/test/market-cli.test.ts#L30) | Cannot verify ioredis#Redis sentinels |
| 18 | `IOREDIS-010` | [test/study-cli.test.ts:37](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/test/study-cli.test.ts#L37) | Cannot verify ioredis#Redis sentinels |
| 19 | `IOREDIS-011` | [e2e/stack.ts:34](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/e2e/stack.ts#L34) | Cannot verify ioredis#Redis name |
| 20 | `IOREDIS-011` | [src/shared/redis.ts:14](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/shared/redis.ts#L14) | Cannot verify ioredis#Redis name |
| 21 | `IOREDIS-011` | [test/market-cli.test.ts:30](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/test/market-cli.test.ts#L30) | Cannot verify ioredis#Redis name |
| 22 | `IOREDIS-011` | [test/study-cli.test.ts:37](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/test/study-cli.test.ts#L37) | Cannot verify ioredis#Redis name |
| 23 | `IOREDIS-016` | [e2e/stack.ts:34](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/e2e/stack.ts#L34) | Cannot verify ioredis#Redis retryStrategy |
| 24 | `IOREDIS-016` | [src/shared/redis.ts:14](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/shared/redis.ts#L14) | Cannot verify ioredis#Redis retryStrategy |
| 25 | `IOREDIS-016` | [test/market-cli.test.ts:30](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/test/market-cli.test.ts#L30) | Cannot verify ioredis#Redis retryStrategy |
| 26 | `IOREDIS-016` | [test/study-cli.test.ts:37](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/test/study-cli.test.ts#L37) | Cannot verify ioredis#Redis retryStrategy |
| 27 | `IOREDIS-017` | [e2e/stack.ts:34](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/e2e/stack.ts#L34) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 28 | `IOREDIS-017` | [src/shared/redis.ts:14](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/shared/redis.ts#L14) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 29 | `IOREDIS-017` | [test/market-cli.test.ts:30](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/test/market-cli.test.ts#L30) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 30 | `IOREDIS-017` | [test/study-cli.test.ts:37](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/test/study-cli.test.ts#L37) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 31 | `IOREDIS-019` | [e2e/stack.ts:34](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/e2e/stack.ts#L34) | Cannot verify ioredis#Redis himportFieldsets |
| 32 | `IOREDIS-019` | [src/shared/redis.ts:14](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/shared/redis.ts#L14) | Cannot verify ioredis#Redis himportFieldsets |
| 33 | `IOREDIS-019` | [test/market-cli.test.ts:30](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/test/market-cli.test.ts#L30) | Cannot verify ioredis#Redis himportFieldsets |
| 34 | `IOREDIS-019` | [test/study-cli.test.ts:37](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/test/study-cli.test.ts#L37) | Cannot verify ioredis#Redis himportFieldsets |
| 35 | `NEST-DI-006` | [src/geo/cadastre.service.ts:67](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/geo/cadastre.service.ts#L67) | Unsupported or implicit key |
| 36 | `NEST-DI-006` | [src/geo/lookups.ts:38](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/geo/lookups.ts#L38) | Unsupported or implicit key |
| 37 | `NEST-DI-006` | [src/studies/studies.jobs.ts:34](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/studies/studies.jobs.ts#L34) | Unsupported or implicit key |
| 38 | `NEST-DI-006` | [src/worker/maintenance.ts:81](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/worker/maintenance.ts#L81) | Unsupported or implicit key |
| 39 | `NEST-DI-009` | [src/geo/cadastre.service.ts:67](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/geo/cadastre.service.ts#L67) | Unsupported or implicit key |
| 40 | `NEST-DI-009` | [src/geo/lookups.ts:38](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/geo/lookups.ts#L38) | Unsupported or implicit key |
| 41 | `NEST-DI-009` | [src/studies/studies.jobs.ts:34](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/studies/studies.jobs.ts#L34) | Unsupported or implicit key |
| 42 | `NEST-DI-009` | [src/worker/maintenance.ts:81](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/worker/maintenance.ts#L81) | Unsupported or implicit key |
| 43 | `NEST-MOD-001` | [src/geo/geo.module.ts:22](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/geo/geo.module.ts#L22) | Unresolved import marker |
| 44 | `NEST-MOD-001` | [src/shared/queues.ts:34](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/shared/queues.ts#L34) | Unresolved import marker |
| 45 | `NEST-MOD-001` | [src/studies/studies.module.ts:18](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/studies/studies.module.ts#L18) | Unresolved import marker |
| 46 | `NEST-MOD-001` | [src/worker/worker.module.ts:30](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/worker/worker.module.ts#L30) | Unresolved import marker |
| 47 | `NEST-MOD-001` | [src/worker/worker.module.ts:39](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/worker/worker.module.ts#L39) | Unresolved import marker |
| 48 | `NEST-MOD-002` | [src/geo/geo.module.ts:22](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/geo/geo.module.ts#L22) | Unresolved import marker |
| 49 | `NEST-MOD-002` | [src/shared/queues.ts:34](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/shared/queues.ts#L34) | Unresolved import marker |
| 50 | `NEST-MOD-002` | [src/studies/studies.module.ts:18](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/studies/studies.module.ts#L18) | Unresolved import marker |
| 51 | `NEST-MOD-002` | [src/worker/worker.module.ts:30](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/worker/worker.module.ts#L30) | Unresolved import marker |
| 52 | `NEST-MOD-002` | [src/worker/worker.module.ts:39](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/worker/worker.module.ts#L39) | Unresolved import marker |
| 53 | `NEST-MOD-003` | [src/geo/geo.module.ts:22](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/geo/geo.module.ts#L22) | Unresolved import marker |
| 54 | `NEST-MOD-003` | [src/shared/queues.ts:34](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/shared/queues.ts#L34) | Unresolved import marker |
| 55 | `NEST-MOD-003` | [src/studies/studies.module.ts:18](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/studies/studies.module.ts#L18) | Unresolved import marker |
| 56 | `NEST-MOD-003` | [src/worker/worker.module.ts:30](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/worker/worker.module.ts#L30) | Unresolved import marker |
| 57 | `NEST-MOD-003` | [src/worker/worker.module.ts:39](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/worker/worker.module.ts#L39) | Unresolved import marker |
| 58 | `NEST-MOD-004` | [src/geo/geo.module.ts:22](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/geo/geo.module.ts#L22) | Unresolved collection entry |
| 59 | `NEST-MOD-004` | [src/shared/queues.ts:34](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/shared/queues.ts#L34) | Unresolved collection entry |
| 60 | `NEST-MOD-004` | [src/studies/studies.module.ts:18](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/studies/studies.module.ts#L18) | Unresolved collection entry |
| 61 | `NEST-MOD-004` | [src/worker/worker.module.ts:30](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/worker/worker.module.ts#L30) | Unresolved collection entry |
| 62 | `NEST-MOD-004` | [src/worker/worker.module.ts:39](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/worker/worker.module.ts#L39) | Unresolved collection entry |
| 63 | `NEST-MOD-005` | [src/geo/geo.module.ts:22](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/geo/geo.module.ts#L22) | Unresolved collection entry |
| 64 | `NEST-MOD-005` | [src/shared/queues.ts:34](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/shared/queues.ts#L34) | Unresolved collection entry |
| 65 | `NEST-MOD-005` | [src/studies/studies.module.ts:18](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/studies/studies.module.ts#L18) | Unresolved collection entry |
| 66 | `NEST-MOD-005` | [src/worker/worker.module.ts:30](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/worker/worker.module.ts#L30) | Unresolved collection entry |
| 67 | `NEST-MOD-005` | [src/worker/worker.module.ts:39](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/worker/worker.module.ts#L39) | Unresolved collection entry |
| 68 | `NEST-MOD-008` | [src/geo/geo.module.ts:22](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/geo/geo.module.ts#L22) | Unresolved collection entry |
| 69 | `NEST-MOD-008` | [src/studies/studies.module.ts:18](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/studies/studies.module.ts#L18) | Unresolved collection entry |
| 70 | `NEST-MOD-009` | [src/geo/geo.module.ts:22](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/geo/geo.module.ts#L22) | Unresolved local export token |
| 71 | `NEST-MOD-009` | [src/studies/studies.module.ts:18](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/studies/studies.module.ts#L18) | Unresolved local export token |
| 72 | `NEST-QUEUE-001` | [src/worker/cadastre.processor.ts:10](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/worker/cadastre.processor.ts#L10) | Unresolved participant shape |
| 73 | `NEST-QUEUE-001` | [src/worker/lookups.processor.ts:11](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/worker/lookups.processor.ts#L11) | Unresolved participant shape |
| 74 | `NEST-QUEUE-001` | [src/worker/maintenance.ts:52](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/worker/maintenance.ts#L52) | Unresolved participant shape |
| 75 | `NEST-QUEUE-001` | [src/worker/studies.processor.ts:12](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/worker/studies.processor.ts#L12) | Unresolved participant shape |
| 76 | `NEST-REFLECTOR-001` | [src/routes/http/session.guard.ts:47](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/routes/http/session.guard.ts#L47) | Unresolved argument of @nestjs/core#Reflector |
| 77 | `NEST-REFLECTOR-001` | [src/routes/http/session.guard.ts:48](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/src/routes/http/session.guard.ts#L48) | Unresolved argument of @nestjs/core#Reflector |
| 78 | `TQ-QUERY-002` | [frontend/src/App.tsx:57](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/App.tsx#L57) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 79 | `TQ-QUERY-006` | [frontend/src/auth/session.ts:20](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/auth/session.ts#L20) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 80 | `TQ-QUERY-006` | [frontend/src/map/api.ts:19](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/map/api.ts#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 81 | `TQ-QUERY-006` | [frontend/src/map/api.ts:25](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/map/api.ts#L25) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 82 | `TQ-QUERY-006` | [frontend/src/map/api.ts:43](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/map/api.ts#L43) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 83 | `TQ-QUERY-006` | [frontend/src/map/api.ts:56](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/map/api.ts#L56) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 84 | `TQ-QUERY-006` | [frontend/src/map/api.ts:91](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/map/api.ts#L91) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 85 | `TQ-QUERY-006` | [frontend/src/studies/api.ts:18](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/studies/api.ts#L18) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 86 | `TQ-QUERY-006` | [frontend/src/studies/api.ts:27](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/studies/api.ts#L27) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 87 | `TQ-QUERY-006` | [frontend/src/studies/market-api.ts:16](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/studies/market-api.ts#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 88 | `TQ-QUERY-006` | [frontend/src/studies/risks-api.ts:14](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/studies/risks-api.ts#L14) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 89 | `TQ-QUERY-007` | [frontend/src/map/api.ts:74](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/map/api.ts#L74) | Cannot verify @tanstack/react-query#useQueries queries |
| 90 | `TQ-QUERY-012` | [frontend/src/map/api.ts:25](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/map/api.ts#L25) | Cannot verify @tanstack/react-query#useQuery enabled |
| 91 | `TQ-QUERY-012` | [frontend/src/map/api.ts:43](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/map/api.ts#L43) | Cannot verify @tanstack/react-query#useQuery enabled |
| 92 | `TQ-QUERY-012` | [frontend/src/map/api.ts:56](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/map/api.ts#L56) | Cannot verify @tanstack/react-query#useQuery enabled |
| 93 | `TQ-QUERY-012` | [frontend/src/map/api.ts:91](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/map/api.ts#L91) | Cannot verify @tanstack/react-query#useQuery enabled |
| 94 | `TQ-QUERY-012` | [frontend/src/map/api.ts:102](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/map/api.ts#L102) | Cannot verify @tanstack/react-query#useQuery enabled |
| 95 | `TQ-QUERY-012` | [frontend/src/studies/api.ts:27](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/studies/api.ts#L27) | Cannot verify @tanstack/react-query#useQuery enabled |
| 96 | `TQ-QUERY-013` | [frontend/src/App.tsx:54](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/App.tsx#L54) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 97 | `TQ-QUERY-013` | [frontend/src/components/Shell.test.tsx:14](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/components/Shell.test.tsx#L14) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 98 | `TQ-QUERY-013` | [frontend/src/map/panels.test.tsx:23](https://github.com/bimtheon-studio/ardha-app/blob/edceb921c13e8711fead8a01d51af6bde238663f/frontend/src/map/panels.test.tsx#L23) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.1.1 | 0 | 530 | 39 | 6 |
| `zod` | 4.6.5 | 0 | 567 | 0 | 3 |
| `@testing-library/user-event` | 14.6.7 | 0 | 288 | 0 | 0 |
| `supertest` | 7.3.0 | 0 | 179 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 171 | 0 | 7 |
| `@tanstack/react-query` | 5.104.0 | 0 | 113 | 21 | 0 |
| `react` | 19.3.0 | 0 | 84 | 0 | 0 |
| `vitest` | 5.0.2 | 0 | 65 | 0 | 0 |
| `ioredis` | 6.0.0 | 0 | 2 | 24 | 0 |
| `drizzle-orm` | 0.45.3 | 0 | 17 | 3 | 0 |
| `@aws-sdk/client-s3` | 3.1143.0 | 0 | 2 | 6 | 4 |
| `@nestjs/bullmq` | 12.0.0 | 1 | 6 | 4 | 1 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 5 | 0 | 1 |
| `@nestjs/testing` | 12.1.1 | 0 | 4 | 0 | 0 |
| `@nestjs/throttler` | 6.7.1 | 0 | 3 | 0 | 0 |
| `bullmq` | 6.3.10 | 0 | 1 | 1 | 0 |
| `vite` | 8.3.1 | 0 | 2 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 1 | 0 | 0 |
| `pino` | 10.3.1 | 0 | 0 | 0 | 0 |
| `react-router` | 8.4.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **2,041** | **98** | **22** |

<details>
<summary>Results by rule (102 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 3 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 3 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 3 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-004`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 16 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 3 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 4 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 4 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 4 | 0 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 1 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 4 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 4 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 4 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 16 | 0 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 16 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 17 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 143 | 4 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 143 | 4 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 11 | 5 | 2 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 11 | 5 | 2 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 11 | 5 | 2 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 13 | 5 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 13 | 5 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 61 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 55 | 2 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 2 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 17 | 0 | 0 |
| [`NEST-QUEUE-001`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.explorer.ts#L112-L113) | 0 | 0 | 4 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 1 | 2 | 0 | 1 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 3 | 0 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 4 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 13 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 20 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 10 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 28 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 12 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 111 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 55 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 7 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 7 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 7 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 18 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 130 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 7 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 127 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 24 | 0 | 0 |
| [`TLUE-003`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 2 | 0 | 0 |
| [`TLUE-006`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L55) | 0 | 5 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 103 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 27 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 24 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 3 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 2 | 10 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 6 | 6 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 3 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 24 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 13 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 51 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 6 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 5 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 5 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 132 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 34 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 72 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 309 | 0 | 3 |

</details>

## Not covered

- **No matching code.** The rules for `pino`, `react-router`, `rxjs`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `pg`, so their rules did not run.
- **No rule pack.** 45 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@fontsource-variable/inter-tight`, `@fontsource/jetbrains-mono`, `@nestjs/common`, `@nestjs/platform-express`, `@node-rs/argon2`, `@playwright/test`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-slot`, `@swc/cli`, `@swc/core`, `@tailwindcss/vite`, `@testing-library/jest-dom`, `@types/cookie-parser`, `@types/express`, `@types/leaflet`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@vitest/coverage-v8`, `chokidar`, `class-variance-authority`, `clsx`, `drizzle-kit`, `eslint`, `eslint-plugin-react-hooks`, `globals`, `happy-dom`, `leaflet`, `lucide-react`, `nest-commander`, `nest-commander-testing`, `nestjs-pino`, `pino-http`, `pino-pretty`, `react-leaflet`, `reflect-metadata`, `sharp`, `tailwind-merge`, `typescript`, `typescript-eslint`, `unplugin-swc`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bimtheon-studio/ardha-app.git
cd ardha-app
git checkout edceb921c13e8711fead8a01d51af6bde238663f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
