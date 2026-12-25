# codersaadi/turborepo-shadcn

The scan reported no problems. 104 of the 1,634 checks stayed open.

| | |
|---|---|
| Project | [codersaadi/turborepo-shadcn](https://github.com/codersaadi/turborepo-shadcn) |
| Commit | [`a514bd9`](https://github.com/codersaadi/turborepo-shadcn/tree/a514bd97d3f18eac675a03ee3242a17dd9888350) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 260 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,634 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 297 | The code follows the rule |
| Open | 104 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,233 | The rule does not concern this place or the installed version |
| **Total** | **1,634** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [codersaadi__turborepo-shadcn.csv](codersaadi__turborepo-shadcn.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 33 | Usually a project-wide gap, listed below, keeps these checks open. |
| An export or result cannot be read | 23 | Another function builds it. |
| The rendered output cannot be read | 14 | It comes from other components or from a condition. |
| A configuration value cannot be read | 13 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| **Total** | **104** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([apps/api/next.config.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/next.config.ts#L1))
- Cannot resolve configuration ([apps/docs/next.config.mjs:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/next.config.mjs#L1))

<details>
<summary>All 104 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [packages/@plugins/aws-s3/index.ts:29](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/packages/%40plugins/aws-s3/index.ts#L29) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 2 | `AWS-S3-004` | [packages/@plugins/aws-s3/index.ts:85](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/packages/%40plugins/aws-s3/index.ts#L85) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-005` | [packages/@plugins/aws-s3/index.ts:29](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/packages/%40plugins/aws-s3/index.ts#L29) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 4 | `AWS-S3-005` | [packages/@plugins/aws-s3/index.ts:85](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/packages/%40plugins/aws-s3/index.ts#L85) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 5 | `DATEFNS-008` | [packages/ui/components/date-range-picker.tsx:103](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/packages/ui/components/date-range-picker.tsx#L103) | A condition decides whether date-fns#format runs |
| 6 | `DATEFNS-008` | [packages/ui/components/date-range-picker.tsx:109](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/packages/ui/components/date-range-picker.tsx#L109) | A condition decides whether date-fns#format runs |
| 7 | `DATEFNS-008` | [packages/ui/components/date-range-picker.tsx:135](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/packages/ui/components/date-range-picker.tsx#L135) | A condition decides whether date-fns#format runs |
| 8 | `DATEFNS-008` | [packages/ui/components/date-range-picker.tsx:136](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/packages/ui/components/date-range-picker.tsx#L136) | A condition decides whether date-fns#format runs |
| 9 | `DATEFNS-008` | [packages/ui/components/date-range-picker.tsx:139](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/packages/ui/components/date-range-picker.tsx#L139) | A condition decides whether date-fns#format runs |
| 10 | `DATEFNS-010` | [packages/ui/components/date-range-picker.tsx:89](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/packages/ui/components/date-range-picker.tsx#L89) | A condition decides whether date-fns#addDays runs |
| 11 | `DATEFNS-010` | [packages/ui/components/table/lib/filter-columns.ts:218](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/packages/ui/components/table/lib/filter-columns.ts#L218) | A condition decides whether date-fns#addDays runs |
| 12 | `DATEFNS-010` | [packages/ui/components/table/lib/filter-columns.ts:223](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/packages/ui/components/table/lib/filter-columns.ts#L223) | A condition decides whether date-fns#addDays runs |
| 13 | `DATEFNS-010` | [packages/ui/components/table/lib/filter-columns.ts:229](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/packages/ui/components/table/lib/filter-columns.ts#L229) | A condition decides whether date-fns#addDays runs |
| 14 | `NEXT-APP-001` | [apps/api/app/cron/keep-alive/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/app/cron/keep-alive/route.ts#L1) | - |
| 15 | `NEXT-APP-001` | [apps/api/app/health/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/app/health/route.ts#L1) | - |
| 16 | `NEXT-APP-001` | [apps/docs/app/api/search/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/api/search/route.ts#L1) | - |
| 17 | `NEXT-APP-001` | [apps/docs/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 18 | `NEXT-APP-001` | [apps/docs/app/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/page.tsx#L1) | - |
| 19 | `NEXT-CONFIG-001` | [apps/api/next.config.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 20 | `NEXT-CONFIG-001` | [apps/docs/next.config.mjs:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/next.config.mjs#L1) | Unresolved configuration field pageExtensions |
| 21 | `NEXT-CONFIG-002` | [apps/api/next.config.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/next.config.ts#L1) | Unresolved configuration field distDir |
| 22 | `NEXT-CONFIG-002` | [apps/docs/next.config.mjs:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/next.config.mjs#L1) | Unresolved configuration field distDir |
| 23 | `NEXT-CONFIG-003` | [apps/api/next.config.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/next.config.ts#L1) | Unresolved configuration field basePath |
| 24 | `NEXT-CONFIG-003` | [apps/docs/next.config.mjs:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/next.config.mjs#L1) | Unresolved configuration field basePath |
| 25 | `NEXT-FETCH-001` | [apps/api/app/layout.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/app/layout.tsx#L1) | - |
| 26 | `NEXT-FETCH-001` | [apps/docs/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 27 | `NEXT-FETCH-001` | [apps/docs/app/docs/layout.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/docs/layout.tsx#L1) | - |
| 28 | `NEXT-FETCH-001` | [apps/docs/app/layout.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/layout.tsx#L1) | - |
| 29 | `NEXT-FETCH-001` | [apps/docs/app/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/page.tsx#L1) | - |
| 30 | `NEXT-FETCH-001` | [apps/web/src/app/(routes)/(protected)/dashboard/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/%28routes%29/%28protected%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 31 | `NEXT-FETCH-001` | [apps/web/src/app/(routes)/auth/(login)/signin-email/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/%28routes%29/auth/%28login%29/signin-email/page.tsx#L1) | Unresolved view entry |
| 32 | `NEXT-FETCH-001` | [apps/web/src/app/(routes)/auth/(login)/signin/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/%28routes%29/auth/%28login%29/signin/page.tsx#L1) | Unresolved view entry |
| 33 | `NEXT-FETCH-001` | [apps/web/src/app/(routes)/auth/(login)/signup/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/%28routes%29/auth/%28login%29/signup/page.tsx#L1) | Unresolved view entry |
| 34 | `NEXT-FETCH-001` | [apps/web/src/app/(routes)/auth/forgot-password/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/%28routes%29/auth/forgot-password/page.tsx#L1) | Unresolved view entry |
| 35 | `NEXT-FILE-002` | [apps/api/app/global-error.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/app/global-error.tsx#L1) | - |
| 36 | `NEXT-GROUP-001` | [apps/docs/app/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/page.tsx#L1) | - |
| 37 | `NEXT-HANDLER-001` | [apps/api/app/cron/keep-alive/route.ts:3](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/app/cron/keep-alive/route.ts#L3) | Unresolved result flow for POST |
| 38 | `NEXT-HANDLER-001` | [apps/api/app/health/route.ts:3](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/app/health/route.ts#L3) | - |
| 39 | `NEXT-HANDLER-001` | [apps/docs/app/api/search/route.ts:4](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/api/search/route.ts#L4) | Unresolved entry GET |
| 40 | `NEXT-HANDLER-001` | [apps/web/src/app/api/auth/\[...nextAuth\]/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/api/auth/%5B...nextAuth%5D/route.ts#L1) | Unresolved flow exports |
| 41 | `NEXT-HANDLER-001` | [apps/web/src/app/api/auth/\[...nextAuth\]/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/api/auth/%5B...nextAuth%5D/route.ts#L1) | Unresolved flow exports |
| 42 | `NEXT-HANDLER-001` | [apps/web/src/app/api/auth/\[...nextAuth\]/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/api/auth/%5B...nextAuth%5D/route.ts#L1) | Unresolved flow exports |
| 43 | `NEXT-HANDLER-001` | [apps/web/src/app/api/auth/\[...nextAuth\]/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/api/auth/%5B...nextAuth%5D/route.ts#L1) | Unresolved flow exports |
| 44 | `NEXT-HANDLER-001` | [apps/web/src/app/api/auth/\[...nextAuth\]/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/api/auth/%5B...nextAuth%5D/route.ts#L1) | Unresolved flow exports |
| 45 | `NEXT-HANDLER-001` | [apps/web/src/app/api/auth/\[...nextAuth\]/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/api/auth/%5B...nextAuth%5D/route.ts#L1) | Unresolved flow exports |
| 46 | `NEXT-HANDLER-001` | [apps/web/src/app/api/auth/\[...nextAuth\]/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/api/auth/%5B...nextAuth%5D/route.ts#L1) | Unresolved flow exports |
| 47 | `NEXT-HANDLER-001` | [apps/web/src/app/api/trpc/edge/\[trpc\]/route.ts:9](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/api/trpc/edge/%5Btrpc%5D/route.ts#L9) | Unresolved result for GET |
| 48 | `NEXT-HANDLER-001` | [apps/web/src/app/api/trpc/edge/\[trpc\]/route.ts:9](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/api/trpc/edge/%5Btrpc%5D/route.ts#L9) | Unresolved result for POST |
| 49 | `NEXT-HANDLER-001` | [apps/web/src/app/api/trpc/lamda/\[trpc\]/route.ts:9](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/api/trpc/lamda/%5Btrpc%5D/route.ts#L9) | Unresolved result for GET |
| 50 | `NEXT-HANDLER-001` | [apps/web/src/app/api/trpc/lamda/\[trpc\]/route.ts:9](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/api/trpc/lamda/%5Btrpc%5D/route.ts#L9) | Unresolved result for POST |
| 51 | `NEXT-HANDLER-001` | [apps/web/src/app/api/webhook/route.ts:18](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/api/webhook/route.ts#L18) | Unresolved result flow for POST |
| 52 | `NEXT-IMAGE-001` | [apps/web/src/components/WebFavicon/index.tsx:15](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/components/WebFavicon/index.tsx#L15) | Cannot verify next/image#default width, height |
| 53 | `NEXT-IMAGE-001` | [apps/web/src/components/auth-image.tsx:14](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/components/auth-image.tsx#L14) | Cannot verify next/image#default width, height |
| 54 | `NEXT-INSTRUMENT-001` | [apps/api/instrumentation.ts:3](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/instrumentation.ts#L3) | Unresolved configuration field output |
| 55 | `NEXT-LAYOUT-001` | [apps/api/app/layout.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/app/layout.tsx#L1) | - |
| 56 | `NEXT-LAYOUT-001` | [apps/docs/app/layout.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/layout.tsx#L1) | - |
| 57 | `NEXT-LOCALE-001` | [apps/api/next.config.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/next.config.ts#L1) | Unresolved configuration combination |
| 58 | `NEXT-LOCALE-001` | [apps/docs/next.config.mjs:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/next.config.mjs#L1) | Unresolved configuration combination |
| 59 | `NEXT-META-001` | [apps/api/app/layout.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/app/layout.tsx#L1) | - |
| 60 | `NEXT-META-001` | [apps/docs/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 61 | `NEXT-META-001` | [apps/docs/app/docs/layout.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/docs/layout.tsx#L1) | - |
| 62 | `NEXT-META-001` | [apps/docs/app/layout.tsx:3](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/layout.tsx#L3) | - |
| 63 | `NEXT-META-001` | [apps/docs/app/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/page.tsx#L1) | - |
| 64 | `NEXT-RENDER-001` | [apps/docs/app/docs/\[\[...slug\]\]/page.tsx:36](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/docs/%5B%5B...slug%5D%5D/page.tsx#L36) | Unresolved return for generateStaticParams |
| 65 | `NEXT-RSC-001` | [apps/api/app/cron/keep-alive/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/app/cron/keep-alive/route.ts#L1) | - |
| 66 | `NEXT-RSC-001` | [apps/api/app/health/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/app/health/route.ts#L1) | - |
| 67 | `NEXT-RSC-001` | [apps/api/app/layout.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/app/layout.tsx#L1) | - |
| 68 | `NEXT-RSC-001` | [apps/api/instrumentation.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/instrumentation.ts#L1) | - |
| 69 | `NEXT-RSC-001` | [apps/docs/.source/index.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/.source/index.ts#L1) | - |
| 70 | `NEXT-RSC-001` | [apps/docs/app/api/search/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/api/search/route.ts#L1) | - |
| 71 | `NEXT-RSC-001` | [apps/docs/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 72 | `NEXT-RSC-001` | [apps/docs/app/docs/layout.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/docs/layout.tsx#L1) | - |
| 73 | `NEXT-RSC-001` | [apps/docs/app/layout.config.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/layout.config.ts#L1) | - |
| 74 | `NEXT-RSC-001` | [apps/docs/app/layout.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/layout.tsx#L1) | - |
| 75 | `NEXT-RSC-001` | [apps/docs/app/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/page.tsx#L1) | - |
| 76 | `NEXT-RSC-001` | [apps/docs/app/source.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/source.ts#L1) | - |
| 77 | `NEXT-RSC-001` | [apps/web/src/app/(routes)/(protected)/dashboard/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/%28routes%29/%28protected%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 78 | `NEXT-RSC-001` | [apps/web/src/app/(routes)/auth/(login)/signin-email/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/%28routes%29/auth/%28login%29/signin-email/page.tsx#L1) | Unresolved view entry |
| 79 | `NEXT-RSC-001` | [apps/web/src/app/(routes)/auth/(login)/signin/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/%28routes%29/auth/%28login%29/signin/page.tsx#L1) | Unresolved view entry |
| 80 | `NEXT-RSC-001` | [apps/web/src/app/(routes)/auth/(login)/signup/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/%28routes%29/auth/%28login%29/signup/page.tsx#L1) | Unresolved view entry |
| 81 | `NEXT-RSC-001` | [apps/web/src/app/(routes)/auth/forgot-password/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/%28routes%29/auth/forgot-password/page.tsx#L1) | Unresolved view entry |
| 82 | `NEXT-RUNTIME-001` | [apps/api/app/health/route.ts:3](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/app/health/route.ts#L3) | Unresolved entry mode |
| 83 | `NEXT-RUNTIME-001` | [apps/web/src/app/api/auth/\[...nextAuth\]/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/api/auth/%5B...nextAuth%5D/route.ts#L1) | Unresolved entry mode |
| 84 | `NEXT-RUNTIME-001` | [apps/web/src/app/api/auth/\[...nextAuth\]/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/api/auth/%5B...nextAuth%5D/route.ts#L1) | Unresolved entry mode |
| 85 | `NEXT-RUNTIME-001` | [apps/web/src/app/api/auth/\[...nextAuth\]/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/api/auth/%5B...nextAuth%5D/route.ts#L1) | Unresolved entry mode |
| 86 | `NEXT-RUNTIME-001` | [apps/web/src/app/api/auth/\[...nextAuth\]/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/api/auth/%5B...nextAuth%5D/route.ts#L1) | Unresolved entry mode |
| 87 | `NEXT-RUNTIME-001` | [apps/web/src/app/api/auth/\[...nextAuth\]/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/api/auth/%5B...nextAuth%5D/route.ts#L1) | Unresolved entry mode |
| 88 | `NEXT-RUNTIME-001` | [apps/web/src/app/api/auth/\[...nextAuth\]/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/api/auth/%5B...nextAuth%5D/route.ts#L1) | Unresolved entry mode |
| 89 | `NEXT-RUNTIME-001` | [apps/web/src/app/api/auth/\[...nextAuth\]/route.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/api/auth/%5B...nextAuth%5D/route.ts#L1) | Unresolved entry mode |
| 90 | `NEXT-SCRIPT-001` | [apps/docs/app/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/app/page.tsx#L1) | - |
| 91 | `NEXT-SCRIPT-001` | [apps/web/src/app/(routes)/auth/(login)/signin-email/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/%28routes%29/auth/%28login%29/signin-email/page.tsx#L1) | Unresolved view entry |
| 92 | `NEXT-SCRIPT-001` | [apps/web/src/app/(routes)/auth/(login)/signin/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/%28routes%29/auth/%28login%29/signin/page.tsx#L1) | Unresolved view entry |
| 93 | `NEXT-SCRIPT-001` | [apps/web/src/app/(routes)/auth/(login)/signup/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/%28routes%29/auth/%28login%29/signup/page.tsx#L1) | Unresolved view entry |
| 94 | `NEXT-SCRIPT-001` | [apps/web/src/app/(routes)/auth/forgot-password/page.tsx:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/app/%28routes%29/auth/forgot-password/page.tsx#L1) | Unresolved view entry |
| 95 | `NEXT-TARGET-001` | [apps/api/next.config.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/next.config.ts#L1) | Unresolved configuration field target |
| 96 | `NEXT-TARGET-001` | [apps/docs/next.config.mjs:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/next.config.mjs#L1) | Unresolved configuration field target |
| 97 | `NEXT-WORKSPACE-001` | [apps/api/next.config.ts:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/api/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 98 | `NEXT-WORKSPACE-001` | [apps/docs/next.config.mjs:1](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/docs/next.config.mjs#L1) | Unresolved configuration field transpilePackages |
| 99 | `REACT-010` | [packages/ui/components/table/lib/unstable-cache.ts:19](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/packages/ui/components/table/lib/unstable-cache.ts#L19) | Unresolved argument of react#cache |
| 100 | `REACT-018` | [packages/ui/components/table/lib/composition.ts:84](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/packages/ui/components/table/lib/composition.ts#L84) | Unresolved argument of react#useCallback |
| 101 | `RHF-001` | [packages/ui/components/ui/form.tsx:40](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/packages/ui/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 102 | `RHF-010` | [packages/ui/components/ui/form.tsx:40](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/packages/ui/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 103 | `TQ-QUERY-002` | [apps/web/src/lib/trpc/trpc-client-provider.tsx:30](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/apps/web/src/lib/trpc/trpc-client-provider.tsx#L30) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 104 | `TRPC-009` | [packages/trpc/trpc.ts:75](https://github.com/codersaadi/turborepo-shadcn/blob/a514bd97d3f18eac675a03ee3242a17dd9888350/packages/trpc/trpc.ts#L75) | Cannot verify @trpc/server#initTRPC.context transformer |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.1.0, 15.2.1 | 0 | 81 | 85 | 1,129 |
| `react` | 19.0.0 | 0 | 199 | 2 | 0 |
| `zod` | 3.24.2 | 0 | 0 | 0 | 70 |
| `drizzle-orm` | 0.36.4 | 0 | 0 | 0 | 13 |
| `date-fns` | 4.1.0 | 0 | 2 | 9 | 0 |
| `@tanstack/react-table` | 8.21.2 | 0 | 0 | 0 | 8 |
| `stripe` | 17.7.0 | 0 | 0 | 0 | 8 |
| `react-hook-form` | 7.54.2 | 0 | 5 | 2 | 0 |
| `@aws-sdk/client-s3` | 3.758.0 | 0 | 1 | 4 | 1 |
| `@trpc/server` | 11.0.1 | 0 | 5 | 1 | 0 |
| `@tanstack/react-query` | 5.67.1 | 0 | 2 | 1 | 0 |
| `next-auth` | 5.0.0-beta.25 | 0 | 0 | 0 | 3 |
| `react-dom` | 19.0.0 | 0 | 2 | 0 | 0 |
| `resend` | 4.1.2 | 0 | 0 | 0 | 1 |
| `pg` | 8.13.3 | 0 | 0 | 0 | 0 |
| `redis` | 4.7.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.0.11 | 0 | 0 | 0 | 0 |
| `vitest` | 0.34.6 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **297** | **104** | **1,233** |

<details>
<summary>Results by rule (78 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 2 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 2 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 5 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 2 | 4 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 7 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 0 | 6 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 509 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 14 | 5 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 3 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 509 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 4 | 0 | 32 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 2 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 2 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 2 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 3 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 6 | 10 | 2 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 0 | 1 | 0 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 2 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 10 | 1 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 15 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 2 | 2 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 0 | 1 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 15 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 2 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 9 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 2 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 13 | 5 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 3 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 21 | 17 | 2 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 8 | 7 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 25 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 5 | 10 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 2 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 1 | 2 | 0 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 0 | 3 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 8 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 13 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 11 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 1 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 20 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 36 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 110 | 1 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 2 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 0 | 1 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 1 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 1 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 1 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 1 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 1 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 2 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 1 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 7 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 1 | 0 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 1 | 0 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 2 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 11 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 4 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 3 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 50 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.2 (rules cover 9.x), `drizzle-orm` 0.36.4 (rules cover 0.x), `next-auth` 5.0.0-beta.25 (rules cover 4.x), `redis` 4.7.0 (rules cover 6.x), `resend` 4.1.2 (rules cover 6.x), `stripe` 17.7.0 (rules cover 23.x), `vitest` 0.34.6 (rules cover 5.x), `zod` 3.24.2 (rules cover 4.x).
- **No matching code.** The rules for `pg`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 117 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@auth/core`, `@auth/drizzle-adapter`, `@aws-sdk/lib-storage`, `@aws-sdk/s3-presigned-post`, `@aws-sdk/s3-request-presigner`, `@biomejs/biome`, `@commitlint/cli`, `@commitlint/config-conventional`, `@dnd-kit/core`, `@dnd-kit/modifiers`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@hookform/resolvers`, `@icons-pack/react-simple-icons`, `@logtail/next`, `@mdx-js/loader`, `@mdx-js/react`, `@next/bundle-analyzer`, `@next/mdx`, `@next/third-parties`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-icons`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-primitive`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@radix-ui/react-visually-hidden`, `@react-email/components`, `@sentry/nextjs`, `@stripe/react-stripe-js`, `@stripe/stripe-js`, `@t3-oss/env-core`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@tanstack/react-query-devtools`, `@trpc/client`, `@trpc/react-query`, `@trpc/tanstack-react-query`, `@turbo/gen`, `@types/bcryptjs`, `@types/mdx`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/uuid`, `@upstash/ratelimit`, `@upstash/redis`, `@vercel/analytics`, `@vercel/toolbar`, `bcryptjs`, `class-variance-authority`, `clsx`, `cmdk`, `concurrently`, `dinero.js`, `drizzle-kit`, `embla-carousel-react`, `framer-motion`, `fumadocs-core`, `fumadocs-mdx`, `fumadocs-ui`, `husky`, `input-otp`, `jiti`, `lucide-react`, `motion`, `nanoid`, `next-mdx-remote`, `next-themes`, `nuqs`, `oss-ratelimit`, `postcss`, `postgres`, `posthog-js`, `posthog-node`, `react-day-picker`, `react-email`, `react-resizable-panels`, `react-scan`, `recharts`, `server-only`, `slugify`, `sonner`, `superjson`, `tailwind-merge`, `tailwindcss-animate`, `turbo`, `typescript`, `unique-names-generator`, `uuid`, `vaul`, `zsa`, `zsa-react`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/codersaadi/turborepo-shadcn.git
cd turborepo-shadcn
git checkout a514bd97d3f18eac675a03ee3242a17dd9888350
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
