# superloglabs/superlog

The scan reported no problems. 105 of the 2,366 checks stayed open.

| | |
|---|---|
| Project | [superloglabs/superlog](https://github.com/superloglabs/superlog) |
| Commit | [`2b762ab`](https://github.com/superloglabs/superlog/tree/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,118 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,366 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2,179 | The code follows the rule |
| Open | 105 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 82 | The rule does not concern this place or the installed version |
| **Total** | **2,366** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [superloglabs__superlog.csv](superloglabs__superlog.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 96 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 3 | Another function builds it. |
| **Total** | **105** | |

<details>
<summary>All 105 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [apps/api/src/sourcemaps.ts:71](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/api/src/sourcemaps.ts#L71) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [apps/api/src/sourcemaps.ts:90](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/api/src/sourcemaps.ts#L90) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [apps/proxy/src/ingest-queue.ts:427](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/proxy/src/ingest-queue.ts#L427) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 4 | `AWS-S3-004` | [apps/proxy/src/ingest-queue.ts:1059](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/proxy/src/ingest-queue.ts#L1059) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 5 | `AWS-S3-004` | [apps/proxy/src/ingest-queue.ts:1068](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/proxy/src/ingest-queue.ts#L1068) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 6 | `AWS-S3-005` | [apps/api/src/sourcemaps.ts:71](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/api/src/sourcemaps.ts#L71) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 7 | `AWS-S3-005` | [apps/api/src/sourcemaps.ts:90](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/api/src/sourcemaps.ts#L90) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 8 | `AWS-S3-005` | [apps/proxy/src/ingest-queue.ts:427](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/proxy/src/ingest-queue.ts#L427) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 9 | `AWS-S3-005` | [apps/proxy/src/ingest-queue.ts:1059](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/proxy/src/ingest-queue.ts#L1059) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 10 | `AWS-S3-005` | [apps/proxy/src/ingest-queue.ts:1068](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/proxy/src/ingest-queue.ts#L1068) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 11 | `AWS-S3-007` | [apps/proxy/src/ingest-queue.ts:390](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/proxy/src/ingest-queue.ts#L390) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 12 | `AWS-S3-008` | [apps/proxy/src/ingest-queue.ts:390](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/proxy/src/ingest-queue.ts#L390) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 13 | `BETTER-AUTH-004` | [apps/api/src/auth.ts:142](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/api/src/auth.ts#L142) | Cannot verify better-auth#betterAuth secret |
| 14 | `DRIZZLE-005` | [apps/worker/src/agent-run-health-metrics.ts:88](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/worker/src/agent-run-health-metrics.ts#L88) | Unresolved argument of drizzle-orm#sql.join |
| 15 | `DRIZZLE-008` | [apps/worker/src/queue-health.ts:97](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/worker/src/queue-health.ts#L97) | Unresolved argument of drizzle-orm#sql.raw |
| 16 | `DRIZZLE-018` | [packages/db/src/backfill-alert-episodes.ts:171](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/packages/db/src/backfill-alert-episodes.ts#L171) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 17 | `DRIZZLE-018` | [packages/db/src/quiet-incident-resolution.test.ts:100](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/packages/db/src/quiet-incident-resolution.test.ts#L100) | Unresolved argument of drizzle-orm/pglite#drizzle |
| 18 | `DRIZZLE-018` | [packages/db/src/seed.ts:13](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/packages/db/src/seed.ts#L13) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 19 | `DRIZZLE-018` | [packages/db/src/seed.ts:19](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/packages/db/src/seed.ts#L19) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 20 | `NEXT-HANDLER-001` | [apps/sample/app/api/broken/route.ts:6](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/sample/app/api/broken/route.ts#L6) | Unresolved result for GET |
| 21 | `NEXT-HANDLER-001` | [apps/sample/app/api/broken2/route.ts:6](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/sample/app/api/broken2/route.ts#L6) | Unresolved result for GET |
| 22 | `NEXT-HANDLER-001` | [apps/sample/app/api/healthy/route.ts:6](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/sample/app/api/healthy/route.ts#L6) | Unresolved result for GET |
| 23 | `PINO-003` | [apps/api/src/logger.ts:45](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/api/src/logger.ts#L45) | Cannot verify pino#default transport |
| 24 | `PINO-003` | [apps/proxy/src/logger.ts:41](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/proxy/src/logger.ts#L41) | Cannot verify pino#default transport |
| 25 | `PINO-003` | [apps/worker/src/logger.ts:41](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/worker/src/logger.ts#L41) | Cannot verify pino#default transport |
| 26 | `REACT-DOM-001` | [apps/web/src/main.tsx:97](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/main.tsx#L97) | A condition decides whether react-dom/client#createRoot runs |
| 27 | `REACT-DOM-002` | [apps/web/src/main.tsx:96](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/main.tsx#L96) | A condition decides whether react-dom/client#hydrateRoot runs |
| 28 | `RESEND-004` | [apps/api/src/email.ts:19](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/api/src/email.ts#L19) | Unresolved argument of resend#Resend |
| 29 | `TQ-QUERY-006` | [apps/web/src/api.ts:2073](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L2073) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 30 | `TQ-QUERY-006` | [apps/web/src/api.ts:3543](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L3543) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 31 | `TQ-QUERY-006` | [apps/web/src/settings/OrgMembersCard.tsx:40](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/settings/OrgMembersCard.tsx#L40) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 32 | `TQ-QUERY-006` | [apps/web/src/settings/OrgMembersCard.tsx:50](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/settings/OrgMembersCard.tsx#L50) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 33 | `TQ-QUERY-012` | [apps/web/src/Activate.tsx:384](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/Activate.tsx#L384) | Cannot verify @tanstack/react-query#useQuery enabled |
| 34 | `TQ-QUERY-012` | [apps/web/src/alerts/api.ts:31](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/alerts/api.ts#L31) | Cannot verify @tanstack/react-query#useQuery enabled |
| 35 | `TQ-QUERY-012` | [apps/web/src/alerts/api.ts:40](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/alerts/api.ts#L40) | Cannot verify @tanstack/react-query#useQuery enabled |
| 36 | `TQ-QUERY-012` | [apps/web/src/alerts/api.ts:49](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/alerts/api.ts#L49) | Cannot verify @tanstack/react-query#useQuery enabled |
| 37 | `TQ-QUERY-012` | [apps/web/src/alerts/api.ts:67](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/alerts/api.ts#L67) | Cannot verify @tanstack/react-query#useQuery enabled |
| 38 | `TQ-QUERY-012` | [apps/web/src/api.ts:241](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L241) | Cannot verify @tanstack/react-query#useQuery enabled |
| 39 | `TQ-QUERY-012` | [apps/web/src/api.ts:313](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L313) | Cannot verify @tanstack/react-query#useQuery enabled |
| 40 | `TQ-QUERY-012` | [apps/web/src/api.ts:396](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L396) | Cannot verify @tanstack/react-query#useQuery enabled |
| 41 | `TQ-QUERY-012` | [apps/web/src/api.ts:421](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L421) | Cannot verify @tanstack/react-query#useQuery enabled |
| 42 | `TQ-QUERY-012` | [apps/web/src/api.ts:452](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L452) | Cannot verify @tanstack/react-query#useQuery enabled |
| 43 | `TQ-QUERY-012` | [apps/web/src/api.ts:630](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L630) | Cannot verify @tanstack/react-query#useQuery enabled |
| 44 | `TQ-QUERY-012` | [apps/web/src/api.ts:650](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L650) | Cannot verify @tanstack/react-query#useQuery enabled |
| 45 | `TQ-QUERY-012` | [apps/web/src/api.ts:762](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L762) | Cannot verify @tanstack/react-query#useQuery enabled |
| 46 | `TQ-QUERY-012` | [apps/web/src/api.ts:864](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L864) | Cannot verify @tanstack/react-query#useQuery enabled |
| 47 | `TQ-QUERY-012` | [apps/web/src/api.ts:912](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L912) | Cannot verify @tanstack/react-query#useQuery enabled |
| 48 | `TQ-QUERY-012` | [apps/web/src/api.ts:964](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L964) | Cannot verify @tanstack/react-query#useQuery enabled |
| 49 | `TQ-QUERY-012` | [apps/web/src/api.ts:1060](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L1060) | Cannot verify @tanstack/react-query#useQuery enabled |
| 50 | `TQ-QUERY-012` | [apps/web/src/api.ts:1110](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L1110) | Cannot verify @tanstack/react-query#useQuery enabled |
| 51 | `TQ-QUERY-012` | [apps/web/src/api.ts:1173](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L1173) | Cannot verify @tanstack/react-query#useQuery enabled |
| 52 | `TQ-QUERY-012` | [apps/web/src/api.ts:1230](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L1230) | Cannot verify @tanstack/react-query#useQuery enabled |
| 53 | `TQ-QUERY-012` | [apps/web/src/api.ts:1312](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L1312) | Cannot verify @tanstack/react-query#useQuery enabled |
| 54 | `TQ-QUERY-012` | [apps/web/src/api.ts:1362](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L1362) | Cannot verify @tanstack/react-query#useQuery enabled |
| 55 | `TQ-QUERY-012` | [apps/web/src/api.ts:1371](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L1371) | Cannot verify @tanstack/react-query#useQuery enabled |
| 56 | `TQ-QUERY-012` | [apps/web/src/api.ts:1424](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L1424) | Cannot verify @tanstack/react-query#useQuery enabled |
| 57 | `TQ-QUERY-012` | [apps/web/src/api.ts:1482](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L1482) | Cannot verify @tanstack/react-query#useQuery enabled |
| 58 | `TQ-QUERY-012` | [apps/web/src/api.ts:1525](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L1525) | Cannot verify @tanstack/react-query#useQuery enabled |
| 59 | `TQ-QUERY-012` | [apps/web/src/api.ts:1572](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L1572) | Cannot verify @tanstack/react-query#useQuery enabled |
| 60 | `TQ-QUERY-012` | [apps/web/src/api.ts:1604](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L1604) | Cannot verify @tanstack/react-query#useQuery enabled |
| 61 | `TQ-QUERY-012` | [apps/web/src/api.ts:1653](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L1653) | Cannot verify @tanstack/react-query#useQuery enabled |
| 62 | `TQ-QUERY-012` | [apps/web/src/api.ts:1753](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L1753) | Cannot verify @tanstack/react-query#useQuery enabled |
| 63 | `TQ-QUERY-012` | [apps/web/src/api.ts:1785](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L1785) | Cannot verify @tanstack/react-query#useQuery enabled |
| 64 | `TQ-QUERY-012` | [apps/web/src/api.ts:1992](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L1992) | Cannot verify @tanstack/react-query#useQuery enabled |
| 65 | `TQ-QUERY-012` | [apps/web/src/api.ts:2073](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L2073) | Cannot verify @tanstack/react-query#useQuery enabled |
| 66 | `TQ-QUERY-012` | [apps/web/src/api.ts:2278](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L2278) | Cannot verify @tanstack/react-query#useQuery enabled |
| 67 | `TQ-QUERY-012` | [apps/web/src/api.ts:2293](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L2293) | Cannot verify @tanstack/react-query#useQuery enabled |
| 68 | `TQ-QUERY-012` | [apps/web/src/api.ts:2326](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L2326) | Cannot verify @tanstack/react-query#useQuery enabled |
| 69 | `TQ-QUERY-012` | [apps/web/src/api.ts:2342](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L2342) | Cannot verify @tanstack/react-query#useQuery enabled |
| 70 | `TQ-QUERY-012` | [apps/web/src/api.ts:2357](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L2357) | Cannot verify @tanstack/react-query#useQuery enabled |
| 71 | `TQ-QUERY-012` | [apps/web/src/api.ts:2410](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L2410) | Cannot verify @tanstack/react-query#useQuery enabled |
| 72 | `TQ-QUERY-012` | [apps/web/src/api.ts:2495](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L2495) | Cannot verify @tanstack/react-query#useQuery enabled |
| 73 | `TQ-QUERY-012` | [apps/web/src/api.ts:2586](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L2586) | Cannot verify @tanstack/react-query#useQuery enabled |
| 74 | `TQ-QUERY-012` | [apps/web/src/api.ts:2632](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L2632) | Cannot verify @tanstack/react-query#useQuery enabled |
| 75 | `TQ-QUERY-012` | [apps/web/src/api.ts:2667](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L2667) | Cannot verify @tanstack/react-query#useQuery enabled |
| 76 | `TQ-QUERY-012` | [apps/web/src/api.ts:2762](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L2762) | Cannot verify @tanstack/react-query#useQuery enabled |
| 77 | `TQ-QUERY-012` | [apps/web/src/api.ts:2779](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L2779) | Cannot verify @tanstack/react-query#useQuery enabled |
| 78 | `TQ-QUERY-012` | [apps/web/src/api.ts:2798](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L2798) | Cannot verify @tanstack/react-query#useQuery enabled |
| 79 | `TQ-QUERY-012` | [apps/web/src/api.ts:2820](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L2820) | Cannot verify @tanstack/react-query#useQuery enabled |
| 80 | `TQ-QUERY-012` | [apps/web/src/api.ts:3135](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L3135) | Cannot verify @tanstack/react-query#useQuery enabled |
| 81 | `TQ-QUERY-012` | [apps/web/src/api.ts:3147](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L3147) | Cannot verify @tanstack/react-query#useQuery enabled |
| 82 | `TQ-QUERY-012` | [apps/web/src/api.ts:3212](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L3212) | Cannot verify @tanstack/react-query#useQuery enabled |
| 83 | `TQ-QUERY-012` | [apps/web/src/api.ts:3279](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L3279) | Cannot verify @tanstack/react-query#useQuery enabled |
| 84 | `TQ-QUERY-012` | [apps/web/src/api.ts:3289](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L3289) | Cannot verify @tanstack/react-query#useQuery enabled |
| 85 | `TQ-QUERY-012` | [apps/web/src/api.ts:3469](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L3469) | Cannot verify @tanstack/react-query#useQuery enabled |
| 86 | `TQ-QUERY-012` | [apps/web/src/api.ts:3543](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L3543) | Cannot verify @tanstack/react-query#useQuery enabled |
| 87 | `TQ-QUERY-012` | [apps/web/src/api.ts:3683](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L3683) | Cannot verify @tanstack/react-query#useQuery enabled |
| 88 | `TQ-QUERY-012` | [apps/web/src/api.ts:3703](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L3703) | Cannot verify @tanstack/react-query#useQuery enabled |
| 89 | `TQ-QUERY-012` | [apps/web/src/api.ts:3734](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L3734) | Cannot verify @tanstack/react-query#useQuery enabled |
| 90 | `TQ-QUERY-012` | [apps/web/src/api.ts:3751](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L3751) | Cannot verify @tanstack/react-query#useQuery enabled |
| 91 | `TQ-QUERY-012` | [apps/web/src/api.ts:3768](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L3768) | Cannot verify @tanstack/react-query#useQuery enabled |
| 92 | `TQ-QUERY-012` | [apps/web/src/api.ts:3781](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L3781) | Cannot verify @tanstack/react-query#useQuery enabled |
| 93 | `TQ-QUERY-012` | [apps/web/src/api.ts:3791](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L3791) | Cannot verify @tanstack/react-query#useQuery enabled |
| 94 | `TQ-QUERY-012` | [apps/web/src/api.ts:3814](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L3814) | Cannot verify @tanstack/react-query#useQuery enabled |
| 95 | `TQ-QUERY-012` | [apps/web/src/api.ts:3848](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L3848) | Cannot verify @tanstack/react-query#useQuery enabled |
| 96 | `TQ-QUERY-012` | [apps/web/src/api.ts:3866](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/api.ts#L3866) | Cannot verify @tanstack/react-query#useQuery enabled |
| 97 | `TQ-QUERY-012` | [apps/web/src/dashboards/api.ts:31](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/dashboards/api.ts#L31) | Cannot verify @tanstack/react-query#useQuery enabled |
| 98 | `TQ-QUERY-012` | [apps/web/src/dashboards/api.ts:40](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/dashboards/api.ts#L40) | Cannot verify @tanstack/react-query#useQuery enabled |
| 99 | `TQ-QUERY-012` | [apps/web/src/dashboards/api.ts:49](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/dashboards/api.ts#L49) | Cannot verify @tanstack/react-query#useQuery enabled |
| 100 | `TQ-QUERY-012` | [apps/web/src/dashboards/api.ts:67](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/dashboards/api.ts#L67) | Cannot verify @tanstack/react-query#useQuery enabled |
| 101 | `TQ-QUERY-012` | [apps/web/src/dashboards/api.ts:90](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/dashboards/api.ts#L90) | Cannot verify @tanstack/react-query#useQuery enabled |
| 102 | `TQ-QUERY-012` | [apps/web/src/dashboards/api.ts:114](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/dashboards/api.ts#L114) | Cannot verify @tanstack/react-query#useQuery enabled |
| 103 | `TQ-QUERY-012` | [apps/web/src/settings/OrgDangerCard.tsx:18](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/settings/OrgDangerCard.tsx#L18) | Cannot verify @tanstack/react-query#useQuery enabled |
| 104 | `TQ-QUERY-012` | [apps/web/src/settings/OrgMembersCard.tsx:40](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/settings/OrgMembersCard.tsx#L40) | Cannot verify @tanstack/react-query#useQuery enabled |
| 105 | `TQ-QUERY-012` | [apps/web/src/settings/OrgMembersCard.tsx:50](https://github.com/superloglabs/superlog/blob/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba/apps/web/src/settings/OrgMembersCard.tsx#L50) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.100.1 | 0 | 874 | 77 | 0 |
| `react` | 19.2.5 | 0 | 572 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 342 | 0 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 304 | 6 | 0 |
| `next` | 15.5.20 | 0 | 19 | 3 | 41 |
| `pino` | 10.3.1 | 0 | 49 | 3 | 9 |
| `@aws-sdk/client-s3` | 3.1053.0 | 0 | 2 | 12 | 6 |
| `@anthropic-ai/sdk` | 0.91.1 | 0 | 0 | 0 | 14 |
| `better-auth` | 1.7.28 | 0 | 5 | 1 | 3 |
| `react-dom` | 19.2.5 | 0 | 5 | 2 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `pg-boss` | 12.18.2 | 0 | 5 | 0 | 0 |
| `resend` | 6.12.3 | 0 | 1 | 1 | 0 |
| `vite` | 6.4.6 | 0 | 0 | 0 | 2 |
| `hono` | 4.12.30 | 0 | 0 | 0 | 1 |
| `pg` | 8.21.0 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2,179** | **105** | **82** |

<details>
<summary>Results by rule (101 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 0 | 5 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 5 |
| [`ANTHROPIC-003`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7902-L7908) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-004`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7811-L7827) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-005`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7830-L7900) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-006`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L385-L397) | 0 | 0 | 0 | 1 |
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 5 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 5 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 5 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 1 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 1 | 1 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 3 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 2 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 3 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 75 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 138 | 0 | 0 |
| [`DRIZZLE-014`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-015`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 52 | 4 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 30 | 0 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 8 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 4 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 8 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 1 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 3 | 0 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 2 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 2 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 6 | 0 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 5 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 3 | 0 | 0 |
| [`PGBOSS-006`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/package.json#L1-L13) | 0 | 2 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 3 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 3 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 3 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 3 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 40 | 0 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 3 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 3 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 3 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 13 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 6 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 149 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 103 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 291 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 1 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 3 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 214 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 82 | 4 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 13 | 73 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 86 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 214 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 86 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 86 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 86 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 0 | 1 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 73 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 27 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 18 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 222 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.91.1 (rules cover 1.x), `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `hono` 4.12.30 (rules cover 5.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 6.4.6 (rules cover 8.x).
- **No rule pack.** 85 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-cloudcontrol`, `@aws-sdk/client-resource-groups-tagging-api`, `@aws-sdk/client-sqs`, `@aws-sdk/client-sts`, `@aws-sdk/credential-provider-node`, `@aws-sdk/lib-storage`, `@base-ui/react`, `@biomejs/biome`, `@clickhouse/client`, `@electric-sql/pglite`, `@fontsource/geist-pixel`, `@git-diff-view/file`, `@git-diff-view/react`, `@grpc/grpc-js`, `@hono/node-server`, `@hono/standard-validator`, `@hugeicons/core-free-icons`, `@hugeicons/react`, `@jridgewell/trace-mapping`, `@modelcontextprotocol/sdk`, `@opentelemetry/api`, `@opentelemetry/api-logs`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/context-zone`, `@opentelemetry/exporter-logs-otlp-http`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/exporter-trace-otlp-grpc`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/exporter-trace-otlp-proto`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-document-load`, `@opentelemetry/instrumentation-fetch`, `@opentelemetry/instrumentation-user-interaction`, `@opentelemetry/otlp-transformer`, `@opentelemetry/resources`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/sdk-trace-node`, `@opentelemetry/sdk-trace-web`, `@opentelemetry/semantic-conventions`, `@phosphor-icons/react`, `@pierre/diffs`, `@radix-ui/react-scroll-area`, `@scalar/hono-api-reference`, `@smithy/node-http-handler`, `@types/d3-scale`, `@types/d3-shape`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-grid-layout`, `@vercel/otel`, `atmn`, `autoprefixer`, `autumn-js`, `border-beam`, `clsx`, `d3-scale`, `d3-shape`, `dotenv`, `drizzle-kit`, `echarts`, `google-auth-library`, `hono-openapi`, `motion`, `nanoid`, `portless`, `postcss`, `postgres`, `posthog-js`, `posthog-node`, `protobufjs`, `react-grid-layout`, `react-markdown`, `react-router-dom`, `recharts`, `remark-gfm`, `shiki`, `tailwind-merge`, `tsx`, `turbo`, `typescript`, `undici`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/superloglabs/superlog.git
cd superlog
git checkout 2b762abcfd0c59eec353b1ccd1c405f41d76b7ba
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
