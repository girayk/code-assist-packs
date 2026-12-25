# chriscasper/startica

The scan reported no problems. 58 of the 3,217 checks stayed open.

| | |
|---|---|
| Project | [chriscasper/startica](https://github.com/chriscasper/startica), "Startica monorepo — get your business organized and online" |
| Commit | [`8c59ede`](https://github.com/chriscasper/startica/tree/8c59ede021da6ae2f8b52323eea54fda159874d4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 495 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,217 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,703 | The code follows the rule |
| Open | 58 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,456 | The rule does not concern this place or the installed version |
| **Total** | **3,217** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [chriscasper__startica.csv.gz](chriscasper__startica.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 17 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 16 | Another function builds it. |
| The call cannot be followed | 16 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| A configuration value cannot be read | 4 | For example, a function builds the configuration. |
| **Total** | **58** | |

<details>
<summary>All 58 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ANTHROPIC-001` | [packages/core/src/ai/anthropic.ts:15](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/packages/core/src/ai/anthropic.ts#L15) | A condition decides whether @anthropic-ai/sdk#default runs |
| 2 | `ANTHROPIC-002` | [packages/core/src/ai/anthropic.ts:15](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/packages/core/src/ai/anthropic.ts#L15) | A condition decides whether @anthropic-ai/sdk#default runs |
| 3 | `NEXT-CONFIG-002` | [apps/desktop-web/next.config.ts:39](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/next.config.ts#L39) | Unresolved configuration field distDir |
| 4 | `NEXT-EXPORT-001` | [apps/desktop-web/next.config.ts:1](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/next.config.ts#L1) | Unresolved configuration combination |
| 5 | `NEXT-HANDLER-001` | [apps/desktop-web/src/app/(app)/accessibility/export/route.ts:6](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/accessibility/export/route.ts#L6) | Unresolved result flow for GET |
| 6 | `NEXT-HANDLER-001` | [apps/desktop-web/src/app/(app)/accessibility/pages/\[id\]/screenshot/route.ts:7](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/accessibility/pages/%5Bid%5D/screenshot/route.ts#L7) | Unresolved result flow for GET |
| 7 | `NEXT-HANDLER-001` | [apps/desktop-web/src/app/(app)/accessibility/report/acr/print/route.ts:6](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/accessibility/report/acr/print/route.ts#L6) | Unresolved result flow for GET |
| 8 | `NEXT-HANDLER-001` | [apps/desktop-web/src/app/(app)/accessibility/report/acr/route.ts:7](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/accessibility/report/acr/route.ts#L7) | Unresolved result flow for GET |
| 9 | `NEXT-HANDLER-001` | [apps/desktop-web/src/app/(app)/accessibility/report/print/route.ts:6](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/accessibility/report/print/route.ts#L6) | Unresolved result flow for GET |
| 10 | `NEXT-HANDLER-001` | [apps/desktop-web/src/app/(app)/accessibility/report/statement/route.ts:7](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/accessibility/report/statement/route.ts#L7) | Unresolved result flow for GET |
| 11 | `NEXT-HANDLER-001` | [apps/desktop-web/src/app/(app)/ads/\[id\]/export/\[kind\]/route.ts:7](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/ads/%5Bid%5D/export/%5Bkind%5D/route.ts#L7) | Unresolved result flow for GET |
| 12 | `NEXT-HANDLER-001` | [apps/desktop-web/src/app/(app)/ads/creatives/\[cid\]/\[file\]/route.ts:5](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/ads/creatives/%5Bcid%5D/%5Bfile%5D/route.ts#L5) | Unresolved result flow for GET |
| 13 | `NEXT-HANDLER-001` | [apps/desktop-web/src/app/(app)/ads/logo/\[id\]/route.ts:5](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/ads/logo/%5Bid%5D/route.ts#L5) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [apps/desktop-web/src/app/(app)/analytics/report/download/route.ts:5](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/analytics/report/download/route.ts#L5) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [apps/desktop-web/src/app/(app)/analytics/report/print/route.ts:5](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/analytics/report/print/route.ts#L5) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [apps/desktop-web/src/app/(app)/content/images/\[iid\]/\[file\]/route.ts:5](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/content/images/%5Biid%5D/%5Bfile%5D/route.ts#L5) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [apps/desktop-web/src/app/(app)/security/report/download/route.ts:6](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/security/report/download/route.ts#L6) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [apps/desktop-web/src/app/api/activity/route.ts:13](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/api/activity/route.ts#L13) | Unresolved result flow for GET |
| 19 | `NEXT-HANDLER-001` | [apps/desktop-web/src/app/api/chat/route.ts:14](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/api/chat/route.ts#L14) | Unresolved result flow for GET |
| 20 | `NEXT-HANDLER-001` | [apps/desktop-web/src/app/api/events/route.ts:5](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/api/events/route.ts#L5) | Unresolved result flow for GET |
| 21 | `NEXT-INSTRUMENT-001` | [apps/desktop-web/src/instrumentation.ts:2](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/instrumentation.ts#L2) | Unresolved configuration field output |
| 22 | `NEXT-ISR-001` | [apps/desktop-web/src/app/(app)/accessibility/export/route.ts:6](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/accessibility/export/route.ts#L6) | Unsupported invocation expression |
| 23 | `NEXT-ISR-001` | [apps/desktop-web/src/app/(app)/accessibility/pages/\[id\]/screenshot/route.ts:7](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/accessibility/pages/%5Bid%5D/screenshot/route.ts#L7) | Unresolved invocation target |
| 24 | `NEXT-ISR-001` | [apps/desktop-web/src/app/(app)/accessibility/report/acr/print/route.ts:6](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/accessibility/report/acr/print/route.ts#L6) | Unsupported invocation expression |
| 25 | `NEXT-ISR-001` | [apps/desktop-web/src/app/(app)/accessibility/report/acr/route.ts:7](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/accessibility/report/acr/route.ts#L7) | Unresolved invocation target |
| 26 | `NEXT-ISR-001` | [apps/desktop-web/src/app/(app)/accessibility/report/print/route.ts:6](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/accessibility/report/print/route.ts#L6) | Unsupported invocation expression |
| 27 | `NEXT-ISR-001` | [apps/desktop-web/src/app/(app)/accessibility/report/statement/route.ts:7](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/accessibility/report/statement/route.ts#L7) | Unresolved invocation target |
| 28 | `NEXT-ISR-001` | [apps/desktop-web/src/app/(app)/ads/\[id\]/export/\[kind\]/route.ts:7](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/ads/%5Bid%5D/export/%5Bkind%5D/route.ts#L7) | Unresolved invocation target |
| 29 | `NEXT-ISR-001` | [apps/desktop-web/src/app/(app)/ads/creatives/\[cid\]/\[file\]/route.ts:5](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/ads/creatives/%5Bcid%5D/%5Bfile%5D/route.ts#L5) | Unresolved invocation target |
| 30 | `NEXT-ISR-001` | [apps/desktop-web/src/app/(app)/ads/logo/\[id\]/route.ts:5](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/ads/logo/%5Bid%5D/route.ts#L5) | Unresolved invocation target |
| 31 | `NEXT-ISR-001` | [apps/desktop-web/src/app/(app)/analytics/report/download/route.ts:5](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/analytics/report/download/route.ts#L5) | Unsupported invocation expression |
| 32 | `NEXT-ISR-001` | [apps/desktop-web/src/app/(app)/analytics/report/print/route.ts:5](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/analytics/report/print/route.ts#L5) | Unresolved invocation target |
| 33 | `NEXT-ISR-001` | [apps/desktop-web/src/app/(app)/content/images/\[iid\]/\[file\]/route.ts:5](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/content/images/%5Biid%5D/%5Bfile%5D/route.ts#L5) | Unresolved invocation target |
| 34 | `NEXT-ISR-001` | [apps/desktop-web/src/app/(app)/security/report/download/route.ts:6](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/security/report/download/route.ts#L6) | Unsupported invocation expression |
| 35 | `NEXT-ISR-001` | [apps/desktop-web/src/app/api/activity/route.ts:13](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/api/activity/route.ts#L13) | Unresolved invocation target |
| 36 | `NEXT-ISR-001` | [apps/desktop-web/src/app/api/chat/route.ts:14](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/api/chat/route.ts#L14) | Unresolved invocation target |
| 37 | `NEXT-ISR-001` | [apps/desktop-web/src/app/api/events/route.ts:5](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/api/events/route.ts#L5) | Unresolved invocation target |
| 38 | `NEXT-LINK-001` | [apps/desktop-web/src/app/(app)/ads/campaign-nav.tsx:14](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/ads/campaign-nav.tsx#L14) | Cannot verify next/link#default href, as |
| 39 | `NEXT-LINK-001` | [apps/desktop-web/src/app/(app)/analytics/tabs.tsx:203](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/analytics/tabs.tsx#L203) | Cannot verify next/link#default href, as |
| 40 | `NEXT-LINK-001` | [apps/desktop-web/src/app/(app)/content/calendar/page.tsx:128](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/content/calendar/page.tsx#L128) | Cannot verify next/link#default href, as |
| 41 | `NEXT-LINK-001` | [apps/desktop-web/src/app/(app)/dashboard/page.tsx:122](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/dashboard/page.tsx#L122) | Cannot verify next/link#default href, as |
| 42 | `NEXT-LINK-001` | [apps/desktop-web/src/app/(app)/dashboard/page.tsx:158](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/dashboard/page.tsx#L158) | Cannot verify next/link#default href, as |
| 43 | `NEXT-LINK-001` | [apps/desktop-web/src/app/(app)/dashboard/page.tsx:164](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/dashboard/page.tsx#L164) | Cannot verify next/link#default href, as |
| 44 | `NEXT-LINK-001` | [apps/desktop-web/src/app/(app)/dashboard/page.tsx:178](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/dashboard/page.tsx#L178) | Cannot verify next/link#default href, as |
| 45 | `NEXT-LINK-001` | [apps/desktop-web/src/app/(app)/dashboard/page.tsx:238](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/dashboard/page.tsx#L238) | Cannot verify next/link#default href, as |
| 46 | `NEXT-LINK-001` | [apps/desktop-web/src/app/(app)/seo/opportunities/opportunity-ui.tsx:124](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/seo/opportunities/opportunity-ui.tsx#L124) | Cannot verify next/link#default href, as |
| 47 | `NEXT-LINK-001` | [apps/desktop-web/src/app/(app)/seo/search/page.tsx:141](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/seo/search/page.tsx#L141) | Cannot verify next/link#default href, as |
| 48 | `NEXT-LINK-001` | [apps/desktop-web/src/app/(app)/today/move-list.tsx:99](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/today/move-list.tsx#L99) | Cannot verify next/link#default href, as |
| 49 | `NEXT-LINK-001` | [apps/desktop-web/src/components/app/app-sidebar.tsx:35](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/components/app/app-sidebar.tsx#L35) | Cannot verify next/link#default href, as |
| 50 | `NEXT-LINK-001` | [apps/desktop-web/src/components/app/background-activity.tsx:43](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/components/app/background-activity.tsx#L43) | Cannot verify next/link#default href, as |
| 51 | `NEXT-LOCALE-001` | [apps/desktop-web/next.config.ts:1](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/next.config.ts#L1) | Unresolved configuration combination |
| 52 | `OPENAI-002` | [packages/core/src/ai/openai.ts:17](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/packages/core/src/ai/openai.ts#L17) | A condition decides whether openai#default runs |
| 53 | `OPENAI-003` | [packages/core/src/ai/openai.ts:17](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/packages/core/src/ai/openai.ts#L17) | A condition decides whether openai#default runs |
| 54 | `REACT-013` | [apps/desktop-web/src/components/app/scan-activity.tsx:82](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/components/app/scan-activity.tsx#L82) | Unresolved argument of react#useSyncExternalStore |
| 55 | `REACT-013` | [apps/desktop-web/src/components/app/scan-activity.tsx:100](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/components/app/scan-activity.tsx#L100) | Unresolved argument of react#useSyncExternalStore |
| 56 | `STRIPE-002` | [packages/core/src/metrics/stripe.ts:94](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/packages/core/src/metrics/stripe.ts#L94) | Unresolved argument of stripe#default |
| 57 | `ZOD-027` | [packages/core/src/ads/prompts.ts:61](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/packages/core/src/ads/prompts.ts#L61) | A condition decides whether zod#z.object runs |
| 58 | `ZOD-029` | [apps/desktop-web/src/app/(app)/content/calendar/actions.ts:15](https://github.com/chriscasper/startica/blob/8c59ede021da6ae2f8b52323eea54fda159874d4/apps/desktop-web/src/app/%28app%29/content/calendar/actions.ts#L15) | Unresolved argument of zod#z.enum |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.6 | 0 | 753 | 49 | 1,401 |
| `zod` | 4.6.7 | 0 | 677 | 2 | 0 |
| `vitest` | 5.1.0 | 0 | 149 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 75 | 0 | 0 |
| `playwright` | 1.65.1 | 0 | 14 | 0 | 53 |
| `react` | 19.3.1 | 0 | 33 | 2 | 0 |
| `stripe` | 23.1.0 | 0 | 2 | 1 | 2 |
| `@anthropic-ai/sdk` | 1.8.0 | 0 | 0 | 2 | 0 |
| `openai` | 7.57.0 | 0 | 0 | 2 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,703** | **58** | **1,456** |

<details>
<summary>Results by rule (62 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 1 | 0 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 75 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 213 | 0 | 500 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 60 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 713 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 112 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 56 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 35 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 16 | 0 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 16 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 151 | 13 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 56 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REDIRECT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L91-L108) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 104 | 0 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 16 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 72 | 0 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 55 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 1 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 1 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 0 | 0 | 53 |
| [`PLAYWRIGHT-006`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L181-L182) | 0 | 6 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 4 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 3 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 6 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 14 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 8 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 110 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 14 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 17 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 4 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 178 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 72 | 1 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 76 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 342 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `react`, so their rules did not run.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@google-analytics/data`, `@mozilla/readability`, `@tailwindcss/turbopack`, `@tailwindcss/vite`, `@types/node`, `@types/nspell`, `@types/react`, `@types/react-dom`, `@types/react-is`, `axe-core`, `class-variance-authority`, `cn`, `croner`, `dictionary-en`, `drizzle-kit`, `electron`, `electron-builder`, `electron-updater`, `eslint`, `eslint-config-next`, `linkedom`, `lucide-react`, `next-themes`, `nspell`, `pagefind`, `pdfjs-dist`, `postgres`, `react-is`, `recharts`, `server-only`, `shadcn`, `sharp`, `simple-engine`, `sonner`, `tsx`, `tw-animate-css`, `typescript`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/chriscasper/startica.git
cd startica
git checkout 8c59ede021da6ae2f8b52323eea54fda159874d4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
