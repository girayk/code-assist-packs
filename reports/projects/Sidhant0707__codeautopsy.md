# Sidhant0707/codeautopsy

The scan reported no problems. 91 of the 1,599 checks stayed open.

| | |
|---|---|
| Project | [Sidhant0707/codeautopsy](https://github.com/Sidhant0707/codeautopsy), "&lt;div align="center"> &lt;img src="./public/codeautopsy-logo1.png" alt="CodeAutopsy Logo" width="80" height="80" /> &lt;h1>CodeAutopsy&lt;/h1> &lt;p>&lt;b>An AI-powered diagnostic engine that revers" |
| Commit | [`3cfbc8d`](https://github.com/Sidhant0707/codeautopsy/tree/3cfbc8d5b56c6e2b3554599774028ef62085ba4e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 227 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,599 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 545 | The code follows the rule |
| Open | 91 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 963 | The rule does not concern this place or the installed version |
| **Total** | **1,599** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Sidhant0707__codeautopsy.csv](Sidhant0707__codeautopsy.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The call cannot be followed | 24 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| An export or result cannot be read | 23 | Another function builds it. |
| A value cannot be read with certainty | 21 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The code may not run | 16 | It depends on a condition that the source does not settle. |
| The rendered output cannot be read | 6 | It comes from other components or from a condition. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **91** | |

<details>
<summary>All 91 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [components/ArchitectureMap.tsx:1571](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/ArchitectureMap.tsx#L1571) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [components/BadgeEmbed.tsx:10](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/BadgeEmbed.tsx#L10) | Conditional module reachability |
| 3 | `NEXT-ACTION-001` | [components/DirectoryTreeVisualizer.tsx:146](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/DirectoryTreeVisualizer.tsx#L146) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [components/RepoChat.tsx:182](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/RepoChat.tsx#L182) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [components/RiskDashboard.tsx:49](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/RiskDashboard.tsx#L49) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [components/TreemapVisualizer.tsx:262](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/TreemapVisualizer.tsx#L262) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [components/analyze/OverviewTab.tsx:27](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/analyze/OverviewTab.tsx#L27) | Conditional module reachability |
| 8 | `NEXT-ACTION-001` | [components/live/CallScene3D.tsx:467](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/live/CallScene3D.tsx#L467) | Conditional module reachability |
| 9 | `NEXT-CACHE-001` | [components/ArchitectureMap.tsx:1571](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/ArchitectureMap.tsx#L1571) | Conditional module reachability |
| 10 | `NEXT-CACHE-001` | [components/BadgeEmbed.tsx:10](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/BadgeEmbed.tsx#L10) | Conditional module reachability |
| 11 | `NEXT-CACHE-001` | [components/DirectoryTreeVisualizer.tsx:146](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/DirectoryTreeVisualizer.tsx#L146) | Conditional module reachability |
| 12 | `NEXT-CACHE-001` | [components/RepoChat.tsx:182](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/RepoChat.tsx#L182) | Conditional module reachability |
| 13 | `NEXT-CACHE-001` | [components/RiskDashboard.tsx:49](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/RiskDashboard.tsx#L49) | Conditional module reachability |
| 14 | `NEXT-CACHE-001` | [components/TreemapVisualizer.tsx:262](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/TreemapVisualizer.tsx#L262) | Conditional module reachability |
| 15 | `NEXT-CACHE-001` | [components/analyze/OverviewTab.tsx:27](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/analyze/OverviewTab.tsx#L27) | Conditional module reachability |
| 16 | `NEXT-CACHE-001` | [components/live/CallScene3D.tsx:467](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/live/CallScene3D.tsx#L467) | Conditional module reachability |
| 17 | `NEXT-FETCH-001` | [app/dashboard/page.tsx:1](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/layout.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-FETCH-001` | [app/view/\[...slug\]/page.tsx:1](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/view/%5B...slug%5D/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-HANDLER-001` | [app/api/action-sync/route.ts:10](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/action-sync/route.ts#L10) | Unresolved result flow for POST |
| 21 | `NEXT-HANDLER-001` | [app/api/ai/route.ts:10](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/ai/route.ts#L10) | Unresolved result flow for POST |
| 22 | `NEXT-HANDLER-001` | [app/api/analyze-pr/route.ts:19](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/analyze-pr/route.ts#L19) | Unresolved result flow for POST |
| 23 | `NEXT-HANDLER-001` | [app/api/analyze/route.ts:65](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/analyze/route.ts#L65) | Unresolved result flow for POST |
| 24 | `NEXT-HANDLER-001` | [app/api/badge/route.ts:13](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/badge/route.ts#L13) | Unresolved result flow for GET |
| 25 | `NEXT-HANDLER-001` | [app/api/chat/route.ts:62](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/chat/route.ts#L62) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [app/api/checkout/route.ts:179](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/checkout/route.ts#L179) | Unresolved result flow for POST |
| 27 | `NEXT-HANDLER-001` | [app/api/debug/analyze/route.ts:48](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/debug/analyze/route.ts#L48) | Unresolved result flow for POST |
| 28 | `NEXT-HANDLER-001` | [app/api/generate-test/route.ts:8](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/generate-test/route.ts#L8) | Unresolved result flow for POST |
| 29 | `NEXT-HANDLER-001` | [app/api/github-action/route.ts:3](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/github-action/route.ts#L3) | Unresolved result flow for POST |
| 30 | `NEXT-HANDLER-001` | [app/api/keys/route.ts:20](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/keys/route.ts#L20) | Unresolved result flow for GET |
| 31 | `NEXT-HANDLER-001` | [app/api/keys/route.ts:44](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/keys/route.ts#L44) | Unresolved result flow for POST |
| 32 | `NEXT-HANDLER-001` | [app/api/limits/route.ts:14](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/limits/route.ts#L14) | Unresolved result flow for GET |
| 33 | `NEXT-HANDLER-001` | [app/api/live/\[sandboxId\]/route.ts:45](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/live/%5BsandboxId%5D/route.ts#L45) | Unresolved result flow for PATCH |
| 34 | `NEXT-HANDLER-001` | [app/api/live/\[sandboxId\]/route.ts:66](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/live/%5BsandboxId%5D/route.ts#L66) | Unresolved result flow for DELETE |
| 35 | `NEXT-HANDLER-001` | [app/api/live/start/route.ts:55](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/live/start/route.ts#L55) | Unresolved result flow for GET |
| 36 | `NEXT-HANDLER-001` | [app/api/live/start/route.ts:86](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/live/start/route.ts#L86) | Unresolved result flow for POST |
| 37 | `NEXT-HANDLER-001` | [app/api/pr-impact/route.ts:5](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/pr-impact/route.ts#L5) | Unresolved result flow for POST |
| 38 | `NEXT-HANDLER-001` | [app/api/v1/analyze/route.ts:42](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/v1/analyze/route.ts#L42) | Unresolved result flow for POST |
| 39 | `NEXT-HANDLER-001` | [app/api/webhooks/github/route.ts:15](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/webhooks/github/route.ts#L15) | Unresolved result flow for POST |
| 40 | `NEXT-HANDLER-001` | [app/api/webhooks/lemonsqueezy/route.ts:11](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/webhooks/lemonsqueezy/route.ts#L11) | Unresolved result flow for POST |
| 41 | `NEXT-HANDLER-001` | [app/api/webhooks/razorpay/route.ts:111](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/webhooks/razorpay/route.ts#L111) | Unresolved result flow for POST |
| 42 | `NEXT-HANDLER-001` | [app/auth/callback/route.ts:5](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/auth/callback/route.ts#L5) | Unresolved result flow for GET |
| 43 | `NEXT-IMAGE-001` | [components/Header.tsx:245](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/Header.tsx#L245) | Cannot verify next/image#default width, height |
| 44 | `NEXT-IMAGE-001` | [components/Header.tsx:282](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/Header.tsx#L282) | Cannot verify next/image#default width, height |
| 45 | `NEXT-IMAGE-001` | [components/Header.tsx:478](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/Header.tsx#L478) | Cannot verify next/image#default width, height |
| 46 | `NEXT-IMAGE-001` | [components/analyze/PrImpactTab.tsx:474](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/analyze/PrImpactTab.tsx#L474) | Cannot verify next/image#default width, height |
| 47 | `NEXT-ISR-001` | [app/api/action-sync/route.ts:10](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/action-sync/route.ts#L10) | Unsupported invocation path |
| 48 | `NEXT-ISR-001` | [app/api/ai/route.ts:10](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/ai/route.ts#L10) | Unsupported invocation path |
| 49 | `NEXT-ISR-001` | [app/api/analyze-pr/route.ts:19](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/analyze-pr/route.ts#L19) | Unsupported invocation path |
| 50 | `NEXT-ISR-001` | [app/api/analyze/route.ts:65](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/analyze/route.ts#L65) | Unsupported invocation path |
| 51 | `NEXT-ISR-001` | [app/api/badge/route.ts:13](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/badge/route.ts#L13) | Unsupported invocation path |
| 52 | `NEXT-ISR-001` | [app/api/chat/route.ts:62](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/chat/route.ts#L62) | Unresolved invocation target |
| 53 | `NEXT-ISR-001` | [app/api/checkout/route.ts:179](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/checkout/route.ts#L179) | Unsupported invocation path |
| 54 | `NEXT-ISR-001` | [app/api/debug/analyze/route.ts:48](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/debug/analyze/route.ts#L48) | Unsupported invocation path |
| 55 | `NEXT-ISR-001` | [app/api/generate-test/route.ts:8](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/generate-test/route.ts#L8) | Unsupported invocation path |
| 56 | `NEXT-ISR-001` | [app/api/github-action/route.ts:3](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/github-action/route.ts#L3) | Unsupported invocation path |
| 57 | `NEXT-ISR-001` | [app/api/keys/route.ts:20](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/keys/route.ts#L20) | Unresolved invocation target |
| 58 | `NEXT-ISR-001` | [app/api/keys/route.ts:44](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/keys/route.ts#L44) | Unresolved invocation target |
| 59 | `NEXT-ISR-001` | [app/api/limits/route.ts:14](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/limits/route.ts#L14) | Unsupported invocation path |
| 60 | `NEXT-ISR-001` | [app/api/live/\[sandboxId\]/route.ts:45](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/live/%5BsandboxId%5D/route.ts#L45) | Unresolved invocation target |
| 61 | `NEXT-ISR-001` | [app/api/live/\[sandboxId\]/route.ts:66](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/live/%5BsandboxId%5D/route.ts#L66) | Unresolved invocation target |
| 62 | `NEXT-ISR-001` | [app/api/live/start/route.ts:55](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/live/start/route.ts#L55) | Unresolved invocation target |
| 63 | `NEXT-ISR-001` | [app/api/live/start/route.ts:86](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/live/start/route.ts#L86) | Unresolved invocation target |
| 64 | `NEXT-ISR-001` | [app/api/pr-impact/route.ts:5](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/pr-impact/route.ts#L5) | Unsupported invocation path |
| 65 | `NEXT-ISR-001` | [app/api/v1/analyze/route.ts:42](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/v1/analyze/route.ts#L42) | Unresolved invocation target |
| 66 | `NEXT-ISR-001` | [app/api/webhooks/github/route.ts:15](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/webhooks/github/route.ts#L15) | Unresolved invocation target |
| 67 | `NEXT-ISR-001` | [app/api/webhooks/lemonsqueezy/route.ts:11](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/webhooks/lemonsqueezy/route.ts#L11) | Unresolved invocation target |
| 68 | `NEXT-ISR-001` | [app/api/webhooks/razorpay/route.ts:111](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/webhooks/razorpay/route.ts#L111) | Unresolved invocation target |
| 69 | `NEXT-ISR-001` | [app/auth/callback/route.ts:5](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/auth/callback/route.ts#L5) | Unresolved invocation target |
| 70 | `NEXT-LINK-001` | [app/pricing/page.tsx:328](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/pricing/page.tsx#L328) | Cannot verify next/link#default href, as |
| 71 | `NEXT-LINK-001` | [app/profile/page.tsx:319](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/profile/page.tsx#L319) | Cannot verify next/link#default href, as |
| 72 | `NEXT-LINK-001` | [components/Header.tsx:184](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/Header.tsx#L184) | Cannot verify next/link#default href, as |
| 73 | `NEXT-LINK-001` | [components/Header.tsx:446](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/Header.tsx#L446) | Cannot verify next/link#default href, as |
| 74 | `NEXT-LINK-001` | [components/landing/PricingSection.tsx:109](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/landing/PricingSection.tsx#L109) | Cannot verify next/link#default href, as |
| 75 | `NEXT-RSC-001` | [app/dashboard/page.tsx:1](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 76 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/layout.tsx#L1) | Unresolved nested view calls |
| 77 | `NEXT-RSC-001` | [app/view/\[...slug\]/page.tsx:1](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/view/%5B...slug%5D/page.tsx#L1) | Unresolved nested view calls |
| 78 | `NEXT-RUNTIME-001` | [app/api/badge/route.ts:13](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/badge/route.ts#L13) | Unsupported invocation path |
| 79 | `REACT-DOM-003` | [components/InfoTooltip.tsx:170](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/components/InfoTooltip.tsx#L170) | A condition decides whether react-dom#createPortal runs |
| 80 | `SUPABASE-002` | [app/api/action-sync/route.ts:5](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/action-sync/route.ts#L5) | Unresolved argument of @supabase/supabase-js#createClient |
| 81 | `SUPABASE-002` | [app/api/badge/route.ts:8](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/badge/route.ts#L8) | Unresolved argument of @supabase/supabase-js#createClient |
| 82 | `SUPABASE-002` | [app/api/webhooks/lemonsqueezy/route.ts:13](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/webhooks/lemonsqueezy/route.ts#L13) | Unresolved argument of @supabase/supabase-js#createClient |
| 83 | `SUPABASE-002` | [app/api/webhooks/razorpay/route.ts:20](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/webhooks/razorpay/route.ts#L20) | Unresolved argument of @supabase/supabase-js#createClient |
| 84 | `SUPABASE-002` | [lib/api-keys.ts:22](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/lib/api-keys.ts#L22) | Unresolved argument of @supabase/supabase-js#createClient |
| 85 | `SUPABASE-002` | [lib/supabase.ts:6](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/lib/supabase.ts#L6) | Unresolved argument of @supabase/supabase-js#createClient |
| 86 | `SUPABASE-003` | [app/api/action-sync/route.ts:5](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/action-sync/route.ts#L5) | Unresolved argument of @supabase/supabase-js#createClient |
| 87 | `SUPABASE-003` | [app/api/badge/route.ts:8](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/badge/route.ts#L8) | Unresolved argument of @supabase/supabase-js#createClient |
| 88 | `SUPABASE-003` | [app/api/webhooks/lemonsqueezy/route.ts:13](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/webhooks/lemonsqueezy/route.ts#L13) | Unresolved argument of @supabase/supabase-js#createClient |
| 89 | `SUPABASE-003` | [app/api/webhooks/razorpay/route.ts:20](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/app/api/webhooks/razorpay/route.ts#L20) | Unresolved argument of @supabase/supabase-js#createClient |
| 90 | `SUPABASE-003` | [lib/api-keys.ts:22](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/lib/api-keys.ts#L22) | Unresolved argument of @supabase/supabase-js#createClient |
| 91 | `SUPABASE-003` | [lib/supabase.ts:6](https://github.com/Sidhant0707/codeautopsy/blob/3cfbc8d5b56c6e2b3554599774028ef62085ba4e/lib/supabase.ts#L6) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.2 | 0 | 222 | 78 | 961 |
| `react` | 19.2.4 | 0 | 245 | 0 | 0 |
| `zod` | 4.4.3 | 0 | 72 | 0 | 0 |
| `@supabase/supabase-js` | 2.105.1 | 0 | 6 | 12 | 0 |
| `openai` | 6.40.0 | 0 | 0 | 0 | 2 |
| `react-dom` | 19.2.4 | 0 | 0 | 1 | 0 |
| `ai` | 6.0.191 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **545** | **91** | **963** |

<details>
<summary>Results by rule (42 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 2 | 8 | 412 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 39 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 8 | 414 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 30 | 0 | 10 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 3 | 15 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 18 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 23 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 4 | 6 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 23 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 41 | 5 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 20 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 68 | 3 | 15 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 1 | 22 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 40 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 19 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 1 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 10 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 47 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 50 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 136 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 6 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 6 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 6 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 14 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 13 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 42 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ai` 6.0.191 (rules cover 7.x), `openai` 6.40.0 (rules cover 7.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@vitejs/plugin-react`, `express`, `react`, `react-dom`, `vite`, so their rules did not run.
- **No rule pack.** 59 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`0xtrace`, `@ai-sdk/openai`, `@babel/generator`, `@babel/parser`, `@babel/traverse`, `@babel/types`, `@google/generative-ai`, `@icons-pack/react-simple-icons`, `@lemonsqueezy/lemonsqueezy.js`, `@react-three/drei`, `@react-three/fiber`, `@supabase/ssr`, `@tailwindcss/postcss`, `@types/d3-force`, `@types/d3-hierarchy`, `@types/dagre`, `@types/jest`, `@types/jszip`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/strip-comments`, `@types/three`, `@upstash/ratelimit`, `@upstash/redis`, `@vercel/analytics`, `@xyflow/react`, `chalk`, `commander`, `concurrently`, `d3-force`, `d3-hierarchy`, `dagre`, `e2b`, `esbuild`, `eslint`, `eslint-config-next`, `framer-motion`, `groq-sdk`, `husky`, `jszip`, `lint-staged`, `lucide-react`, `mermaid`, `next-sitemap`, `ora`, `prettier`, `puppeteer`, `razorpay`, `react-icons`, `react-markdown`, `react-zoom-pan-pinch`, `reactflow`, `remark-gfm`, `strip-comments`, `swr`, `three`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Sidhant0707/codeautopsy.git
cd codeautopsy
git checkout 3cfbc8d5b56c6e2b3554599774028ef62085ba4e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
