# Elvinoacer/piki

The scan reported 4 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [Elvinoacer/piki](https://github.com/Elvinoacer/piki) |
| Commit | [`b4e8ccf`](https://github.com/Elvinoacer/piki/tree/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 428 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,486 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 4 | Code Assist found that the code breaks the rule |
| Passed | 741 | The code follows the rule |
| Open | 158 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,583 | The rule does not concern this place or the installed version |
| **Total** | **2,486** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Elvinoacer__piki.csv](Elvinoacer__piki.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `NEXT-GROUP-001`, 1 place

| | |
|---|---|
| Rule | `NEXT-GROUP-001` ([source](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31)) |
| Severity | Warning, because this version of the library was not reviewed for the rule |
| Library | `next` 16.2.9 |
| Review | Confirmed by reading the code |

**Problem.** Multiple pages publish /dashboard.

**Fix.** Change one public path or keep a single page.

<details>
<summary>The place</summary>

- [app/(rider)/dashboard/page.tsx:1](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/%28rider%29/dashboard/page.tsx#L1)

</details>

### 2. Warning: `PRISMA-009`, 1 place

| | |
|---|---|
| Rule | `PRISMA-009` ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766)) |
| Severity | Warning |
| Library | `@prisma/client` 7.8.0 |
| Review | Confirmed by reading the code |

**Problem.** $queryRawUnsafe() receives the SQL text verbatim, so interpolated runtime values bypass parameter binding.

**Fix.** Keep the SQL static and pass values as parameters: prisma.$queryRawUnsafe('SELECT * FROM t WHERE id = $1', id).

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

### 3. Warning: `PRISMA-011`, 1 place

| | |
|---|---|
| Rule | `PRISMA-011` ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266)) |
| Severity | Warning, because this version of the library was not reviewed for the rule |
| Library | `@prisma/client` 7.8.0 |
| Review | Confirmed by reading the code |

**Problem.** new PrismaClient() requires exactly one of adapter or accelerateUrl; providing neither or both throws.

**Fix.** Pass a driver adapter, for example new PrismaClient({ adapter }), or an Accelerate URL, new PrismaClient({ accelerateUrl }).

<details>
<summary>The place</summary>

- [unorganized\_features/3.16 Monetization (SaaS Revenue Streams)/monetization.seed.ts:7](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/unorganized_features/3.16%20Monetization%20%28SaaS%20Revenue%20Streams%29/monetization.seed.ts#L7)

</details>

### 4. Warning: `ZOD-001`, 1 place

| | |
|---|---|
| Rule | `ZOD-001` ([source](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988)) |
| Severity | Warning |
| Library | `zod` 4.4.3 |
| Review | Confirmed by reading the code |

**Problem.** The typed record factory takes a key schema and a value schema.

**Fix.** Pass both schemas, using a string key schema to preserve the shorthand behavior.

<details>
<summary>The place</summary>

- [unorganized\_features/3.13 Notifications System/mnt/user-data/outputs/notifications/src/app/api/notifications/test-send/route.ts:26](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/unorganized_features/3.13%20Notifications%20System/mnt/user-data/outputs/notifications/src/app/api/notifications/test-send/route.ts#L26)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 61 | Another function builds it. |
| The call cannot be followed | 61 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 6 | It comes from other components or from a condition. |
| The code may not run | 2 | It depends on a condition that the source does not settle. |
| **Total** | **158** | |

<details>
<summary>All 158 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [lib/storage/s3.ts:61](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/lib/storage/s3.ts#L61) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [lib/storage/s3.ts:80](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/lib/storage/s3.ts#L80) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [unorganized\_features/3.14 Search, History & Receipts/receipt-generator.ts:45](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/unorganized_features/3.14%20Search%2C%20History%20%26%20Receipts/receipt-generator.ts#L45) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-004` | [unorganized\_features/3.14 Search, History & Receipts/receipt-generator.ts:61](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/unorganized_features/3.14%20Search%2C%20History%20%26%20Receipts/receipt-generator.ts#L61) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 5 | `AWS-S3-004` | [unorganized\_features/3.14 Search, History & Receipts/receipt-generator.ts:90](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/unorganized_features/3.14%20Search%2C%20History%20%26%20Receipts/receipt-generator.ts#L90) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-005` | [lib/storage/s3.ts:61](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/lib/storage/s3.ts#L61) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 7 | `AWS-S3-005` | [lib/storage/s3.ts:80](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/lib/storage/s3.ts#L80) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 8 | `AWS-S3-005` | [unorganized\_features/3.14 Search, History & Receipts/receipt-generator.ts:90](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/unorganized_features/3.14%20Search%2C%20History%20%26%20Receipts/receipt-generator.ts#L90) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 9 | `DATEFNS-010` | [unorganized\_features/3.11 SACCO \_ Fleet Management Module/queries.ts:180](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/unorganized_features/3.11%20SACCO%20_%20Fleet%20Management%20Module/queries.ts#L180) | Unresolved argument of date-fns#addDays |
| 10 | `NEXT-ACTION-001` | [lib/payments/receipt-dispatcher.ts:11](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/lib/payments/receipt-dispatcher.ts#L11) | Conditional module reachability |
| 11 | `NEXT-CACHE-001` | [lib/payments/receipt-dispatcher.ts:11](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/lib/payments/receipt-dispatcher.ts#L11) | Conditional module reachability |
| 12 | `NEXT-FETCH-001` | [app/(app)/track/\[token\]/page.tsx:1](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/%28app%29/track/%5Btoken%5D/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [app/(client)/dashboard/layout.tsx:1](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/%28client%29/dashboard/layout.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [app/(client)/dashboard/page.tsx:1](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/%28client%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-HANDLER-001` | [app/api/admin/riders/\[riderId\]/approve/route.ts:28](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/admin/riders/%5BriderId%5D/approve/route.ts#L28) | Unresolved result flow for POST |
| 16 | `NEXT-HANDLER-001` | [app/api/admin/riders/\[riderId\]/reject/route.ts:33](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/admin/riders/%5BriderId%5D/reject/route.ts#L33) | Unresolved result flow for POST |
| 17 | `NEXT-HANDLER-001` | [app/api/admin/riders/pending/route.ts:22](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/admin/riders/pending/route.ts#L22) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [app/api/auth/google/route.ts:53](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/auth/google/route.ts#L53) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [app/api/auth/login/route.ts:29](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/auth/login/route.ts#L29) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [app/api/auth/logout/route.ts:25](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/auth/logout/route.ts#L25) | Unresolved result flow for POST |
| 21 | `NEXT-HANDLER-001` | [app/api/auth/otp/request/route.ts:28](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/auth/otp/request/route.ts#L28) | Unresolved result flow for POST |
| 22 | `NEXT-HANDLER-001` | [app/api/auth/otp/verify/route.ts:23](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/auth/otp/verify/route.ts#L23) | Unresolved result flow for POST |
| 23 | `NEXT-HANDLER-001` | [app/api/auth/refresh/route.ts:28](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/auth/refresh/route.ts#L28) | Unresolved result flow for POST |
| 24 | `NEXT-HANDLER-001` | [app/api/auth/signup/route.ts:49](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/auth/signup/route.ts#L49) | Unresolved result flow for POST |
| 25 | `NEXT-HANDLER-001` | [app/api/chat/\[tripId\]/messages/route.ts:14](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/chat/%5BtripId%5D/messages/route.ts#L14) | Unresolved result flow for GET |
| 26 | `NEXT-HANDLER-001` | [app/api/chat/\[tripId\]/messages/route.ts:94](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/chat/%5BtripId%5D/messages/route.ts#L94) | Unresolved result flow for POST |
| 27 | `NEXT-HANDLER-001` | [app/api/fare-estimate/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/fare-estimate/route.ts#L5) | Unresolved result flow for POST |
| 28 | `NEXT-HANDLER-001` | [app/api/location/route.ts:33](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/location/route.ts#L33) | Unresolved result flow for PUT |
| 29 | `NEXT-HANDLER-001` | [app/api/notifications/preferences/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/notifications/preferences/route.ts#L5) | Unresolved result flow for GET |
| 30 | `NEXT-HANDLER-001` | [app/api/notifications/preferences/route.ts:21](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/notifications/preferences/route.ts#L21) | Unresolved result flow for PUT |
| 31 | `NEXT-HANDLER-001` | [app/api/notifications/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/notifications/route.ts#L5) | Unresolved result flow for GET |
| 32 | `NEXT-HANDLER-001` | [app/api/notifications/route.ts:25](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/notifications/route.ts#L25) | Unresolved result flow for PATCH |
| 33 | `NEXT-HANDLER-001` | [app/api/notifications/send/route.ts:4](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/notifications/send/route.ts#L4) | Unresolved result flow for POST |
| 34 | `NEXT-HANDLER-001` | [app/api/onboarding/rider/bank-details/route.ts:28](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/onboarding/rider/bank-details/route.ts#L28) | Unresolved result flow for POST |
| 35 | `NEXT-HANDLER-001` | [app/api/onboarding/rider/bank-details/route.ts:97](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/onboarding/rider/bank-details/route.ts#L97) | Unresolved result flow for GET |
| 36 | `NEXT-HANDLER-001` | [app/api/onboarding/rider/documents/\[documentId\]/route.ts:27](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/onboarding/rider/documents/%5BdocumentId%5D/route.ts#L27) | Unresolved result flow for PATCH |
| 37 | `NEXT-HANDLER-001` | [app/api/onboarding/rider/documents/\[documentId\]/route.ts:77](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/onboarding/rider/documents/%5BdocumentId%5D/route.ts#L77) | Unresolved result flow for DELETE |
| 38 | `NEXT-HANDLER-001` | [app/api/onboarding/rider/documents/route.ts:31](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/onboarding/rider/documents/route.ts#L31) | Unresolved result flow for POST |
| 39 | `NEXT-HANDLER-001` | [app/api/onboarding/rider/documents/route.ts:106](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/onboarding/rider/documents/route.ts#L106) | Unresolved result flow for GET |
| 40 | `NEXT-HANDLER-001` | [app/api/onboarding/rider/status/route.ts:22](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/onboarding/rider/status/route.ts#L22) | Unresolved result flow for GET |
| 41 | `NEXT-HANDLER-001` | [app/api/onboarding/rider/submit/route.ts:28](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/onboarding/rider/submit/route.ts#L28) | Unresolved result flow for POST |
| 42 | `NEXT-HANDLER-001` | [app/api/onboarding/rider/vehicle-info/route.ts:38](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/onboarding/rider/vehicle-info/route.ts#L38) | Unresolved result flow for PUT |
| 43 | `NEXT-HANDLER-001` | [app/api/payments/cash/confirm/route.ts:6](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/cash/confirm/route.ts#L6) | Unresolved result flow for POST |
| 44 | `NEXT-HANDLER-001` | [app/api/payments/mpesa/initiate/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/mpesa/initiate/route.ts#L5) | Unresolved result flow for POST |
| 45 | `NEXT-HANDLER-001` | [app/api/payments/payout/route.ts:6](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/payout/route.ts#L6) | Unresolved result flow for GET |
| 46 | `NEXT-HANDLER-001` | [app/api/payments/payout/route.ts:25](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/payout/route.ts#L25) | Unresolved result flow for POST |
| 47 | `NEXT-HANDLER-001` | [app/api/payments/tip/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/tip/route.ts#L5) | Unresolved result flow for POST |
| 48 | `NEXT-HANDLER-001` | [app/api/payments/wallet/pay/route.ts:6](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/wallet/pay/route.ts#L6) | Unresolved result flow for POST |
| 49 | `NEXT-HANDLER-001` | [app/api/payments/wallet/route.ts:4](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/wallet/route.ts#L4) | Unresolved result flow for GET |
| 50 | `NEXT-HANDLER-001` | [app/api/payments/wallet/route.ts:27](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/wallet/route.ts#L27) | Unresolved result flow for POST |
| 51 | `NEXT-HANDLER-001` | [app/api/payments/webhook/mpesa-b2c/route.ts:6](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/webhook/mpesa-b2c/route.ts#L6) | Unresolved result flow for POST |
| 52 | `NEXT-HANDLER-001` | [app/api/payments/webhook/mpesa-stk/route.ts:7](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/webhook/mpesa-stk/route.ts#L7) | Unresolved result flow for POST |
| 53 | `NEXT-HANDLER-001` | [app/api/pricing/cancellation-fee/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/cancellation-fee/route.ts#L5) | Unresolved result flow for POST |
| 54 | `NEXT-HANDLER-001` | [app/api/pricing/estimate/route.ts:6](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/estimate/route.ts#L6) | Unresolved result flow for POST |
| 55 | `NEXT-HANDLER-001` | [app/api/pricing/negotiations/\[id\]/accept/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/negotiations/%5Bid%5D/accept/route.ts#L5) | Unresolved result flow for POST |
| 56 | `NEXT-HANDLER-001` | [app/api/pricing/negotiations/\[id\]/counter/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/negotiations/%5Bid%5D/counter/route.ts#L5) | Unresolved result flow for POST |
| 57 | `NEXT-HANDLER-001` | [app/api/pricing/negotiations/\[id\]/reject/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/negotiations/%5Bid%5D/reject/route.ts#L5) | Unresolved result flow for POST |
| 58 | `NEXT-HANDLER-001` | [app/api/pricing/negotiations/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/negotiations/route.ts#L5) | Unresolved result flow for POST |
| 59 | `NEXT-HANDLER-001` | [app/api/pricing/promo/\[code\]/validate/route.ts:6](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/promo/%5Bcode%5D/validate/route.ts#L6) | Unresolved result flow for GET |
| 60 | `NEXT-HANDLER-001` | [app/api/pricing/surge/config/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/surge/config/route.ts#L5) | Unresolved result flow for PUT |
| 61 | `NEXT-HANDLER-001` | [app/api/pricing/surge/rules/\[id\]/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/surge/rules/%5Bid%5D/route.ts#L5) | Unresolved result flow for PUT |
| 62 | `NEXT-HANDLER-001` | [app/api/pricing/zones/\[id\]/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/zones/%5Bid%5D/route.ts#L5) | Unresolved result flow for PUT |
| 63 | `NEXT-HANDLER-001` | [app/api/pricing/zones/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/zones/route.ts#L5) | Unresolved result flow for GET |
| 64 | `NEXT-HANDLER-001` | [app/api/pusher/auth/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pusher/auth/route.ts#L5) | Unresolved result flow for POST |
| 65 | `NEXT-HANDLER-001` | [app/api/ratings/route.ts:9](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/ratings/route.ts#L9) | Unresolved result flow for POST |
| 66 | `NEXT-HANDLER-001` | [app/api/ratings/route.ts:23](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/ratings/route.ts#L23) | Unresolved result flow for GET |
| 67 | `NEXT-HANDLER-001` | [app/api/receipts/\[tripId\]/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/receipts/%5BtripId%5D/route.ts#L5) | Unresolved result flow for GET |
| 68 | `NEXT-HANDLER-001` | [app/api/rider/dashboard/route.ts:6](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/rider/dashboard/route.ts#L6) | Unresolved result flow for GET |
| 69 | `NEXT-HANDLER-001` | [app/api/riders/nearby/route.ts:16](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/riders/nearby/route.ts#L16) | Unresolved result flow for GET |
| 70 | `NEXT-HANDLER-001` | [app/api/safety/sos/route.ts:17](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/safety/sos/route.ts#L17) | Unresolved result flow for POST |
| 71 | `NEXT-HANDLER-001` | [app/api/trips/\[id\]/status/route.ts:47](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/trips/%5Bid%5D/status/route.ts#L47) | Unresolved result flow for PATCH |
| 72 | `NEXT-HANDLER-001` | [app/api/trips/route.ts:22](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/trips/route.ts#L22) | Unresolved result flow for POST |
| 73 | `NEXT-HANDLER-001` | [app/api/trips/route.ts:154](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/trips/route.ts#L154) | Unresolved result flow for GET |
| 74 | `NEXT-HANDLER-001` | [app/api/users/me/route.ts:19](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/users/me/route.ts#L19) | Unresolved result flow for GET |
| 75 | `NEXT-HANDLER-001` | [app/api/users/me/route.ts:87](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/users/me/route.ts#L87) | Unresolved result flow for PATCH |
| 76 | `NEXT-IMAGE-001` | [components/safety/RiderIdentityBadge.tsx:38](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/components/safety/RiderIdentityBadge.tsx#L38) | Cannot verify next/image#default width, height |
| 77 | `NEXT-IMAGE-001` | [unorganized\_features/3.14 Search, History & Receipts/TripCard.tsx:179](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/unorganized_features/3.14%20Search%2C%20History%20%26%20Receipts/TripCard.tsx#L179) | Cannot verify next/image#default width, height |
| 78 | `NEXT-ISR-001` | [app/api/admin/riders/\[riderId\]/approve/route.ts:28](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/admin/riders/%5BriderId%5D/approve/route.ts#L28) | Unresolved invocation target |
| 79 | `NEXT-ISR-001` | [app/api/admin/riders/\[riderId\]/reject/route.ts:33](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/admin/riders/%5BriderId%5D/reject/route.ts#L33) | Unresolved invocation target |
| 80 | `NEXT-ISR-001` | [app/api/admin/riders/pending/route.ts:22](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/admin/riders/pending/route.ts#L22) | Unresolved invocation target |
| 81 | `NEXT-ISR-001` | [app/api/auth/google/route.ts:53](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/auth/google/route.ts#L53) | Unresolved invocation target |
| 82 | `NEXT-ISR-001` | [app/api/auth/login/route.ts:29](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/auth/login/route.ts#L29) | Unresolved invocation target |
| 83 | `NEXT-ISR-001` | [app/api/auth/logout/route.ts:25](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/auth/logout/route.ts#L25) | Unresolved invocation target |
| 84 | `NEXT-ISR-001` | [app/api/auth/otp/request/route.ts:28](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/auth/otp/request/route.ts#L28) | Unresolved invocation target |
| 85 | `NEXT-ISR-001` | [app/api/auth/otp/verify/route.ts:23](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/auth/otp/verify/route.ts#L23) | Unresolved invocation target |
| 86 | `NEXT-ISR-001` | [app/api/auth/refresh/route.ts:28](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/auth/refresh/route.ts#L28) | Unresolved invocation target |
| 87 | `NEXT-ISR-001` | [app/api/auth/signup/route.ts:49](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/auth/signup/route.ts#L49) | Unresolved invocation target |
| 88 | `NEXT-ISR-001` | [app/api/chat/\[tripId\]/messages/route.ts:14](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/chat/%5BtripId%5D/messages/route.ts#L14) | Unsupported invocation path |
| 89 | `NEXT-ISR-001` | [app/api/chat/\[tripId\]/messages/route.ts:94](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/chat/%5BtripId%5D/messages/route.ts#L94) | Unresolved invocation target |
| 90 | `NEXT-ISR-001` | [app/api/fare-estimate/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/fare-estimate/route.ts#L5) | Unsupported invocation path |
| 91 | `NEXT-ISR-001` | [app/api/location/route.ts:33](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/location/route.ts#L33) | Unresolved invocation target |
| 92 | `NEXT-ISR-001` | [app/api/notifications/preferences/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/notifications/preferences/route.ts#L5) | Unresolved invocation target |
| 93 | `NEXT-ISR-001` | [app/api/notifications/preferences/route.ts:21](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/notifications/preferences/route.ts#L21) | Unsupported invocation path |
| 94 | `NEXT-ISR-001` | [app/api/notifications/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/notifications/route.ts#L5) | Unresolved invocation target |
| 95 | `NEXT-ISR-001` | [app/api/notifications/route.ts:25](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/notifications/route.ts#L25) | Unsupported invocation path |
| 96 | `NEXT-ISR-001` | [app/api/notifications/send/route.ts:4](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/notifications/send/route.ts#L4) | Unsupported invocation path |
| 97 | `NEXT-ISR-001` | [app/api/onboarding/rider/bank-details/route.ts:28](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/onboarding/rider/bank-details/route.ts#L28) | Unresolved invocation target |
| 98 | `NEXT-ISR-001` | [app/api/onboarding/rider/bank-details/route.ts:97](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/onboarding/rider/bank-details/route.ts#L97) | Unsupported invocation path |
| 99 | `NEXT-ISR-001` | [app/api/onboarding/rider/documents/\[documentId\]/route.ts:27](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/onboarding/rider/documents/%5BdocumentId%5D/route.ts#L27) | Unresolved invocation target |
| 100 | `NEXT-ISR-001` | [app/api/onboarding/rider/documents/\[documentId\]/route.ts:77](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/onboarding/rider/documents/%5BdocumentId%5D/route.ts#L77) | Unresolved invocation target |
| 101 | `NEXT-ISR-001` | [app/api/onboarding/rider/documents/route.ts:31](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/onboarding/rider/documents/route.ts#L31) | Unresolved invocation target |
| 102 | `NEXT-ISR-001` | [app/api/onboarding/rider/documents/route.ts:106](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/onboarding/rider/documents/route.ts#L106) | Unresolved invocation target |
| 103 | `NEXT-ISR-001` | [app/api/onboarding/rider/status/route.ts:22](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/onboarding/rider/status/route.ts#L22) | Unresolved invocation target |
| 104 | `NEXT-ISR-001` | [app/api/onboarding/rider/submit/route.ts:28](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/onboarding/rider/submit/route.ts#L28) | Unresolved invocation target |
| 105 | `NEXT-ISR-001` | [app/api/onboarding/rider/vehicle-info/route.ts:38](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/onboarding/rider/vehicle-info/route.ts#L38) | Unresolved invocation target |
| 106 | `NEXT-ISR-001` | [app/api/payments/cash/confirm/route.ts:6](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/cash/confirm/route.ts#L6) | Unsupported invocation path |
| 107 | `NEXT-ISR-001` | [app/api/payments/mpesa/initiate/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/mpesa/initiate/route.ts#L5) | Unsupported invocation path |
| 108 | `NEXT-ISR-001` | [app/api/payments/payout/route.ts:6](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/payout/route.ts#L6) | Unsupported invocation path |
| 109 | `NEXT-ISR-001` | [app/api/payments/payout/route.ts:25](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/payout/route.ts#L25) | Unsupported invocation path |
| 110 | `NEXT-ISR-001` | [app/api/payments/tip/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/tip/route.ts#L5) | Unsupported invocation path |
| 111 | `NEXT-ISR-001` | [app/api/payments/wallet/pay/route.ts:6](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/wallet/pay/route.ts#L6) | Unsupported invocation path |
| 112 | `NEXT-ISR-001` | [app/api/payments/wallet/route.ts:4](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/wallet/route.ts#L4) | Unsupported invocation path |
| 113 | `NEXT-ISR-001` | [app/api/payments/wallet/route.ts:27](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/wallet/route.ts#L27) | Unsupported invocation path |
| 114 | `NEXT-ISR-001` | [app/api/payments/webhook/mpesa-b2c/route.ts:6](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/webhook/mpesa-b2c/route.ts#L6) | Unsupported invocation path |
| 115 | `NEXT-ISR-001` | [app/api/payments/webhook/mpesa-stk/route.ts:7](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/webhook/mpesa-stk/route.ts#L7) | Unsupported invocation path |
| 116 | `NEXT-ISR-001` | [app/api/pricing/cancellation-fee/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/cancellation-fee/route.ts#L5) | Unsupported invocation path |
| 117 | `NEXT-ISR-001` | [app/api/pricing/estimate/route.ts:6](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/estimate/route.ts#L6) | Unsupported invocation path |
| 118 | `NEXT-ISR-001` | [app/api/pricing/negotiations/\[id\]/accept/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/negotiations/%5Bid%5D/accept/route.ts#L5) | Unsupported invocation path |
| 119 | `NEXT-ISR-001` | [app/api/pricing/negotiations/\[id\]/counter/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/negotiations/%5Bid%5D/counter/route.ts#L5) | Unsupported invocation path |
| 120 | `NEXT-ISR-001` | [app/api/pricing/negotiations/\[id\]/reject/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/negotiations/%5Bid%5D/reject/route.ts#L5) | Unsupported invocation path |
| 121 | `NEXT-ISR-001` | [app/api/pricing/negotiations/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/negotiations/route.ts#L5) | Unsupported invocation path |
| 122 | `NEXT-ISR-001` | [app/api/pricing/promo/\[code\]/validate/route.ts:6](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/promo/%5Bcode%5D/validate/route.ts#L6) | Unsupported invocation path |
| 123 | `NEXT-ISR-001` | [app/api/pricing/surge/config/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/surge/config/route.ts#L5) | Unsupported invocation path |
| 124 | `NEXT-ISR-001` | [app/api/pricing/surge/rules/\[id\]/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/surge/rules/%5Bid%5D/route.ts#L5) | Unsupported invocation path |
| 125 | `NEXT-ISR-001` | [app/api/pricing/zones/\[id\]/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/zones/%5Bid%5D/route.ts#L5) | Unsupported invocation path |
| 126 | `NEXT-ISR-001` | [app/api/pricing/zones/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pricing/zones/route.ts#L5) | Unsupported invocation path |
| 127 | `NEXT-ISR-001` | [app/api/pusher/auth/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/pusher/auth/route.ts#L5) | Unresolved invocation target |
| 128 | `NEXT-ISR-001` | [app/api/ratings/route.ts:9](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/ratings/route.ts#L9) | Unsupported invocation path |
| 129 | `NEXT-ISR-001` | [app/api/ratings/route.ts:23](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/ratings/route.ts#L23) | Unresolved invocation target |
| 130 | `NEXT-ISR-001` | [app/api/receipts/\[tripId\]/route.ts:5](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/receipts/%5BtripId%5D/route.ts#L5) | Unsupported invocation path |
| 131 | `NEXT-ISR-001` | [app/api/rider/dashboard/route.ts:6](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/rider/dashboard/route.ts#L6) | Unsupported invocation path |
| 132 | `NEXT-ISR-001` | [app/api/riders/nearby/route.ts:16](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/riders/nearby/route.ts#L16) | Unsupported invocation path |
| 133 | `NEXT-ISR-001` | [app/api/safety/sos/route.ts:17](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/safety/sos/route.ts#L17) | Unsupported invocation path |
| 134 | `NEXT-ISR-001` | [app/api/trips/\[id\]/status/route.ts:47](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/trips/%5Bid%5D/status/route.ts#L47) | Unresolved invocation target |
| 135 | `NEXT-ISR-001` | [app/api/trips/route.ts:22](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/trips/route.ts#L22) | Unsupported invocation path |
| 136 | `NEXT-ISR-001` | [app/api/trips/route.ts:154](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/trips/route.ts#L154) | Unsupported invocation path |
| 137 | `NEXT-ISR-001` | [app/api/users/me/route.ts:19](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/users/me/route.ts#L19) | Unresolved invocation target |
| 138 | `NEXT-ISR-001` | [app/api/users/me/route.ts:87](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/users/me/route.ts#L87) | Unresolved invocation target |
| 139 | `NEXT-LINK-001` | [components/client-dashboard/ClientDashboardNav.tsx:57](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/components/client-dashboard/ClientDashboardNav.tsx#L57) | Cannot verify next/link#default href, as |
| 140 | `NEXT-LINK-001` | [components/client-dashboard/ClientDashboardNav.tsx:105](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/components/client-dashboard/ClientDashboardNav.tsx#L105) | Cannot verify next/link#default href, as |
| 141 | `NEXT-RSC-001` | [app/(app)/track/\[token\]/page.tsx:1](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/%28app%29/track/%5Btoken%5D/page.tsx#L1) | Unresolved nested view calls |
| 142 | `NEXT-RSC-001` | [app/(client)/dashboard/layout.tsx:1](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/%28client%29/dashboard/layout.tsx#L1) | Unresolved nested view calls |
| 143 | `NEXT-RSC-001` | [app/(client)/dashboard/page.tsx:1](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/%28client%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 144 | `PRISMA-001` | [app/api/payments/webhook/mpesa-b2c/route.ts:40](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/webhook/mpesa-b2c/route.ts#L40) | A condition decides whether @prisma/client#PrismaClient runs |
| 145 | `PRISMA-001` | [app/api/payments/webhook/mpesa-stk/route.ts:32](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/app/api/payments/webhook/mpesa-stk/route.ts#L32) | A condition decides whether @prisma/client#PrismaClient runs |
| 146 | `PRISMA-001` | [jobs/document-expiry-check.ts:99](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/jobs/document-expiry-check.ts#L99) | A condition decides whether @prisma/client#PrismaClient runs |
| 147 | `PRISMA-001` | [unorganized\_features/3.13 Notifications System/dispatcher.ts:167](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/unorganized_features/3.13%20Notifications%20System/dispatcher.ts#L167) | Unresolved argument of @prisma/client#PrismaClient |
| 148 | `PRISMA-001` | [unorganized\_features/3.13 Notifications System/mnt/user-data/outputs/notifications/src/app/api/notifications/preferences/route.ts:116](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/unorganized_features/3.13%20Notifications%20System/mnt/user-data/outputs/notifications/src/app/api/notifications/preferences/route.ts#L116) | Unresolved argument of @prisma/client#PrismaClient |
| 149 | `PRISMA-009` | [unorganized\_features/3.14 Search, History & Receipts/trip-history.ts:175](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/unorganized_features/3.14%20Search%2C%20History%20%26%20Receipts/trip-history.ts#L175) | Unresolved argument of @prisma/client#PrismaClient |
| 150 | `PRISMA-011` | [lib/prisma.ts:16](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/lib/prisma.ts#L16) | A condition decides whether @prisma/client#PrismaClient runs |
| 151 | `PRISMA-012` | [lib/prisma.ts:16](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/lib/prisma.ts#L16) | A condition decides whether @prisma/client#PrismaClient runs |
| 152 | `PRISMA-015` | [lib/prisma.ts:16](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/lib/prisma.ts#L16) | A condition decides whether @prisma/client#PrismaClient runs |
| 153 | `PRISMA-016` | [lib/prisma.ts:16](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/lib/prisma.ts#L16) | A condition decides whether @prisma/client#PrismaClient runs |
| 154 | `PRISMA-017` | [lib/prisma.ts:16](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/lib/prisma.ts#L16) | A condition decides whether @prisma/client#PrismaClient runs |
| 155 | `PRISMA-018` | [lib/prisma.ts:16](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/lib/prisma.ts#L16) | A condition decides whether @prisma/client#PrismaClient runs |
| 156 | `PRISMA-019` | [lib/prisma.ts:16](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/lib/prisma.ts#L16) | A condition decides whether @prisma/client#PrismaClient runs |
| 157 | `SOCKETIO-004` | [lib/websocket/server.ts:29](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/lib/websocket/server.ts#L29) | Unresolved argument of socket.io#Server |
| 158 | `SOCKETIO-004` | [unorganized\_features/3.2 Real-TimeLocation/mnt/user-data/outputs/pikii-3.2/lib/websocket/server.ts:29](https://github.com/Elvinoacer/piki/blob/b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a/unorganized_features/3.2%20Real-TimeLocation/mnt/user-data/outputs/pikii-3.2/lib/websocket/server.ts#L29) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.9 | 1 | 206 | 134 | 1,522 |
| `zod` | 4.4.3 | 1 | 243 | 0 | 0 |
| `react` | 19.2.4 | 0 | 130 | 0 | 0 |
| `next-auth` | 4.24.14 | 0 | 75 | 0 | 0 |
| `bullmq` | 5.78.1 | 0 | 0 | 0 | 52 |
| `@prisma/client` | 7.8.0 | 2 | 33 | 13 | 0 |
| `zustand` | 5.0.14 | 0 | 40 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1069.0 | 0 | 5 | 8 | 2 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 6 |
| `jose` | 6.2.3 | 0 | 5 | 0 | 1 |
| `date-fns` | 4.4.0 | 0 | 4 | 1 | 0 |
| `socket.io` | 4.8.3 | 0 | 0 | 2 | 0 |
| `pg` | 8.21.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **4** | **741** | **158** | **1,583** |

<details>
<summary>Results by rule (77 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 5 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 2 | 3 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 1 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 2 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 2 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 5 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 5 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 0 | 7 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 7 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 0 | 7 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 0 | 7 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 7 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 7 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 0 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 1 | 1 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 2 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 2 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 19 | 1 | 672 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 57 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 1 | 691 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 4 | 0 | 16 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 5 | 3 | 2 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 1 | 3 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 61 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 2 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 61 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 1 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 10 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 104 | 3 | 2 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 61 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 60 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 8 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 75 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 23 | 5 | 0 |
| [`PRISMA-004`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766) | 0 | 2 | 0 | 0 |
| [`PRISMA-009`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766) | 1 | 0 | 1 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 1 | 0 | 1 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 1 | 0 |
| [`PRISMA-014`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/core/request/createPrismaPromise.ts#L24-L74) | 0 | 2 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 1 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 1 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 1 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 1 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 58 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 72 | 0 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 2 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 1 | 0 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 3 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 48 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 28 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 156 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 20 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 20 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `bullmq` 5.78.1 (rules cover 6.x), `ioredis` 5.11.1 (rules cover 6.x).
- **No matching code.** The rules for `pg`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@aws-sdk/client-s3`, `@prisma/client`, `express`, `ioredis`, `jose`, `next`, `react`, `react-dom`, `zod`, `zustand`, so their rules did not run.
- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@prisma/adapter-pg`, `@tailwindcss/postcss`, `@types/bcryptjs`, `@types/express`, `@types/google.maps`, `@types/jest`, `@types/node`, `@types/pdfkit`, `@types/react`, `@types/react-dom`, `africastalking`, `bcryptjs`, `dotenv`, `eslint`, `eslint-config-next`, `firebase-admin`, `immer`, `jest`, `lucide-react`, `next-intl`, `pdfkit`, `prisma`, `pusher`, `pusher-js`, `socket.io-client`, `ts-jest`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Elvinoacer/piki.git
cd piki
git checkout b4e8ccfdc7e9e2a040673d3bcffa0d5a1e7dcb3a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
