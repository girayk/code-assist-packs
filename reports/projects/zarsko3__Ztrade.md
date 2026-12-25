# zarsko3/Ztrade

The scan reported no problems. 72 of the 2,636 checks stayed open.

| | |
|---|---|
| Project | [zarsko3/Ztrade](https://github.com/zarsko3/Ztrade) |
| Commit | [`ce689c6`](https://github.com/zarsko3/Ztrade/tree/ce689c66212dabe245ec91de7dc5d65245bd12c8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 411 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,636 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 433 | The code follows the rule |
| Open | 72 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,131 | The rule does not concern this place or the installed version |
| **Total** | **2,636** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [zarsko3__Ztrade.csv](zarsko3__Ztrade.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 48 | Another function builds it. |
| A value cannot be read with certainty | 20 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **72** | |

<details>
<summary>All 72 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [Trade/z-trade/src/services/performance-analysis-service.ts:334](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/Trade/z-trade/src/services/performance-analysis-service.ts#L334) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [Trade/z-trade/src/services/performance-analysis-service.ts:334](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/Trade/z-trade/src/services/performance-analysis-service.ts#L334) | A condition decides whether date-fns#format runs |
| 3 | `DATEFNS-008` | [Trade/z-trade/src/services/performance-analysis-service.ts:341](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/Trade/z-trade/src/services/performance-analysis-service.ts#L341) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [src/services/performance-analysis-service.ts:334](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/services/performance-analysis-service.ts#L334) | A condition decides whether date-fns#format runs |
| 5 | `DATEFNS-008` | [src/services/performance-analysis-service.ts:334](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/services/performance-analysis-service.ts#L334) | A condition decides whether date-fns#format runs |
| 6 | `DATEFNS-008` | [src/services/performance-analysis-service.ts:341](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/services/performance-analysis-service.ts#L341) | Unresolved argument of date-fns#format |
| 7 | `JWT-002` | [Trade/z-trade/src/app/api/test-login/route.ts:104](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/Trade/z-trade/src/app/api/test-login/route.ts#L104) | Unresolved argument of jsonwebtoken#default.sign |
| 8 | `JWT-002` | [Trade/z-trade/src/services/auth-service.ts:54](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/Trade/z-trade/src/services/auth-service.ts#L54) | Unresolved argument of jsonwebtoken#default.sign |
| 9 | `JWT-003` | [Trade/z-trade/src/services/auth-service.ts:60](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/Trade/z-trade/src/services/auth-service.ts#L60) | Unresolved argument of jsonwebtoken#default.verify |
| 10 | `JWT-004` | [Trade/z-trade/src/services/auth-service.ts:60](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/Trade/z-trade/src/services/auth-service.ts#L60) | Unresolved argument of jsonwebtoken#default.verify |
| 11 | `NEXT-HANDLER-001` | [src/app/api/ai/insights/route.ts:35](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/ai/insights/route.ts#L35) | Unresolved result flow for GET |
| 12 | `NEXT-HANDLER-001` | [src/app/api/ai/market/analysis/route.ts:21](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/ai/market/analysis/route.ts#L21) | Unresolved result flow for GET |
| 13 | `NEXT-HANDLER-001` | [src/app/api/ai/market/analysis/route.ts:86](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/ai/market/analysis/route.ts#L86) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [src/app/api/ai/ml/models/route.ts:16](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/ai/ml/models/route.ts#L16) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [src/app/api/ai/ml/models/route.ts:80](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/ai/ml/models/route.ts#L80) | Unresolved result flow for POST |
| 16 | `NEXT-HANDLER-001` | [src/app/api/ai/ml/strategies/route.ts:16](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/ai/ml/strategies/route.ts#L16) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [src/app/api/ai/ml/strategies/route.ts:91](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/ai/ml/strategies/route.ts#L91) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [src/app/api/ai/patterns/route.ts:8](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/ai/patterns/route.ts#L8) | Unresolved result flow for GET |
| 19 | `NEXT-HANDLER-001` | [src/app/api/ai/patterns/route.ts:101](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/ai/patterns/route.ts#L101) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [src/app/api/ai/performance/advanced/route.ts:9](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/ai/performance/advanced/route.ts#L9) | Unresolved result flow for GET |
| 21 | `NEXT-HANDLER-001` | [src/app/api/ai/performance/advanced/route.ts:128](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/ai/performance/advanced/route.ts#L128) | Unresolved result flow for POST |
| 22 | `NEXT-HANDLER-001` | [src/app/api/ai/performance/behavioral/route.ts:30](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/ai/performance/behavioral/route.ts#L30) | Unresolved result flow for GET |
| 23 | `NEXT-HANDLER-001` | [src/app/api/ai/predictive/signals/route.ts:22](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/ai/predictive/signals/route.ts#L22) | Unresolved result flow for GET |
| 24 | `NEXT-HANDLER-001` | [src/app/api/ai/predictive/signals/route.ts:87](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/ai/predictive/signals/route.ts#L87) | Unresolved result flow for POST |
| 25 | `NEXT-HANDLER-001` | [src/app/api/analysis/route.ts:9](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/analysis/route.ts#L9) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [src/app/api/analysis/test/route.ts:7](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/analysis/test/route.ts#L7) | Unresolved result flow for GET |
| 27 | `NEXT-HANDLER-001` | [src/app/api/analytics/performance/route.ts:6](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/analytics/performance/route.ts#L6) | Unresolved result flow for GET |
| 28 | `NEXT-HANDLER-001` | [src/app/api/benchmark/route.ts:6](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/benchmark/route.ts#L6) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [src/app/api/company-info/route.ts:535](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/company-info/route.ts#L535) | Unresolved result flow for GET |
| 30 | `NEXT-HANDLER-001` | [src/app/api/export/route.ts:5](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/export/route.ts#L5) | Unresolved result flow for POST |
| 31 | `NEXT-HANDLER-001` | [src/app/api/export/route.ts:114](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/export/route.ts#L114) | Unresolved result flow for GET |
| 32 | `NEXT-HANDLER-001` | [src/app/api/market-data/historical/route.ts:4](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/market-data/historical/route.ts#L4) | Unresolved result flow for GET |
| 33 | `NEXT-HANDLER-001` | [src/app/api/market-data/quote/route.ts:4](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/market-data/quote/route.ts#L4) | Unresolved result flow for GET |
| 34 | `NEXT-HANDLER-001` | [src/app/api/market-data/status/route.ts:4](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/market-data/status/route.ts#L4) | Unresolved result flow for GET |
| 35 | `NEXT-HANDLER-001` | [src/app/api/market-data/test-apis/route.ts:6](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/market-data/test-apis/route.ts#L6) | Unresolved result flow for GET |
| 36 | `NEXT-HANDLER-001` | [src/app/api/market-data/test/route.ts:4](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/market-data/test/route.ts#L4) | Unresolved result flow for GET |
| 37 | `NEXT-HANDLER-001` | [src/app/api/market/sp500/route.ts:4](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/market/sp500/route.ts#L4) | Unresolved result flow for GET |
| 38 | `NEXT-HANDLER-001` | [src/app/api/market/test/route.ts:3](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/market/test/route.ts#L3) | Unresolved result flow for GET |
| 39 | `NEXT-HANDLER-001` | [src/app/api/news/finnhub-test/route.ts:4](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/news/finnhub-test/route.ts#L4) | Unresolved result flow for GET |
| 40 | `NEXT-HANDLER-001` | [src/app/api/news/test/route.ts:4](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/news/test/route.ts#L4) | Unresolved result flow for GET |
| 41 | `NEXT-HANDLER-001` | [src/app/api/performance/monthly/route.ts:6](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/performance/monthly/route.ts#L6) | Unresolved result flow for GET |
| 42 | `NEXT-HANDLER-001` | [src/app/api/performance/weekly/route.ts:6](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/performance/weekly/route.ts#L6) | Unresolved result flow for GET |
| 43 | `NEXT-HANDLER-001` | [src/app/api/performance/yearly/route.ts:6](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/performance/yearly/route.ts#L6) | Unresolved result flow for GET |
| 44 | `NEXT-HANDLER-001` | [src/app/api/test-db/route.ts:4](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/test-db/route.ts#L4) | Unresolved result flow for GET |
| 45 | `NEXT-HANDLER-001` | [src/app/api/test/route.ts:4](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/test/route.ts#L4) | Unresolved result flow for GET |
| 46 | `NEXT-HANDLER-001` | [src/app/api/test/route.ts:129](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/test/route.ts#L129) | Unresolved result flow for POST |
| 47 | `NEXT-HANDLER-001` | [src/app/api/trades/\[id\]/close/route.ts:5](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/trades/%5Bid%5D/close/route.ts#L5) | Unresolved result flow for POST |
| 48 | `NEXT-HANDLER-001` | [src/app/api/trades/\[id\]/route.ts:6](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/trades/%5Bid%5D/route.ts#L6) | Unresolved result flow for GET |
| 49 | `NEXT-HANDLER-001` | [src/app/api/trades/\[id\]/route.ts:57](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/trades/%5Bid%5D/route.ts#L57) | Unresolved result flow for PUT |
| 50 | `NEXT-HANDLER-001` | [src/app/api/trades/\[id\]/route.ts:275](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/trades/%5Bid%5D/route.ts#L275) | Unresolved result flow for DELETE |
| 51 | `NEXT-HANDLER-001` | [src/app/api/trades/add-to-position/route.ts:5](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/trades/add-to-position/route.ts#L5) | Unresolved result flow for POST |
| 52 | `NEXT-HANDLER-001` | [src/app/api/trades/position/\[ticker\]/route.ts:4](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/trades/position/%5Bticker%5D/route.ts#L4) | Unresolved result flow for GET |
| 53 | `NEXT-HANDLER-001` | [src/app/api/trades/route.ts:7](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/trades/route.ts#L7) | Unresolved result flow for GET |
| 54 | `NEXT-HANDLER-001` | [src/app/api/trades/route.ts:88](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/trades/route.ts#L88) | Unresolved result flow for POST |
| 55 | `NEXT-HANDLER-001` | [src/app/api/user/route.ts:4](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/user/route.ts#L4) | Unresolved result flow for GET |
| 56 | `NEXT-HANDLER-001` | [src/app/api/user/sync/route.ts:5](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/user/sync/route.ts#L5) | Unresolved result flow for POST |
| 57 | `NEXT-HANDLER-001` | [src/app/api/webhooks/clerk/route.ts:7](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/webhooks/clerk/route.ts#L7) | Unresolved result flow for POST |
| 58 | `NEXT-HANDLER-001` | [src/app/api/websocket-test/route.ts:3](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/app/api/websocket-test/route.ts#L3) | Unresolved result flow for GET |
| 59 | `NEXT-LINK-001` | [src/components/dashboard/NavigationMenu.tsx:94](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/components/dashboard/NavigationMenu.tsx#L94) | Cannot verify next/link#default href, as |
| 60 | `NEXT-LINK-001` | [src/components/dashboard/NavigationMenu.tsx:135](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/components/dashboard/NavigationMenu.tsx#L135) | Cannot verify next/link#default href, as |
| 61 | `NEXT-LINK-001` | [src/components/dashboard/NavigationMenu.tsx:156](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/components/dashboard/NavigationMenu.tsx#L156) | Cannot verify next/link#default href, as |
| 62 | `NEXT-LINK-001` | [src/components/dashboard/NavigationMenu.tsx:195](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/components/dashboard/NavigationMenu.tsx#L195) | Cannot verify next/link#default href, as |
| 63 | `NEXT-LINK-001` | [src/components/layouts/Sidebar.tsx:122](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/components/layouts/Sidebar.tsx#L122) | Cannot verify next/link#default href, as |
| 64 | `NEXT-LINK-001` | [src/components/layouts/Sidebar.tsx:176](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/components/layouts/Sidebar.tsx#L176) | Cannot verify next/link#default href, as |
| 65 | `NEXT-LINK-001` | [src/components/layouts/Sidebar.tsx:229](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/components/layouts/Sidebar.tsx#L229) | Cannot verify next/link#default href, as |
| 66 | `NEXT-LINK-001` | [src/components/layouts/Sidebar.tsx:286](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/src/components/layouts/Sidebar.tsx#L286) | Cannot verify next/link#default href, as |
| 67 | `SUPABASE-002` | [scripts/mfa-enrollment-component.tsx:4](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/scripts/mfa-enrollment-component.tsx#L4) | Unresolved argument of @supabase/supabase-js#createClient |
| 68 | `SUPABASE-002` | [scripts/mfa-status-check.tsx:4](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/scripts/mfa-status-check.tsx#L4) | Unresolved argument of @supabase/supabase-js#createClient |
| 69 | `SUPABASE-002` | [scripts/mfa-verification-component.tsx:4](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/scripts/mfa-verification-component.tsx#L4) | Unresolved argument of @supabase/supabase-js#createClient |
| 70 | `SUPABASE-003` | [scripts/mfa-enrollment-component.tsx:4](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/scripts/mfa-enrollment-component.tsx#L4) | Unresolved argument of @supabase/supabase-js#createClient |
| 71 | `SUPABASE-003` | [scripts/mfa-status-check.tsx:4](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/scripts/mfa-status-check.tsx#L4) | Unresolved argument of @supabase/supabase-js#createClient |
| 72 | `SUPABASE-003` | [scripts/mfa-verification-component.tsx:4](https://github.com/zarsko3/Ztrade/blob/ce689c66212dabe245ec91de7dc5d65245bd12c8/scripts/mfa-verification-component.tsx#L4) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 14.2.0, 15.4.1 | 0 | 234 | 56 | 1,781 |
| `react` | 18.3.1, 19.1.0 | 0 | 133 | 0 | 128 |
| `@prisma/client` | 6.13.0 | 0 | 0 | 0 | 196 |
| `@supabase/supabase-js` | 2.53.0 | 0 | 39 | 6 | 0 |
| `jsonwebtoken` | 9.0.2 | 0 | 15 | 4 | 5 |
| `@clerk/nextjs` | 6.28.1 | 0 | 0 | 0 | 21 |
| `date-fns` | 4.1.0 | 0 | 12 | 6 | 0 |
| `axios` | 1.10.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 18.3.1, 19.1.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.17, 4.1.11 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **433** | **72** | **2,131** |

<details>
<summary>Results by rule (60 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CLERK-NEXT-004`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/removedControlComponents.ts#L6-L11) | 0 | 0 | 0 | 2 |
| [`CLERK-NEXT-006`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/auth.ts#L74-L81) | 0 | 0 | 0 | 18 |
| [`CLERK-NEXT-009`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/currentUser.ts#L33-L46) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 12 | 6 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 418 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 61 | 0 | 86 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 418 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 44 | 0 | 64 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 2 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-EXPORT-API`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 4 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 0 | 51 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 21 | 0 | 25 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 48 | 71 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 119 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 1 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 15 | 8 | 27 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 25 | 0 | 29 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 2 |
| [`NEXT-REWRITE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L290-L313) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 63 | 0 | 132 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 119 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 149 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 51 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 2 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 2 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 28 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 28 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 28 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 28 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 28 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 28 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 28 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 3 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 57 | 0 | 54 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 1 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 72 | 0 | 69 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 12 | 3 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 12 | 3 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 15 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@clerk/nextjs` 6.28.1 (rules cover 7.x), `@prisma/client` 6.13.0 (rules cover 7.x), `next` 14.2.0 (rules cover 16.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.17 (rules cover 4.x).
- **No matching code.** The rules for `axios`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tailwindcss/postcss`, `@types/bcryptjs`, `@types/jsonwebtoken`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/socket.io-client`, `autoprefixer`, `bcryptjs`, `clsx`, `eslint`, `eslint-config-next`, `lucide-react`, `next-themes`, `postcss`, `prisma`, `recharts`, `socket.io-client`, `svix`, `tailwind-merge`, `tsx`, `typescript`, `xlsx`, `yahoo-finance2`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/zarsko3/Ztrade.git
cd Ztrade
git checkout ce689c66212dabe245ec91de7dc5d65245bd12c8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
