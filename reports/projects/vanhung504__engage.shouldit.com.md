# vanhung504/engage.shouldit.com

The scan reported no problems. 78 of the 774 checks stayed open.

| | |
|---|---|
| Project | [vanhung504/engage.shouldit.com](https://github.com/vanhung504/engage.shouldit.com) |
| Commit | [`b5af67b`](https://github.com/vanhung504/engage.shouldit.com/tree/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 74 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 774 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 321 | The code follows the rule |
| Open | 78 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 375 | The rule does not concern this place or the installed version |
| **Total** | **774** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [vanhung504__engage.shouldit.com.csv](vanhung504__engage.shouldit.com.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 33 | Another function builds it. |
| The call cannot be followed | 33 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 6 | It comes from other components or from a condition. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **78** | |

<details>
<summary>All 78 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-014` | [src/app/api/admin/opt-in-configs/\[placementId\]/route.ts:41](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/opt-in-configs/%5BplacementId%5D/route.ts#L41) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 2 | `DRIZZLE-014` | [src/app/api/subscribe/route.ts:84](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/subscribe/route.ts#L84) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 3 | `DRIZZLE-014` | [src/lib/graduation.ts:24](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/lib/graduation.ts#L24) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 4 | `NEXT-FETCH-001` | [src/app/admin/layout.tsx:1](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/admin/layout.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [src/app/admin/page.tsx:1](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/admin/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [src/app/admin/products/page.tsx:1](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/admin/products/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-HANDLER-001` | [src/app/api/admin/alert-templates/\[id\]/route.ts:6](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/alert-templates/%5Bid%5D/route.ts#L6) | Unresolved result flow for PUT |
| 8 | `NEXT-HANDLER-001` | [src/app/api/admin/alert-templates/\[id\]/route.ts:30](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/alert-templates/%5Bid%5D/route.ts#L30) | Unresolved result flow for DELETE |
| 9 | `NEXT-HANDLER-001` | [src/app/api/admin/alert-templates/route.ts:7](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/alert-templates/route.ts#L7) | Unresolved result flow for GET |
| 10 | `NEXT-HANDLER-001` | [src/app/api/admin/alert-templates/route.ts:21](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/alert-templates/route.ts#L21) | Unresolved result flow for POST |
| 11 | `NEXT-HANDLER-001` | [src/app/api/admin/categories/\[id\]/placements/route.ts:12](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/categories/%5Bid%5D/placements/route.ts#L12) | Unresolved result flow for GET |
| 12 | `NEXT-HANDLER-001` | [src/app/api/admin/categories/\[id\]/route.ts:6](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/categories/%5Bid%5D/route.ts#L6) | Unresolved result flow for PATCH |
| 13 | `NEXT-HANDLER-001` | [src/app/api/admin/categories/route.ts:8](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/categories/route.ts#L8) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [src/app/api/admin/categories/route.ts:27](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/categories/route.ts#L27) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [src/app/api/admin/login/route.ts:4](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/login/route.ts#L4) | Unresolved result flow for POST |
| 16 | `NEXT-HANDLER-001` | [src/app/api/admin/logout/route.ts:4](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/logout/route.ts#L4) | Unresolved result flow for POST |
| 17 | `NEXT-HANDLER-001` | [src/app/api/admin/opt-in-configs/\[placementId\]/route.ts:6](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/opt-in-configs/%5BplacementId%5D/route.ts#L6) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [src/app/api/admin/opt-in-configs/\[placementId\]/route.ts:20](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/opt-in-configs/%5BplacementId%5D/route.ts#L20) | Unresolved result flow for PUT |
| 19 | `NEXT-HANDLER-001` | [src/app/api/admin/placements/\[id\]/route.ts:6](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/placements/%5Bid%5D/route.ts#L6) | Unresolved result flow for GET |
| 20 | `NEXT-HANDLER-001` | [src/app/api/admin/placements/\[id\]/route.ts:21](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/placements/%5Bid%5D/route.ts#L21) | Unresolved result flow for PATCH |
| 21 | `NEXT-HANDLER-001` | [src/app/api/admin/placements/\[id\]/route.ts:37](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/placements/%5Bid%5D/route.ts#L37) | Unresolved result flow for DELETE |
| 22 | `NEXT-HANDLER-001` | [src/app/api/admin/placements/reorder/route.ts:6](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/placements/reorder/route.ts#L6) | Unresolved result flow for PATCH |
| 23 | `NEXT-HANDLER-001` | [src/app/api/admin/placements/route.ts:5](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/placements/route.ts#L5) | Unresolved result flow for POST |
| 24 | `NEXT-HANDLER-001` | [src/app/api/admin/products/\[id\]/route.ts:6](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/products/%5Bid%5D/route.ts#L6) | Unresolved result flow for PUT |
| 25 | `NEXT-HANDLER-001` | [src/app/api/admin/products/\[id\]/route.ts:21](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/products/%5Bid%5D/route.ts#L21) | Unresolved result flow for DELETE |
| 26 | `NEXT-HANDLER-001` | [src/app/api/admin/products/route.ts:7](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/products/route.ts#L7) | Unresolved result flow for GET |
| 27 | `NEXT-HANDLER-001` | [src/app/api/admin/products/route.ts:20](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/products/route.ts#L20) | Unresolved result flow for POST |
| 28 | `NEXT-HANDLER-001` | [src/app/api/admin/sequence-steps/\[id\]/route.ts:6](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/sequence-steps/%5Bid%5D/route.ts#L6) | Unresolved result flow for PATCH |
| 29 | `NEXT-HANDLER-001` | [src/app/api/admin/sequence-steps/\[id\]/route.ts:29](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/sequence-steps/%5Bid%5D/route.ts#L29) | Unresolved result flow for DELETE |
| 30 | `NEXT-HANDLER-001` | [src/app/api/admin/sequences/\[sequenceId\]/reorder/route.ts:6](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/sequences/%5BsequenceId%5D/reorder/route.ts#L6) | Unresolved result flow for PATCH |
| 31 | `NEXT-HANDLER-001` | [src/app/api/admin/sequences/\[sequenceId\]/steps/route.ts:6](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/sequences/%5BsequenceId%5D/steps/route.ts#L6) | Unresolved result flow for GET |
| 32 | `NEXT-HANDLER-001` | [src/app/api/admin/sequences/\[sequenceId\]/steps/route.ts:20](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/sequences/%5BsequenceId%5D/steps/route.ts#L20) | Unresolved result flow for POST |
| 33 | `NEXT-HANDLER-001` | [src/app/api/cron-jobs/price-check/route.ts:27](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/cron-jobs/price-check/route.ts#L27) | Unresolved result flow for POST |
| 34 | `NEXT-HANDLER-001` | [src/app/api/cron-jobs/send-sequences/route.ts:10](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/cron-jobs/send-sequences/route.ts#L10) | Unresolved result flow for POST |
| 35 | `NEXT-HANDLER-001` | [src/app/api/product-meta/route.ts:19](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/product-meta/route.ts#L19) | Unresolved result flow for GET |
| 36 | `NEXT-HANDLER-001` | [src/app/api/subscribe/route.ts:25](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/subscribe/route.ts#L25) | Unresolved result flow for POST |
| 37 | `NEXT-HANDLER-001` | [src/app/api/webhooks/resend/route.ts:22](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/webhooks/resend/route.ts#L22) | Unresolved result flow for POST |
| 38 | `NEXT-HANDLER-001` | [src/app/api/widget-config/route.ts:11](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/widget-config/route.ts#L11) | Unresolved result for GET |
| 39 | `NEXT-HANDLER-001` | [src/app/api/widget-meta/route.ts:61](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/widget-meta/route.ts#L61) | Unresolved result flow for GET |
| 40 | `NEXT-ISR-001` | [src/app/api/admin/alert-templates/\[id\]/route.ts:6](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/alert-templates/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 41 | `NEXT-ISR-001` | [src/app/api/admin/alert-templates/\[id\]/route.ts:30](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/alert-templates/%5Bid%5D/route.ts#L30) | Unresolved invocation target |
| 42 | `NEXT-ISR-001` | [src/app/api/admin/alert-templates/route.ts:7](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/alert-templates/route.ts#L7) | Unresolved invocation target |
| 43 | `NEXT-ISR-001` | [src/app/api/admin/alert-templates/route.ts:21](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/alert-templates/route.ts#L21) | Unresolved invocation target |
| 44 | `NEXT-ISR-001` | [src/app/api/admin/categories/\[id\]/placements/route.ts:12](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/categories/%5Bid%5D/placements/route.ts#L12) | Unresolved invocation target |
| 45 | `NEXT-ISR-001` | [src/app/api/admin/categories/\[id\]/route.ts:6](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/categories/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 46 | `NEXT-ISR-001` | [src/app/api/admin/categories/route.ts:8](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/categories/route.ts#L8) | Unresolved invocation target |
| 47 | `NEXT-ISR-001` | [src/app/api/admin/categories/route.ts:27](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/categories/route.ts#L27) | Unresolved invocation target |
| 48 | `NEXT-ISR-001` | [src/app/api/admin/login/route.ts:4](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/login/route.ts#L4) | Unresolved invocation target |
| 49 | `NEXT-ISR-001` | [src/app/api/admin/logout/route.ts:4](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/logout/route.ts#L4) | Unresolved invocation target |
| 50 | `NEXT-ISR-001` | [src/app/api/admin/opt-in-configs/\[placementId\]/route.ts:6](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/opt-in-configs/%5BplacementId%5D/route.ts#L6) | Unresolved invocation target |
| 51 | `NEXT-ISR-001` | [src/app/api/admin/opt-in-configs/\[placementId\]/route.ts:20](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/opt-in-configs/%5BplacementId%5D/route.ts#L20) | Unresolved invocation target |
| 52 | `NEXT-ISR-001` | [src/app/api/admin/placements/\[id\]/route.ts:6](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/placements/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 53 | `NEXT-ISR-001` | [src/app/api/admin/placements/\[id\]/route.ts:21](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/placements/%5Bid%5D/route.ts#L21) | Unresolved invocation target |
| 54 | `NEXT-ISR-001` | [src/app/api/admin/placements/\[id\]/route.ts:37](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/placements/%5Bid%5D/route.ts#L37) | Unresolved invocation target |
| 55 | `NEXT-ISR-001` | [src/app/api/admin/placements/reorder/route.ts:6](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/placements/reorder/route.ts#L6) | Unresolved invocation target |
| 56 | `NEXT-ISR-001` | [src/app/api/admin/placements/route.ts:5](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/placements/route.ts#L5) | Unresolved invocation target |
| 57 | `NEXT-ISR-001` | [src/app/api/admin/products/\[id\]/route.ts:6](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/products/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 58 | `NEXT-ISR-001` | [src/app/api/admin/products/\[id\]/route.ts:21](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/products/%5Bid%5D/route.ts#L21) | Unresolved invocation target |
| 59 | `NEXT-ISR-001` | [src/app/api/admin/products/route.ts:7](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/products/route.ts#L7) | Unresolved invocation target |
| 60 | `NEXT-ISR-001` | [src/app/api/admin/products/route.ts:20](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/products/route.ts#L20) | Unresolved invocation target |
| 61 | `NEXT-ISR-001` | [src/app/api/admin/sequence-steps/\[id\]/route.ts:6](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/sequence-steps/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 62 | `NEXT-ISR-001` | [src/app/api/admin/sequence-steps/\[id\]/route.ts:29](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/sequence-steps/%5Bid%5D/route.ts#L29) | Unresolved invocation target |
| 63 | `NEXT-ISR-001` | [src/app/api/admin/sequences/\[sequenceId\]/reorder/route.ts:6](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/sequences/%5BsequenceId%5D/reorder/route.ts#L6) | Unresolved invocation target |
| 64 | `NEXT-ISR-001` | [src/app/api/admin/sequences/\[sequenceId\]/steps/route.ts:6](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/sequences/%5BsequenceId%5D/steps/route.ts#L6) | Unresolved invocation target |
| 65 | `NEXT-ISR-001` | [src/app/api/admin/sequences/\[sequenceId\]/steps/route.ts:20](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/admin/sequences/%5BsequenceId%5D/steps/route.ts#L20) | Unresolved invocation target |
| 66 | `NEXT-ISR-001` | [src/app/api/cron-jobs/price-check/route.ts:27](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/cron-jobs/price-check/route.ts#L27) | Unresolved invocation target |
| 67 | `NEXT-ISR-001` | [src/app/api/cron-jobs/send-sequences/route.ts:10](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/cron-jobs/send-sequences/route.ts#L10) | Unresolved invocation target |
| 68 | `NEXT-ISR-001` | [src/app/api/product-meta/route.ts:19](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/product-meta/route.ts#L19) | Unresolved invocation target |
| 69 | `NEXT-ISR-001` | [src/app/api/subscribe/route.ts:25](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/subscribe/route.ts#L25) | Unresolved invocation target |
| 70 | `NEXT-ISR-001` | [src/app/api/webhooks/resend/route.ts:22](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/webhooks/resend/route.ts#L22) | Unresolved invocation target |
| 71 | `NEXT-ISR-001` | [src/app/api/widget-config/route.ts:10](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/widget-config/route.ts#L10) | Unresolved invocation target |
| 72 | `NEXT-ISR-001` | [src/app/api/widget-meta/route.ts:61](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/api/widget-meta/route.ts#L61) | Unresolved invocation target |
| 73 | `NEXT-RSC-001` | [src/app/admin/layout.tsx:1](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/admin/layout.tsx#L1) | Unresolved nested view calls |
| 74 | `NEXT-RSC-001` | [src/app/admin/page.tsx:1](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/admin/page.tsx#L1) | Unresolved nested view calls |
| 75 | `NEXT-RSC-001` | [src/app/admin/products/page.tsx:1](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/app/admin/products/page.tsx#L1) | Unresolved nested view calls |
| 76 | `RESEND-004` | [src/lib/resend.ts:3](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/lib/resend.ts#L3) | Unresolved argument of resend#Resend |
| 77 | `RESEND-006` | [src/lib/resend.ts:23](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/lib/resend.ts#L23) | Cannot verify resend#Resend payload, webhookSecret, headers, headers.id, headers.timestamp, headers.signature |
| 78 | `RESEND-010` | [src/lib/resend.ts:6](https://github.com/vanhung504/engage.shouldit.com/blob/b5af67b0f8efcb3311f3cb0d75009c81ea7d564f/src/lib/resend.ts#L6) | Cannot verify resend#Resend segments, topics |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.6 | 0 | 89 | 72 | 375 |
| `drizzle-orm` | 0.45.2 | 0 | 200 | 3 | 0 |
| `react` | 19.2.4 | 0 | 28 | 0 | 0 |
| `resend` | 6.12.3 | 0 | 4 | 3 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.0 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.6 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **321** | **78** | **375** |

<details>
<summary>Results by rule (38 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 12 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 152 | 0 | 0 |
| [`DRIZZLE-014`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 10 | 3 | 0 |
| [`DRIZZLE-015`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 23 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 143 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 26 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 143 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 10 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 3 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 3 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 4 | 33 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 4 | 33 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 5 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 43 | 3 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 37 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 28 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 4 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 14 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 2 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 2 | 0 | 0 |
| [`RESEND-006`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/webhooks/webhooks.ts#L130-L137) | 0 | 0 | 1 | 0 |
| [`RESEND-010`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.ts#L61-L92) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.6 (rules cover 5.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@paralleldrive/cuid2`, `@react-email/components`, `@react-email/render`, `@tailwindcss/postcss`, `@types/node`, `@types/prismjs`, `@types/react`, `@types/react-dom`, `drizzle-kit`, `esbuild`, `eslint`, `eslint-config-next`, `postgres`, `prismjs`, `react-email`, `react-simple-code-editor`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/vanhung504/engage.shouldit.com.git
cd engage.shouldit.com
git checkout b5af67b0f8efcb3311f3cb0d75009c81ea7d564f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
