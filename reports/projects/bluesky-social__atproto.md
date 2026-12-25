# bluesky-social/atproto

The scan reported no problems. 101 of the 3,103 checks stayed open.

| | |
|---|---|
| Project | [bluesky-social/atproto](https://github.com/bluesky-social/atproto) |
| Commit | [`ffb1c16`](https://github.com/bluesky-social/atproto/tree/ffb1c16a9db8ce50130efab334747d501015afb2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,978 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,103 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,072 | The code follows the rule |
| Open | 101 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,930 | The rule does not concern this place or the installed version |
| **Total** | **3,103** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bluesky-social__atproto.csv.gz](bluesky-social__atproto.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 75 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 26 | It is added in a way that the source does not show completely. |
| **Total** | **101** | |

<details>
<summary>All 101 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [packages/aws/src/s3.ts:340](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/aws/src/s3.ts#L340) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 2 | `AWS-S3-005` | [packages/aws/src/s3.ts:340](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/aws/src/s3.ts#L340) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 3 | `AWS-S3-007` | [packages/aws/src/s3.ts:117](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/aws/src/s3.ts#L117) | Cannot verify @aws-sdk/client-s3#S3 s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEnabled, |
| 4 | `AWS-S3-008` | [packages/aws/src/s3.ts:117](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/aws/src/s3.ts#L117) | Cannot verify @aws-sdk/client-s3#S3 maxAttempts, retryMode |
| 5 | `IOREDIS-009` | [packages/bsky/src/redis.ts:22](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/bsky/src/redis.ts#L22) | A condition decides whether ioredis#Redis runs |
| 6 | `IOREDIS-009` | [packages/bsky/src/redis.ts:32](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/bsky/src/redis.ts#L32) | A condition decides whether ioredis#Redis runs |
| 7 | `IOREDIS-009` | [packages/oauth/oauth-provider/src/lib/redis.ts:19](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider/src/lib/redis.ts#L19) | A condition decides whether ioredis#Redis runs |
| 8 | `IOREDIS-009` | [packages/oauth/oauth-provider/src/lib/redis.ts:30](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider/src/lib/redis.ts#L30) | A condition decides whether ioredis#Redis runs |
| 9 | `IOREDIS-009` | [packages/pds/src/redis.ts:9](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/pds/src/redis.ts#L9) | Cannot verify ioredis#Redis protocol |
| 10 | `IOREDIS-010` | [packages/bsky/src/redis.ts:22](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/bsky/src/redis.ts#L22) | A condition decides whether ioredis#Redis runs |
| 11 | `IOREDIS-010` | [packages/bsky/src/redis.ts:32](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/bsky/src/redis.ts#L32) | A condition decides whether ioredis#Redis runs |
| 12 | `IOREDIS-010` | [packages/oauth/oauth-provider/src/lib/redis.ts:19](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider/src/lib/redis.ts#L19) | A condition decides whether ioredis#Redis runs |
| 13 | `IOREDIS-010` | [packages/oauth/oauth-provider/src/lib/redis.ts:30](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider/src/lib/redis.ts#L30) | A condition decides whether ioredis#Redis runs |
| 14 | `IOREDIS-010` | [packages/pds/src/redis.ts:9](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/pds/src/redis.ts#L9) | Cannot verify ioredis#Redis sentinels |
| 15 | `IOREDIS-011` | [packages/bsky/src/redis.ts:22](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/bsky/src/redis.ts#L22) | A condition decides whether ioredis#Redis runs |
| 16 | `IOREDIS-011` | [packages/bsky/src/redis.ts:32](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/bsky/src/redis.ts#L32) | A condition decides whether ioredis#Redis runs |
| 17 | `IOREDIS-011` | [packages/oauth/oauth-provider/src/lib/redis.ts:19](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider/src/lib/redis.ts#L19) | A condition decides whether ioredis#Redis runs |
| 18 | `IOREDIS-011` | [packages/oauth/oauth-provider/src/lib/redis.ts:30](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider/src/lib/redis.ts#L30) | A condition decides whether ioredis#Redis runs |
| 19 | `IOREDIS-011` | [packages/pds/src/redis.ts:9](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/pds/src/redis.ts#L9) | Cannot verify ioredis#Redis name |
| 20 | `IOREDIS-016` | [packages/bsky/src/redis.ts:22](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/bsky/src/redis.ts#L22) | A condition decides whether ioredis#Redis runs |
| 21 | `IOREDIS-016` | [packages/bsky/src/redis.ts:32](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/bsky/src/redis.ts#L32) | A condition decides whether ioredis#Redis runs |
| 22 | `IOREDIS-016` | [packages/oauth/oauth-provider/src/lib/redis.ts:19](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider/src/lib/redis.ts#L19) | A condition decides whether ioredis#Redis runs |
| 23 | `IOREDIS-016` | [packages/oauth/oauth-provider/src/lib/redis.ts:30](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider/src/lib/redis.ts#L30) | A condition decides whether ioredis#Redis runs |
| 24 | `IOREDIS-016` | [packages/pds/src/redis.ts:9](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/pds/src/redis.ts#L9) | Cannot verify ioredis#Redis retryStrategy |
| 25 | `IOREDIS-017` | [packages/bsky/src/redis.ts:22](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/bsky/src/redis.ts#L22) | A condition decides whether ioredis#Redis runs |
| 26 | `IOREDIS-017` | [packages/bsky/src/redis.ts:32](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/bsky/src/redis.ts#L32) | A condition decides whether ioredis#Redis runs |
| 27 | `IOREDIS-017` | [packages/oauth/oauth-provider/src/lib/redis.ts:19](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider/src/lib/redis.ts#L19) | A condition decides whether ioredis#Redis runs |
| 28 | `IOREDIS-017` | [packages/oauth/oauth-provider/src/lib/redis.ts:30](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider/src/lib/redis.ts#L30) | A condition decides whether ioredis#Redis runs |
| 29 | `IOREDIS-017` | [packages/pds/src/redis.ts:9](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/pds/src/redis.ts#L9) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 30 | `IOREDIS-019` | [packages/bsky/src/redis.ts:22](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/bsky/src/redis.ts#L22) | A condition decides whether ioredis#Redis runs |
| 31 | `IOREDIS-019` | [packages/bsky/src/redis.ts:32](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/bsky/src/redis.ts#L32) | A condition decides whether ioredis#Redis runs |
| 32 | `IOREDIS-019` | [packages/oauth/oauth-provider/src/lib/redis.ts:19](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider/src/lib/redis.ts#L19) | A condition decides whether ioredis#Redis runs |
| 33 | `IOREDIS-019` | [packages/oauth/oauth-provider/src/lib/redis.ts:30](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider/src/lib/redis.ts#L30) | A condition decides whether ioredis#Redis runs |
| 34 | `IOREDIS-019` | [packages/pds/src/redis.ts:9](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/pds/src/redis.ts#L9) | Cannot verify ioredis#Redis himportFieldsets |
| 35 | `KYSELY-003` | [packages/ozone/src/db/migrations/20250211T003647759Z-add-reporter-stats-index.ts:9](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/db/migrations/20250211T003647759Z-add-reporter-stats-index.ts#L9) | Unresolved argument of kysely#sql.lit |
| 36 | `KYSELY-003` | [packages/ozone/src/db/migrations/20250211T003647759Z-add-reporter-stats-index.ts:16](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/db/migrations/20250211T003647759Z-add-reporter-stats-index.ts#L16) | Unresolved argument of kysely#sql.lit |
| 37 | `KYSELY-003` | [packages/ozone/src/db/migrations/20250211T003647759Z-add-reporter-stats-index.ts:23](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/db/migrations/20250211T003647759Z-add-reporter-stats-index.ts#L23) | Unresolved argument of kysely#sql.lit |
| 38 | `KYSELY-003` | [packages/ozone/src/db/migrations/20250211T003647759Z-add-reporter-stats-index.ts:23](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/db/migrations/20250211T003647759Z-add-reporter-stats-index.ts#L23) | Unresolved argument of kysely#sql.lit |
| 39 | `KYSELY-003` | [packages/ozone/src/db/migrations/20250211T003647759Z-add-reporter-stats-index.ts:30](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/db/migrations/20250211T003647759Z-add-reporter-stats-index.ts#L30) | Unresolved argument of kysely#sql.lit |
| 40 | `KYSELY-003` | [packages/ozone/src/db/migrations/20250211T003647759Z-add-reporter-stats-index.ts:30](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/db/migrations/20250211T003647759Z-add-reporter-stats-index.ts#L30) | Unresolved argument of kysely#sql.lit |
| 41 | `KYSELY-003` | [packages/ozone/src/db/migrations/20250211T132135150Z-moderation-event-message-partial-idx.ts:15](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/db/migrations/20250211T132135150Z-moderation-event-message-partial-idx.ts#L15) | Unresolved argument of kysely#sql.lit |
| 42 | `KYSELY-003` | [packages/ozone/src/db/migrations/20250404T201720309Z-subject-status-sort-idxs.ts:9](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/db/migrations/20250404T201720309Z-subject-status-sort-idxs.ts#L9) | Unresolved argument of kysely#sql.lit |
| 43 | `KYSELY-003` | [packages/ozone/src/db/migrations/20260219T164523000Z-create-report-table.ts:143](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/db/migrations/20260219T164523000Z-create-report-table.ts#L143) | Unresolved argument of kysely#sql.lit |
| 44 | `KYSELY-003` | [packages/ozone/src/inbox/appeal.ts:121](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/inbox/appeal.ts#L121) | Unresolved argument of kysely#sql.lit |
| 45 | `KYSELY-003` | [packages/ozone/src/inbox/appeal.ts:122](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/inbox/appeal.ts#L122) | Unresolved argument of kysely#sql.lit |
| 46 | `KYSELY-003` | [packages/ozone/src/inbox/appeal.ts:124](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/inbox/appeal.ts#L124) | Unresolved argument of kysely#sql.lit |
| 47 | `KYSELY-003` | [packages/ozone/src/inbox/appeal.ts:314](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/inbox/appeal.ts#L314) | Unresolved argument of kysely#sql.lit |
| 48 | `KYSELY-003` | [packages/ozone/src/inbox/appeal.ts:546](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/inbox/appeal.ts#L546) | Unresolved argument of kysely#sql.lit |
| 49 | `KYSELY-003` | [packages/ozone/src/inbox/appeal.ts:546](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/inbox/appeal.ts#L546) | Unresolved argument of kysely#sql.lit |
| 50 | `KYSELY-003` | [packages/ozone/src/inbox/appealable-events.ts:21](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/inbox/appealable-events.ts#L21) | Unresolved argument of kysely#sql.lit |
| 51 | `KYSELY-003` | [packages/ozone/src/inbox/appealable-events.ts:36](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/inbox/appealable-events.ts#L36) | Unresolved argument of kysely#sql.lit |
| 52 | `KYSELY-003` | [packages/ozone/src/inbox/appealable-events.ts:36](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/inbox/appealable-events.ts#L36) | Unresolved argument of kysely#sql.lit |
| 53 | `KYSELY-003` | [packages/ozone/src/inbox/appealable-events.ts:97](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/inbox/appealable-events.ts#L97) | Unresolved argument of kysely#sql.lit |
| 54 | `KYSELY-003` | [packages/ozone/src/inbox/appealable-events.ts:103](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/inbox/appealable-events.ts#L103) | Unresolved argument of kysely#sql.lit |
| 55 | `KYSELY-003` | [packages/ozone/src/mod-service/index.ts:1787](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/mod-service/index.ts#L1787) | Unresolved argument of kysely#sql.lit |
| 56 | `KYSELY-003` | [packages/ozone/src/mod-service/index.ts:1788](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/mod-service/index.ts#L1788) | Unresolved argument of kysely#sql.lit |
| 57 | `KYSELY-003` | [packages/ozone/src/mod-service/index.ts:1796](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/src/mod-service/index.ts#L1796) | Unresolved argument of kysely#sql.lit |
| 58 | `KYSELY-003` | [packages/ozone/tests/report-assignment.test.ts:894](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/tests/report-assignment.test.ts#L894) | Unresolved argument of kysely#sql.lit |
| 59 | `KYSELY-003` | [packages/ozone/tests/report-close-reports-links.test.ts:882](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/ozone/tests/report-close-reports-links.test.ts#L882) | Unresolved argument of kysely#sql.lit |
| 60 | `KYSELY-003` | [packages/pds/src/spaces-migration/progress.ts:135](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/pds/src/spaces-migration/progress.ts#L135) | Unresolved argument of kysely#sql.lit |
| 61 | `PG-004` | [packages/dev-infra/src/database.ts:42](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/dev-infra/src/database.ts#L42) | Unresolved condition argument of pg#default.Client |
| 62 | `PG-004` | [packages/dev-infra/tests/fixtures.test.ts:48](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/dev-infra/tests/fixtures.test.ts#L48) | Unresolved condition argument of pg#default.Client |
| 63 | `PG-006` | [packages/dev-infra/src/database.ts:42](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/dev-infra/src/database.ts#L42) | Unresolved argument of pg#default.Client |
| 64 | `PG-006` | [packages/dev-infra/tests/fixtures.test.ts:48](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/dev-infra/tests/fixtures.test.ts#L48) | Unresolved argument of pg#default.Client |
| 65 | `PG-008` | [packages/dev-infra/src/database.ts:42](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/dev-infra/src/database.ts#L42) | Cannot verify pg#default.Client text |
| 66 | `PG-008` | [packages/dev-infra/tests/fixtures.test.ts:48](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/dev-infra/tests/fixtures.test.ts#L48) | Cannot verify pg#default.Client text |
| 67 | `PG-010` | [packages/dev-infra/src/database.ts:42](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/dev-infra/src/database.ts#L42) | Unresolved condition argument of pg#default.Client |
| 68 | `PG-010` | [packages/dev-infra/tests/fixtures.test.ts:48](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/dev-infra/tests/fixtures.test.ts#L48) | Unresolved condition argument of pg#default.Client |
| 69 | `PG-011` | [packages/bsync/src/db/aws-iam-auth.test.ts:116](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/bsync/src/db/aws-iam-auth.test.ts#L116) | Cannot verify pg#default.Client sslnegotiation |
| 70 | `PG-011` | [packages/dev-infra/src/database.ts:39](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/dev-infra/src/database.ts#L39) | Cannot verify pg#default.Client sslnegotiation |
| 71 | `PG-011` | [packages/dev-infra/tests/fixtures.test.ts:45](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/dev-infra/tests/fixtures.test.ts#L45) | Cannot verify pg#default.Client sslnegotiation |
| 72 | `PG-012` | [packages/bsync/src/db/aws-iam-auth.test.ts:196](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/bsync/src/db/aws-iam-auth.test.ts#L196) | Unresolved chain completion for pg#default.Pool.connect |
| 73 | `PG-014` | [packages/bsync/src/db/aws-iam-auth.test.ts:116](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/bsync/src/db/aws-iam-auth.test.ts#L116) | Cannot verify pg#default.Client ssl |
| 74 | `PINO-003` | [packages/common/src/logger.ts:10](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/common/src/logger.ts#L10) | Cannot verify pino#pino transport |
| 75 | `REACT-018` | [packages/oauth/oauth-client-browser-example/src/lib/use-abortable-effect.ts:7](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-client-browser-example/src/lib/use-abortable-effect.ts#L7) | Unresolved argument of react#useEffect |
| 76 | `REACT-018` | [packages/oauth/oauth-provider-ui/src/hooks/use-merged-refs.ts:22](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider-ui/src/hooks/use-merged-refs.ts#L22) | Unresolved argument of react#useMemo |
| 77 | `TQ-QUERY-002` | [packages/oauth/oauth-provider-ui/src/account-page.tsx:100](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider-ui/src/account-page.tsx#L100) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 78 | `TQ-QUERY-003` | [packages/oauth/oauth-provider-ui/src/data/account-sessions.ts:39](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider-ui/src/data/account-sessions.ts#L39) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 79 | `TQ-QUERY-003` | [packages/oauth/oauth-provider-ui/src/data/oauth-sessions.ts:40](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider-ui/src/data/oauth-sessions.ts#L40) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 80 | `TQ-QUERY-006` | [packages/oauth/oauth-client-browser-example/src/queries/use-lex-record.ts:68](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-client-browser-example/src/queries/use-lex-record.ts#L68) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 81 | `TQ-QUERY-006` | [packages/oauth/oauth-provider-ui/src/data/account-sessions.ts:39](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider-ui/src/data/account-sessions.ts#L39) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 82 | `TQ-QUERY-006` | [packages/oauth/oauth-provider-ui/src/data/oauth-sessions.ts:40](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider-ui/src/data/oauth-sessions.ts#L40) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 83 | `TQ-QUERY-012` | [packages/oauth/oauth-client-browser-example/src/queries/use-get-blob.ts:11](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-client-browser-example/src/queries/use-get-blob.ts#L11) | Cannot verify @tanstack/react-query#useQuery enabled |
| 84 | `TQ-QUERY-012` | [packages/oauth/oauth-client-browser-example/src/queries/use-lex-query.ts:58](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-client-browser-example/src/queries/use-lex-query.ts#L58) | Cannot verify @tanstack/react-query#useQuery enabled |
| 85 | `TQ-QUERY-014` | [packages/oauth/oauth-client-browser-example/src/queries/use-lex-query.ts:58](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-client-browser-example/src/queries/use-lex-query.ts#L58) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 86 | `TQ-QUERY-014` | [packages/oauth/oauth-provider-ui/src/data/account-sessions.ts:39](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider-ui/src/data/account-sessions.ts#L39) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 87 | `TQ-QUERY-014` | [packages/oauth/oauth-provider-ui/src/data/oauth-sessions.ts:40](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider-ui/src/data/oauth-sessions.ts#L40) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 88 | `TQ-QUERY-015` | [packages/oauth/oauth-client-browser-example/src/queries/use-lex-procedure.ts:34](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-client-browser-example/src/queries/use-lex-procedure.ts#L34) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 89 | `TQ-QUERY-015` | [packages/oauth/oauth-client-browser-example/src/queries/use-lex-query.ts:58](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-client-browser-example/src/queries/use-lex-query.ts#L58) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 90 | `TQ-QUERY-015` | [packages/oauth/oauth-provider-ui/src/data/account-sessions.ts:39](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider-ui/src/data/account-sessions.ts#L39) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 91 | `TQ-QUERY-015` | [packages/oauth/oauth-provider-ui/src/data/oauth-sessions.ts:40](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider-ui/src/data/oauth-sessions.ts#L40) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 92 | `TQ-QUERY-016` | [packages/oauth/oauth-client-browser-example/src/queries/use-lex-query.ts:58](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-client-browser-example/src/queries/use-lex-query.ts#L58) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 93 | `TQ-QUERY-016` | [packages/oauth/oauth-provider-ui/src/data/account-sessions.ts:39](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider-ui/src/data/account-sessions.ts#L39) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 94 | `TQ-QUERY-016` | [packages/oauth/oauth-provider-ui/src/data/oauth-sessions.ts:40](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider-ui/src/data/oauth-sessions.ts#L40) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 95 | `TQ-QUERY-017` | [packages/oauth/oauth-client-browser-example/src/queries/use-lex-query.ts:58](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-client-browser-example/src/queries/use-lex-query.ts#L58) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 96 | `TQ-QUERY-017` | [packages/oauth/oauth-provider-ui/src/data/account-sessions.ts:39](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider-ui/src/data/account-sessions.ts#L39) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 97 | `TQ-QUERY-017` | [packages/oauth/oauth-provider-ui/src/data/oauth-sessions.ts:40](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider-ui/src/data/oauth-sessions.ts#L40) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 98 | `TQ-QUERY-019` | [packages/oauth/oauth-client-browser-example/src/queries/use-lex-query.ts:58](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-client-browser-example/src/queries/use-lex-query.ts#L58) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 99 | `TQ-ROUTER-004` | [packages/oauth/oauth-provider-ui/src/router.tsx:7](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider-ui/src/router.tsx#L7) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 100 | `TQ-ROUTER-005` | [packages/oauth/oauth-provider-ui/src/account-page.tsx:79](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider-ui/src/account-page.tsx#L79) | Cannot verify @tanstack/react-router#RouterProvider router |
| 101 | `TQ-ROUTER-008` | [packages/oauth/oauth-provider-ui/src/routes/account/index.tsx:15](https://github.com/bluesky-social/atproto/blob/ffb1c16a9db8ce50130efab334747d501015afb2/packages/oauth/oauth-provider-ui/src/routes/account/index.tsx#L15) | A condition decides whether @tanstack/react-router#redirect runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `kysely` | 0.29.2 | 0 | 11 | 26 | 913 |
| `zod` | 3.23.8, 3.24.2 | 0 | 0 | 0 | 731 |
| `vitest` | 5.1.1 | 0 | 675 | 0 | 0 |
| `react` | 19.3.0 | 0 | 241 | 2 | 0 |
| `express` | 4.18.2 | 0 | 0 | 0 | 159 |
| `@tanstack/react-query` | 5.103.2 | 0 | 74 | 22 | 0 |
| `jose` | 5.1.3, 5.3.0 | 0 | 0 | 0 | 74 |
| `ioredis` | 6.0.0 | 0 | 7 | 30 | 11 |
| `pg` | 8.10.0 | 0 | 28 | 13 | 3 |
| `nodemailer` | 6.8.0 | 0 | 0 | 0 | 29 |
| `@tanstack/react-router` | 1.170.39 | 0 | 10 | 3 | 0 |
| `cors` | 2.8.5 | 0 | 7 | 0 | 5 |
| `pino` | 10.3.1 | 0 | 4 | 1 | 3 |
| `@aws-sdk/client-s3` | 3.879.0 | 0 | 2 | 4 | 1 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 6 | 0 | 1 |
| `react-dom` | 19.3.0 | 0 | 5 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 2 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,072** | **101** | **1,930** |

<details>
<summary>Results by rule (129 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 1 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 1 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 1 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 1 | 1 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 4 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 4 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 3 | 0 | 1 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 7 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 49 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 23 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 4 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 4 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 7 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 6 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 58 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 4 | 0 | 0 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 0 | 0 | 3 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 5 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 5 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 5 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 5 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 1 | 5 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 1 | 5 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 1 | 5 | 0 |
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 0 | 0 | 1 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 0 | 17 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 0 | 0 | 3 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-008`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwk/thumbprint.ts#L70-L74) | 0 | 0 | 0 | 7 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 0 | 1 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 0 | 1 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 0 | 9 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 0 | 0 | 25 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 0 | 0 | 9 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 4 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 6 | 0 | 0 |
| [`KYSELY-003`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/raw-builder/sql.ts#L429-L441) | 0 | 1 | 26 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 0 | 0 | 913 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 4 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 4 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 4 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 4 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 4 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 4 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 4 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 2 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 4 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 2 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 2 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 2 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 3 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 2 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 1 | 2 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 2 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 3 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 2 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 3 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 0 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 2 | 0 | 1 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 1 | 0 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 12 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 2 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 39 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 60 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 124 | 2 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 21 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 5 | 3 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 3 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 4 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 3 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 3 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 1 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 2 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 5 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 547 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 28 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 6 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 17 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 57 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 20 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 18 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 33 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 0 | 0 | 1 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 0 | 0 | 8 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 0 | 0 | 8 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 3 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 3 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 126 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 30 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 80 |
| [`ZOD-049`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L561-L574) | 0 | 0 | 0 | 4 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 417 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.18.2 (rules cover 5.x), `jose` 5.1.3, 5.3.0 (rules cover 6.x), `nodemailer` 6.8.0 (rules cover 10.x), `zod` 3.23.8, 3.24.2 (rules cover 4.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 155 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-cloudfront`, `@aws-sdk/client-kms`, `@aws-sdk/credential-providers`, `@aws-sdk/lib-storage`, `@aws-sdk/rds-signer`, `@aws-sdk/s3-request-presigner`, `@base-ui/react`, `@bufbuild/buf`, `@bufbuild/protobuf`, `@bufbuild/protoc-gen-es`, `@changesets/changelog-github`, `@changesets/cli`, `@connectrpc/connect`, `@connectrpc/connect-express`, `@connectrpc/connect-node`, `@connectrpc/protoc-gen-connect-es`, `@did-plc/lib`, `@did-plc/server`, `@eslint/js`, `@growthbook/growthbook`, `@hapi/accept`, `@hapi/address`, `@hapi/bourne`, `@hapi/content`, `@hcaptcha/react-hcaptcha`, `@lingui/cli`, `@lingui/conf`, `@lingui/core`, `@lingui/format-po`, `@lingui/react`, `@lingui/swc-plugin`, `@lingui/vite-plugin`, `@noble/curves`, `@noble/hashes`, `@opentelemetry/api`, `@opentelemetry/context-async-hooks`, `@opentelemetry/core`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-aws-sdk`, `@opentelemetry/instrumentation-express`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-ioredis`, `@opentelemetry/instrumentation-pg`, `@opentelemetry/instrumentation-pino`, `@opentelemetry/instrumentation-runtime-node`, `@opentelemetry/instrumentation-undici`, `@opentelemetry/resource-detector-container`, `@opentelemetry/resources`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace`, `@opentelemetry/semantic-conventions`, `@phosphor-icons/react`, `@standard-schema/spec`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tanstack/react-router-devtools`, `@tanstack/router-plugin`, `@ts-morph/common`, `@tsconfig/node22`, `@tsconfig/node24`, `@types/better-sqlite3`, `@types/body-parser`, `@types/compression`, `@types/cookie`, `@types/cors`, `@types/express`, `@types/express-serve-static-core`, `@types/forwarded`, `@types/http-errors`, `@types/mime-types`, `@types/node`, `@types/nodemailer`, `@types/pg`, `@types/qs`, `@types/react`, `@types/react-dom`, `@types/varint`, `@types/ws`, `@types/yargs`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@typescript/native`, `@vitejs/plugin-react-swc`, `@vitest/coverage-v8`, `await-lock`, `better-sqlite3`, `body-parser`, `cborg`, `chalk`, `class-variance-authority`, `clsx`, `commander`, `compression`, `cookie`, `core-js`, `disposable-email-domains-js`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import-x`, `eslint-plugin-n`, `eslint-plugin-prettier`, `etcd3`, `express-async-errors`, `file-type`, `forwarded`, `globals`, `handlebars`, `http-errors`, `http-terminator`, `import-in-the-middle`, `ipaddr.js`, `iso-datestring-validator`, `lande`, `leo-profanity`, `lru-cache`, `lucide-react`, `mime`, `mime-types`, `multiformats`, `murmurhash`, `nodemailer-html-to-text`, `p-queue`, `pino-http`, `pino-pretty`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `prom-client`, `puppeteer`, `rate-limiter-flexible`, `react-error-boundary`, `rolldown`, `sharp`, `strtok3`, `structured-headers`, `tailwind-merge`, `tlds`, `ts-morph`, `tslib`, `tw-animate-css`, `typescript`, `ua-parser-js`, `uint8arrays`, `undici`, `undici_v6`, `undici_v7`, `undici_v8`, `unicode-segmenter`, `varint`, `whatwg-fetch`, `ws`, `yargs`, `yesno`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bluesky-social/atproto.git
cd atproto
git checkout ffb1c16a9db8ce50130efab334747d501015afb2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
