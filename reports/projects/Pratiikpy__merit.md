# Pratiikpy/merit

The scan reported no problems. 233 of the 2,555 checks stayed open.

| | |
|---|---|
| Project | [Pratiikpy/merit](https://github.com/Pratiikpy/merit) |
| Commit | [`df8f8a8`](https://github.com/Pratiikpy/merit/tree/df8f8a87590928325572f5e428df49db85c74ab5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 329 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,555 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 269 | The code follows the rule |
| Open | 233 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,053 | The rule does not concern this place or the installed version |
| **Total** | **2,555** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Pratiikpy__merit.csv](Pratiikpy__merit.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 113 | Another function builds it. |
| The call cannot be followed | 112 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 5 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **233** | |

<details>
<summary>All 233 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [app/l/\[handle\]/page.tsx:1](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/l/%5Bhandle%5D/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [app/v/\[id\]/page.tsx:1](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/v/%5Bid%5D/page.tsx#L1) | Unsupported view flow |
| 3 | `NEXT-HANDLER-001` | [app/api/admin/freeze/route.ts:15](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/admin/freeze/route.ts#L15) | Unresolved result flow for GET |
| 4 | `NEXT-HANDLER-001` | [app/api/admin/freeze/route.ts:22](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/admin/freeze/route.ts#L22) | Unresolved result flow for POST |
| 5 | `NEXT-HANDLER-001` | [app/api/admin/keys/route.ts:17](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/admin/keys/route.ts#L17) | Unresolved result flow for POST |
| 6 | `NEXT-HANDLER-001` | [app/api/admin/keys/route.ts:40](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/admin/keys/route.ts#L40) | Unresolved result flow for GET |
| 7 | `NEXT-HANDLER-001` | [app/api/agent/\[id\]/pay/route.ts:14](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/agent/%5Bid%5D/pay/route.ts#L14) | Unresolved result flow for GET |
| 8 | `NEXT-HANDLER-001` | [app/api/agent/\[id\]/route.ts:17](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/agent/%5Bid%5D/route.ts#L17) | Unresolved result flow for GET |
| 9 | `NEXT-HANDLER-001` | [app/api/agents/route.ts:13](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/agents/route.ts#L13) | Unresolved result flow for GET |
| 10 | `NEXT-HANDLER-001` | [app/api/audit/route.ts:14](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/audit/route.ts#L14) | Unresolved result flow for GET |
| 11 | `NEXT-HANDLER-001` | [app/api/autonomous/route.ts:12](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/autonomous/route.ts#L12) | Unresolved result flow for GET |
| 12 | `NEXT-HANDLER-001` | [app/api/autonomous/route.ts:26](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/autonomous/route.ts#L26) | Unresolved result flow for POST |
| 13 | `NEXT-HANDLER-001` | [app/api/badge/route.ts:16](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/badge/route.ts#L16) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [app/api/balance/route.ts:25](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/balance/route.ts#L25) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [app/api/balance/route.ts:48](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/balance/route.ts#L48) | Unresolved result flow for POST |
| 16 | `NEXT-HANDLER-001` | [app/api/benchmark/route.ts:13](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/benchmark/route.ts#L13) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [app/api/bounty/board/route.ts:12](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/bounty/board/route.ts#L12) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [app/api/bounty/route.ts:16](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/bounty/route.ts#L16) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [app/api/buy/route.ts:23](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/buy/route.ts#L23) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [app/api/card/\[id\]/route.ts:10](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/card/%5Bid%5D/route.ts#L10) | Unresolved result flow for GET |
| 21 | `NEXT-HANDLER-001` | [app/api/card/route.ts:16](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/card/route.ts#L16) | Unresolved result flow for GET |
| 22 | `NEXT-HANDLER-001` | [app/api/card/route.ts:25](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/card/route.ts#L25) | Unresolved result flow for POST |
| 23 | `NEXT-HANDLER-001` | [app/api/challenge/route.ts:19](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/challenge/route.ts#L19) | Unresolved result flow for POST |
| 24 | `NEXT-HANDLER-001` | [app/api/claim/route.ts:13](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/claim/route.ts#L13) | Unresolved result flow for GET |
| 25 | `NEXT-HANDLER-001` | [app/api/claim/route.ts:26](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/claim/route.ts#L26) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [app/api/compliance/route.ts:27](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/compliance/route.ts#L27) | Unresolved result flow for GET |
| 27 | `NEXT-HANDLER-001` | [app/api/compliance/route.ts:61](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/compliance/route.ts#L61) | Unresolved result flow for POST |
| 28 | `NEXT-HANDLER-001` | [app/api/creators/from-feed/route.ts:16](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/creators/from-feed/route.ts#L16) | Unresolved result flow for POST |
| 29 | `NEXT-HANDLER-001` | [app/api/creators/register/route.ts:16](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/creators/register/route.ts#L16) | Unresolved result flow for POST |
| 30 | `NEXT-HANDLER-001` | [app/api/credit-file/route.ts:14](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/credit-file/route.ts#L14) | Unresolved result flow for GET |
| 31 | `NEXT-HANDLER-001` | [app/api/credit/route.ts:28](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/credit/route.ts#L28) | Unresolved result flow for POST |
| 32 | `NEXT-HANDLER-001` | [app/api/credit/route.ts:79](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/credit/route.ts#L79) | Unresolved result flow for GET |
| 33 | `NEXT-HANDLER-001` | [app/api/cron/autonomous/route.ts:13](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/cron/autonomous/route.ts#L13) | Unresolved result flow for GET |
| 34 | `NEXT-HANDLER-001` | [app/api/crosschain/route.ts:13](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/crosschain/route.ts#L13) | Unresolved result flow for POST |
| 35 | `NEXT-HANDLER-001` | [app/api/crosschain/route.ts:43](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/crosschain/route.ts#L43) | Unresolved result flow for GET |
| 36 | `NEXT-HANDLER-001` | [app/api/directory/route.ts:14](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/directory/route.ts#L14) | Unresolved result flow for GET |
| 37 | `NEXT-HANDLER-001` | [app/api/dispute/route.ts:20](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/dispute/route.ts#L20) | Unresolved result flow for POST |
| 38 | `NEXT-HANDLER-001` | [app/api/evaluator/route.ts:14](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/evaluator/route.ts#L14) | Unresolved result flow for POST |
| 39 | `NEXT-HANDLER-001` | [app/api/evaluator/route.ts:45](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/evaluator/route.ts#L45) | Unresolved result flow for GET |
| 40 | `NEXT-HANDLER-001` | [app/api/facilitator/route.ts:14](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/facilitator/route.ts#L14) | Unresolved result flow for POST |
| 41 | `NEXT-HANDLER-001` | [app/api/facilitator/route.ts:37](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/facilitator/route.ts#L37) | Unresolved result for GET |
| 42 | `NEXT-HANDLER-001` | [app/api/fulfillment/route.ts:20](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/fulfillment/route.ts#L20) | Unresolved result flow for POST |
| 43 | `NEXT-HANDLER-001` | [app/api/gigs/route.ts:20](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/gigs/route.ts#L20) | Unresolved result flow for POST |
| 44 | `NEXT-HANDLER-001` | [app/api/gigs/route.ts:80](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/gigs/route.ts#L80) | Unresolved result flow for GET |
| 45 | `NEXT-HANDLER-001` | [app/api/guard/authorize/route.ts:15](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/guard/authorize/route.ts#L15) | Unresolved result flow for POST |
| 46 | `NEXT-HANDLER-001` | [app/api/guard/authorize/route.ts:44](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/guard/authorize/route.ts#L44) | Unresolved result flow for GET |
| 47 | `NEXT-HANDLER-001` | [app/api/guard/policy/route.ts:18](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/guard/policy/route.ts#L18) | Unresolved result flow for GET |
| 48 | `NEXT-HANDLER-001` | [app/api/guard/policy/route.ts:23](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/guard/policy/route.ts#L23) | Unresolved result flow for POST |
| 49 | `NEXT-HANDLER-001` | [app/api/health/route.ts:10](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/health/route.ts#L10) | Unresolved result flow for GET |
| 50 | `NEXT-HANDLER-001` | [app/api/hires/route.ts:11](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/hires/route.ts#L11) | Unresolved result for GET |
| 51 | `NEXT-HANDLER-001` | [app/api/honesty/route.ts:15](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/honesty/route.ts#L15) | Unresolved result flow for GET |
| 52 | `NEXT-HANDLER-001` | [app/api/inference/route.ts:18](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/inference/route.ts#L18) | Unresolved result flow for POST |
| 53 | `NEXT-HANDLER-001` | [app/api/inference/route.ts:88](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/inference/route.ts#L88) | Unresolved result flow for GET |
| 54 | `NEXT-HANDLER-001` | [app/api/insurance/route.ts:28](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/insurance/route.ts#L28) | Unresolved result flow for POST |
| 55 | `NEXT-HANDLER-001` | [app/api/insurance/route.ts:97](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/insurance/route.ts#L97) | Unresolved result flow for GET |
| 56 | `NEXT-HANDLER-001` | [app/api/jury/route.ts:12](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/jury/route.ts#L12) | Unresolved result flow for GET |
| 57 | `NEXT-HANDLER-001` | [app/api/jury/route.ts:43](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/jury/route.ts#L43) | Unresolved result flow for POST |
| 58 | `NEXT-HANDLER-001` | [app/api/learn/route.ts:11](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/learn/route.ts#L11) | Unresolved result flow for GET |
| 59 | `NEXT-HANDLER-001` | [app/api/license/audit/route.ts:13](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/license/audit/route.ts#L13) | Unresolved result flow for POST |
| 60 | `NEXT-HANDLER-001` | [app/api/license/audit/route.ts:33](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/license/audit/route.ts#L33) | Unresolved result for GET |
| 61 | `NEXT-HANDLER-001` | [app/api/link/\[handle\]/route.ts:27](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/link/%5Bhandle%5D/route.ts#L27) | Unresolved result flow for GET |
| 62 | `NEXT-HANDLER-001` | [app/api/link/\[handle\]/route.ts:45](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/link/%5Bhandle%5D/route.ts#L45) | Unresolved result flow for POST |
| 63 | `NEXT-HANDLER-001` | [app/api/mandate/settle/route.ts:19](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/mandate/settle/route.ts#L19) | Unresolved result for GET |
| 64 | `NEXT-HANDLER-001` | [app/api/mandate/settle/route.ts:33](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/mandate/settle/route.ts#L33) | Unresolved result flow for POST |
| 65 | `NEXT-HANDLER-001` | [app/api/market/route.ts:17](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/market/route.ts#L17) | Unresolved result flow for POST |
| 66 | `NEXT-HANDLER-001` | [app/api/market/route.ts:64](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/market/route.ts#L64) | Unresolved result flow for GET |
| 67 | `NEXT-HANDLER-001` | [app/api/media/route.ts:17](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/media/route.ts#L17) | Unresolved result flow for POST |
| 68 | `NEXT-HANDLER-001` | [app/api/media/route.ts:59](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/media/route.ts#L59) | Unresolved result flow for GET |
| 69 | `NEXT-HANDLER-001` | [app/api/memo/route.ts:62](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/memo/route.ts#L62) | Unresolved result flow for GET |
| 70 | `NEXT-HANDLER-001` | [app/api/metrics/history/route.ts:10](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/metrics/history/route.ts#L10) | Unresolved result flow for GET |
| 71 | `NEXT-HANDLER-001` | [app/api/metrics/route.ts:11](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/metrics/route.ts#L11) | Unresolved result flow for GET |
| 72 | `NEXT-HANDLER-001` | [app/api/offramp/route.ts:20](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/offramp/route.ts#L20) | Unresolved result for GET |
| 73 | `NEXT-HANDLER-001` | [app/api/offramp/route.ts:32](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/offramp/route.ts#L32) | Unresolved result flow for POST |
| 74 | `NEXT-HANDLER-001` | [app/api/onboard/wallet/route.ts:19](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/onboard/wallet/route.ts#L19) | Unresolved result flow for POST |
| 75 | `NEXT-HANDLER-001` | [app/api/openapi/route.ts:20](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/openapi/route.ts#L20) | Unresolved result flow for GET |
| 76 | `NEXT-HANDLER-001` | [app/api/opportunity/route.ts:17](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/opportunity/route.ts#L17) | Unresolved result flow for POST |
| 77 | `NEXT-HANDLER-001` | [app/api/passport/route.ts:17](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/passport/route.ts#L17) | Unresolved result flow for POST |
| 78 | `NEXT-HANDLER-001` | [app/api/payouts/route.ts:28](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/payouts/route.ts#L28) | Unresolved result flow for POST |
| 79 | `NEXT-HANDLER-001` | [app/api/payouts/route.ts:117](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/payouts/route.ts#L117) | Unresolved result flow for GET |
| 80 | `NEXT-HANDLER-001` | [app/api/pricing/route.ts:11](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/pricing/route.ts#L11) | Unresolved result flow for GET |
| 81 | `NEXT-HANDLER-001` | [app/api/procure/route.ts:16](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/procure/route.ts#L16) | Unresolved result flow for POST |
| 82 | `NEXT-HANDLER-001` | [app/api/proof/route.ts:16](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/proof/route.ts#L16) | Unresolved result flow for GET |
| 83 | `NEXT-HANDLER-001` | [app/api/qr/route.ts:8](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/qr/route.ts#L8) | Unresolved result flow for GET |
| 84 | `NEXT-HANDLER-001` | [app/api/reconcile/route.ts:29](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/reconcile/route.ts#L29) | Unresolved result flow for GET |
| 85 | `NEXT-HANDLER-001` | [app/api/relay/route.ts:50](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/relay/route.ts#L50) | Unresolved result flow for GET |
| 86 | `NEXT-HANDLER-001` | [app/api/relay/route.ts:86](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/relay/route.ts#L86) | Unresolved result flow for POST |
| 87 | `NEXT-HANDLER-001` | [app/api/reputation/\[id\]/route.ts:21](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/reputation/%5Bid%5D/route.ts#L21) | Unresolved result flow for GET |
| 88 | `NEXT-HANDLER-001` | [app/api/run/route.ts:23](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/run/route.ts#L23) | Unresolved result flow for POST |
| 89 | `NEXT-HANDLER-001` | [app/api/score/route.ts:17](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/score/route.ts#L17) | Unresolved result flow for POST |
| 90 | `NEXT-HANDLER-001` | [app/api/score/route.ts:60](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/score/route.ts#L60) | Unresolved result flow for GET |
| 91 | `NEXT-HANDLER-001` | [app/api/sellers/route.ts:11](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/sellers/route.ts#L11) | Unresolved result flow for GET |
| 92 | `NEXT-HANDLER-001` | [app/api/sellers/route.ts:22](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/sellers/route.ts#L22) | Unresolved result flow for POST |
| 93 | `NEXT-HANDLER-001` | [app/api/session/route.ts:19](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/session/route.ts#L19) | Unresolved result flow for GET |
| 94 | `NEXT-HANDLER-001` | [app/api/session/route.ts:29](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/session/route.ts#L29) | Unresolved result flow for POST |
| 95 | `NEXT-HANDLER-001` | [app/api/session/route.ts:54](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/session/route.ts#L54) | Unresolved result flow for DELETE |
| 96 | `NEXT-HANDLER-001` | [app/api/settle/batch/route.ts:21](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/settle/batch/route.ts#L21) | Unresolved result flow for POST |
| 97 | `NEXT-HANDLER-001` | [app/api/simulate/route.ts:12](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/simulate/route.ts#L12) | Unresolved result for GET |
| 98 | `NEXT-HANDLER-001` | [app/api/simulate/route.ts:26](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/simulate/route.ts#L26) | Unresolved result flow for POST |
| 99 | `NEXT-HANDLER-001` | [app/api/source/\[id\]/route.ts:10](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/source/%5Bid%5D/route.ts#L10) | Unresolved result flow for GET |
| 100 | `NEXT-HANDLER-001` | [app/api/sources/route.ts:7](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/sources/route.ts#L7) | Unresolved result flow for GET |
| 101 | `NEXT-HANDLER-001` | [app/api/statement/route.ts:16](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/statement/route.ts#L16) | Unresolved result flow for GET |
| 102 | `NEXT-HANDLER-001` | [app/api/stream/route.ts:30](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/stream/route.ts#L30) | Unresolved result flow for GET |
| 103 | `NEXT-HANDLER-001` | [app/api/stream/route.ts:44](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/stream/route.ts#L44) | Unresolved result flow for POST |
| 104 | `NEXT-HANDLER-001` | [app/api/stream/route.ts:157](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/stream/route.ts#L157) | Unresolved result flow for DELETE |
| 105 | `NEXT-HANDLER-001` | [app/api/toll/verify/route.ts:14](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/toll/verify/route.ts#L14) | Unresolved result flow for POST |
| 106 | `NEXT-HANDLER-001` | [app/api/toll/verify/route.ts:45](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/toll/verify/route.ts#L45) | Unresolved result flow for GET |
| 107 | `NEXT-HANDLER-001` | [app/api/trust/route.ts:15](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/trust/route.ts#L15) | Unresolved result flow for GET |
| 108 | `NEXT-HANDLER-001` | [app/api/verify/balance/route.ts:21](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/verify/balance/route.ts#L21) | Unresolved result flow for POST |
| 109 | `NEXT-HANDLER-001` | [app/api/verify/paid/route.ts:69](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/verify/paid/route.ts#L69) | Unresolved result for POST |
| 110 | `NEXT-HANDLER-001` | [app/api/verify/route.ts:20](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/verify/route.ts#L20) | Unresolved result flow for POST |
| 111 | `NEXT-HANDLER-001` | [app/api/verify/signer/route.ts:11](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/verify/signer/route.ts#L11) | Unresolved result flow for GET |
| 112 | `NEXT-HANDLER-001` | [app/api/warm/route.ts:10](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/warm/route.ts#L10) | Unresolved result flow for GET |
| 113 | `NEXT-HANDLER-001` | [app/api/webhooks/route.ts:10](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/webhooks/route.ts#L10) | Unresolved result flow for GET |
| 114 | `NEXT-HANDLER-001` | [app/api/webhooks/route.ts:20](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/webhooks/route.ts#L20) | Unresolved result flow for POST |
| 115 | `NEXT-HANDLER-001` | [app/api/webhooks/route.ts:53](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/webhooks/route.ts#L53) | Unresolved result flow for DELETE |
| 116 | `NEXT-ISR-001` | [app/api/admin/freeze/route.ts:15](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/admin/freeze/route.ts#L15) | Unresolved invocation target |
| 117 | `NEXT-ISR-001` | [app/api/admin/freeze/route.ts:22](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/admin/freeze/route.ts#L22) | Unresolved invocation target |
| 118 | `NEXT-ISR-001` | [app/api/admin/keys/route.ts:17](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/admin/keys/route.ts#L17) | Unresolved invocation target |
| 119 | `NEXT-ISR-001` | [app/api/admin/keys/route.ts:40](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/admin/keys/route.ts#L40) | Unresolved invocation target |
| 120 | `NEXT-ISR-001` | [app/api/agent/\[id\]/pay/route.ts:14](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/agent/%5Bid%5D/pay/route.ts#L14) | Unresolved invocation target |
| 121 | `NEXT-ISR-001` | [app/api/agent/\[id\]/route.ts:17](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/agent/%5Bid%5D/route.ts#L17) | Unresolved invocation target |
| 122 | `NEXT-ISR-001` | [app/api/agents/route.ts:13](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/agents/route.ts#L13) | Unresolved invocation target |
| 123 | `NEXT-ISR-001` | [app/api/audit/route.ts:14](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/audit/route.ts#L14) | Unresolved invocation target |
| 124 | `NEXT-ISR-001` | [app/api/autonomous/route.ts:12](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/autonomous/route.ts#L12) | Unresolved invocation target |
| 125 | `NEXT-ISR-001` | [app/api/autonomous/route.ts:26](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/autonomous/route.ts#L26) | Unresolved invocation target |
| 126 | `NEXT-ISR-001` | [app/api/badge/route.ts:16](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/badge/route.ts#L16) | Unresolved invocation target |
| 127 | `NEXT-ISR-001` | [app/api/balance/route.ts:25](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/balance/route.ts#L25) | Unresolved invocation target |
| 128 | `NEXT-ISR-001` | [app/api/balance/route.ts:48](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/balance/route.ts#L48) | Unresolved invocation target |
| 129 | `NEXT-ISR-001` | [app/api/benchmark/route.ts:13](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/benchmark/route.ts#L13) | Unresolved invocation target |
| 130 | `NEXT-ISR-001` | [app/api/bounty/board/route.ts:12](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/bounty/board/route.ts#L12) | Unresolved invocation target |
| 131 | `NEXT-ISR-001` | [app/api/bounty/route.ts:16](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/bounty/route.ts#L16) | Unresolved invocation target |
| 132 | `NEXT-ISR-001` | [app/api/buy/route.ts:23](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/buy/route.ts#L23) | Unresolved invocation target |
| 133 | `NEXT-ISR-001` | [app/api/card/\[id\]/route.ts:10](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/card/%5Bid%5D/route.ts#L10) | Unresolved invocation target |
| 134 | `NEXT-ISR-001` | [app/api/card/route.ts:16](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/card/route.ts#L16) | Unresolved invocation target |
| 135 | `NEXT-ISR-001` | [app/api/card/route.ts:25](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/card/route.ts#L25) | Unresolved invocation target |
| 136 | `NEXT-ISR-001` | [app/api/challenge/route.ts:19](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/challenge/route.ts#L19) | Unresolved invocation target |
| 137 | `NEXT-ISR-001` | [app/api/claim/route.ts:13](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/claim/route.ts#L13) | Unresolved invocation target |
| 138 | `NEXT-ISR-001` | [app/api/claim/route.ts:26](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/claim/route.ts#L26) | Unresolved invocation target |
| 139 | `NEXT-ISR-001` | [app/api/compliance/route.ts:27](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/compliance/route.ts#L27) | Unresolved invocation target |
| 140 | `NEXT-ISR-001` | [app/api/compliance/route.ts:61](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/compliance/route.ts#L61) | Unresolved invocation target |
| 141 | `NEXT-ISR-001` | [app/api/creators/from-feed/route.ts:16](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/creators/from-feed/route.ts#L16) | Unresolved invocation target |
| 142 | `NEXT-ISR-001` | [app/api/creators/register/route.ts:16](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/creators/register/route.ts#L16) | Unresolved invocation target |
| 143 | `NEXT-ISR-001` | [app/api/credit-file/route.ts:14](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/credit-file/route.ts#L14) | Unresolved invocation target |
| 144 | `NEXT-ISR-001` | [app/api/credit/route.ts:28](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/credit/route.ts#L28) | Unresolved invocation target |
| 145 | `NEXT-ISR-001` | [app/api/credit/route.ts:79](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/credit/route.ts#L79) | Unresolved invocation target |
| 146 | `NEXT-ISR-001` | [app/api/cron/autonomous/route.ts:13](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/cron/autonomous/route.ts#L13) | Unresolved invocation target |
| 147 | `NEXT-ISR-001` | [app/api/crosschain/route.ts:13](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/crosschain/route.ts#L13) | Unresolved invocation target |
| 148 | `NEXT-ISR-001` | [app/api/crosschain/route.ts:43](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/crosschain/route.ts#L43) | Unsupported invocation expression |
| 149 | `NEXT-ISR-001` | [app/api/directory/route.ts:14](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/directory/route.ts#L14) | Unresolved invocation target |
| 150 | `NEXT-ISR-001` | [app/api/dispute/route.ts:20](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/dispute/route.ts#L20) | Unresolved invocation target |
| 151 | `NEXT-ISR-001` | [app/api/evaluator/route.ts:14](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/evaluator/route.ts#L14) | Unresolved invocation target |
| 152 | `NEXT-ISR-001` | [app/api/evaluator/route.ts:45](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/evaluator/route.ts#L45) | Unresolved invocation target |
| 153 | `NEXT-ISR-001` | [app/api/facilitator/route.ts:14](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/facilitator/route.ts#L14) | Unresolved invocation target |
| 154 | `NEXT-ISR-001` | [app/api/facilitator/route.ts:36](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/facilitator/route.ts#L36) | Unresolved invocation target |
| 155 | `NEXT-ISR-001` | [app/api/fulfillment/route.ts:20](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/fulfillment/route.ts#L20) | Unresolved invocation target |
| 156 | `NEXT-ISR-001` | [app/api/gigs/route.ts:20](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/gigs/route.ts#L20) | Unresolved invocation target |
| 157 | `NEXT-ISR-001` | [app/api/gigs/route.ts:80](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/gigs/route.ts#L80) | Unresolved invocation target |
| 158 | `NEXT-ISR-001` | [app/api/guard/authorize/route.ts:15](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/guard/authorize/route.ts#L15) | Unresolved invocation target |
| 159 | `NEXT-ISR-001` | [app/api/guard/authorize/route.ts:44](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/guard/authorize/route.ts#L44) | Unresolved invocation target |
| 160 | `NEXT-ISR-001` | [app/api/guard/policy/route.ts:18](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/guard/policy/route.ts#L18) | Unresolved invocation target |
| 161 | `NEXT-ISR-001` | [app/api/guard/policy/route.ts:23](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/guard/policy/route.ts#L23) | Unresolved invocation target |
| 162 | `NEXT-ISR-001` | [app/api/health/route.ts:10](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/health/route.ts#L10) | Unresolved invocation target |
| 163 | `NEXT-ISR-001` | [app/api/hires/route.ts:10](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/hires/route.ts#L10) | Unresolved invocation target |
| 164 | `NEXT-ISR-001` | [app/api/honesty/route.ts:15](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/honesty/route.ts#L15) | Unresolved invocation target |
| 165 | `NEXT-ISR-001` | [app/api/inference/route.ts:18](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/inference/route.ts#L18) | Unresolved invocation target |
| 166 | `NEXT-ISR-001` | [app/api/inference/route.ts:88](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/inference/route.ts#L88) | Unresolved invocation target |
| 167 | `NEXT-ISR-001` | [app/api/insurance/route.ts:28](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/insurance/route.ts#L28) | Unresolved invocation target |
| 168 | `NEXT-ISR-001` | [app/api/insurance/route.ts:97](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/insurance/route.ts#L97) | Unresolved invocation target |
| 169 | `NEXT-ISR-001` | [app/api/jury/route.ts:12](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/jury/route.ts#L12) | Unresolved invocation target |
| 170 | `NEXT-ISR-001` | [app/api/jury/route.ts:43](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/jury/route.ts#L43) | Unresolved invocation target |
| 171 | `NEXT-ISR-001` | [app/api/learn/route.ts:11](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/learn/route.ts#L11) | Unresolved invocation target |
| 172 | `NEXT-ISR-001` | [app/api/license/audit/route.ts:13](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/license/audit/route.ts#L13) | Unresolved invocation target |
| 173 | `NEXT-ISR-001` | [app/api/license/audit/route.ts:32](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/license/audit/route.ts#L32) | Unresolved invocation target |
| 174 | `NEXT-ISR-001` | [app/api/link/\[handle\]/route.ts:27](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/link/%5Bhandle%5D/route.ts#L27) | Unresolved invocation target |
| 175 | `NEXT-ISR-001` | [app/api/link/\[handle\]/route.ts:45](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/link/%5Bhandle%5D/route.ts#L45) | Unresolved invocation target |
| 176 | `NEXT-ISR-001` | [app/api/mandate/settle/route.ts:18](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/mandate/settle/route.ts#L18) | Unresolved invocation target |
| 177 | `NEXT-ISR-001` | [app/api/mandate/settle/route.ts:33](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/mandate/settle/route.ts#L33) | Unresolved invocation target |
| 178 | `NEXT-ISR-001` | [app/api/market/route.ts:17](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/market/route.ts#L17) | Unresolved invocation target |
| 179 | `NEXT-ISR-001` | [app/api/market/route.ts:64](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/market/route.ts#L64) | Unresolved invocation target |
| 180 | `NEXT-ISR-001` | [app/api/media/route.ts:17](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/media/route.ts#L17) | Unresolved invocation target |
| 181 | `NEXT-ISR-001` | [app/api/media/route.ts:59](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/media/route.ts#L59) | Unresolved invocation target |
| 182 | `NEXT-ISR-001` | [app/api/memo/route.ts:62](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/memo/route.ts#L62) | Unresolved invocation target |
| 183 | `NEXT-ISR-001` | [app/api/metrics/history/route.ts:10](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/metrics/history/route.ts#L10) | Unresolved invocation target |
| 184 | `NEXT-ISR-001` | [app/api/metrics/route.ts:11](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/metrics/route.ts#L11) | Additional callback invocations |
| 185 | `NEXT-ISR-001` | [app/api/offramp/route.ts:19](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/offramp/route.ts#L19) | Unresolved invocation target |
| 186 | `NEXT-ISR-001` | [app/api/offramp/route.ts:32](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/offramp/route.ts#L32) | Unresolved invocation target |
| 187 | `NEXT-ISR-001` | [app/api/onboard/wallet/route.ts:19](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/onboard/wallet/route.ts#L19) | Unresolved invocation target |
| 188 | `NEXT-ISR-001` | [app/api/openapi/route.ts:20](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/openapi/route.ts#L20) | Unresolved invocation target |
| 189 | `NEXT-ISR-001` | [app/api/opportunity/route.ts:17](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/opportunity/route.ts#L17) | Unresolved invocation target |
| 190 | `NEXT-ISR-001` | [app/api/passport/route.ts:17](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/passport/route.ts#L17) | Unresolved invocation target |
| 191 | `NEXT-ISR-001` | [app/api/payouts/route.ts:28](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/payouts/route.ts#L28) | Unsupported invocation path |
| 192 | `NEXT-ISR-001` | [app/api/payouts/route.ts:117](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/payouts/route.ts#L117) | Unresolved invocation target |
| 193 | `NEXT-ISR-001` | [app/api/pricing/route.ts:11](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/pricing/route.ts#L11) | Unresolved invocation target |
| 194 | `NEXT-ISR-001` | [app/api/procure/route.ts:16](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/procure/route.ts#L16) | Unresolved invocation target |
| 195 | `NEXT-ISR-001` | [app/api/proof/route.ts:16](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/proof/route.ts#L16) | Unresolved invocation target |
| 196 | `NEXT-ISR-001` | [app/api/qr/route.ts:8](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/qr/route.ts#L8) | Unresolved invocation target |
| 197 | `NEXT-ISR-001` | [app/api/reconcile/route.ts:29](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/reconcile/route.ts#L29) | Unsupported invocation expression |
| 198 | `NEXT-ISR-001` | [app/api/relay/route.ts:50](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/relay/route.ts#L50) | Unresolved invocation target |
| 199 | `NEXT-ISR-001` | [app/api/relay/route.ts:86](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/relay/route.ts#L86) | Unresolved invocation target |
| 200 | `NEXT-ISR-001` | [app/api/reputation/\[id\]/route.ts:21](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/reputation/%5Bid%5D/route.ts#L21) | Unresolved invocation target |
| 201 | `NEXT-ISR-001` | [app/api/run/route.ts:23](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/run/route.ts#L23) | Unsupported invocation expression |
| 202 | `NEXT-ISR-001` | [app/api/score/route.ts:17](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/score/route.ts#L17) | Unresolved invocation target |
| 203 | `NEXT-ISR-001` | [app/api/score/route.ts:60](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/score/route.ts#L60) | Unresolved invocation target |
| 204 | `NEXT-ISR-001` | [app/api/sellers/route.ts:11](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/sellers/route.ts#L11) | Unresolved invocation target |
| 205 | `NEXT-ISR-001` | [app/api/sellers/route.ts:22](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/sellers/route.ts#L22) | Unresolved invocation target |
| 206 | `NEXT-ISR-001` | [app/api/session/route.ts:19](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/session/route.ts#L19) | Unresolved invocation target |
| 207 | `NEXT-ISR-001` | [app/api/session/route.ts:29](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/session/route.ts#L29) | Unresolved invocation target |
| 208 | `NEXT-ISR-001` | [app/api/session/route.ts:54](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/session/route.ts#L54) | Unresolved invocation target |
| 209 | `NEXT-ISR-001` | [app/api/settle/batch/route.ts:21](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/settle/batch/route.ts#L21) | Unresolved invocation target |
| 210 | `NEXT-ISR-001` | [app/api/simulate/route.ts:11](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/simulate/route.ts#L11) | Unresolved invocation target |
| 211 | `NEXT-ISR-001` | [app/api/simulate/route.ts:26](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/simulate/route.ts#L26) | Unresolved invocation target |
| 212 | `NEXT-ISR-001` | [app/api/source/\[id\]/route.ts:10](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/source/%5Bid%5D/route.ts#L10) | Unresolved invocation target |
| 213 | `NEXT-ISR-001` | [app/api/sources/route.ts:7](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/sources/route.ts#L7) | Unresolved invocation target |
| 214 | `NEXT-ISR-001` | [app/api/statement/route.ts:16](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/statement/route.ts#L16) | Unresolved invocation target |
| 215 | `NEXT-ISR-001` | [app/api/stream/route.ts:30](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/stream/route.ts#L30) | Unresolved invocation target |
| 216 | `NEXT-ISR-001` | [app/api/stream/route.ts:44](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/stream/route.ts#L44) | Unsupported invocation path |
| 217 | `NEXT-ISR-001` | [app/api/stream/route.ts:157](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/stream/route.ts#L157) | Unresolved invocation target |
| 218 | `NEXT-ISR-001` | [app/api/toll/verify/route.ts:14](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/toll/verify/route.ts#L14) | Unresolved invocation target |
| 219 | `NEXT-ISR-001` | [app/api/toll/verify/route.ts:45](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/toll/verify/route.ts#L45) | Unresolved invocation target |
| 220 | `NEXT-ISR-001` | [app/api/trust/route.ts:15](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/trust/route.ts#L15) | Unresolved invocation target |
| 221 | `NEXT-ISR-001` | [app/api/verify/balance/route.ts:21](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/verify/balance/route.ts#L21) | Unresolved invocation target |
| 222 | `NEXT-ISR-001` | [app/api/verify/paid/route.ts:68](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/verify/paid/route.ts#L68) | Unresolved invocation target |
| 223 | `NEXT-ISR-001` | [app/api/verify/route.ts:20](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/verify/route.ts#L20) | Unresolved invocation target |
| 224 | `NEXT-ISR-001` | [app/api/verify/signer/route.ts:11](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/verify/signer/route.ts#L11) | Unsupported invocation path |
| 225 | `NEXT-ISR-001` | [app/api/warm/route.ts:10](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/warm/route.ts#L10) | Unresolved invocation target |
| 226 | `NEXT-ISR-001` | [app/api/webhooks/route.ts:10](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/webhooks/route.ts#L10) | Unresolved invocation target |
| 227 | `NEXT-ISR-001` | [app/api/webhooks/route.ts:20](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/webhooks/route.ts#L20) | Unresolved invocation target |
| 228 | `NEXT-ISR-001` | [app/api/webhooks/route.ts:53](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/api/webhooks/route.ts#L53) | Unresolved invocation target |
| 229 | `NEXT-RSC-001` | [app/l/\[handle\]/page.tsx:1](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/l/%5Bhandle%5D/page.tsx#L1) | Unresolved nested view calls |
| 230 | `NEXT-RSC-001` | [app/v/\[id\]/page.tsx:1](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/v/%5Bid%5D/page.tsx#L1) | Unsupported view flow |
| 231 | `NEXT-SCRIPT-001` | [app/v/\[id\]/page.tsx:1](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/app/v/%5Bid%5D/page.tsx#L1) | Unsupported view flow |
| 232 | `SUPABASE-002` | [lib/db.ts:16](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/lib/db.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 233 | `SUPABASE-003` | [lib/db.ts:16](https://github.com/Pratiikpy/merit/blob/df8f8a87590928325572f5e428df49db85c74ab5/lib/db.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.9 | 0 | 267 | 231 | 1,976 |
| `vitest` | 4.1.9 | 0 | 0 | 0 | 77 |
| `@supabase/supabase-js` | 2.108.2 | 0 | 2 | 2 | 0 |
| `react` | 19.2.7 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.7 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **269** | **233** | **2,053** |

<details>
<summary>Results by rule (33 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 882 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 81 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 882 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 8 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 2 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 1 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 113 | 0 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 113 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 4 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-REWRITE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L290-L313) | 0 | 2 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 172 | 2 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 113 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 82 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 1 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 72 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.9 (rules cover 5.x).
- **No matching code.** The rules for `react`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@circle-fin/developer-controlled-wallets`, `@circle-fin/x402-batching`, `@playwright/test`, `@tailwindcss/postcss`, `@types/node`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@x402/core`, `@x402/evm`, `axe-core`, `eslint`, `eslint-config-next`, `postcss`, `qrcode`, `tw-animate-css`, `typescript`, `undici`, `viem`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Pratiikpy/merit.git
cd merit
git checkout df8f8a87590928325572f5e428df49db85c74ab5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
