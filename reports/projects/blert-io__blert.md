# blert-io/blert

The scan reported no problems. 227 of the 6,743 checks stayed open.

| | |
|---|---|
| Project | [blert-io/blert](https://github.com/blert-io/blert) |
| Commit | [`8246e34`](https://github.com/blert-io/blert/tree/8246e34e0d01fbdf47ce70b938824c013e491a94) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 971 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6,743 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3,039 | The code follows the rule |
| Open | 227 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3,477 | The rule does not concern this place or the installed version |
| **Total** | **6,743** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [blert-io__blert.csv.gz](blert-io__blert.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 85 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 52 | It comes from other components or from a condition. |
| An export or result cannot be read | 46 | Another function builds it. |
| The call cannot be followed | 42 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The code may not run | 2 | It depends on a condition that the source does not settle. |
| **Total** | **227** | |

<details>
<summary>All 227 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [common/data-repository/data-repository.ts:880](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/common/data-repository/data-repository.ts#L880) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 2 | `AWS-S3-004` | [common/data-repository/data-repository.ts:905](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/common/data-repository/data-repository.ts#L905) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 3 | `AWS-S3-004` | [common/data-repository/data-repository.ts:916](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/common/data-repository/data-repository.ts#L916) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 4 | `AWS-S3-004` | [common/data-repository/data-repository.ts:935](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/common/data-repository/data-repository.ts#L935) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 5 | `AWS-S3-004` | [common/data-repository/data-repository.ts:951](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/common/data-repository/data-repository.ts#L951) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 6 | `AWS-S3-005` | [common/data-repository/data-repository.ts:880](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/common/data-repository/data-repository.ts#L880) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 7 | `AWS-S3-005` | [common/data-repository/data-repository.ts:905](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/common/data-repository/data-repository.ts#L905) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 8 | `AWS-S3-007` | [common/migrations/script-helpers.ts:33](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/common/migrations/script-helpers.ts#L33) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 9 | `AWS-S3-007` | [socket-server/app.ts:367](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/socket-server/app.ts#L367) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 10 | `AWS-S3-007` | [web/app/actions/data-repository.ts:16](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/actions/data-repository.ts#L16) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 11 | `AWS-S3-008` | [common/migrations/script-helpers.ts:33](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/common/migrations/script-helpers.ts#L33) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 12 | `AWS-S3-008` | [socket-server/app.ts:367](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/socket-server/app.ts#L367) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 13 | `AWS-S3-008` | [web/app/actions/data-repository.ts:16](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/actions/data-repository.ts#L16) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 14 | `BETTER-AUTH-004` | [web/app/auth.ts:165](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/auth.ts#L165) | Cannot verify better-auth#betterAuth secret |
| 15 | `BETTER-AUTH-005` | [web/app/auth.ts:165](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/auth.ts#L165) | Cannot verify better-auth#betterAuth secrets |
| 16 | `NEXT-ACTION-001` | [web/app/network/components/network-graph.tsx:298](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/network/components/network-graph.tsx#L298) | Conditional module reachability |
| 17 | `NEXT-CACHE-001` | [web/app/network/components/network-graph.tsx:298](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/network/components/network-graph.tsx#L298) | Conditional module reachability |
| 18 | `NEXT-FETCH-001` | [web/app/(account)/forgot-password/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28account%29/forgot-password/page.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-FETCH-001` | [web/app/(account)/login/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28account%29/login/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-FETCH-001` | [web/app/(account)/register/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28account%29/register/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-FETCH-001` | [web/app/(account)/reset-password/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28account%29/reset-password/page.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-FETCH-001` | [web/app/(challenges)/raids/cox/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28challenges%29/raids/cox/page.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-FETCH-001` | [web/app/(challenges)/raids/toa/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28challenges%29/raids/toa/page.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-FETCH-001` | [web/app/(dashboard)/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28dashboard%29/page.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-FETCH-001` | [web/app/guides/tob/nylocas/mechanics/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/guides/tob/nylocas/mechanics/page.tsx#L1) | Unresolved nested view calls |
| 26 | `NEXT-FETCH-001` | [web/app/guides/tob/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/guides/tob/page.tsx#L1) | Unresolved nested view calls |
| 27 | `NEXT-FETCH-001` | [web/app/home/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/home/page.tsx#L1) | Unresolved nested view calls |
| 28 | `NEXT-FETCH-001` | [web/app/layout.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/layout.tsx#L1) | Unresolved nested view calls |
| 29 | `NEXT-FETCH-001` | [web/app/leaderboards/\[challenge\]/\[\[...options\]\]/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/leaderboards/%5Bchallenge%5D/%5B%5B...options%5D%5D/page.tsx#L1) | Unsupported view flow |
| 30 | `NEXT-FETCH-001` | [web/app/players/\[username\]/history/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/players/%5Busername%5D/history/page.tsx#L1) | Unresolved nested view calls |
| 31 | `NEXT-FETCH-001` | [web/app/players/\[username\]/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/players/%5Busername%5D/page.tsx#L1) | Unresolved nested view calls |
| 32 | `NEXT-FETCH-001` | [web/app/search/challenges/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/search/challenges/page.tsx#L1) | Unsupported view flow |
| 33 | `NEXT-FETCH-001` | [web/app/search/sessions/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/search/sessions/page.tsx#L1) | Unsupported view flow |
| 34 | `NEXT-FETCH-001` | [web/app/settings/account/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/settings/account/page.tsx#L1) | Unresolved nested view calls |
| 35 | `NEXT-FETCH-001` | [web/app/settings/linked-accounts/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/settings/linked-accounts/page.tsx#L1) | Unresolved nested view calls |
| 36 | `NEXT-FETCH-001` | [web/app/setups/\[id\]/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/setups/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 37 | `NEXT-FETCH-001` | [web/app/setups/my/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/setups/my/page.tsx#L1) | Unresolved nested view calls |
| 38 | `NEXT-FETCH-001` | [web/app/setups/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/setups/page.tsx#L1) | Unresolved nested view calls |
| 39 | `NEXT-FETCH-001` | [web/app/trends/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/trends/page.tsx#L1) | Unresolved nested view calls |
| 40 | `NEXT-HANDLER-001` | [web/app/api/auth/\[...all\]/route.ts:4](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry GET |
| 41 | `NEXT-HANDLER-001` | [web/app/api/auth/\[...all\]/route.ts:4](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry POST |
| 42 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 43 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 44 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for POST |
| 45 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for POST |
| 46 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for POST |
| 47 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for POST |
| 48 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 49 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for DELETE |
| 50 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 51 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for POST |
| 52 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 53 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 54 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for POST |
| 55 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 56 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 57 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 58 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 59 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 60 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 61 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 62 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 63 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 64 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 65 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 66 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 67 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 68 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 69 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 70 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 71 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 72 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 73 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 74 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 75 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 76 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 77 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 78 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 79 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 80 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 81 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 82 | `NEXT-HANDLER-001` | [web/app/api/handler.ts:75](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/handler.ts#L75) | Unresolved result flow for GET |
| 83 | `NEXT-HANDLER-001` | [web/app/api/metrics/route.ts:6](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/metrics/route.ts#L6) | Unresolved result flow for GET |
| 84 | `NEXT-IMAGE-001` | [web/app/(account)/verification-result.tsx:47](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28account%29/verification-result.tsx#L47) | Cannot verify next/image#default width, height |
| 85 | `NEXT-IMAGE-001` | [web/app/(challenges)/activity-dashboard.tsx:673](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28challenges%29/activity-dashboard.tsx#L673) | Cannot verify next/image#default width, height |
| 86 | `NEXT-IMAGE-001` | [web/app/(challenges)/challenges/inferno/\[id\]/overview/waves-overview.tsx:153](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28challenges%29/challenges/inferno/%5Bid%5D/overview/waves-overview.tsx#L153) | Cannot verify next/image#default width, height |
| 87 | `NEXT-IMAGE-001` | [web/app/(challenges)/challenges/mokhaiotl/\[id\]/delves/\[number\]/page.tsx:203](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28challenges%29/challenges/mokhaiotl/%5Bid%5D/delves/%5Bnumber%5D/page.tsx#L203) | Cannot verify next/image#default width, height |
| 88 | `NEXT-IMAGE-001` | [web/app/(challenges)/challenges/mokhaiotl/\[id\]/delves/\[number\]/page.tsx:248](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28challenges%29/challenges/mokhaiotl/%5Bid%5D/delves/%5Bnumber%5D/page.tsx#L248) | Cannot verify next/image#default width, height |
| 89 | `NEXT-IMAGE-001` | [web/app/(challenges)/raids/cox/page.tsx:15](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28challenges%29/raids/cox/page.tsx#L15) | Cannot verify next/image#default width, height |
| 90 | `NEXT-IMAGE-001` | [web/app/(challenges)/raids/toa/page.tsx:15](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28challenges%29/raids/toa/page.tsx#L15) | Cannot verify next/image#default width, height |
| 91 | `NEXT-IMAGE-001` | [web/app/(dashboard)/feed/session-feed-card.tsx:81](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28dashboard%29/feed/session-feed-card.tsx#L81) | Cannot verify next/image#default width, height |
| 92 | `NEXT-IMAGE-001` | [web/app/(dashboard)/welcome-stats.tsx:153](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28dashboard%29/welcome-stats.tsx#L153) | Cannot verify next/image#default width, height |
| 93 | `NEXT-IMAGE-001` | [web/app/charts/editor/action-icon.tsx:26](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/charts/editor/action-icon.tsx#L26) | Cannot verify next/image#default width, height |
| 94 | `NEXT-IMAGE-001` | [web/app/charts/editor/action-icon.tsx:35](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/charts/editor/action-icon.tsx#L35) | Cannot verify next/image#default width, height |
| 95 | `NEXT-IMAGE-001` | [web/app/components/attack-timeline/hint-image.tsx:60](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/components/attack-timeline/hint-image.tsx#L60) | Cannot verify next/image#default width, height |
| 96 | `NEXT-IMAGE-001` | [web/app/components/challenge-load-error/index.tsx:23](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/components/challenge-load-error/index.tsx#L23) | Cannot verify next/image#default width, height |
| 97 | `NEXT-IMAGE-001` | [web/app/components/challenge-overview/challenge-overview.tsx:136](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/components/challenge-overview/challenge-overview.tsx#L136) | Cannot verify next/image#default width, height |
| 98 | `NEXT-IMAGE-001` | [web/app/components/colosseum-handicap/colosseum-handicap.tsx:203](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/components/colosseum-handicap/colosseum-handicap.tsx#L203) | Cannot verify next/image#default width, height |
| 99 | `NEXT-IMAGE-001` | [web/app/components/player-link/player-tooltip.tsx:179](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/components/player-link/player-tooltip.tsx#L179) | Cannot verify next/image#default width, height |
| 100 | `NEXT-IMAGE-001` | [web/app/components/player-skill/player-skill.tsx:51](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/components/player-skill/player-skill.tsx#L51) | Cannot verify next/image#default width, height |
| 101 | `NEXT-IMAGE-001` | [web/app/guides/mdx-components.tsx:39](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/guides/mdx-components.tsx#L39) | Cannot verify next/image#default width, height |
| 102 | `NEXT-IMAGE-001` | [web/app/guides/tob/guide-list.tsx:29](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/guides/tob/guide-list.tsx#L29) | Cannot verify next/image#default width, height |
| 103 | `NEXT-IMAGE-001` | [web/app/guides/tob/guide-list.tsx:166](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/guides/tob/guide-list.tsx#L166) | Cannot verify next/image#default width, height |
| 104 | `NEXT-IMAGE-001` | [web/app/guides/tob/nylocas/4s/role-links.tsx:25](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/guides/tob/nylocas/4s/role-links.tsx#L25) | Cannot verify next/image#default width, height |
| 105 | `NEXT-IMAGE-001` | [web/app/guides/tob/page.tsx:20](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/guides/tob/page.tsx#L20) | Cannot verify next/image#default width, height |
| 106 | `NEXT-IMAGE-001` | [web/app/home/home-cards.tsx:220](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/home/home-cards.tsx#L220) | Cannot verify next/image#default width, height |
| 107 | `NEXT-IMAGE-001` | [web/app/leaderboards/\[challenge\]/\[\[...options\]\]/page.tsx:261](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/leaderboards/%5Bchallenge%5D/%5B%5B...options%5D%5D/page.tsx#L261) | Cannot verify next/image#default width, height |
| 108 | `NEXT-IMAGE-001` | [web/app/leaderboards/\[challenge\]/\[\[...options\]\]/page.tsx:274](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/leaderboards/%5Bchallenge%5D/%5B%5B...options%5D%5D/page.tsx#L274) | Cannot verify next/image#default width, height |
| 109 | `NEXT-IMAGE-001` | [web/app/leaderboards/\[challenge\]/\[\[...options\]\]/page.tsx:287](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/leaderboards/%5Bchallenge%5D/%5B%5B...options%5D%5D/page.tsx#L287) | Cannot verify next/image#default width, height |
| 110 | `NEXT-IMAGE-001` | [web/app/leaderboards/\[challenge\]/\[\[...options\]\]/page.tsx:300](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/leaderboards/%5Bchallenge%5D/%5B%5B...options%5D%5D/page.tsx#L300) | Cannot verify next/image#default width, height |
| 111 | `NEXT-IMAGE-001` | [web/app/leaderboards/\[challenge\]/\[\[...options\]\]/page.tsx:313](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/leaderboards/%5Bchallenge%5D/%5B%5B...options%5D%5D/page.tsx#L313) | Cannot verify next/image#default width, height |
| 112 | `NEXT-IMAGE-001` | [web/app/not-found.tsx:12](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/not-found.tsx#L12) | Cannot verify next/image#default width, height |
| 113 | `NEXT-IMAGE-001` | [web/app/players/\[username\]/personal-bests/page.tsx:735](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/players/%5Busername%5D/personal-bests/page.tsx#L735) | Cannot verify next/image#default width, height |
| 114 | `NEXT-IMAGE-001` | [web/app/players/\[username\]/personal-bests/page.tsx:756](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/players/%5Busername%5D/personal-bests/page.tsx#L756) | Cannot verify next/image#default width, height |
| 115 | `NEXT-IMAGE-001` | [web/app/players/\[username\]/personal-bests/page.tsx:775](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/players/%5Busername%5D/personal-bests/page.tsx#L775) | Cannot verify next/image#default width, height |
| 116 | `NEXT-IMAGE-001` | [web/app/players/\[username\]/personal-bests/page.tsx:794](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/players/%5Busername%5D/personal-bests/page.tsx#L794) | Cannot verify next/image#default width, height |
| 117 | `NEXT-IMAGE-001` | [web/app/players/\[username\]/personal-bests/page.tsx:813](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/players/%5Busername%5D/personal-bests/page.tsx#L813) | Cannot verify next/image#default width, height |
| 118 | `NEXT-IMAGE-001` | [web/app/players/\[username\]/personal-bests/page.tsx:832](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/players/%5Busername%5D/personal-bests/page.tsx#L832) | Cannot verify next/image#default width, height |
| 119 | `NEXT-IMAGE-001` | [web/app/players/\[username\]/recent-challenge-card.tsx:98](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/players/%5Busername%5D/recent-challenge-card.tsx#L98) | Cannot verify next/image#default width, height |
| 120 | `NEXT-IMAGE-001` | [web/app/sessions/components/session-header.tsx:87](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/sessions/components/session-header.tsx#L87) | Cannot verify next/image#default width, height |
| 121 | `NEXT-IMAGE-001` | [web/app/setups/player.tsx:455](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/setups/player.tsx#L455) | Cannot verify next/image#default width, height |
| 122 | `NEXT-IMAGE-001` | [web/app/tools/split-calc/room-input.tsx:106](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/tools/split-calc/room-input.tsx#L106) | Cannot verify next/image#default width, height |
| 123 | `NEXT-IMAGE-001` | [web/app/trends/page.tsx:44](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/trends/page.tsx#L44) | Cannot verify next/image#default width, height |
| 124 | `NEXT-ISR-001` | [web/app/api/activity/feed/route.ts:8](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/activity/feed/route.ts#L8) | Unresolved invocation target |
| 125 | `NEXT-ISR-001` | [web/app/api/activity/players/route.ts:31](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/activity/players/route.ts#L31) | Unresolved invocation target |
| 126 | `NEXT-ISR-001` | [web/app/api/admin/grant-api-access/route.ts:18](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/admin/grant-api-access/route.ts#L18) | Unresolved invocation target |
| 127 | `NEXT-ISR-001` | [web/app/api/admin/historic-name-changes/route.ts:40](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/admin/historic-name-changes/route.ts#L40) | Unresolved invocation target |
| 128 | `NEXT-ISR-001` | [web/app/api/admin/linked-rsns/route.ts:12](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/admin/linked-rsns/route.ts#L12) | Unresolved invocation target |
| 129 | `NEXT-ISR-001` | [web/app/api/admin/verify-link/route.ts:21](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/admin/verify-link/route.ts#L21) | Unresolved invocation target |
| 130 | `NEXT-ISR-001` | [web/app/api/auth/\[...all\]/route.ts:4](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry GET |
| 131 | `NEXT-ISR-001` | [web/app/api/auth/\[...all\]/route.ts:4](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry POST |
| 132 | `NEXT-ISR-001` | [web/app/api/feed/route.ts:9](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/feed/route.ts#L9) | Unresolved invocation target |
| 133 | `NEXT-ISR-001` | [web/app/api/following/\[playerId\]/route.ts:7](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/following/%5BplayerId%5D/route.ts#L7) | Unresolved invocation target |
| 134 | `NEXT-ISR-001` | [web/app/api/following/route.ts:9](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/following/route.ts#L9) | Unresolved invocation target |
| 135 | `NEXT-ISR-001` | [web/app/api/following/route.ts:31](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/following/route.ts#L31) | Unresolved invocation target |
| 136 | `NEXT-ISR-001` | [web/app/api/metrics/route.ts:6](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/metrics/route.ts#L6) | Unsupported invocation path |
| 137 | `NEXT-ISR-001` | [web/app/api/setups/route.ts:80](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/setups/route.ts#L80) | Unresolved invocation target |
| 138 | `NEXT-ISR-001` | [web/app/api/suggest/route.ts:6](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/suggest/route.ts#L6) | Unresolved invocation target |
| 139 | `NEXT-ISR-001` | [web/app/api/v1/bcf/validate/route.ts:18](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/bcf/validate/route.ts#L18) | Unresolved invocation target |
| 140 | `NEXT-ISR-001` | [web/app/api/v1/challenges/colosseum/\[id\]/events/route.ts:8](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/challenges/colosseum/%5Bid%5D/events/route.ts#L8) | Unresolved invocation target |
| 141 | `NEXT-ISR-001` | [web/app/api/v1/challenges/colosseum/\[id\]/route.ts:6](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/challenges/colosseum/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 142 | `NEXT-ISR-001` | [web/app/api/v1/challenges/inferno/\[id\]/events/route.ts:8](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/challenges/inferno/%5Bid%5D/events/route.ts#L8) | Unresolved invocation target |
| 143 | `NEXT-ISR-001` | [web/app/api/v1/challenges/inferno/\[id\]/route.ts:6](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/challenges/inferno/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 144 | `NEXT-ISR-001` | [web/app/api/v1/challenges/mokhaiotl/\[id\]/events/route.ts:11](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/challenges/mokhaiotl/%5Bid%5D/events/route.ts#L11) | Unresolved invocation target |
| 145 | `NEXT-ISR-001` | [web/app/api/v1/challenges/mokhaiotl/\[id\]/route.ts:6](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/challenges/mokhaiotl/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 146 | `NEXT-ISR-001` | [web/app/api/v1/challenges/route.ts:37](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/challenges/route.ts#L37) | Unresolved invocation target |
| 147 | `NEXT-ISR-001` | [web/app/api/v1/challenges/stats/players/route.ts:9](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/challenges/stats/players/route.ts#L9) | Unresolved invocation target |
| 148 | `NEXT-ISR-001` | [web/app/api/v1/challenges/stats/route.ts:27](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/challenges/stats/route.ts#L27) | Unresolved invocation target |
| 149 | `NEXT-ISR-001` | [web/app/api/v1/leaderboards/route.ts:12](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/leaderboards/route.ts#L12) | Unresolved invocation target |
| 150 | `NEXT-ISR-001` | [web/app/api/v1/network/route.ts:109](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/network/route.ts#L109) | Unresolved invocation target |
| 151 | `NEXT-ISR-001` | [web/app/api/v1/players/\[username\]/partners/route.ts:17](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/players/%5Busername%5D/partners/route.ts#L17) | Unresolved invocation target |
| 152 | `NEXT-ISR-001` | [web/app/api/v1/players/\[username\]/pbs/route.ts:9](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/players/%5Busername%5D/pbs/route.ts#L9) | Unresolved invocation target |
| 153 | `NEXT-ISR-001` | [web/app/api/v1/players/\[username\]/route.ts:6](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/players/%5Busername%5D/route.ts#L6) | Unresolved invocation target |
| 154 | `NEXT-ISR-001` | [web/app/api/v1/players/\[username\]/stats/route.ts:8](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/players/%5Busername%5D/stats/route.ts#L8) | Unresolved invocation target |
| 155 | `NEXT-ISR-001` | [web/app/api/v1/raids/tfa/\[id\]/events/route.ts:10](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/raids/tfa/%5Bid%5D/events/route.ts#L10) | Unresolved invocation target |
| 156 | `NEXT-ISR-001` | [web/app/api/v1/raids/tfa/\[id\]/route.ts:6](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/raids/tfa/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 157 | `NEXT-ISR-001` | [web/app/api/v1/raids/tob/\[id\]/events/route.ts:8](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/raids/tob/%5Bid%5D/events/route.ts#L8) | Unresolved invocation target |
| 158 | `NEXT-ISR-001` | [web/app/api/v1/raids/tob/\[id\]/route.ts:6](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/raids/tob/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 159 | `NEXT-ISR-001` | [web/app/api/v1/sessions/\[uuid\]/route.ts:6](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/sessions/%5Buuid%5D/route.ts#L6) | Unresolved invocation target |
| 160 | `NEXT-ISR-001` | [web/app/api/v1/sessions/route.ts:10](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/sessions/route.ts#L10) | Unresolved invocation target |
| 161 | `NEXT-ISR-001` | [web/app/api/v1/sessions/stats/route.ts:69](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/sessions/stats/route.ts#L69) | Unresolved invocation target |
| 162 | `NEXT-ISR-001` | [web/app/api/v1/sessions/status/route.ts:7](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/sessions/status/route.ts#L7) | Unresolved invocation target |
| 163 | `NEXT-ISR-001` | [web/app/api/v1/splits/distributions/query/route.ts:19](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/splits/distributions/query/route.ts#L19) | Unresolved invocation target |
| 164 | `NEXT-ISR-001` | [web/app/api/v1/splits/distributions/route.ts:22](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/splits/distributions/route.ts#L22) | Unresolved invocation target |
| 165 | `NEXT-ISR-001` | [web/app/api/v1/splits/percentiles/route.ts:17](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/splits/percentiles/route.ts#L17) | Unresolved invocation target |
| 166 | `NEXT-ISR-001` | [web/app/api/v1/trends/bloat-downs/route.ts:14](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/trends/bloat-downs/route.ts#L14) | Unresolved invocation target |
| 167 | `NEXT-ISR-001` | [web/app/api/v1/trends/bloat-hands/route.ts:9](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/api/v1/trends/bloat-hands/route.ts#L9) | Unresolved invocation target |
| 168 | `NEXT-LINK-001` | [web/app/(account)/verification-result.tsx:59](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28account%29/verification-result.tsx#L59) | Cannot verify next/link#default href, as |
| 169 | `NEXT-LINK-001` | [web/app/(challenges)/activity-dashboard.tsx:834](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28challenges%29/activity-dashboard.tsx#L834) | Cannot verify next/link#default href, as |
| 170 | `NEXT-LINK-001` | [web/app/components/button/button-link.tsx:21](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/components/button/button-link.tsx#L21) | Cannot verify next/link#default href, as |
| 171 | `NEXT-LINK-001` | [web/app/components/challenge-nav/challenge-nav.tsx:812](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/components/challenge-nav/challenge-nav.tsx#L812) | Cannot verify next/link#default href, as |
| 172 | `NEXT-LINK-001` | [web/app/components/left-nav/left-nav.tsx:297](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/components/left-nav/left-nav.tsx#L297) | Cannot verify next/link#default href, as |
| 173 | `NEXT-LINK-001` | [web/app/components/left-nav/left-nav.tsx:331](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/components/left-nav/left-nav.tsx#L331) | Cannot verify next/link#default href, as |
| 174 | `NEXT-LINK-001` | [web/app/components/markdown-renderer/markdown-renderer.tsx:256](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/components/markdown-renderer/markdown-renderer.tsx#L256) | Cannot verify next/link#default href, as |
| 175 | `NEXT-LINK-001` | [web/app/guides/mdx-components.tsx:100](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/guides/mdx-components.tsx#L100) | Cannot verify next/link#default href, as |
| 176 | `NEXT-LINK-001` | [web/app/guides/mdx-components.tsx:107](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/guides/mdx-components.tsx#L107) | Cannot verify next/link#default href, as |
| 177 | `NEXT-LINK-001` | [web/app/guides/mdx-hash-link.tsx:25](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/guides/mdx-hash-link.tsx#L25) | Cannot verify next/link#default href, as |
| 178 | `NEXT-LINK-001` | [web/app/guides/tob/guide-list.tsx:81](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/guides/tob/guide-list.tsx#L81) | Cannot verify next/link#default href, as |
| 179 | `NEXT-LINK-001` | [web/app/home/home-cards.tsx:251](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/home/home-cards.tsx#L251) | Cannot verify next/link#default href, as |
| 180 | `NEXT-LINK-001` | [web/app/home/home-cards.tsx:762](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/home/home-cards.tsx#L762) | Cannot verify next/link#default href, as |
| 181 | `NEXT-LINK-001` | [web/app/home/home-cards.tsx:927](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/home/home-cards.tsx#L927) | Cannot verify next/link#default href, as |
| 182 | `NEXT-LINK-001` | [web/app/home/page.tsx:171](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/home/page.tsx#L171) | Cannot verify next/link#default href, as |
| 183 | `NEXT-LINK-001` | [web/app/leaderboards/\[challenge\]/\[\[...options\]\]/leaderboard.tsx:184](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/leaderboards/%5Bchallenge%5D/%5B%5B...options%5D%5D/leaderboard.tsx#L184) | Cannot verify next/link#default href, as |
| 184 | `NEXT-LINK-001` | [web/app/search/entity-selector.tsx:33](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/search/entity-selector.tsx#L33) | Cannot verify next/link#default href, as |
| 185 | `NEXT-LINK-001` | [web/app/settings/settings-tabs.tsx:35](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/settings/settings-tabs.tsx#L35) | Cannot verify next/link#default href, as |
| 186 | `NEXT-LINK-001` | [web/app/trends/challenge-stats.tsx:76](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/trends/challenge-stats.tsx#L76) | Cannot verify next/link#default href, as |
| 187 | `NEXT-RSC-001` | [web/app/(account)/forgot-password/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28account%29/forgot-password/page.tsx#L1) | Unresolved nested view calls |
| 188 | `NEXT-RSC-001` | [web/app/(account)/login/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28account%29/login/page.tsx#L1) | Unresolved nested view calls |
| 189 | `NEXT-RSC-001` | [web/app/(account)/register/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28account%29/register/page.tsx#L1) | Unresolved nested view calls |
| 190 | `NEXT-RSC-001` | [web/app/(account)/reset-password/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28account%29/reset-password/page.tsx#L1) | Unresolved nested view calls |
| 191 | `NEXT-RSC-001` | [web/app/(challenges)/raids/cox/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28challenges%29/raids/cox/page.tsx#L1) | Unresolved nested view calls |
| 192 | `NEXT-RSC-001` | [web/app/(challenges)/raids/toa/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28challenges%29/raids/toa/page.tsx#L1) | Unresolved nested view calls |
| 193 | `NEXT-RSC-001` | [web/app/(dashboard)/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28dashboard%29/page.tsx#L1) | Unresolved nested view calls |
| 194 | `NEXT-RSC-001` | [web/app/guides/tob/nylocas/mechanics/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/guides/tob/nylocas/mechanics/page.tsx#L1) | Unresolved nested view calls |
| 195 | `NEXT-RSC-001` | [web/app/guides/tob/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/guides/tob/page.tsx#L1) | Unresolved nested view calls |
| 196 | `NEXT-RSC-001` | [web/app/home/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/home/page.tsx#L1) | Unresolved nested view calls |
| 197 | `NEXT-RSC-001` | [web/app/layout.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/layout.tsx#L1) | Unresolved nested view calls |
| 198 | `NEXT-RSC-001` | [web/app/leaderboards/\[challenge\]/\[\[...options\]\]/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/leaderboards/%5Bchallenge%5D/%5B%5B...options%5D%5D/page.tsx#L1) | Unsupported view flow |
| 199 | `NEXT-RSC-001` | [web/app/players/\[username\]/history/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/players/%5Busername%5D/history/page.tsx#L1) | Unresolved nested view calls |
| 200 | `NEXT-RSC-001` | [web/app/players/\[username\]/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/players/%5Busername%5D/page.tsx#L1) | Unresolved nested view calls |
| 201 | `NEXT-RSC-001` | [web/app/search/challenges/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/search/challenges/page.tsx#L1) | Unsupported view flow |
| 202 | `NEXT-RSC-001` | [web/app/search/sessions/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/search/sessions/page.tsx#L1) | Unsupported view flow |
| 203 | `NEXT-RSC-001` | [web/app/settings/account/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/settings/account/page.tsx#L1) | Unresolved nested view calls |
| 204 | `NEXT-RSC-001` | [web/app/settings/linked-accounts/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/settings/linked-accounts/page.tsx#L1) | Unresolved nested view calls |
| 205 | `NEXT-RSC-001` | [web/app/setups/\[id\]/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/setups/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 206 | `NEXT-RSC-001` | [web/app/setups/my/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/setups/my/page.tsx#L1) | Unresolved nested view calls |
| 207 | `NEXT-RSC-001` | [web/app/setups/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/setups/page.tsx#L1) | Unresolved nested view calls |
| 208 | `NEXT-RSC-001` | [web/app/trends/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/trends/page.tsx#L1) | Unresolved nested view calls |
| 209 | `NEXT-SCRIPT-001` | [web/app/(challenges)/challenges/colosseum/\[id\]/waves/\[number\]/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28challenges%29/challenges/colosseum/%5Bid%5D/waves/%5Bnumber%5D/page.tsx#L1) | Unsupported view flow |
| 210 | `NEXT-SCRIPT-001` | [web/app/(challenges)/raids/tfa/\[id\]/overview/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28challenges%29/raids/tfa/%5Bid%5D/overview/page.tsx#L1) | Unsupported view flow |
| 211 | `NEXT-SCRIPT-001` | [web/app/(challenges)/raids/tob/\[id\]/(bosses)/verzik/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28challenges%29/raids/tob/%5Bid%5D/%28bosses%29/verzik/page.tsx#L1) | Unsupported view flow |
| 212 | `NEXT-SCRIPT-001` | [web/app/(challenges)/raids/tob/\[id\]/(bosses)/xarpus/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/%28challenges%29/raids/tob/%5Bid%5D/%28bosses%29/xarpus/page.tsx#L1) | Unsupported view flow |
| 213 | `NEXT-SCRIPT-001` | [web/app/leaderboards/\[challenge\]/\[\[...options\]\]/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/leaderboards/%5Bchallenge%5D/%5B%5B...options%5D%5D/page.tsx#L1) | Unsupported view flow |
| 214 | `NEXT-SCRIPT-001` | [web/app/players/\[username\]/personal-bests/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/players/%5Busername%5D/personal-bests/page.tsx#L1) | Unsupported view flow |
| 215 | `NEXT-SCRIPT-001` | [web/app/search/challenges/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/search/challenges/page.tsx#L1) | Unsupported view flow |
| 216 | `NEXT-SCRIPT-001` | [web/app/search/sessions/page.tsx:1](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/search/sessions/page.tsx#L1) | Unsupported view flow |
| 217 | `REACT-020` | [web/app/components/radio-input/radio-input.tsx:59](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/components/radio-input/radio-input.tsx#L59) | Unresolved argument of react#default.Children.map |
| 218 | `REACT-DOM-003` | [web/app/charts/editor/action-drag.tsx:159](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/charts/editor/action-drag.tsx#L159) | Unresolved argument of react-dom#createPortal |
| 219 | `REACT-DOM-003` | [web/app/components/challenge-nav/challenge-nav.tsx:1411](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/components/challenge-nav/challenge-nav.tsx#L1411) | Unresolved argument of react-dom#createPortal |
| 220 | `REACT-DOM-003` | [web/app/leaderboards/\[challenge\]/\[\[...options\]\]/leaderboard.tsx:210](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/leaderboards/%5Bchallenge%5D/%5B%5B...options%5D%5D/leaderboard.tsx#L210) | Unresolved argument of react-dom#createPortal |
| 221 | `REACT-DOM-003` | [web/app/setups/\[id\]/edit/item-selector.tsx:197](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/setups/%5Bid%5D/edit/item-selector.tsx#L197) | Unresolved argument of react-dom#createPortal |
| 222 | `REDIS-002` | [web/app/actions/redis.ts:9](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/actions/redis.ts#L9) | Cannot verify redis#createClient unstableResp3, unstableResp3Modules |
| 223 | `REDIS-003` | [web/app/actions/redis.ts:9](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/actions/redis.ts#L9) | Cannot verify redis#createClient RESP |
| 224 | `REDIS-006` | [web/app/actions/redis.ts:9](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/actions/redis.ts#L9) | Cannot verify redis#createClient RESP |
| 225 | `REDIS-007` | [web/app/actions/redis.ts:9](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/actions/redis.ts#L9) | Cannot verify redis#createClient emitInvalidate |
| 226 | `REDIS-008` | [web/app/actions/redis.ts:9](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/actions/redis.ts#L9) | Cannot verify redis#createClient RESP |
| 227 | `RESEND-004` | [web/app/email/client.ts:11](https://github.com/blert-io/blert/blob/8246e34e0d01fbdf47ce70b938824c013e491a94/web/app/email/client.ts#L11) | Unresolved argument of resend#Resend |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.2 | 0 | 715 | 201 | 3,270 |
| `react` | 19.3.1 | 0 | 1,208 | 1 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 645 | 0 | 191 |
| `zod` | 4.6.7 | 0 | 271 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 180 | 0 | 0 |
| `redis` | 6.4.0 | 0 | 6 | 5 | 8 |
| `@aws-sdk/client-s3` | 3.1191.0 | 0 | 0 | 13 | 5 |
| `react-dom` | 19.3.1 | 0 | 6 | 4 | 0 |
| `express` | 5.3.0 | 0 | 6 | 0 | 2 |
| `better-auth` | 1.7.30 | 0 | 1 | 2 | 0 |
| `cors` | 2.8.6 | 0 | 1 | 0 | 1 |
| `resend` | 6.45.0 | 0 | 0 | 1 | 0 |
| **Total** | | **0** | **3,039** | **227** | **3,477** |

<details>
<summary>Results by rule (82 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 5 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 2 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 5 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 0 | 3 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 3 | 0 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 1 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 6 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 50 | 1 | 1,361 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 121 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 1 | 1,411 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 56 | 0 | 128 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 41 | 22 | 29 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 2 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 50 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 44 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 40 | 44 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 44 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 97 | 19 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 92 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REDIRECT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L91-L108) | 0 | 12 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 189 | 22 | 29 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 44 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 134 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 8 | 82 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 79 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 3 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 8 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 255 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 199 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 648 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 6 | 4 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 2 | 1 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 2 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 2 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 2 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 2 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 4 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 38 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 104 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 38 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 168 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 37 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 168 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 37 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 168 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 14 | 0 | 23 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 15 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 168 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 37 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 74 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 59 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 133 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 70 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@protocolbuffers/protoc-gen-js`, `@react-email/components`, `@react-three/drei`, `@react-three/fiber`, `@svgr/webpack`, `@testing-library/jest-dom`, `@types/bcrypt`, `@types/cors`, `@types/express`, `@types/google-protobuf`, `@types/jest`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/swagger-ui-react`, `@types/ws`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@wise-old-man/utils`, `ajv`, `ajv-formats`, `autoprefixer`, `bcrypt`, `dotenv`, `esbuild`, `eslint`, `eslint-config-next`, `google-protobuf`, `graphology`, `graphology-layout-forceatlas2`, `graphology-types`, `jest`, `jest-environment-jsdom`, `katex`, `kysely-postgres-js`, `next-devtools-mcp`, `next-mdx-remote-client`, `node-addon-api`, `patch-package`, `postcss`, `postgres`, `prettier`, `prom-client`, `protoc`, `react-datepicker`, `react-markdown`, `react-timeago`, `react-tooltip`, `recharts`, `rehype-katex`, `remark-gfm`, `remark-math`, `sass`, `schema-dts`, `semver`, `sharp`, `sigma`, `swagger-ui-react`, `three`, `ts-jest`, `ts-node`, `ts-protoc-gen`, `tsc-alias`, `tsc-watch`, `typescript`, `typescript-eslint`, `winston`, `ws`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/blert-io/blert.git
cd blert
git checkout 8246e34e0d01fbdf47ce70b938824c013e491a94
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
