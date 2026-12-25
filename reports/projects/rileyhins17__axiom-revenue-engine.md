# rileyhins17/axiom-revenue-engine

The scan reported no problems. 149 of the 1,903 checks stayed open.

| | |
|---|---|
| Project | [rileyhins17/axiom-revenue-engine](https://github.com/rileyhins17/axiom-revenue-engine) |
| Commit | [`9fd3bf7`](https://github.com/rileyhins17/axiom-revenue-engine/tree/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 211 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,903 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 443 | The code follows the rule |
| Open | 149 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,311 | The rule does not concern this place or the installed version |
| **Total** | **1,903** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [rileyhins17__axiom-revenue-engine.csv](rileyhins17__axiom-revenue-engine.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 57 | Another function builds it. |
| The call cannot be followed | 57 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The code may not run | 14 | It depends on a condition that the source does not settle. |
| The rendered output cannot be read | 12 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **149** | |

<details>
<summary>All 149 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [src/lib/auth.ts:49](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/lib/auth.ts#L49) | Cannot verify better-auth#betterAuth secret |
| 2 | `BETTER-AUTH-005` | [src/lib/auth.ts:49](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/lib/auth.ts#L49) | Cannot verify better-auth#betterAuth secrets |
| 3 | `NEXT-ACTION-001` | [src/lib/scheduler-queue.ts:60](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/lib/scheduler-queue.ts#L60) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [src/lib/scheduler-queue.ts:81](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/lib/scheduler-queue.ts#L81) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [src/lib/scheduler-queue.ts:134](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/lib/scheduler-queue.ts#L134) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [src/lib/scheduler-queue.ts:152](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/lib/scheduler-queue.ts#L152) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [src/lib/scheduler-queue.ts:167](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/lib/scheduler-queue.ts#L167) | Conditional module reachability |
| 8 | `NEXT-ACTION-001` | [src/lib/send-decisions.ts:27](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/lib/send-decisions.ts#L27) | Conditional module reachability |
| 9 | `NEXT-ACTION-001` | [src/lib/send-decisions.ts:66](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/lib/send-decisions.ts#L66) | Conditional module reachability |
| 10 | `NEXT-CACHE-001` | [src/lib/scheduler-queue.ts:60](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/lib/scheduler-queue.ts#L60) | Conditional module reachability |
| 11 | `NEXT-CACHE-001` | [src/lib/scheduler-queue.ts:81](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/lib/scheduler-queue.ts#L81) | Conditional module reachability |
| 12 | `NEXT-CACHE-001` | [src/lib/scheduler-queue.ts:134](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/lib/scheduler-queue.ts#L134) | Conditional module reachability |
| 13 | `NEXT-CACHE-001` | [src/lib/scheduler-queue.ts:152](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/lib/scheduler-queue.ts#L152) | Conditional module reachability |
| 14 | `NEXT-CACHE-001` | [src/lib/scheduler-queue.ts:167](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/lib/scheduler-queue.ts#L167) | Conditional module reachability |
| 15 | `NEXT-CACHE-001` | [src/lib/send-decisions.ts:27](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/lib/send-decisions.ts#L27) | Conditional module reachability |
| 16 | `NEXT-CACHE-001` | [src/lib/send-decisions.ts:66](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/lib/send-decisions.ts#L66) | Conditional module reachability |
| 17 | `NEXT-FETCH-001` | [src/app/clients/\[id\]/page.tsx:1](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/clients/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-FETCH-001` | [src/app/clients/page.tsx:1](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/clients/page.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-FETCH-001` | [src/app/dashboard/page.tsx:1](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-FETCH-001` | [src/app/install/page.tsx:1](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/install/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-FETCH-001` | [src/app/settings/page.tsx:1](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/settings/page.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-FETCH-001` | [src/app/vault/page.tsx:1](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/vault/page.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-HANDLER-001` | [src/app/api/admin/users/route.ts:18](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/admin/users/route.ts#L18) | Unresolved result flow for GET |
| 24 | `NEXT-HANDLER-001` | [src/app/api/admin/users/route.ts:49](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/admin/users/route.ts#L49) | Unresolved result flow for PATCH |
| 25 | `NEXT-HANDLER-001` | [src/app/api/agent/jobs/\[id\]/complete/route.ts:9](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/agent/jobs/%5Bid%5D/complete/route.ts#L9) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [src/app/api/agent/jobs/\[id\]/failed/route.ts:11](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/agent/jobs/%5Bid%5D/failed/route.ts#L11) | Unresolved result flow for POST |
| 27 | `NEXT-HANDLER-001` | [src/app/api/agent/jobs/\[id\]/heartbeat/route.ts:7](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/agent/jobs/%5Bid%5D/heartbeat/route.ts#L7) | Unresolved result flow for POST |
| 28 | `NEXT-HANDLER-001` | [src/app/api/agent/jobs/\[id\]/logs/route.ts:12](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/agent/jobs/%5Bid%5D/logs/route.ts#L12) | Unresolved result flow for POST |
| 29 | `NEXT-HANDLER-001` | [src/app/api/agent/jobs/\[id\]/results/route.ts:88](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/agent/jobs/%5Bid%5D/results/route.ts#L88) | Unresolved result flow for POST |
| 30 | `NEXT-HANDLER-001` | [src/app/api/agent/jobs/claim/route.ts:16](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/agent/jobs/claim/route.ts#L16) | Unresolved result flow for POST |
| 31 | `NEXT-HANDLER-001` | [src/app/api/audit-log/route.ts:8](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/audit-log/route.ts#L8) | Unresolved result flow for GET |
| 32 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:10](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/auth/%5B...all%5D/route.ts#L10) | Unresolved result for GET |
| 33 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:14](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/auth/%5B...all%5D/route.ts#L14) | Unresolved result for POST |
| 34 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:18](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/auth/%5B...all%5D/route.ts#L18) | Unresolved result for PATCH |
| 35 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:22](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/auth/%5B...all%5D/route.ts#L22) | Unresolved result for PUT |
| 36 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:26](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/auth/%5B...all%5D/route.ts#L26) | Unresolved result for DELETE |
| 37 | `NEXT-HANDLER-001` | [src/app/api/clients/\[id\]/activities/\[activityId\]/route.ts:17](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/clients/%5Bid%5D/activities/%5BactivityId%5D/route.ts#L17) | Unresolved result flow for PATCH |
| 38 | `NEXT-HANDLER-001` | [src/app/api/clients/\[id\]/activities/\[activityId\]/route.ts:91](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/clients/%5Bid%5D/activities/%5BactivityId%5D/route.ts#L91) | Unresolved result flow for DELETE |
| 39 | `NEXT-HANDLER-001` | [src/app/api/clients/\[id\]/activities/route.ts:28](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/clients/%5Bid%5D/activities/route.ts#L28) | Unresolved result flow for GET |
| 40 | `NEXT-HANDLER-001` | [src/app/api/clients/\[id\]/activities/route.ts:55](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/clients/%5Bid%5D/activities/route.ts#L55) | Unresolved result flow for POST |
| 41 | `NEXT-HANDLER-001` | [src/app/api/clients/\[id\]/emails/generate/route.ts:38](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/clients/%5Bid%5D/emails/generate/route.ts#L38) | Unresolved result flow for POST |
| 42 | `NEXT-HANDLER-001` | [src/app/api/clients/\[id\]/emails/reply/route.ts:21](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/clients/%5Bid%5D/emails/reply/route.ts#L21) | Unresolved result flow for POST |
| 43 | `NEXT-HANDLER-001` | [src/app/api/clients/\[id\]/emails/route.ts:22](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/clients/%5Bid%5D/emails/route.ts#L22) | Unresolved result flow for GET |
| 44 | `NEXT-HANDLER-001` | [src/app/api/clients/\[id\]/route.ts:13](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/clients/%5Bid%5D/route.ts#L13) | Unresolved result flow for GET |
| 45 | `NEXT-HANDLER-001` | [src/app/api/clients/route.ts:6](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/clients/route.ts#L6) | Unresolved result flow for GET |
| 46 | `NEXT-HANDLER-001` | [src/app/api/internal/cron-tick/route.ts:19](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/internal/cron-tick/route.ts#L19) | Unresolved result flow for POST |
| 47 | `NEXT-HANDLER-001` | [src/app/api/ios-profile/route.ts:35](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/ios-profile/route.ts#L35) | Unresolved result flow for GET |
| 48 | `NEXT-HANDLER-001` | [src/app/api/leads/\[id\]/deal/route.ts:16](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/leads/%5Bid%5D/deal/route.ts#L16) | Unresolved result flow for PATCH |
| 49 | `NEXT-HANDLER-001` | [src/app/api/leads/export/route.ts:53](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/leads/export/route.ts#L53) | Unresolved result flow for GET |
| 50 | `NEXT-HANDLER-001` | [src/app/api/leads/inbox/reset/route.ts:6](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/leads/inbox/reset/route.ts#L6) | Unresolved result flow for POST |
| 51 | `NEXT-HANDLER-001` | [src/app/api/leads/stats/route.ts:6](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/leads/stats/route.ts#L6) | Unresolved result flow for GET |
| 52 | `NEXT-HANDLER-001` | [src/app/api/mcp/route.ts:607](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/mcp/route.ts#L607) | Unresolved result flow for POST |
| 53 | `NEXT-HANDLER-001` | [src/app/api/mcp/route.ts:635](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/mcp/route.ts#L635) | Unresolved result flow for GET |
| 54 | `NEXT-HANDLER-001` | [src/app/api/outreach/automation/emergency/route.ts:13](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/emergency/route.ts#L13) | Unresolved result flow for GET |
| 55 | `NEXT-HANDLER-001` | [src/app/api/outreach/automation/emergency/route.ts:23](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/emergency/route.ts#L23) | Unresolved result flow for POST |
| 56 | `NEXT-HANDLER-001` | [src/app/api/outreach/automation/health/route.ts:309](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/health/route.ts#L309) | Unresolved result flow for GET |
| 57 | `NEXT-HANDLER-001` | [src/app/api/outreach/automation/health/route.ts:327](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/health/route.ts#L327) | Unresolved result flow for POST |
| 58 | `NEXT-HANDLER-001` | [src/app/api/outreach/automation/intake-pause/route.ts:12](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/intake-pause/route.ts#L12) | Unresolved result flow for GET |
| 59 | `NEXT-HANDLER-001` | [src/app/api/outreach/automation/intake-pause/route.ts:26](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/intake-pause/route.ts#L26) | Unresolved result flow for POST |
| 60 | `NEXT-HANDLER-001` | [src/app/api/outreach/automation/mailboxes/\[id\]/reactivate/route.ts:10](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/mailboxes/%5Bid%5D/reactivate/route.ts#L10) | Unresolved result flow for POST |
| 61 | `NEXT-HANDLER-001` | [src/app/api/outreach/automation/mailboxes/\[id\]/route.ts:7](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/mailboxes/%5Bid%5D/route.ts#L7) | Unresolved result flow for PATCH |
| 62 | `NEXT-HANDLER-001` | [src/app/api/outreach/automation/overview/route.ts:7](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/overview/route.ts#L7) | Unresolved result flow for GET |
| 63 | `NEXT-HANDLER-001` | [src/app/api/outreach/automation/queue/route.ts:19](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/queue/route.ts#L19) | Unresolved result flow for POST |
| 64 | `NEXT-HANDLER-001` | [src/app/api/outreach/automation/replies/sync/route.ts:7](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/replies/sync/route.ts#L7) | Unresolved result flow for POST |
| 65 | `NEXT-HANDLER-001` | [src/app/api/outreach/emails/\[id\]/route.ts:9](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/emails/%5Bid%5D/route.ts#L9) | Unresolved result flow for GET |
| 66 | `NEXT-HANDLER-001` | [src/app/api/outreach/emails/route.ts:7](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/emails/route.ts#L7) | Unresolved result flow for GET |
| 67 | `NEXT-HANDLER-001` | [src/app/api/outreach/gmail/callback/route.ts:17](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/gmail/callback/route.ts#L17) | Unresolved result flow for GET |
| 68 | `NEXT-HANDLER-001` | [src/app/api/outreach/gmail/connect/route.ts:6](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/gmail/connect/route.ts#L6) | Unresolved result flow for GET |
| 69 | `NEXT-HANDLER-001` | [src/app/api/outreach/gmail/status/route.ts:7](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/gmail/status/route.ts#L7) | Unresolved result flow for GET |
| 70 | `NEXT-HANDLER-001` | [src/app/api/scrape/jobs/\[id\]/events/route.ts:6](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/scrape/jobs/%5Bid%5D/events/route.ts#L6) | Unresolved result flow for GET |
| 71 | `NEXT-HANDLER-001` | [src/app/api/scrape/jobs/\[id\]/stream/route.ts:21](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/scrape/jobs/%5Bid%5D/stream/route.ts#L21) | Unresolved result flow for GET |
| 72 | `NEXT-HANDLER-001` | [src/app/api/scrape/jobs/route.ts:6](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/scrape/jobs/route.ts#L6) | Unresolved result flow for GET |
| 73 | `NEXT-HANDLER-001` | [src/app/api/scrape/worker-health/route.ts:7](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/scrape/worker-health/route.ts#L7) | Unresolved result flow for GET |
| 74 | `NEXT-HANDLER-001` | [src/app/api/user/profile/route.ts:8](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/user/profile/route.ts#L8) | Unresolved result flow for PATCH |
| 75 | `NEXT-HANDLER-001` | [src/app/api/vault/bulk/route.ts:6](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/vault/bulk/route.ts#L6) | Unresolved result flow for POST |
| 76 | `NEXT-HANDLER-001` | [src/app/api/vault/leads/\[id\]/route.ts:20](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/vault/leads/%5Bid%5D/route.ts#L20) | Unresolved result flow for PATCH |
| 77 | `NEXT-HANDLER-001` | [src/app/api/vault/leads/\[id\]/route.ts:54](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/vault/leads/%5Bid%5D/route.ts#L54) | Unresolved result flow for DELETE |
| 78 | `NEXT-HANDLER-001` | [src/app/api/vault/leads/route.ts:22](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/vault/leads/route.ts#L22) | Unresolved result flow for GET |
| 79 | `NEXT-HANDLER-001` | [src/app/api/vault/leads/route.ts:101](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/vault/leads/route.ts#L101) | Unresolved result flow for POST |
| 80 | `NEXT-ISR-001` | [src/app/api/admin/users/route.ts:18](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/admin/users/route.ts#L18) | Unresolved invocation target |
| 81 | `NEXT-ISR-001` | [src/app/api/admin/users/route.ts:49](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/admin/users/route.ts#L49) | Unresolved invocation target |
| 82 | `NEXT-ISR-001` | [src/app/api/agent/jobs/\[id\]/complete/route.ts:9](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/agent/jobs/%5Bid%5D/complete/route.ts#L9) | Unresolved invocation target |
| 83 | `NEXT-ISR-001` | [src/app/api/agent/jobs/\[id\]/failed/route.ts:11](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/agent/jobs/%5Bid%5D/failed/route.ts#L11) | Unresolved invocation target |
| 84 | `NEXT-ISR-001` | [src/app/api/agent/jobs/\[id\]/heartbeat/route.ts:7](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/agent/jobs/%5Bid%5D/heartbeat/route.ts#L7) | Unresolved invocation target |
| 85 | `NEXT-ISR-001` | [src/app/api/agent/jobs/\[id\]/logs/route.ts:12](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/agent/jobs/%5Bid%5D/logs/route.ts#L12) | Unresolved invocation target |
| 86 | `NEXT-ISR-001` | [src/app/api/agent/jobs/\[id\]/results/route.ts:88](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/agent/jobs/%5Bid%5D/results/route.ts#L88) | Unresolved invocation target |
| 87 | `NEXT-ISR-001` | [src/app/api/agent/jobs/claim/route.ts:16](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/agent/jobs/claim/route.ts#L16) | Unsupported invocation path |
| 88 | `NEXT-ISR-001` | [src/app/api/audit-log/route.ts:8](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/audit-log/route.ts#L8) | Unresolved invocation target |
| 89 | `NEXT-ISR-001` | [src/app/api/auth/\[...all\]/route.ts:9](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/auth/%5B...all%5D/route.ts#L9) | Unresolved invocation target |
| 90 | `NEXT-ISR-001` | [src/app/api/auth/\[...all\]/route.ts:13](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/auth/%5B...all%5D/route.ts#L13) | Unresolved invocation target |
| 91 | `NEXT-ISR-001` | [src/app/api/auth/\[...all\]/route.ts:17](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/auth/%5B...all%5D/route.ts#L17) | Unresolved invocation target |
| 92 | `NEXT-ISR-001` | [src/app/api/auth/\[...all\]/route.ts:21](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/auth/%5B...all%5D/route.ts#L21) | Unresolved invocation target |
| 93 | `NEXT-ISR-001` | [src/app/api/auth/\[...all\]/route.ts:25](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/auth/%5B...all%5D/route.ts#L25) | Unresolved invocation target |
| 94 | `NEXT-ISR-001` | [src/app/api/clients/\[id\]/activities/\[activityId\]/route.ts:17](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/clients/%5Bid%5D/activities/%5BactivityId%5D/route.ts#L17) | Unresolved invocation target |
| 95 | `NEXT-ISR-001` | [src/app/api/clients/\[id\]/activities/\[activityId\]/route.ts:91](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/clients/%5Bid%5D/activities/%5BactivityId%5D/route.ts#L91) | Unresolved invocation target |
| 96 | `NEXT-ISR-001` | [src/app/api/clients/\[id\]/activities/route.ts:28](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/clients/%5Bid%5D/activities/route.ts#L28) | Unresolved invocation target |
| 97 | `NEXT-ISR-001` | [src/app/api/clients/\[id\]/activities/route.ts:55](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/clients/%5Bid%5D/activities/route.ts#L55) | Unresolved invocation target |
| 98 | `NEXT-ISR-001` | [src/app/api/clients/\[id\]/emails/generate/route.ts:38](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/clients/%5Bid%5D/emails/generate/route.ts#L38) | Unresolved invocation target |
| 99 | `NEXT-ISR-001` | [src/app/api/clients/\[id\]/emails/reply/route.ts:21](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/clients/%5Bid%5D/emails/reply/route.ts#L21) | Unresolved invocation target |
| 100 | `NEXT-ISR-001` | [src/app/api/clients/\[id\]/emails/route.ts:22](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/clients/%5Bid%5D/emails/route.ts#L22) | Unresolved invocation target |
| 101 | `NEXT-ISR-001` | [src/app/api/clients/\[id\]/route.ts:13](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/clients/%5Bid%5D/route.ts#L13) | Unresolved invocation target |
| 102 | `NEXT-ISR-001` | [src/app/api/clients/route.ts:6](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/clients/route.ts#L6) | Unresolved invocation target |
| 103 | `NEXT-ISR-001` | [src/app/api/internal/cron-tick/route.ts:19](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/internal/cron-tick/route.ts#L19) | Unresolved invocation target |
| 104 | `NEXT-ISR-001` | [src/app/api/ios-profile/route.ts:35](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/ios-profile/route.ts#L35) | Unresolved invocation target |
| 105 | `NEXT-ISR-001` | [src/app/api/leads/\[id\]/deal/route.ts:16](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/leads/%5Bid%5D/deal/route.ts#L16) | Unsupported invocation path |
| 106 | `NEXT-ISR-001` | [src/app/api/leads/export/route.ts:53](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/leads/export/route.ts#L53) | Unsupported invocation expression |
| 107 | `NEXT-ISR-001` | [src/app/api/leads/inbox/reset/route.ts:6](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/leads/inbox/reset/route.ts#L6) | Unresolved invocation target |
| 108 | `NEXT-ISR-001` | [src/app/api/leads/stats/route.ts:6](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/leads/stats/route.ts#L6) | Unsupported invocation path |
| 109 | `NEXT-ISR-001` | [src/app/api/mcp/route.ts:607](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/mcp/route.ts#L607) | Unsupported invocation path |
| 110 | `NEXT-ISR-001` | [src/app/api/mcp/route.ts:635](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/mcp/route.ts#L635) | Unsupported invocation expression |
| 111 | `NEXT-ISR-001` | [src/app/api/outreach/automation/emergency/route.ts:13](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/emergency/route.ts#L13) | Unresolved invocation target |
| 112 | `NEXT-ISR-001` | [src/app/api/outreach/automation/emergency/route.ts:23](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/emergency/route.ts#L23) | Unsupported invocation path |
| 113 | `NEXT-ISR-001` | [src/app/api/outreach/automation/health/route.ts:309](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/health/route.ts#L309) | Unsupported invocation path |
| 114 | `NEXT-ISR-001` | [src/app/api/outreach/automation/health/route.ts:327](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/health/route.ts#L327) | Unresolved invocation target |
| 115 | `NEXT-ISR-001` | [src/app/api/outreach/automation/intake-pause/route.ts:12](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/intake-pause/route.ts#L12) | Unresolved invocation target |
| 116 | `NEXT-ISR-001` | [src/app/api/outreach/automation/intake-pause/route.ts:26](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/intake-pause/route.ts#L26) | Unsupported invocation path |
| 117 | `NEXT-ISR-001` | [src/app/api/outreach/automation/mailboxes/\[id\]/reactivate/route.ts:10](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/mailboxes/%5Bid%5D/reactivate/route.ts#L10) | Unresolved invocation target |
| 118 | `NEXT-ISR-001` | [src/app/api/outreach/automation/mailboxes/\[id\]/route.ts:7](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/mailboxes/%5Bid%5D/route.ts#L7) | Unsupported invocation path |
| 119 | `NEXT-ISR-001` | [src/app/api/outreach/automation/overview/route.ts:7](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/overview/route.ts#L7) | Unsupported invocation path |
| 120 | `NEXT-ISR-001` | [src/app/api/outreach/automation/queue/route.ts:19](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/queue/route.ts#L19) | Unsupported invocation path |
| 121 | `NEXT-ISR-001` | [src/app/api/outreach/automation/replies/sync/route.ts:7](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/automation/replies/sync/route.ts#L7) | Unsupported invocation path |
| 122 | `NEXT-ISR-001` | [src/app/api/outreach/emails/\[id\]/route.ts:9](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/emails/%5Bid%5D/route.ts#L9) | Unresolved invocation target |
| 123 | `NEXT-ISR-001` | [src/app/api/outreach/emails/route.ts:7](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/emails/route.ts#L7) | Unsupported invocation path |
| 124 | `NEXT-ISR-001` | [src/app/api/outreach/gmail/callback/route.ts:17](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/gmail/callback/route.ts#L17) | Unsupported invocation path |
| 125 | `NEXT-ISR-001` | [src/app/api/outreach/gmail/connect/route.ts:6](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/gmail/connect/route.ts#L6) | Unsupported invocation path |
| 126 | `NEXT-ISR-001` | [src/app/api/outreach/gmail/status/route.ts:7](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/outreach/gmail/status/route.ts#L7) | Unsupported invocation path |
| 127 | `NEXT-ISR-001` | [src/app/api/scrape/jobs/\[id\]/events/route.ts:6](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/scrape/jobs/%5Bid%5D/events/route.ts#L6) | Unresolved invocation target |
| 128 | `NEXT-ISR-001` | [src/app/api/scrape/jobs/\[id\]/stream/route.ts:21](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/scrape/jobs/%5Bid%5D/stream/route.ts#L21) | Unresolved invocation target |
| 129 | `NEXT-ISR-001` | [src/app/api/scrape/jobs/route.ts:6](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/scrape/jobs/route.ts#L6) | Unresolved invocation target |
| 130 | `NEXT-ISR-001` | [src/app/api/scrape/worker-health/route.ts:7](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/scrape/worker-health/route.ts#L7) | Unresolved invocation target |
| 131 | `NEXT-ISR-001` | [src/app/api/user/profile/route.ts:8](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/user/profile/route.ts#L8) | Unresolved invocation target |
| 132 | `NEXT-ISR-001` | [src/app/api/vault/bulk/route.ts:6](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/vault/bulk/route.ts#L6) | Unsupported invocation path |
| 133 | `NEXT-ISR-001` | [src/app/api/vault/leads/\[id\]/route.ts:20](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/vault/leads/%5Bid%5D/route.ts#L20) | Unresolved invocation target |
| 134 | `NEXT-ISR-001` | [src/app/api/vault/leads/\[id\]/route.ts:54](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/vault/leads/%5Bid%5D/route.ts#L54) | Unresolved invocation target |
| 135 | `NEXT-ISR-001` | [src/app/api/vault/leads/route.ts:22](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/vault/leads/route.ts#L22) | Unresolved invocation target |
| 136 | `NEXT-ISR-001` | [src/app/api/vault/leads/route.ts:101](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/api/vault/leads/route.ts#L101) | Unresolved invocation target |
| 137 | `NEXT-LINK-001` | [src/app/dashboard/page.tsx:1443](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/dashboard/page.tsx#L1443) | Cannot verify next/link#default href, as |
| 138 | `NEXT-LINK-001` | [src/app/dashboard/page.tsx:1699](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/dashboard/page.tsx#L1699) | Cannot verify next/link#default href, as |
| 139 | `NEXT-LINK-001` | [src/components/app-shell.tsx:185](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/components/app-shell.tsx#L185) | Cannot verify next/link#default href, as |
| 140 | `NEXT-LINK-001` | [src/components/app-sidebar.tsx:106](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/components/app-sidebar.tsx#L106) | Cannot verify next/link#default href, as |
| 141 | `NEXT-LINK-001` | [src/components/brand-mark.tsx:56](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/components/brand-mark.tsx#L56) | Cannot verify next/link#default href, as |
| 142 | `NEXT-RSC-001` | [src/app/clients/\[id\]/page.tsx:1](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/clients/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 143 | `NEXT-RSC-001` | [src/app/clients/page.tsx:1](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/clients/page.tsx#L1) | Unresolved nested view calls |
| 144 | `NEXT-RSC-001` | [src/app/dashboard/page.tsx:1](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 145 | `NEXT-RSC-001` | [src/app/install/page.tsx:1](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/install/page.tsx#L1) | Unresolved nested view calls |
| 146 | `NEXT-RSC-001` | [src/app/settings/page.tsx:1](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/settings/page.tsx#L1) | Unresolved nested view calls |
| 147 | `NEXT-RSC-001` | [src/app/vault/page.tsx:1](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/app/vault/page.tsx#L1) | Unresolved nested view calls |
| 148 | `REACT-013` | [src/components/system/shortcuts-modal.tsx:21](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/components/system/shortcuts-modal.tsx#L21) | Unresolved argument of react#useSyncExternalStore |
| 149 | `REACT-014` | [src/components/system/shortcuts-modal.tsx:21](https://github.com/rileyhins17/axiom-revenue-engine/blob/9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80/src/components/system/shortcuts-modal.tsx#L21) | Unresolved argument of react#useSyncExternalStore |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.1 | 0 | 225 | 145 | 1,311 |
| `react` | 19.2.3 | 0 | 131 | 2 | 0 |
| `zod` | 4.3.6 | 0 | 86 | 0 | 0 |
| `better-auth` | 1.6.29 | 0 | 1 | 2 | 0 |
| `playwright` | 1.62.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **443** | **149** | **1,311** |

<details>
<summary>Results by rule (42 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 7 | 577 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 55 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 7 | 577 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 4 | 0 | 20 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 6 | 2 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 10 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 1 | 57 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 1 | 57 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 19 | 5 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 5 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 12 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 111 | 6 | 2 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 58 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 56 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 10 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 24 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 24 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 78 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 6 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 73 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `playwright`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/playwright`, `@opennextjs/cloudflare`, `@tailwindcss/postcss`, `@types/better-sqlite3`, `@types/node`, `@types/react`, `@types/react-dom`, `better-sqlite3`, `class-variance-authority`, `clsx`, `eslint`, `eslint-config-next`, `lucide-react`, `patch-package`, `radix-ui`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/rileyhins17/axiom-revenue-engine.git
cd axiom-revenue-engine
git checkout 9fd3bf70542266a5b0cdd1e06da2c8d6f19dac80
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
