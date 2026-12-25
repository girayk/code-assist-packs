# kindaiau/kindai-estimating-suite

The scan reported no problems. 116 of the 1,736 checks stayed open.

| | |
|---|---|
| Project | [kindaiau/kindai-estimating-suite](https://github.com/kindaiau/kindai-estimating-suite) |
| Commit | [`bbccc29`](https://github.com/kindaiau/kindai-estimating-suite/tree/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 316 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,736 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,524 | The code follows the rule |
| Open | 116 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 96 | The rule does not concern this place or the installed version |
| **Total** | **1,736** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [kindaiau__kindai-estimating-suite.csv](kindaiau__kindai-estimating-suite.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 94 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 22 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **116** | |

<details>
<summary>All 116 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [client/src/pages/ComponentShowcase.tsx:485](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/client/src/pages/ComponentShowcase.tsx#L485) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [client/src/pages/ComponentShowcase.tsx:508](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/client/src/pages/ComponentShowcase.tsx#L508) | A condition decides whether date-fns#format runs |
| 3 | `DATEFNS-008` | [client/src/pages/ComponentShowcase.tsx:530](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/client/src/pages/ComponentShowcase.tsx#L530) | A condition decides whether date-fns#format runs |
| 4 | `DRIZZLE-011` | [server/db.ts:16](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/db.ts#L16) | A condition decides whether drizzle-orm/mysql2#drizzle runs |
| 5 | `EXPRESS-005` | [server/\_core/index.ts:79](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/index.ts#L79) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [server/\_core/index.ts:90](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/index.ts#L90) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [server/\_core/index.ts:93](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/index.ts#L93) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [server/\_core/index.ts:117](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/index.ts#L117) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [server/\_core/index.ts:120](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/index.ts#L120) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-005` | [server/\_core/index.ts:121](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/index.ts#L121) | Unresolved condition argument of express#default |
| 11 | `EXPRESS-005` | [server/\_core/index.ts:124](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/index.ts#L124) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-005` | [server/fbLeadWebhook.test.ts:38](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/fbLeadWebhook.test.ts#L38) | Unresolved condition argument of express#default |
| 13 | `EXPRESS-007` | [server/routes/fbLeadWebhook.ts:102](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routes/fbLeadWebhook.ts#L102) | A condition decides whether express#Router runs |
| 14 | `EXPRESS-007` | [server/routes/fbLeadWebhook.ts:108](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routes/fbLeadWebhook.ts#L108) | A condition decides whether express#Router runs |
| 15 | `EXPRESS-007` | [server/routes/fbLeadWebhook.ts:302](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routes/fbLeadWebhook.ts#L302) | A condition decides whether express#Router runs |
| 16 | `EXPRESS-007` | [server/routes/fbLeadWebhook.ts:306](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routes/fbLeadWebhook.ts#L306) | A condition decides whether express#Router runs |
| 17 | `EXPRESS-007` | [server/routes/fbLeadWebhook.ts:312](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routes/fbLeadWebhook.ts#L312) | A condition decides whether express#Router runs |
| 18 | `EXPRESS-007` | [server/routes/xeroCallback.ts:35](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routes/xeroCallback.ts#L35) | A condition decides whether express#Router runs |
| 19 | `EXPRESS-022` | [server/stripe/webhook.ts:66](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/stripe/webhook.ts#L66) | Unresolved argument of express#Router |
| 20 | `MYSQL2-002` | [scripts/apply-nurture-migration.mjs:14](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/scripts/apply-nurture-migration.mjs#L14) | Cannot verify mysql2/promise#default.createConnection ssl |
| 21 | `MYSQL2-002` | [scripts/migrate-hubspot-cols.mjs:7](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/scripts/migrate-hubspot-cols.mjs#L7) | Cannot verify mysql2/promise#createConnection ssl |
| 22 | `MYSQL2-002` | [scripts/requeue-nurture.mjs:8](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/scripts/requeue-nurture.mjs#L8) | Cannot verify mysql2/promise#default.createConnection ssl |
| 23 | `MYSQL2-002` | [scripts/send-apology-emails.mjs:34](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/scripts/send-apology-emails.mjs#L34) | Cannot verify mysql2/promise#default.createConnection ssl |
| 24 | `MYSQL2-002` | [server/db.ts:15](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/db.ts#L15) | A condition decides whether mysql2#default.createPool runs |
| 25 | `MYSQL2-003` | [scripts/apply-nurture-migration.mjs:14](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/scripts/apply-nurture-migration.mjs#L14) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 26 | `MYSQL2-003` | [scripts/migrate-hubspot-cols.mjs:7](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/scripts/migrate-hubspot-cols.mjs#L7) | Cannot verify mysql2/promise#createConnection maxPreparedStatements |
| 27 | `MYSQL2-003` | [scripts/requeue-nurture.mjs:8](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/scripts/requeue-nurture.mjs#L8) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 28 | `MYSQL2-003` | [scripts/send-apology-emails.mjs:34](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/scripts/send-apology-emails.mjs#L34) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 29 | `MYSQL2-003` | [server/db.ts:15](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/db.ts#L15) | A condition decides whether mysql2#default.createPool runs |
| 30 | `MYSQL2-004` | [scripts/apply-nurture-migration.mjs:26](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/scripts/apply-nurture-migration.mjs#L26) | A condition decides whether mysql2/promise#default.createConnection runs |
| 31 | `MYSQL2-004` | [scripts/apply-nurture-migration.mjs:54](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/scripts/apply-nurture-migration.mjs#L54) | A condition decides whether mysql2/promise#default.createConnection runs |
| 32 | `MYSQL2-004` | [scripts/apply-nurture-migration.mjs:61](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/scripts/apply-nurture-migration.mjs#L61) | A condition decides whether mysql2/promise#default.createConnection runs |
| 33 | `MYSQL2-004` | [scripts/send-apology-emails.mjs:49](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/scripts/send-apology-emails.mjs#L49) | A condition decides whether mysql2/promise#default.createConnection runs |
| 34 | `RESEND-004` | [server/resendSender.ts:19](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/resendSender.ts#L19) | Unresolved argument of resend#Resend |
| 35 | `RHF-001` | [client/src/components/ui/form.tsx:40](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/client/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 36 | `RHF-010` | [client/src/components/ui/form.tsx:40](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/client/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 37 | `SUPABASE-002` | [client/src/lib/supabase.ts:9](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/client/src/lib/supabase.ts#L9) | A condition decides whether @supabase/supabase-js#createClient runs |
| 38 | `SUPABASE-002` | [server/\_core/sdk.ts:96](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/sdk.ts#L96) | A condition decides whether @supabase/supabase-js#createClient runs |
| 39 | `SUPABASE-003` | [client/src/lib/supabase.ts:9](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/client/src/lib/supabase.ts#L9) | A condition decides whether @supabase/supabase-js#createClient runs |
| 40 | `SUPABASE-003` | [server/\_core/sdk.ts:96](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/sdk.ts#L96) | A condition decides whether @supabase/supabase-js#createClient runs |
| 41 | `SUPABASE-006` | [client/src/lib/supabase.ts:9](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/client/src/lib/supabase.ts#L9) | A condition decides whether @supabase/supabase-js#createClient runs |
| 42 | `SUPABASE-006` | [server/\_core/sdk.ts:96](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/sdk.ts#L96) | A condition decides whether @supabase/supabase-js#createClient runs |
| 43 | `TRPC-009` | [server/\_core/trpc.ts:6](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/trpc.ts#L6) | Cannot verify @trpc/server#initTRPC.context transformer |
| 44 | `TRPC-010` | [server/\_core/notification.ts:44](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/notification.ts#L44) | A condition decides whether @trpc/server#TRPCError runs |
| 45 | `TRPC-010` | [server/\_core/notification.ts:51](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/notification.ts#L51) | A condition decides whether @trpc/server#TRPCError runs |
| 46 | `TRPC-010` | [server/\_core/notification.ts:72](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/notification.ts#L72) | A condition decides whether @trpc/server#TRPCError runs |
| 47 | `TRPC-010` | [server/\_core/notification.ts:79](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/notification.ts#L79) | A condition decides whether @trpc/server#TRPCError runs |
| 48 | `TRPC-010` | [server/estimateEdits.ts:41](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/estimateEdits.ts#L41) | A condition decides whether @trpc/server#TRPCError runs |
| 49 | `TRPC-010` | [server/routers/ai.ts:1363](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/ai.ts#L1363) | A condition decides whether @trpc/server#TRPCError runs |
| 50 | `TRPC-010` | [server/routers/ai.ts:1399](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/ai.ts#L1399) | A condition decides whether @trpc/server#TRPCError runs |
| 51 | `TRPC-010` | [server/routers/ai.ts:1433](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/ai.ts#L1433) | A condition decides whether @trpc/server#TRPCError runs |
| 52 | `TRPC-010` | [server/routers/ai.ts:1459](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/ai.ts#L1459) | A condition decides whether @trpc/server#TRPCError runs |
| 53 | `TRPC-010` | [server/routers/billing.ts:115](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/billing.ts#L115) | A condition decides whether @trpc/server#TRPCError runs |
| 54 | `TRPC-010` | [server/routers/emailVerification.ts:20](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/emailVerification.ts#L20) | A condition decides whether @trpc/server#TRPCError runs |
| 55 | `TRPC-010` | [server/routers/emailVerification.ts:24](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/emailVerification.ts#L24) | A condition decides whether @trpc/server#TRPCError runs |
| 56 | `TRPC-010` | [server/routers/emailVerification.ts:40](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/emailVerification.ts#L40) | A condition decides whether @trpc/server#TRPCError runs |
| 57 | `TRPC-010` | [server/routers/estimates.ts:403](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/estimates.ts#L403) | A condition decides whether @trpc/server#TRPCError runs |
| 58 | `TRPC-010` | [server/routers/getgasSeed.ts:160](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/getgasSeed.ts#L160) | A condition decides whether @trpc/server#TRPCError runs |
| 59 | `TRPC-010` | [server/routers/quoteTokens.ts:45](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/quoteTokens.ts#L45) | A condition decides whether @trpc/server#TRPCError runs |
| 60 | `TRPC-010` | [server/routers/quoteTokens.ts:144](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/quoteTokens.ts#L144) | A condition decides whether @trpc/server#TRPCError runs |
| 61 | `TRPC-010` | [server/routers/quoteTokens.ts:182](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/quoteTokens.ts#L182) | A condition decides whether @trpc/server#TRPCError runs |
| 62 | `TRPC-010` | [server/routers/voice.ts:34](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/voice.ts#L34) | A condition decides whether @trpc/server#TRPCError runs |
| 63 | `TRPC-010` | [server/routers/voice.ts:81](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/voice.ts#L81) | A condition decides whether @trpc/server#TRPCError runs |
| 64 | `TRPC-010` | [server/takeoffJobs.ts:23](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/takeoffJobs.ts#L23) | A condition decides whether @trpc/server#TRPCError runs |
| 65 | `TRPC-010` | [server/takeoffJobs.ts:25](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/takeoffJobs.ts#L25) | A condition decides whether @trpc/server#TRPCError runs |
| 66 | `TRPC-010` | [server/takeoffJobs.ts:39](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/takeoffJobs.ts#L39) | A condition decides whether @trpc/server#TRPCError runs |
| 67 | `TRPC-010` | [server/takeoffJobs.ts:58](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/takeoffJobs.ts#L58) | A condition decides whether @trpc/server#TRPCError runs |
| 68 | `TRPC-011` | [server/\_core/notification.ts:44](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/notification.ts#L44) | A condition decides whether @trpc/server#TRPCError runs |
| 69 | `TRPC-011` | [server/\_core/notification.ts:51](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/notification.ts#L51) | A condition decides whether @trpc/server#TRPCError runs |
| 70 | `TRPC-011` | [server/\_core/notification.ts:72](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/notification.ts#L72) | A condition decides whether @trpc/server#TRPCError runs |
| 71 | `TRPC-011` | [server/\_core/notification.ts:79](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/notification.ts#L79) | A condition decides whether @trpc/server#TRPCError runs |
| 72 | `TRPC-011` | [server/estimateEdits.ts:41](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/estimateEdits.ts#L41) | A condition decides whether @trpc/server#TRPCError runs |
| 73 | `TRPC-011` | [server/routers/ai.ts:1363](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/ai.ts#L1363) | A condition decides whether @trpc/server#TRPCError runs |
| 74 | `TRPC-011` | [server/routers/ai.ts:1399](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/ai.ts#L1399) | A condition decides whether @trpc/server#TRPCError runs |
| 75 | `TRPC-011` | [server/routers/ai.ts:1433](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/ai.ts#L1433) | A condition decides whether @trpc/server#TRPCError runs |
| 76 | `TRPC-011` | [server/routers/ai.ts:1459](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/ai.ts#L1459) | A condition decides whether @trpc/server#TRPCError runs |
| 77 | `TRPC-011` | [server/routers/billing.ts:115](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/billing.ts#L115) | A condition decides whether @trpc/server#TRPCError runs |
| 78 | `TRPC-011` | [server/routers/emailVerification.ts:20](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/emailVerification.ts#L20) | A condition decides whether @trpc/server#TRPCError runs |
| 79 | `TRPC-011` | [server/routers/emailVerification.ts:24](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/emailVerification.ts#L24) | A condition decides whether @trpc/server#TRPCError runs |
| 80 | `TRPC-011` | [server/routers/emailVerification.ts:40](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/emailVerification.ts#L40) | A condition decides whether @trpc/server#TRPCError runs |
| 81 | `TRPC-011` | [server/routers/estimates.ts:403](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/estimates.ts#L403) | A condition decides whether @trpc/server#TRPCError runs |
| 82 | `TRPC-011` | [server/routers/getgasSeed.ts:160](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/getgasSeed.ts#L160) | A condition decides whether @trpc/server#TRPCError runs |
| 83 | `TRPC-011` | [server/routers/quoteTokens.ts:45](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/quoteTokens.ts#L45) | A condition decides whether @trpc/server#TRPCError runs |
| 84 | `TRPC-011` | [server/routers/quoteTokens.ts:144](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/quoteTokens.ts#L144) | A condition decides whether @trpc/server#TRPCError runs |
| 85 | `TRPC-011` | [server/routers/quoteTokens.ts:182](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/quoteTokens.ts#L182) | A condition decides whether @trpc/server#TRPCError runs |
| 86 | `TRPC-011` | [server/routers/voice.ts:34](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/voice.ts#L34) | A condition decides whether @trpc/server#TRPCError runs |
| 87 | `TRPC-011` | [server/routers/voice.ts:81](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/voice.ts#L81) | A condition decides whether @trpc/server#TRPCError runs |
| 88 | `TRPC-011` | [server/takeoffJobs.ts:23](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/takeoffJobs.ts#L23) | A condition decides whether @trpc/server#TRPCError runs |
| 89 | `TRPC-011` | [server/takeoffJobs.ts:25](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/takeoffJobs.ts#L25) | A condition decides whether @trpc/server#TRPCError runs |
| 90 | `TRPC-011` | [server/takeoffJobs.ts:39](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/takeoffJobs.ts#L39) | A condition decides whether @trpc/server#TRPCError runs |
| 91 | `TRPC-011` | [server/takeoffJobs.ts:58](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/takeoffJobs.ts#L58) | A condition decides whether @trpc/server#TRPCError runs |
| 92 | `TRPC-012` | [server/\_core/notification.ts:44](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/notification.ts#L44) | A condition decides whether @trpc/server#TRPCError runs |
| 93 | `TRPC-012` | [server/\_core/notification.ts:51](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/notification.ts#L51) | A condition decides whether @trpc/server#TRPCError runs |
| 94 | `TRPC-012` | [server/\_core/notification.ts:72](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/notification.ts#L72) | A condition decides whether @trpc/server#TRPCError runs |
| 95 | `TRPC-012` | [server/\_core/notification.ts:79](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/_core/notification.ts#L79) | A condition decides whether @trpc/server#TRPCError runs |
| 96 | `TRPC-012` | [server/estimateEdits.ts:41](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/estimateEdits.ts#L41) | A condition decides whether @trpc/server#TRPCError runs |
| 97 | `TRPC-012` | [server/routers/ai.ts:1363](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/ai.ts#L1363) | A condition decides whether @trpc/server#TRPCError runs |
| 98 | `TRPC-012` | [server/routers/ai.ts:1399](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/ai.ts#L1399) | A condition decides whether @trpc/server#TRPCError runs |
| 99 | `TRPC-012` | [server/routers/ai.ts:1433](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/ai.ts#L1433) | A condition decides whether @trpc/server#TRPCError runs |
| 100 | `TRPC-012` | [server/routers/ai.ts:1459](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/ai.ts#L1459) | A condition decides whether @trpc/server#TRPCError runs |
| 101 | `TRPC-012` | [server/routers/billing.ts:115](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/billing.ts#L115) | A condition decides whether @trpc/server#TRPCError runs |
| 102 | `TRPC-012` | [server/routers/emailVerification.ts:20](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/emailVerification.ts#L20) | A condition decides whether @trpc/server#TRPCError runs |
| 103 | `TRPC-012` | [server/routers/emailVerification.ts:24](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/emailVerification.ts#L24) | A condition decides whether @trpc/server#TRPCError runs |
| 104 | `TRPC-012` | [server/routers/emailVerification.ts:40](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/emailVerification.ts#L40) | A condition decides whether @trpc/server#TRPCError runs |
| 105 | `TRPC-012` | [server/routers/estimates.ts:403](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/estimates.ts#L403) | A condition decides whether @trpc/server#TRPCError runs |
| 106 | `TRPC-012` | [server/routers/getgasSeed.ts:160](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/getgasSeed.ts#L160) | A condition decides whether @trpc/server#TRPCError runs |
| 107 | `TRPC-012` | [server/routers/quoteTokens.ts:45](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/quoteTokens.ts#L45) | A condition decides whether @trpc/server#TRPCError runs |
| 108 | `TRPC-012` | [server/routers/quoteTokens.ts:144](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/quoteTokens.ts#L144) | A condition decides whether @trpc/server#TRPCError runs |
| 109 | `TRPC-012` | [server/routers/quoteTokens.ts:182](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/quoteTokens.ts#L182) | A condition decides whether @trpc/server#TRPCError runs |
| 110 | `TRPC-012` | [server/routers/voice.ts:34](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/voice.ts#L34) | A condition decides whether @trpc/server#TRPCError runs |
| 111 | `TRPC-012` | [server/routers/voice.ts:81](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/voice.ts#L81) | A condition decides whether @trpc/server#TRPCError runs |
| 112 | `TRPC-012` | [server/takeoffJobs.ts:23](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/takeoffJobs.ts#L23) | A condition decides whether @trpc/server#TRPCError runs |
| 113 | `TRPC-012` | [server/takeoffJobs.ts:25](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/takeoffJobs.ts#L25) | A condition decides whether @trpc/server#TRPCError runs |
| 114 | `TRPC-012` | [server/takeoffJobs.ts:39](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/takeoffJobs.ts#L39) | A condition decides whether @trpc/server#TRPCError runs |
| 115 | `TRPC-012` | [server/takeoffJobs.ts:58](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/takeoffJobs.ts#L58) | A condition decides whether @trpc/server#TRPCError runs |
| 116 | `ZOD-056` | [server/routers/emailVerification.ts:16](https://github.com/kindaiau/kindai-estimating-suite/blob/bbccc29ee5b2e0fbc29e0bce6647bb197b330deb/server/routers/emailVerification.ts#L16) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.1.12 | 0 | 830 | 1 | 0 |
| `@trpc/server` | 11.16.0 | 0 | 218 | 73 | 0 |
| `react` | 19.2.1 | 0 | 175 | 0 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 150 | 1 | 2 |
| `supertest` | 7.2.2 | 0 | 70 | 0 | 0 |
| `express` | 5.2.1 | 0 | 36 | 15 | 4 |
| `vitest` | 4.1.4 | 0 | 0 | 0 | 54 |
| `mysql2` | 3.15.1 | 0 | 30 | 14 | 0 |
| `helmet` | 8.1.0 | 0 | 0 | 0 | 14 |
| `nodemailer` | 8.0.5 | 0 | 0 | 0 | 10 |
| `@supabase/supabase-js` | 2.105.4 | 0 | 0 | 6 | 0 |
| `@vitejs/plugin-react` | 5.0.4 | 0 | 0 | 0 | 6 |
| `resend` | 6.12.2 | 0 | 4 | 1 | 0 |
| `stripe` | 21.0.1 | 0 | 0 | 0 | 5 |
| `@tanstack/react-query` | 5.90.2 | 0 | 3 | 0 | 0 |
| `axios` | 1.15.0 | 0 | 2 | 0 | 1 |
| `date-fns` | 4.1.0 | 0 | 0 | 3 | 0 |
| `jose` | 6.1.0 | 0 | 3 | 0 | 0 |
| `react-hook-form` | 7.64.0 | 0 | 0 | 2 | 0 |
| `zustand` | 5.0.13 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.2.1 | 0 | 1 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1030.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.14 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,524** | **116** | **96** |

<details>
<summary>Results by rule (98 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 3 | 0 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 48 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 1 | 2 |
| [`DRIZZLE-023`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 50 | 0 | 0 |
| [`DRIZZLE-024`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 50 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 6 | 8 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 12 | 6 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 3 | 0 | 1 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 13 | 1 | 0 |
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
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 1 | 5 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 1 | 5 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 10 | 4 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 18 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-006`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L264-L268) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 3 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 10 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 6 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 55 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 14 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 87 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 2 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 2 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 2 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 2 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 0 | 2 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 18 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 34 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 18 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 72 | 24 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 72 | 24 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 72 | 24 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 5 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 18 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 6 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 25 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 169 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 53 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 23 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 583 | 1 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.0.4 (rules cover 6.x), `helmet` 8.1.0 (rules cover 9.x), `nodemailer` 8.0.5 (rules cover 10.x), `stripe` 21.0.1 (rules cover 23.x), `vite` 7.3.2 (rules cover 8.x), `vitest` 4.1.4 (rules cover 5.x).
- **No matching code.** The rules for `@aws-sdk/client-s3`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 81 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@builder.io/vite-plugin-jsx-loc`, `@hookform/resolvers`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@sparticuz/chromium`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@trpc/client`, `@trpc/react-query`, `@types/express`, `@types/google.maps`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `@types/supertest`, `add`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `cookie`, `decimal.js`, `dotenv`, `drizzle-kit`, `embla-carousel-react`, `esbuild`, `express-rate-limit`, `framer-motion`, `heic-convert`, `input-otp`, `lucide-react`, `nanoid`, `next-themes`, `pdf-lib`, `pnpm`, `postcss`, `posthog-js`, `prettier`, `puppeteer`, `puppeteer-core`, `react-day-picker`, `react-helmet-async`, `react-resizable-panels`, `recharts`, `sonner`, `streamdown`, `superjson`, `tailwind-merge`, `tailwindcss-animate`, `tsx`, `tw-animate-css`, `typescript`, `vaul`, `vite-plugin-manus-runtime`, `wouter`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/kindaiau/kindai-estimating-suite.git
cd kindai-estimating-suite
git checkout bbccc29ee5b2e0fbc29e0bce6647bb197b330deb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
