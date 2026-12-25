# alexwox/genesis-template

The scan reported no problems. 58 of the 1,244 checks stayed open.

| | |
|---|---|
| Project | [alexwox/genesis-template](https://github.com/alexwox/genesis-template) |
| Commit | [`1c58f55`](https://github.com/alexwox/genesis-template/tree/1c58f55a0d1468a2cb1cbfb40046c531fcd82632) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 135 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,244 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 343 | The code follows the rule |
| Open | 58 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 843 | The rule does not concern this place or the installed version |
| **Total** | **1,244** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [alexwox__genesis-template.csv](alexwox__genesis-template.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 16 | Another function builds it. |
| A module or registration cannot be read | 14 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 10 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| **Total** | **58** | |

<details>
<summary>All 58 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [lib/uploads/r2.ts:70](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/lib/uploads/r2.ts#L70) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [lib/uploads/r2.ts:91](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/lib/uploads/r2.ts#L91) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [lib/uploads/r2.ts:107](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/lib/uploads/r2.ts#L107) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-005` | [lib/uploads/r2.ts:70](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/lib/uploads/r2.ts#L70) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 5 | `AWS-S3-005` | [lib/uploads/r2.ts:91](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/lib/uploads/r2.ts#L91) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 6 | `AWS-S3-005` | [lib/uploads/r2.ts:107](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/lib/uploads/r2.ts#L107) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 7 | `BETTER-AUTH-004` | [lib/auth.ts:59](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/lib/auth.ts#L59) | Cannot verify better-auth#betterAuth secret |
| 8 | `DRIZZLE-006` | [lib/payments/repository.ts:100](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/lib/payments/repository.ts#L100) | A condition decides whether drizzle-orm/neon-http#drizzle runs |
| 9 | `DRIZZLE-006` | [lib/payments/repository.ts:183](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/lib/payments/repository.ts#L183) | A condition decides whether drizzle-orm/neon-http#drizzle runs |
| 10 | `DRIZZLE-009` | [server/trpc/routers/dashboard.ts:202](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/server/trpc/routers/dashboard.ts#L202) | Cannot verify drizzle-orm/neon-http#drizzle target, set |
| 11 | `DRIZZLE-018` | [lib/commerce/repository.ts:178](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/lib/commerce/repository.ts#L178) | Unresolved argument of drizzle-orm/neon-http#drizzle |
| 12 | `DRIZZLE-018` | [server/trpc/routers/dashboard.ts:73](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/server/trpc/routers/dashboard.ts#L73) | Unresolved argument of drizzle-orm/neon-http#drizzle |
| 13 | `DRIZZLE-018` | [server/trpc/routers/dashboard.ts:202](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/server/trpc/routers/dashboard.ts#L202) | Unresolved argument of drizzle-orm/neon-http#drizzle |
| 14 | `DRIZZLE-020` | [server/trpc/routers/dashboard.ts:202](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/server/trpc/routers/dashboard.ts#L202) | Cannot verify drizzle-orm/neon-http#drizzle set |
| 15 | `NEXT-FETCH-001` | [app/page.tsx:1](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-HANDLER-001` | [app/api/auth/\[...all\]/route.ts:5](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/auth/%5B...all%5D/route.ts#L5) | Unresolved entry GET |
| 17 | `NEXT-HANDLER-001` | [app/api/auth/\[...all\]/route.ts:5](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/auth/%5B...all%5D/route.ts#L5) | Unresolved entry POST |
| 18 | `NEXT-HANDLER-001` | [app/api/billing/access/route.ts:10](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/billing/access/route.ts#L10) | Unresolved result flow for GET |
| 19 | `NEXT-HANDLER-001` | [app/api/billing/checkout/route.ts:23](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/billing/checkout/route.ts#L23) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [app/api/billing/portal/route.ts:23](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/billing/portal/route.ts#L23) | Unresolved result flow for POST |
| 21 | `NEXT-HANDLER-001` | [app/api/billing/sync/route.ts:9](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/billing/sync/route.ts#L9) | Unresolved result flow for POST |
| 22 | `NEXT-HANDLER-001` | [app/api/commerce/checkout/route.ts:30](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/commerce/checkout/route.ts#L30) | Unresolved result flow for POST |
| 23 | `NEXT-HANDLER-001` | [app/api/commerce/claim/route.ts:23](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/commerce/claim/route.ts#L23) | Unresolved result flow for POST |
| 24 | `NEXT-HANDLER-001` | [app/api/payments/webhooks/polar/route.ts:10](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/payments/webhooks/polar/route.ts#L10) | Unresolved result flow for POST |
| 25 | `NEXT-HANDLER-001` | [app/api/payments/webhooks/stripe/route.ts:10](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/payments/webhooks/stripe/route.ts#L10) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [app/api/trpc/\[trpc\]/route.ts:7](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/trpc/%5Btrpc%5D/route.ts#L7) | Unresolved result for GET |
| 27 | `NEXT-HANDLER-001` | [app/api/trpc/\[trpc\]/route.ts:7](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/trpc/%5Btrpc%5D/route.ts#L7) | Unresolved result for POST |
| 28 | `NEXT-HANDLER-001` | [app/api/webhooks/resend/route.ts:43](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/webhooks/resend/route.ts#L43) | Unresolved result flow for POST |
| 29 | `NEXT-HANDLER-001` | [app/llms.txt/route.ts:9](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/llms.txt/route.ts#L9) | Unresolved result flow for GET |
| 30 | `NEXT-ISR-001` | [app/api/auth/\[...all\]/route.ts:5](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/auth/%5B...all%5D/route.ts#L5) | Unresolved entry GET |
| 31 | `NEXT-ISR-001` | [app/api/auth/\[...all\]/route.ts:5](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/auth/%5B...all%5D/route.ts#L5) | Unresolved entry POST |
| 32 | `NEXT-ISR-001` | [app/api/billing/access/route.ts:10](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/billing/access/route.ts#L10) | Unresolved invocation target |
| 33 | `NEXT-ISR-001` | [app/api/billing/checkout/route.ts:23](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/billing/checkout/route.ts#L23) | Unresolved invocation target |
| 34 | `NEXT-ISR-001` | [app/api/billing/portal/route.ts:23](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/billing/portal/route.ts#L23) | Unresolved invocation target |
| 35 | `NEXT-ISR-001` | [app/api/billing/sync/route.ts:9](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/billing/sync/route.ts#L9) | Unresolved invocation target |
| 36 | `NEXT-ISR-001` | [app/api/commerce/checkout/route.ts:30](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/commerce/checkout/route.ts#L30) | Unresolved invocation target |
| 37 | `NEXT-ISR-001` | [app/api/commerce/claim/route.ts:23](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/commerce/claim/route.ts#L23) | Unresolved invocation target |
| 38 | `NEXT-ISR-001` | [app/api/payments/webhooks/polar/route.ts:10](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/payments/webhooks/polar/route.ts#L10) | Unresolved invocation target |
| 39 | `NEXT-ISR-001` | [app/api/payments/webhooks/stripe/route.ts:10](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/payments/webhooks/stripe/route.ts#L10) | Unresolved invocation target |
| 40 | `NEXT-ISR-001` | [app/api/webhooks/resend/route.ts:43](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/api/webhooks/resend/route.ts#L43) | Unsupported invocation path |
| 41 | `NEXT-ISR-001` | [app/llms.txt/route.ts:9](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/llms.txt/route.ts#L9) | Unresolved invocation target |
| 42 | `NEXT-RSC-001` | [app/page.tsx:1](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/app/page.tsx#L1) | Unresolved nested view calls |
| 43 | `RESEND-004` | [lib/email/resend.ts:16](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/lib/email/resend.ts#L16) | Unresolved argument of resend#Resend |
| 44 | `RESEND-006` | [lib/email/resend.ts:113](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/lib/email/resend.ts#L113) | Cannot verify resend#Resend payload, webhookSecret, headers, headers.id, headers.timestamp, headers.signature |
| 45 | `TQ-QUERY-002` | [trpc/client.tsx:46](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/trpc/client.tsx#L46) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 46 | `TRPC-009` | [server/trpc/init.ts:12](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/server/trpc/init.ts#L12) | Cannot verify @trpc/server#initTRPC.context transformer |
| 47 | `TRPC-010` | [server/trpc/init.ts:20](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/server/trpc/init.ts#L20) | A condition decides whether @trpc/server#TRPCError runs |
| 48 | `TRPC-010` | [server/trpc/init.ts:56](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/server/trpc/init.ts#L56) | A condition decides whether @trpc/server#TRPCError runs |
| 49 | `TRPC-010` | [server/trpc/routers/dashboard.ts:180](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/server/trpc/routers/dashboard.ts#L180) | A condition decides whether @trpc/server#TRPCError runs |
| 50 | `TRPC-010` | [server/trpc/routers/dashboard.ts:195](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/server/trpc/routers/dashboard.ts#L195) | A condition decides whether @trpc/server#TRPCError runs |
| 51 | `TRPC-011` | [server/trpc/init.ts:20](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/server/trpc/init.ts#L20) | A condition decides whether @trpc/server#TRPCError runs |
| 52 | `TRPC-011` | [server/trpc/init.ts:56](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/server/trpc/init.ts#L56) | A condition decides whether @trpc/server#TRPCError runs |
| 53 | `TRPC-011` | [server/trpc/routers/dashboard.ts:180](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/server/trpc/routers/dashboard.ts#L180) | A condition decides whether @trpc/server#TRPCError runs |
| 54 | `TRPC-011` | [server/trpc/routers/dashboard.ts:195](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/server/trpc/routers/dashboard.ts#L195) | A condition decides whether @trpc/server#TRPCError runs |
| 55 | `TRPC-012` | [server/trpc/init.ts:20](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/server/trpc/init.ts#L20) | A condition decides whether @trpc/server#TRPCError runs |
| 56 | `TRPC-012` | [server/trpc/init.ts:56](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/server/trpc/init.ts#L56) | A condition decides whether @trpc/server#TRPCError runs |
| 57 | `TRPC-012` | [server/trpc/routers/dashboard.ts:180](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/server/trpc/routers/dashboard.ts#L180) | A condition decides whether @trpc/server#TRPCError runs |
| 58 | `TRPC-012` | [server/trpc/routers/dashboard.ts:195](https://github.com/alexwox/genesis-template/blob/1c58f55a0d1468a2cb1cbfb40046c531fcd82632/server/trpc/routers/dashboard.ts#L195) | A condition decides whether @trpc/server#TRPCError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.1 | 0 | 126 | 28 | 836 |
| `drizzle-orm` | 0.45.1 | 0 | 117 | 7 | 0 |
| `zod` | 4.3.6 | 0 | 44 | 0 | 0 |
| `react` | 19.2.4 | 0 | 38 | 0 | 0 |
| `@trpc/server` | 11.15.0 | 0 | 11 | 13 | 0 |
| `@aws-sdk/client-s3` | 3.1017.0 | 0 | 2 | 6 | 1 |
| `stripe` | 22.0.0 | 0 | 0 | 0 | 5 |
| `resend` | 6.9.4 | 0 | 2 | 2 | 0 |
| `@tanstack/react-query` | 5.95.2 | 0 | 2 | 1 | 0 |
| `better-auth` | 1.5.6 | 0 | 1 | 1 | 1 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **343** | **58** | **843** |

<details>
<summary>Results by rule (77 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 3 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 3 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 1 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 18 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 17 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 4 | 2 | 0 |
| [`DRIZZLE-009`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 1 | 1 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 65 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 7 | 3 | 0 |
| [`DRIZZLE-020`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 1 | 1 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 4 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 387 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 17 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 387 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 4 | 0 | 10 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 1 | 2 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 2 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 14 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 2 | 12 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 7 | 0 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 7 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REWRITE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L290-L313) | 0 | 3 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 75 | 1 | 2 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 14 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 19 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 6 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 3 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 6 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 8 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 16 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 1 | 0 | 0 |
| [`RESEND-006`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/webhooks/webhooks.ts#L130-L137) | 0 | 0 | 1 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 3 | 4 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 3 | 4 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 3 | 4 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 10 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 6 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 26 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `stripe` 22.0.0 (rules cover 23.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@better-auth/drizzle-adapter`, `@neondatabase/serverless`, `@polar-sh/sdk`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-slot`, `@tailwindcss/postcss`, `@trpc/client`, `@trpc/tanstack-react-query`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-config-next`, `husky`, `lint-staged`, `lucide-react`, `next-themes`, `postcss`, `posthog-js`, `posthog-node`, `radix-ui`, `sonner`, `superjson`, `tailwind-merge`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/alexwox/genesis-template.git
cd genesis-template
git checkout 1c58f55a0d1468a2cb1cbfb40046c531fcd82632
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
