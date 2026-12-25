# opencirclehq/open-circle

The scan reported no problems. 118 of the 4,753 checks stayed open.

| | |
|---|---|
| Project | [opencirclehq/open-circle](https://github.com/opencirclehq/open-circle), "Community GitHub profiles and repository rankings for Open Source Circle." |
| Commit | [`46dda82`](https://github.com/opencirclehq/open-circle/tree/46dda829ee0c5195ff6bde54323581007a73da3c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 386 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4,753 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4,021 | The code follows the rule |
| Open | 118 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 614 | The rule does not concern this place or the installed version |
| **Total** | **4,753** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [opencirclehq__open-circle.csv.gz](opencirclehq__open-circle.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 114 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **118** | |

<details>
<summary>All 118 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [server/event-storage.ts:38](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/event-storage.ts#L38) | Cannot verify @aws-sdk/client-s3#CreateMultipartUploadCommand Bucket |
| 2 | `AWS-S3-004` | [server/event-storage.ts:42](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/event-storage.ts#L42) | A condition decides whether @aws-sdk/client-s3#AbortMultipartUploadCommand runs |
| 3 | `AWS-S3-004` | [server/event-storage.ts:50](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/event-storage.ts#L50) | Cannot verify @aws-sdk/client-s3#UploadPartCommand Bucket |
| 4 | `AWS-S3-004` | [server/event-storage.ts:68](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/event-storage.ts#L68) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 5 | `AWS-S3-004` | [server/event-storage.ts:72](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/event-storage.ts#L72) | Cannot verify @aws-sdk/client-s3#ListPartsCommand Bucket |
| 6 | `AWS-S3-004` | [server/event-storage.ts:81](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/event-storage.ts#L81) | Cannot verify @aws-sdk/client-s3#CompleteMultipartUploadCommand Bucket |
| 7 | `AWS-S3-004` | [server/event-storage.ts:82](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/event-storage.ts#L82) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 8 | `AWS-S3-004` | [server/event-storage.ts:85](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/event-storage.ts#L85) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 9 | `AWS-S3-004` | [server/event-storage.ts:94](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/event-storage.ts#L94) | Cannot verify @aws-sdk/client-s3#AbortMultipartUploadCommand Bucket |
| 10 | `AWS-S3-004` | [server/event-storage.ts:99](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/event-storage.ts#L99) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 11 | `AWS-S3-004` | [server/portfolio-upload.ts:56](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/portfolio-upload.ts#L56) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 12 | `AWS-S3-005` | [server/event-storage.ts:42](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/event-storage.ts#L42) | A condition decides whether @aws-sdk/client-s3#AbortMultipartUploadCommand runs |
| 13 | `AWS-S3-005` | [server/event-storage.ts:50](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/event-storage.ts#L50) | Cannot verify @aws-sdk/client-s3#UploadPartCommand Key |
| 14 | `AWS-S3-005` | [server/event-storage.ts:68](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/event-storage.ts#L68) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 15 | `AWS-S3-005` | [server/event-storage.ts:72](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/event-storage.ts#L72) | Cannot verify @aws-sdk/client-s3#ListPartsCommand Key |
| 16 | `AWS-S3-005` | [server/event-storage.ts:81](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/event-storage.ts#L81) | Cannot verify @aws-sdk/client-s3#CompleteMultipartUploadCommand Key |
| 17 | `AWS-S3-005` | [server/event-storage.ts:82](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/event-storage.ts#L82) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 18 | `AWS-S3-005` | [server/event-storage.ts:85](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/event-storage.ts#L85) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 19 | `AWS-S3-005` | [server/event-storage.ts:94](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/event-storage.ts#L94) | Cannot verify @aws-sdk/client-s3#AbortMultipartUploadCommand Key |
| 20 | `AWS-S3-005` | [server/event-storage.ts:99](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/event-storage.ts#L99) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 21 | `PG-002` | [tests/blog-postgres.test.ts:24](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L24) | Unresolved argument of pg#Pool |
| 22 | `PG-002` | [tests/blog-postgres.test.ts:30](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L30) | Unresolved argument of pg#Pool |
| 23 | `PG-002` | [tests/blog-postgres.test.ts:34](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L34) | Unresolved argument of pg#Pool |
| 24 | `PG-002` | [tests/blog-postgres.test.ts:59](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L59) | Unresolved argument of pg#Pool |
| 25 | `PG-002` | [tests/forum-postgres.test.ts:21](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/forum-postgres.test.ts#L21) | Unresolved argument of pg#Pool |
| 26 | `PG-002` | [tests/forum-postgres.test.ts:29](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/forum-postgres.test.ts#L29) | Unresolved argument of pg#Pool |
| 27 | `PG-005` | [tests/blog-postgres.test.ts:24](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L24) | Unresolved argument of pg#Pool |
| 28 | `PG-005` | [tests/blog-postgres.test.ts:30](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L30) | Unresolved argument of pg#Pool |
| 29 | `PG-005` | [tests/blog-postgres.test.ts:34](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L34) | Unresolved argument of pg#Pool |
| 30 | `PG-005` | [tests/blog-postgres.test.ts:59](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L59) | Unresolved argument of pg#Pool |
| 31 | `PG-005` | [tests/forum-postgres.test.ts:21](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/forum-postgres.test.ts#L21) | Unresolved argument of pg#Pool |
| 32 | `PG-005` | [tests/forum-postgres.test.ts:29](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/forum-postgres.test.ts#L29) | Unresolved argument of pg#Pool |
| 33 | `PG-006` | [tests/analytics-adapters.test.ts:40](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/analytics-adapters.test.ts#L40) | Unresolved argument of pg#Pool |
| 34 | `PG-006` | [tests/analytics-adapters.test.ts:47](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/analytics-adapters.test.ts#L47) | Unresolved argument of pg#Pool |
| 35 | `PG-006` | [tests/blog-postgres.test.ts:24](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L24) | Unresolved argument of pg#Pool |
| 36 | `PG-006` | [tests/blog-postgres.test.ts:30](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L30) | Unresolved argument of pg#Pool |
| 37 | `PG-006` | [tests/blog-postgres.test.ts:34](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L34) | Unresolved argument of pg#Pool |
| 38 | `PG-006` | [tests/blog-postgres.test.ts:59](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L59) | Unresolved argument of pg#Pool |
| 39 | `PG-006` | [tests/community-adapters.test.ts:56](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/community-adapters.test.ts#L56) | Unresolved argument of pg#Pool |
| 40 | `PG-006` | [tests/community-adapters.test.ts:63](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/community-adapters.test.ts#L63) | Unresolved argument of pg#Pool |
| 41 | `PG-006` | [tests/forum-postgres.test.ts:21](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/forum-postgres.test.ts#L21) | Unresolved argument of pg#Pool |
| 42 | `PG-006` | [tests/forum-postgres.test.ts:29](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/forum-postgres.test.ts#L29) | Unresolved argument of pg#Pool |
| 43 | `PG-008` | [tests/analytics-adapters.test.ts:40](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/analytics-adapters.test.ts#L40) | Cannot verify pg#Pool text |
| 44 | `PG-008` | [tests/analytics-adapters.test.ts:47](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/analytics-adapters.test.ts#L47) | Cannot verify pg#Pool text |
| 45 | `PG-008` | [tests/blog-postgres.test.ts:24](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L24) | Cannot verify pg#Pool text |
| 46 | `PG-008` | [tests/blog-postgres.test.ts:30](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L30) | Cannot verify pg#Pool text |
| 47 | `PG-008` | [tests/blog-postgres.test.ts:34](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L34) | Cannot verify pg#Pool text |
| 48 | `PG-008` | [tests/blog-postgres.test.ts:59](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L59) | Cannot verify pg#Pool text |
| 49 | `PG-008` | [tests/community-adapters.test.ts:56](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/community-adapters.test.ts#L56) | Cannot verify pg#Pool text |
| 50 | `PG-008` | [tests/community-adapters.test.ts:63](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/community-adapters.test.ts#L63) | Cannot verify pg#Pool text |
| 51 | `PG-008` | [tests/forum-postgres.test.ts:21](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/forum-postgres.test.ts#L21) | Cannot verify pg#Pool text |
| 52 | `PG-008` | [tests/forum-postgres.test.ts:29](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/forum-postgres.test.ts#L29) | Cannot verify pg#Pool text |
| 53 | `PG-010` | [tests/analytics-adapters.test.ts:40](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/analytics-adapters.test.ts#L40) | Unresolved condition argument of pg#Pool |
| 54 | `PG-010` | [tests/analytics-adapters.test.ts:47](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/analytics-adapters.test.ts#L47) | Unresolved condition argument of pg#Pool |
| 55 | `PG-010` | [tests/blog-postgres.test.ts:24](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L24) | Unresolved argument of pg#Pool |
| 56 | `PG-010` | [tests/blog-postgres.test.ts:30](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L30) | Unresolved argument of pg#Pool |
| 57 | `PG-010` | [tests/blog-postgres.test.ts:34](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L34) | Unresolved argument of pg#Pool |
| 58 | `PG-010` | [tests/blog-postgres.test.ts:59](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L59) | Unresolved argument of pg#Pool |
| 59 | `PG-010` | [tests/community-adapters.test.ts:56](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/community-adapters.test.ts#L56) | Unresolved condition argument of pg#Pool |
| 60 | `PG-010` | [tests/community-adapters.test.ts:63](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/community-adapters.test.ts#L63) | Unresolved condition argument of pg#Pool |
| 61 | `PG-010` | [tests/forum-postgres.test.ts:21](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/forum-postgres.test.ts#L21) | Unresolved argument of pg#Pool |
| 62 | `PG-010` | [tests/forum-postgres.test.ts:29](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/forum-postgres.test.ts#L29) | Unresolved argument of pg#Pool |
| 63 | `PG-011` | [scripts/migrate.ts:12](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/scripts/migrate.ts#L12) | Cannot verify pg#Client sslnegotiation |
| 64 | `PG-011` | [scripts/test-postgres.ts:24](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/scripts/test-postgres.ts#L24) | Cannot verify pg#Client sslnegotiation |
| 65 | `PG-019` | [tests/blog-postgres.test.ts:24](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L24) | Unresolved argument of pg#Pool |
| 66 | `PG-019` | [tests/blog-postgres.test.ts:30](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L30) | Unresolved argument of pg#Pool |
| 67 | `PG-019` | [tests/blog-postgres.test.ts:34](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L34) | Unresolved argument of pg#Pool |
| 68 | `PG-019` | [tests/blog-postgres.test.ts:59](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-postgres.test.ts#L59) | Unresolved argument of pg#Pool |
| 69 | `PG-019` | [tests/forum-postgres.test.ts:21](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/forum-postgres.test.ts#L21) | Unresolved argument of pg#Pool |
| 70 | `PG-019` | [tests/forum-postgres.test.ts:29](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/forum-postgres.test.ts#L29) | Unresolved argument of pg#Pool |
| 71 | `REACT-001` | [server/home-image.ts:49](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/server/home-image.ts#L49) | A condition decides whether react#createElement runs |
| 72 | `REACT-002` | [src/components/ui/texture-button.tsx:116](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/components/ui/texture-button.tsx#L116) | A condition decides whether react#cloneElement runs |
| 73 | `REACT-DOM-003` | [tests/blog-embed.test.tsx:16](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-embed.test.tsx#L16) | Unresolved argument of react-dom#createPortal |
| 74 | `TQ-QUERY-002` | [tests/blog-ui.test.tsx:32](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-ui.test.tsx#L32) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 75 | `TQ-QUERY-002` | [tests/blog-ui.test.tsx:151](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/blog-ui.test.tsx#L151) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 76 | `TQ-QUERY-002` | [tests/community-flow.test.tsx:99](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/community-flow.test.tsx#L99) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 77 | `TQ-QUERY-002` | [tests/community-flow.test.tsx:130](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/community-flow.test.tsx#L130) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 78 | `TQ-QUERY-002` | [tests/forum-ui.test.tsx:24](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/forum-ui.test.tsx#L24) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 79 | `TQ-QUERY-002` | [tests/github-community-links.test.tsx:11](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/github-community-links.test.tsx#L11) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 80 | `TQ-QUERY-002` | [tests/onboarding.test.tsx:56](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/onboarding.test.tsx#L56) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 81 | `TQ-QUERY-002` | [tests/ranking-periods-ui.test.tsx:36](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/ranking-periods-ui.test.tsx#L36) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 82 | `TQ-QUERY-002` | [tests/repository-stars-ui.test.tsx:21](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/repository-stars-ui.test.tsx#L21) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 83 | `TQ-QUERY-002` | [tests/theme-workflow.test.tsx:35](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/theme-workflow.test.tsx#L35) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 84 | `TQ-QUERY-002` | [tests/tool-moderation-pagination.test.tsx:18](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/tool-moderation-pagination.test.tsx#L18) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 85 | `TQ-QUERY-006` | [src/components/admin-bot-settings.tsx:28](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/components/admin-bot-settings.tsx#L28) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 86 | `TQ-QUERY-006` | [src/components/admin/component-review.tsx:37](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/components/admin/component-review.tsx#L37) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 87 | `TQ-QUERY-006` | [src/components/board/tool-moderation.tsx:33](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/components/board/tool-moderation.tsx#L33) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 88 | `TQ-QUERY-006` | [src/components/events/event-registration.tsx:16](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/components/events/event-registration.tsx#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 89 | `TQ-QUERY-006` | [src/components/forum/legacy-help.tsx:16](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/components/forum/legacy-help.tsx#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 90 | `TQ-QUERY-006` | [src/hooks/use-board.ts:21](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/hooks/use-board.ts#L21) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 91 | `TQ-QUERY-006` | [src/hooks/use-community.ts:12](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/hooks/use-community.ts#L12) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 92 | `TQ-QUERY-006` | [src/pages/Admin.tsx:58](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/pages/Admin.tsx#L58) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 93 | `TQ-QUERY-006` | [src/pages/Admin.tsx:127](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/pages/Admin.tsx#L127) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 94 | `TQ-QUERY-006` | [src/pages/Admin.tsx:128](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/pages/Admin.tsx#L128) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 95 | `TQ-QUERY-006` | [src/pages/Admin.tsx:129](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/pages/Admin.tsx#L129) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 96 | `TQ-QUERY-006` | [src/pages/Participation.tsx:112](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/pages/Participation.tsx#L112) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 97 | `TQ-QUERY-010` | [src/components/board/tools-directory.tsx:59](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/components/board/tools-directory.tsx#L59) | Unresolved argument of @tanstack/react-query#useIsMutating |
| 98 | `TQ-QUERY-010` | [src/components/github-account.tsx:42](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/components/github-account.tsx#L42) | Unresolved argument of @tanstack/react-query#useIsMutating |
| 99 | `TQ-QUERY-010` | [src/components/github-account.tsx:43](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/components/github-account.tsx#L43) | Unresolved argument of @tanstack/react-query#useIsMutating |
| 100 | `TQ-QUERY-010` | [src/hooks/use-repository-stars.ts:31](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/hooks/use-repository-stars.ts#L31) | Unresolved argument of @tanstack/react-query#useIsMutating |
| 101 | `TQ-QUERY-010` | [src/hooks/use-repository-stars.ts:32](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/hooks/use-repository-stars.ts#L32) | Unresolved argument of @tanstack/react-query#useIsMutating |
| 102 | `TQ-QUERY-012` | [src/components/blog/admin-blog.tsx:36](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/components/blog/admin-blog.tsx#L36) | Cannot verify @tanstack/react-query#useQuery enabled |
| 103 | `TQ-QUERY-012` | [src/components/board/member-progression-dialog.tsx:11](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/components/board/member-progression-dialog.tsx#L11) | Cannot verify @tanstack/react-query#useQuery enabled |
| 104 | `TQ-QUERY-012` | [src/components/community-routine.tsx:32](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/components/community-routine.tsx#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 105 | `TQ-QUERY-012` | [src/components/forum/admin-forum.tsx:23](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/components/forum/admin-forum.tsx#L23) | Cannot verify @tanstack/react-query#useQuery enabled |
| 106 | `TQ-QUERY-012` | [src/components/forum/admin-forum.tsx:24](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/components/forum/admin-forum.tsx#L24) | Cannot verify @tanstack/react-query#useQuery enabled |
| 107 | `TQ-QUERY-012` | [src/components/portfolio/editor-fields.tsx:35](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/components/portfolio/editor-fields.tsx#L35) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 108 | `TQ-QUERY-012` | [src/hooks/use-bot-admin.ts:13](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/hooks/use-bot-admin.ts#L13) | Cannot verify @tanstack/react-query#useQuery enabled |
| 109 | `TQ-QUERY-012` | [src/hooks/use-repository-stars.ts:13](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/hooks/use-repository-stars.ts#L13) | Cannot verify @tanstack/react-query#useQuery enabled |
| 110 | `TQ-QUERY-012` | [src/pages/Blog.tsx:165](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/pages/Blog.tsx#L165) | Cannot verify @tanstack/react-query#useQuery enabled |
| 111 | `TQ-QUERY-012` | [src/pages/Community.tsx:52](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/pages/Community.tsx#L52) | Cannot verify @tanstack/react-query#useQuery enabled |
| 112 | `TQ-QUERY-012` | [src/pages/Community.tsx:53](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/pages/Community.tsx#L53) | Cannot verify @tanstack/react-query#useQuery enabled |
| 113 | `TQ-QUERY-012` | [src/pages/Events.tsx:32](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/pages/Events.tsx#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 114 | `TQ-QUERY-012` | [src/pages/Participation.tsx:112](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/pages/Participation.tsx#L112) | Cannot verify @tanstack/react-query#useQuery enabled |
| 115 | `TQ-QUERY-012` | [src/pages/Portfolio.tsx:71](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/pages/Portfolio.tsx#L71) | Cannot verify @tanstack/react-query#useQuery enabled |
| 116 | `TQ-QUERY-012` | [src/pages/Portfolio.tsx:182](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/pages/Portfolio.tsx#L182) | Cannot verify @tanstack/react-query#useQuery enabled |
| 117 | `TQ-QUERY-012` | [src/pages/PublicPortfolio.tsx:16](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/src/pages/PublicPortfolio.tsx#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 118 | `TQ-QUERY-013` | [tests/github-community-links.test.tsx:9](https://github.com/opencirclehq/open-circle/blob/46dda829ee0c5195ff6bde54323581007a73da3c/tests/github-community-links.test.tsx#L9) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/user-event` | 14.6.8 | 0 | 2,377 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 888 | 0 | 143 |
| `@tanstack/react-query` | 5.104.2 | 0 | 430 | 45 | 0 |
| `vitest` | 3.2.7 | 0 | 0 | 0 | 419 |
| `react` | 19.3.0 | 0 | 271 | 2 | 0 |
| `pg` | 8.23.1 | 0 | 47 | 50 | 46 |
| `@aws-sdk/client-s3` | 3.1151.0 | 0 | 6 | 20 | 2 |
| `react-dom` | 19.3.0 | 0 | 2 | 1 | 0 |
| `vite` | 6.4.4 | 0 | 0 | 0 | 3 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **4,021** | **118** | **614** |

<details>
<summary>Results by rule (96 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 11 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 2 | 9 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 1 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 2 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 2 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 2 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 4 | 6 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 4 | 6 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 10 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 10 | 2 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 0 | 6 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 2 | 10 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 2 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 0 | 0 | 4 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 2 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 2 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 0 | 0 | 4 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 5 | 0 | 7 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 4 | 6 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 2 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 4 | 0 | 10 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 5 | 0 | 7 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 0 | 0 | 4 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 18 | 1 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 14 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 19 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 89 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 16 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 111 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 1 | 0 |
| [`TAILWIND-003`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L871-L875) | 0 | 0 | 0 | 1 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 137 | 0 | 6 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 3 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 143 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 3 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 6 | 0 | 137 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 3 | 0 | 0 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 122 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 322 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 143 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 3 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 21 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 2 | 0 | 0 |
| [`TLUE-003`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 1 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 19 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 5 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 631 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 438 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 130 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 18 | 0 | 0 |
| [`TLUE-015`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 5 | 0 | 0 |
| [`TLUE-018`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L14-L19) | 0 | 2 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 28 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 130 | 0 | 0 |
| [`TLUE-024`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 5 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 173 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 173 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 130 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 458 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 2 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 63 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 32 | 11 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 24 | 12 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-010`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L23-L26) | 0 | 0 | 5 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 20 | 16 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 40 | 1 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 36 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 63 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 36 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 36 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 43 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 36 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 92 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 142 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 28 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 134 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 22 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 6.4.4 (rules cover 8.x), `vitest` 3.2.7 (rules cover 5.x).
- **No rule pack.** 45 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@eslint/js`, `@mdxeditor/editor`, `@neon/config`, `@neon/env`, `@radix-ui/react-avatar`, `@radix-ui/react-dialog`, `@radix-ui/react-select`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@resvg/resvg-js`, `@solar-icons/react`, `@types/jsdom`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@upstash/redis`, `@vercel/functions`, `@vitejs/plugin-react-swc`, `autoprefixer`, `class-variance-authority`, `clsx`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `jsdom`, `mdast-util-from-markdown`, `mdast-util-to-string`, `metal-fx`, `motion`, `postcss`, `react-markdown`, `react-router-dom`, `remark-gfm`, `satori`, `skelo`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/opencirclehq/open-circle.git
cd open-circle
git checkout 46dda829ee0c5195ff6bde54323581007a73da3c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
