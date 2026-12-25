# AUCB21/CC-Tracker

The scan reported no problems. 92 of the 1,015 checks stayed open.

| | |
|---|---|
| Project | [AUCB21/CC-Tracker](https://github.com/AUCB21/CC-Tracker) |
| Commit | [`4fc8bd0`](https://github.com/AUCB21/CC-Tracker/tree/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 135 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,015 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 222 | The code follows the rule |
| Open | 92 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 701 | The rule does not concern this place or the installed version |
| **Total** | **1,015** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AUCB21__CC-Tracker.csv](AUCB21__CC-Tracker.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 30 | It comes from other components or from a condition. |
| An export or result cannot be read | 22 | Another function builds it. |
| The call cannot be followed | 22 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The code may not run | 10 | It depends on a condition that the source does not settle. |
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **92** | |

<details>
<summary>All 92 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [components/charts.tsx:137](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/components/charts.tsx#L137) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [components/charts.tsx:165](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/components/charts.tsx#L165) | Conditional module reachability |
| 3 | `NEXT-ACTION-001` | [components/charts.tsx:187](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/components/charts.tsx#L187) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [components/charts.tsx:235](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/components/charts.tsx#L235) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [components/charts.tsx:319](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/components/charts.tsx#L319) | Conditional module reachability |
| 6 | `NEXT-CACHE-001` | [components/charts.tsx:137](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/components/charts.tsx#L137) | Conditional module reachability |
| 7 | `NEXT-CACHE-001` | [components/charts.tsx:165](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/components/charts.tsx#L165) | Conditional module reachability |
| 8 | `NEXT-CACHE-001` | [components/charts.tsx:187](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/components/charts.tsx#L187) | Conditional module reachability |
| 9 | `NEXT-CACHE-001` | [components/charts.tsx:235](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/components/charts.tsx#L235) | Conditional module reachability |
| 10 | `NEXT-CACHE-001` | [components/charts.tsx:319](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/components/charts.tsx#L319) | Conditional module reachability |
| 11 | `NEXT-FETCH-001` | [app/analytics/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/analytics/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [app/hitl/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/hitl/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [app/hub/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/hub/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/layout.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [app/live/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/live/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [app/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-FETCH-001` | [app/plans/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/plans/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-FETCH-001` | [app/projects/\[id\]/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/projects/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-FETCH-001` | [app/projects/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/projects/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-FETCH-001` | [app/prompts/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/prompts/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-FETCH-001` | [app/sessions/\[id\]/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/sessions/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-FETCH-001` | [app/sessions/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/sessions/page.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-FETCH-001` | [app/tasks/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/tasks/page.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-HANDLER-001` | [app/api/health/route.ts:6](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/health/route.ts#L6) | Unresolved result for GET |
| 25 | `NEXT-HANDLER-001` | [app/api/heartbeat/route.ts:8](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/heartbeat/route.ts#L8) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [app/api/hitl/approvals/\[id\]/route.ts:6](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/hitl/approvals/%5Bid%5D/route.ts#L6) | Unresolved result flow for GET |
| 27 | `NEXT-HANDLER-001` | [app/api/hitl/approvals/\[id\]/timeout/route.ts:12](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/hitl/approvals/%5Bid%5D/timeout/route.ts#L12) | Unresolved result flow for POST |
| 28 | `NEXT-HANDLER-001` | [app/api/hub/toggle/route.ts:50](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/hub/toggle/route.ts#L50) | Unresolved result flow for POST |
| 29 | `NEXT-HANDLER-001` | [app/api/plans/\[id\]/route.ts:9](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/plans/%5Bid%5D/route.ts#L9) | Unresolved result flow for PATCH |
| 30 | `NEXT-HANDLER-001` | [app/api/plans/\[id\]/route.ts:55](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/plans/%5Bid%5D/route.ts#L55) | Unresolved result flow for DELETE |
| 31 | `NEXT-HANDLER-001` | [app/api/projects/\[id\]/route.ts:9](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/projects/%5Bid%5D/route.ts#L9) | Unresolved result flow for PATCH |
| 32 | `NEXT-HANDLER-001` | [app/api/projects/\[id\]/route.ts:48](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/projects/%5Bid%5D/route.ts#L48) | Unresolved result flow for DELETE |
| 33 | `NEXT-HANDLER-001` | [app/api/prompts/\[id\]/route.ts:11](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/prompts/%5Bid%5D/route.ts#L11) | Unresolved result flow for DELETE |
| 34 | `NEXT-HANDLER-001` | [app/api/sessions/\[id\]/events/route.ts:11](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/sessions/%5Bid%5D/events/route.ts#L11) | Unresolved result flow for GET |
| 35 | `NEXT-HANDLER-001` | [app/api/sessions/\[id\]/route.ts:9](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/sessions/%5Bid%5D/route.ts#L9) | Unresolved result flow for PATCH |
| 36 | `NEXT-HANDLER-001` | [app/api/sessions/\[id\]/route.ts:47](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/sessions/%5Bid%5D/route.ts#L47) | Unresolved result flow for DELETE |
| 37 | `NEXT-HANDLER-001` | [app/api/task-runs/\[id\]/route.ts:10](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/task-runs/%5Bid%5D/route.ts#L10) | Unresolved result flow for GET |
| 38 | `NEXT-HANDLER-001` | [app/api/tasks/\[id\]/attend/route.ts:11](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/tasks/%5Bid%5D/attend/route.ts#L11) | Unresolved result flow for POST |
| 39 | `NEXT-HANDLER-001` | [app/api/tasks/\[id\]/route.ts:13](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/tasks/%5Bid%5D/route.ts#L13) | Unresolved result flow for PATCH |
| 40 | `NEXT-HANDLER-001` | [app/api/tasks/\[id\]/route.ts:67](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/tasks/%5Bid%5D/route.ts#L67) | Unresolved result flow for DELETE |
| 41 | `NEXT-HANDLER-001` | [lib/api.ts:26](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/lib/api.ts#L26) | Unresolved result flow for POST |
| 42 | `NEXT-HANDLER-001` | [lib/api.ts:26](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/lib/api.ts#L26) | Unresolved result flow for POST |
| 43 | `NEXT-HANDLER-001` | [lib/api.ts:26](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/lib/api.ts#L26) | Unresolved result flow for POST |
| 44 | `NEXT-HANDLER-001` | [lib/api.ts:26](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/lib/api.ts#L26) | Unresolved result flow for POST |
| 45 | `NEXT-HANDLER-001` | [lib/api.ts:26](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/lib/api.ts#L26) | Unresolved result flow for POST |
| 46 | `NEXT-ISR-001` | [app/api/health/route.ts:5](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/health/route.ts#L5) | Unresolved invocation target |
| 47 | `NEXT-ISR-001` | [app/api/heartbeat/route.ts:8](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/heartbeat/route.ts#L8) | Unresolved invocation target |
| 48 | `NEXT-ISR-001` | [app/api/hitl/approvals/\[id\]/route.ts:6](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/hitl/approvals/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 49 | `NEXT-ISR-001` | [app/api/hitl/approvals/\[id\]/timeout/route.ts:12](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/hitl/approvals/%5Bid%5D/timeout/route.ts#L12) | Unresolved invocation target |
| 50 | `NEXT-ISR-001` | [app/api/hitl/approvals/route.ts:17](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/hitl/approvals/route.ts#L17) | Unresolved invocation target |
| 51 | `NEXT-ISR-001` | [app/api/hub/toggle/route.ts:50](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/hub/toggle/route.ts#L50) | Unresolved invocation target |
| 52 | `NEXT-ISR-001` | [app/api/ingest/hook/route.ts:6](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/ingest/hook/route.ts#L6) | Unresolved invocation target |
| 53 | `NEXT-ISR-001` | [app/api/ingest/plan/route.ts:18](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/ingest/plan/route.ts#L18) | Unresolved invocation target |
| 54 | `NEXT-ISR-001` | [app/api/ingest/task/route.ts:21](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/ingest/task/route.ts#L21) | Unresolved invocation target |
| 55 | `NEXT-ISR-001` | [app/api/plans/\[id\]/route.ts:9](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/plans/%5Bid%5D/route.ts#L9) | Unresolved invocation target |
| 56 | `NEXT-ISR-001` | [app/api/plans/\[id\]/route.ts:55](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/plans/%5Bid%5D/route.ts#L55) | Unresolved invocation target |
| 57 | `NEXT-ISR-001` | [app/api/projects/\[id\]/route.ts:9](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/projects/%5Bid%5D/route.ts#L9) | Unresolved invocation target |
| 58 | `NEXT-ISR-001` | [app/api/projects/\[id\]/route.ts:48](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/projects/%5Bid%5D/route.ts#L48) | Unresolved invocation target |
| 59 | `NEXT-ISR-001` | [app/api/prompts/\[id\]/route.ts:11](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/prompts/%5Bid%5D/route.ts#L11) | Unresolved invocation target |
| 60 | `NEXT-ISR-001` | [app/api/sessions/\[id\]/events/route.ts:11](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/sessions/%5Bid%5D/events/route.ts#L11) | Unresolved invocation target |
| 61 | `NEXT-ISR-001` | [app/api/sessions/\[id\]/focus/route.ts:15](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/sessions/%5Bid%5D/focus/route.ts#L15) | Unresolved invocation target |
| 62 | `NEXT-ISR-001` | [app/api/sessions/\[id\]/route.ts:9](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/sessions/%5Bid%5D/route.ts#L9) | Unresolved invocation target |
| 63 | `NEXT-ISR-001` | [app/api/sessions/\[id\]/route.ts:47](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/sessions/%5Bid%5D/route.ts#L47) | Unresolved invocation target |
| 64 | `NEXT-ISR-001` | [app/api/task-runs/\[id\]/route.ts:10](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/task-runs/%5Bid%5D/route.ts#L10) | Unresolved invocation target |
| 65 | `NEXT-ISR-001` | [app/api/tasks/\[id\]/attend/route.ts:11](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/tasks/%5Bid%5D/attend/route.ts#L11) | Unresolved invocation target |
| 66 | `NEXT-ISR-001` | [app/api/tasks/\[id\]/route.ts:13](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/tasks/%5Bid%5D/route.ts#L13) | Unresolved invocation target |
| 67 | `NEXT-ISR-001` | [app/api/tasks/\[id\]/route.ts:67](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/api/tasks/%5Bid%5D/route.ts#L67) | Unresolved invocation target |
| 68 | `NEXT-LAYOUT-001` | [app/layout.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/layout.tsx#L1) | Unsupported view flow |
| 69 | `NEXT-LINK-001` | [components/pager.tsx:40](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/components/pager.tsx#L40) | Cannot verify next/link#default href, as |
| 70 | `NEXT-LINK-001` | [components/pager.tsx:50](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/components/pager.tsx#L50) | Cannot verify next/link#default href, as |
| 71 | `NEXT-LINK-001` | [components/ui/card.tsx:241](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/components/ui/card.tsx#L241) | Cannot verify next/link#default href, as |
| 72 | `NEXT-LINK-001` | [components/ui/stat.tsx:99](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/components/ui/stat.tsx#L99) | Cannot verify next/link#default href, as |
| 73 | `NEXT-RSC-001` | [app/analytics/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/analytics/page.tsx#L1) | Unresolved nested view calls |
| 74 | `NEXT-RSC-001` | [app/hitl/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/hitl/page.tsx#L1) | Unresolved nested view calls |
| 75 | `NEXT-RSC-001` | [app/hub/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/hub/page.tsx#L1) | Unresolved nested view calls |
| 76 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/layout.tsx#L1) | Unresolved nested view calls |
| 77 | `NEXT-RSC-001` | [app/live/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/live/page.tsx#L1) | Unresolved nested view calls |
| 78 | `NEXT-RSC-001` | [app/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/page.tsx#L1) | Unresolved nested view calls |
| 79 | `NEXT-RSC-001` | [app/plans/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/plans/page.tsx#L1) | Unresolved nested view calls |
| 80 | `NEXT-RSC-001` | [app/projects/\[id\]/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/projects/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 81 | `NEXT-RSC-001` | [app/projects/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/projects/page.tsx#L1) | Unresolved nested view calls |
| 82 | `NEXT-RSC-001` | [app/prompts/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/prompts/page.tsx#L1) | Unresolved nested view calls |
| 83 | `NEXT-RSC-001` | [app/sessions/\[id\]/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/sessions/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 84 | `NEXT-RSC-001` | [app/sessions/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/sessions/page.tsx#L1) | Unresolved nested view calls |
| 85 | `NEXT-RSC-001` | [app/tasks/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/tasks/page.tsx#L1) | Unresolved nested view calls |
| 86 | `NEXT-SCRIPT-001` | [app/hub/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/hub/page.tsx#L1) | Unsupported view flow |
| 87 | `NEXT-SCRIPT-001` | [app/sessions/\[id\]/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/sessions/%5Bid%5D/page.tsx#L1) | Unsupported view flow |
| 88 | `NEXT-SCRIPT-001` | [app/sessions/page.tsx:1](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/app/sessions/page.tsx#L1) | Unsupported view flow |
| 89 | `SUPABASE-002` | [lib/supabase-browser.ts:19](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/lib/supabase-browser.ts#L19) | Unresolved argument of @supabase/supabase-js#createClient |
| 90 | `SUPABASE-002` | [lib/supabase.ts:19](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/lib/supabase.ts#L19) | Unresolved argument of @supabase/supabase-js#createClient |
| 91 | `SUPABASE-003` | [lib/supabase-browser.ts:19](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/lib/supabase-browser.ts#L19) | Unresolved argument of @supabase/supabase-js#createClient |
| 92 | `SUPABASE-003` | [lib/supabase.ts:19](https://github.com/AUCB21/CC-Tracker/blob/4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e/lib/supabase.ts#L19) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.3 | 0 | 141 | 88 | 701 |
| `react` | 19.2.8 | 0 | 79 | 0 | 0 |
| `@supabase/supabase-js` | 2.109.0 | 0 | 2 | 4 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **222** | **92** | **701** |

<details>
<summary>Results by rule (28 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 9 | 5 | 301 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 30 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 5 | 310 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 26 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 13 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 10 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 22 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 22 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 22 | 4 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 13 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 55 | 13 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 22 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 31 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 3 | 9 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 7 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 27 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 36 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 2 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 2 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@radix-ui/react-select`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `eslint`, `eslint-config-next`, `lucide-react`, `recharts`, `server-only`, `tailwind-merge`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AUCB21/CC-Tracker.git
cd CC-Tracker
git checkout 4fc8bd0f4498b2d328bdc8c10cb09e34d2c4457e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
