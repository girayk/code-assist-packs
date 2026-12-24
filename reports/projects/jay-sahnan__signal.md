# jay-sahnan/signal

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [jay-sahnan/signal](https://github.com/jay-sahnan/signal) |
| Commit | [`a8d1e17`](https://github.com/jay-sahnan/signal/tree/a8d1e1781036b4079bc6874ac1f0b196e406f20e) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 550 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4,135 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 785 | The code follows the rule |
| Open | 148 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3,201 | The rule does not concern this place or the installed version |
| **Total** | **4,135** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [jay-sahnan__signal.csv.gz](jay-sahnan__signal.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `CLERK-NEXT-005`, 1 place

| | |
|---|---|
| Rule | `CLERK-NEXT-005` ([source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/routeMatcher.ts#L26-L42)) |
| Severity | Warning |
| Library | `@clerk/nextjs` 7.2.7 |
| Review | Not reviewed |

**Problem.** createRouteMatcher() is deprecated since 7.5.14: it emits a deprecation warning and middleware-based path matching can diverge from how Next.js routes requests.

**Fix.** Move the auth check into each page, layout, Route Handler or Server Action that accesses protected data.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 57 | Another function builds it. |
| The call cannot be followed | 49 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 25 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The code may not run | 12 | It depends on a condition that the source does not settle. |
| The rendered output cannot be read | 5 | It comes from other components or from a condition. |
| **Total** | **148** | |

<details>
<summary>All 148 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [src/components/dashboard/outreach-chart.tsx:39](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/components/dashboard/outreach-chart.tsx#L39) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [src/components/ui/markdown.tsx:53](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/components/ui/markdown.tsx#L53) | Conditional module reachability |
| 3 | `NEXT-ACTION-001` | [src/lib/services/yc-scraper.ts:55](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/lib/services/yc-scraper.ts#L55) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [src/lib/services/yc-scraper.ts:451](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/lib/services/yc-scraper.ts#L451) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [src/lib/signals/tool-registry.ts:16](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/lib/signals/tool-registry.ts#L16) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [src/lib/signals/tool-registry.ts:32](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/lib/signals/tool-registry.ts#L32) | Conditional module reachability |
| 7 | `NEXT-CACHE-001` | [src/components/dashboard/outreach-chart.tsx:39](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/components/dashboard/outreach-chart.tsx#L39) | Conditional module reachability |
| 8 | `NEXT-CACHE-001` | [src/components/ui/markdown.tsx:53](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/components/ui/markdown.tsx#L53) | Conditional module reachability |
| 9 | `NEXT-CACHE-001` | [src/lib/services/yc-scraper.ts:55](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/lib/services/yc-scraper.ts#L55) | Conditional module reachability |
| 10 | `NEXT-CACHE-001` | [src/lib/services/yc-scraper.ts:451](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/lib/services/yc-scraper.ts#L451) | Conditional module reachability |
| 11 | `NEXT-CACHE-001` | [src/lib/signals/tool-registry.ts:16](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/lib/signals/tool-registry.ts#L16) | Conditional module reachability |
| 12 | `NEXT-CACHE-001` | [src/lib/signals/tool-registry.ts:32](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/lib/signals/tool-registry.ts#L32) | Conditional module reachability |
| 13 | `NEXT-FETCH-001` | [src/app/email-skills/swipe/page.tsx:1](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/email-skills/swipe/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [src/app/settings/billing/page.tsx:1](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/settings/billing/page.tsx#L1) | Unsupported view flow |
| 15 | `NEXT-HANDLER-001` | [src/app/.well-known/oauth-authorization-server/route.ts:8](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/.well-known/oauth-authorization-server/route.ts#L8) | Unresolved entry GET |
| 16 | `NEXT-HANDLER-001` | [src/app/.well-known/oauth-authorization-server/route.ts:8](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/.well-known/oauth-authorization-server/route.ts#L8) | Unresolved entry OPTIONS |
| 17 | `NEXT-HANDLER-001` | [src/app/.well-known/oauth-protected-resource/mcp/route.ts:8](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/.well-known/oauth-protected-resource/mcp/route.ts#L8) | Unresolved entry GET |
| 18 | `NEXT-HANDLER-001` | [src/app/.well-known/oauth-protected-resource/mcp/route.ts:8](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/.well-known/oauth-protected-resource/mcp/route.ts#L8) | Unresolved entry OPTIONS |
| 19 | `NEXT-HANDLER-001` | [src/app/api/billing/checkout/route.ts:7](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/billing/checkout/route.ts#L7) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [src/app/api/billing/manage/route.ts:7](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/billing/manage/route.ts#L7) | Unresolved result flow for POST |
| 21 | `NEXT-HANDLER-001` | [src/app/api/billing/reconcile/route.ts:9](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/billing/reconcile/route.ts#L9) | Unresolved result flow for GET |
| 22 | `NEXT-HANDLER-001` | [src/app/api/billing/reconcile/route.ts:9](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/billing/reconcile/route.ts#L9) | Unresolved result flow for POST |
| 23 | `NEXT-HANDLER-001` | [src/app/api/billing/status/route.ts:4](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/billing/status/route.ts#L4) | Unresolved result flow for GET |
| 24 | `NEXT-HANDLER-001` | [src/app/api/chat/route.ts:52](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/chat/route.ts#L52) | Unresolved result flow for POST |
| 25 | `NEXT-HANDLER-001` | [src/app/api/chat/summarize/route.ts:11](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/chat/summarize/route.ts#L11) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [src/app/api/companies/\[id\]/classify-departments/route.ts:14](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/companies/%5Bid%5D/classify-departments/route.ts#L14) | Unresolved result flow for POST |
| 27 | `NEXT-HANDLER-001` | [src/app/api/companies/\[id\]/find-more-people/route.ts:9](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/companies/%5Bid%5D/find-more-people/route.ts#L9) | Unresolved result flow for POST |
| 28 | `NEXT-HANDLER-001` | [src/app/api/companies/\[id\]/website/route.ts:12](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/companies/%5Bid%5D/website/route.ts#L12) | Unresolved result flow for PATCH |
| 29 | `NEXT-HANDLER-001` | [src/app/api/companies/backfill-orgs/route.ts:94](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/companies/backfill-orgs/route.ts#L94) | Unresolved result flow for POST |
| 30 | `NEXT-HANDLER-001` | [src/app/api/dashboard/route.ts:15](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/dashboard/route.ts#L15) | Unresolved result flow for GET |
| 31 | `NEXT-HANDLER-001` | [src/app/api/email/record-verified/route.ts:14](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/email/record-verified/route.ts#L14) | Unresolved result flow for POST |
| 32 | `NEXT-HANDLER-001` | [src/app/api/enrich-company/route.ts:74](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/enrich-company/route.ts#L74) | Unresolved result flow for POST |
| 33 | `NEXT-HANDLER-001` | [src/app/api/enrich/bulk/route.ts:43](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/enrich/bulk/route.ts#L43) | Unresolved result flow for POST |
| 34 | `NEXT-HANDLER-001` | [src/app/api/enrich/route.ts:70](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/enrich/route.ts#L70) | Unresolved result flow for POST |
| 35 | `NEXT-HANDLER-001` | [src/app/api/find-contacts/route.ts:9](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/find-contacts/route.ts#L9) | Unresolved result flow for POST |
| 36 | `NEXT-HANDLER-001` | [src/app/api/find-email/bulk/route.ts:29](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/find-email/bulk/route.ts#L29) | Unresolved result flow for POST |
| 37 | `NEXT-HANDLER-001` | [src/app/api/find-email/route.ts:16](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/find-email/route.ts#L16) | Unresolved result flow for POST |
| 38 | `NEXT-HANDLER-001` | [src/app/api/health/route.ts:18](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/health/route.ts#L18) | Unresolved result for GET |
| 39 | `NEXT-HANDLER-001` | [src/app/api/import-csv/route.ts:14](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/import-csv/route.ts#L14) | Unresolved result flow for POST |
| 40 | `NEXT-HANDLER-001` | [src/app/api/integrations/status/route.ts:25](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/integrations/status/route.ts#L25) | Unresolved result flow for GET |
| 41 | `NEXT-HANDLER-001` | [src/app/api/jobs/run/route.ts:11](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/jobs/run/route.ts#L11) | Unresolved result flow for POST |
| 42 | `NEXT-HANDLER-001` | [src/app/api/jobs/tick/route.ts:49](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/jobs/tick/route.ts#L49) | Unresolved result for GET |
| 43 | `NEXT-HANDLER-001` | [src/app/api/jobs/tick/route.ts:52](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/jobs/tick/route.ts#L52) | Unresolved result for POST |
| 44 | `NEXT-HANDLER-001` | [src/app/api/learnings/\[id\]/route.ts:13](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/learnings/%5Bid%5D/route.ts#L13) | Unresolved result flow for PATCH |
| 45 | `NEXT-HANDLER-001` | [src/app/api/learnings/route.ts:11](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/learnings/route.ts#L11) | Unresolved result flow for GET |
| 46 | `NEXT-HANDLER-001` | [src/app/api/learnings/suppressions/\[id\]/route.ts:9](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/learnings/suppressions/%5Bid%5D/route.ts#L9) | Unresolved result flow for DELETE |
| 47 | `NEXT-HANDLER-001` | [src/app/api/mcp/\[transport\]/route.ts:56](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/mcp/%5Btransport%5D/route.ts#L56) | Unresolved result flow for DELETE |
| 48 | `NEXT-HANDLER-001` | [src/app/api/mcp/\[transport\]/route.ts:56](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/mcp/%5Btransport%5D/route.ts#L56) | Unresolved result flow for GET |
| 49 | `NEXT-HANDLER-001` | [src/app/api/mcp/\[transport\]/route.ts:56](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/mcp/%5Btransport%5D/route.ts#L56) | Unresolved result flow for POST |
| 50 | `NEXT-HANDLER-001` | [src/app/api/outreach/activity/\[id\]/route.ts:37](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/outreach/activity/%5Bid%5D/route.ts#L37) | Unresolved result flow for GET |
| 51 | `NEXT-HANDLER-001` | [src/app/api/outreach/activity/route.ts:95](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/outreach/activity/route.ts#L95) | Unresolved result flow for GET |
| 52 | `NEXT-HANDLER-001` | [src/app/api/outreach/regenerate/route.ts:19](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/outreach/regenerate/route.ts#L19) | Unresolved result flow for POST |
| 53 | `NEXT-HANDLER-001` | [src/app/api/outreach/send-now/route.ts:25](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/outreach/send-now/route.ts#L25) | Unresolved result flow for POST |
| 54 | `NEXT-HANDLER-001` | [src/app/api/people/\[id\]/from-company/route.ts:34](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/people/%5Bid%5D/from-company/route.ts#L34) | Unresolved result flow for DELETE |
| 55 | `NEXT-HANDLER-001` | [src/app/api/people/\[id\]/route.ts:18](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/people/%5Bid%5D/route.ts#L18) | Unresolved result flow for PATCH |
| 56 | `NEXT-HANDLER-001` | [src/app/api/people/\[id\]/to-company/route.ts:23](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/people/%5Bid%5D/to-company/route.ts#L23) | Unresolved result flow for POST |
| 57 | `NEXT-HANDLER-001` | [src/app/api/people/orphans/route.ts:13](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/people/orphans/route.ts#L13) | Unresolved result flow for GET |
| 58 | `NEXT-HANDLER-001` | [src/app/api/profile/research-facts/route.ts:29](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/profile/research-facts/route.ts#L29) | Unresolved result flow for POST |
| 59 | `NEXT-HANDLER-001` | [src/app/api/refresh-scores/route.ts:22](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/refresh-scores/route.ts#L22) | Unresolved result flow for POST |
| 60 | `NEXT-HANDLER-001` | [src/app/api/settings/costs/route.ts:6](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/settings/costs/route.ts#L6) | Unresolved result flow for GET |
| 61 | `NEXT-HANDLER-001` | [src/app/api/settings/email/route.ts:13](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/settings/email/route.ts#L13) | Unresolved result flow for GET |
| 62 | `NEXT-HANDLER-001` | [src/app/api/settings/email/route.ts:65](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/settings/email/route.ts#L65) | Unresolved result flow for POST |
| 63 | `NEXT-HANDLER-001` | [src/app/api/settings/email/test/route.ts:58](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/settings/email/test/route.ts#L58) | Unresolved result flow for GET |
| 64 | `NEXT-HANDLER-001` | [src/app/api/settings/email/test/route.ts:92](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/settings/email/test/route.ts#L92) | Unresolved result flow for POST |
| 65 | `NEXT-HANDLER-001` | [src/app/api/tracking/\[trackingConfigId\]/run/route.ts:6](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/tracking/%5BtrackingConfigId%5D/run/route.ts#L6) | Unresolved result flow for POST |
| 66 | `NEXT-HANDLER-001` | [src/app/api/webhooks/stripe/route.ts:25](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/webhooks/stripe/route.ts#L25) | Unresolved result flow for POST |
| 67 | `NEXT-HANDLER-001` | [src/app/api/workspace/route.ts:3](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/workspace/route.ts#L3) | Unresolved result flow for POST |
| 68 | `NEXT-IMAGE-001` | [src/components/campaign/companies-list.tsx:587](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/components/campaign/companies-list.tsx#L587) | Cannot verify next/image#default width, height |
| 69 | `NEXT-IMAGE-001` | [src/components/campaign/companies-list.tsx:1369](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/components/campaign/companies-list.tsx#L1369) | Cannot verify next/image#default width, height |
| 70 | `NEXT-ISR-001` | [src/app/.well-known/oauth-authorization-server/route.ts:8](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/.well-known/oauth-authorization-server/route.ts#L8) | Unresolved entry GET |
| 71 | `NEXT-ISR-001` | [src/app/.well-known/oauth-authorization-server/route.ts:8](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/.well-known/oauth-authorization-server/route.ts#L8) | Unresolved entry OPTIONS |
| 72 | `NEXT-ISR-001` | [src/app/.well-known/oauth-protected-resource/mcp/route.ts:8](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/.well-known/oauth-protected-resource/mcp/route.ts#L8) | Unresolved entry GET |
| 73 | `NEXT-ISR-001` | [src/app/.well-known/oauth-protected-resource/mcp/route.ts:8](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/.well-known/oauth-protected-resource/mcp/route.ts#L8) | Unresolved entry OPTIONS |
| 74 | `NEXT-ISR-001` | [src/app/api/billing/checkout/route.ts:7](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/billing/checkout/route.ts#L7) | Unsupported invocation path |
| 75 | `NEXT-ISR-001` | [src/app/api/billing/manage/route.ts:7](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/billing/manage/route.ts#L7) | Unsupported invocation path |
| 76 | `NEXT-ISR-001` | [src/app/api/billing/reconcile/route.ts:9](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/billing/reconcile/route.ts#L9) | Unresolved invocation target |
| 77 | `NEXT-ISR-001` | [src/app/api/billing/reconcile/route.ts:51](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/billing/reconcile/route.ts#L51) | Unresolved invocation target |
| 78 | `NEXT-ISR-001` | [src/app/api/billing/status/route.ts:4](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/billing/status/route.ts#L4) | Unsupported invocation path |
| 79 | `NEXT-ISR-001` | [src/app/api/chat/route.ts:52](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/chat/route.ts#L52) | Unresolved invocation target |
| 80 | `NEXT-ISR-001` | [src/app/api/chat/summarize/route.ts:11](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/chat/summarize/route.ts#L11) | Unresolved invocation target |
| 81 | `NEXT-ISR-001` | [src/app/api/companies/\[id\]/classify-departments/route.ts:14](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/companies/%5Bid%5D/classify-departments/route.ts#L14) | Unsupported invocation path |
| 82 | `NEXT-ISR-001` | [src/app/api/companies/\[id\]/find-more-people/route.ts:9](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/companies/%5Bid%5D/find-more-people/route.ts#L9) | Unsupported invocation path |
| 83 | `NEXT-ISR-001` | [src/app/api/companies/\[id\]/website/route.ts:12](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/companies/%5Bid%5D/website/route.ts#L12) | Unresolved invocation target |
| 84 | `NEXT-ISR-001` | [src/app/api/companies/backfill-orgs/route.ts:94](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/companies/backfill-orgs/route.ts#L94) | Unresolved invocation target |
| 85 | `NEXT-ISR-001` | [src/app/api/dashboard/route.ts:15](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/dashboard/route.ts#L15) | Unresolved invocation target |
| 86 | `NEXT-ISR-001` | [src/app/api/email/record-verified/route.ts:14](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/email/record-verified/route.ts#L14) | Unresolved invocation target |
| 87 | `NEXT-ISR-001` | [src/app/api/enrich-company/route.ts:74](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/enrich-company/route.ts#L74) | Unsupported invocation path |
| 88 | `NEXT-ISR-001` | [src/app/api/enrich/bulk/route.ts:43](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/enrich/bulk/route.ts#L43) | Unsupported invocation path |
| 89 | `NEXT-ISR-001` | [src/app/api/enrich/route.ts:70](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/enrich/route.ts#L70) | Unsupported invocation path |
| 90 | `NEXT-ISR-001` | [src/app/api/find-contacts/route.ts:9](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/find-contacts/route.ts#L9) | Unsupported invocation path |
| 91 | `NEXT-ISR-001` | [src/app/api/find-email/bulk/route.ts:29](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/find-email/bulk/route.ts#L29) | Unresolved invocation target |
| 92 | `NEXT-ISR-001` | [src/app/api/find-email/route.ts:16](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/find-email/route.ts#L16) | Unresolved invocation target |
| 93 | `NEXT-ISR-001` | [src/app/api/health/route.ts:17](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/health/route.ts#L17) | Unresolved invocation target |
| 94 | `NEXT-ISR-001` | [src/app/api/import-csv/route.ts:14](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/import-csv/route.ts#L14) | Unsupported invocation path |
| 95 | `NEXT-ISR-001` | [src/app/api/integrations/status/route.ts:25](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/integrations/status/route.ts#L25) | Unresolved invocation target |
| 96 | `NEXT-ISR-001` | [src/app/api/jobs/run/route.ts:11](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/jobs/run/route.ts#L11) | Unresolved invocation target |
| 97 | `NEXT-ISR-001` | [src/app/api/jobs/tick/route.ts:48](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/jobs/tick/route.ts#L48) | Unresolved invocation target |
| 98 | `NEXT-ISR-001` | [src/app/api/jobs/tick/route.ts:51](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/jobs/tick/route.ts#L51) | Unresolved invocation target |
| 99 | `NEXT-ISR-001` | [src/app/api/learnings/\[id\]/route.ts:13](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/learnings/%5Bid%5D/route.ts#L13) | Unresolved invocation target |
| 100 | `NEXT-ISR-001` | [src/app/api/learnings/route.ts:11](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/learnings/route.ts#L11) | Unresolved invocation target |
| 101 | `NEXT-ISR-001` | [src/app/api/learnings/suppressions/\[id\]/route.ts:9](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/learnings/suppressions/%5Bid%5D/route.ts#L9) | Unresolved invocation target |
| 102 | `NEXT-ISR-001` | [src/app/api/mcp/\[transport\]/route.ts:68](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/mcp/%5Btransport%5D/route.ts#L68) | Unresolved invocation target |
| 103 | `NEXT-ISR-001` | [src/app/api/mcp/\[transport\]/route.ts:69](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/mcp/%5Btransport%5D/route.ts#L69) | Unresolved invocation target |
| 104 | `NEXT-ISR-001` | [src/app/api/mcp/\[transport\]/route.ts:70](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/mcp/%5Btransport%5D/route.ts#L70) | Unresolved invocation target |
| 105 | `NEXT-ISR-001` | [src/app/api/outreach/activity/\[id\]/route.ts:37](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/outreach/activity/%5Bid%5D/route.ts#L37) | Unresolved invocation target |
| 106 | `NEXT-ISR-001` | [src/app/api/outreach/activity/route.ts:95](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/outreach/activity/route.ts#L95) | Unresolved invocation target |
| 107 | `NEXT-ISR-001` | [src/app/api/outreach/regenerate/route.ts:19](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/outreach/regenerate/route.ts#L19) | Unsupported invocation path |
| 108 | `NEXT-ISR-001` | [src/app/api/outreach/send-now/route.ts:25](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/outreach/send-now/route.ts#L25) | Unresolved invocation target |
| 109 | `NEXT-ISR-001` | [src/app/api/people/\[id\]/from-company/route.ts:34](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/people/%5Bid%5D/from-company/route.ts#L34) | Unresolved invocation target |
| 110 | `NEXT-ISR-001` | [src/app/api/people/\[id\]/route.ts:18](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/people/%5Bid%5D/route.ts#L18) | Unresolved invocation target |
| 111 | `NEXT-ISR-001` | [src/app/api/people/\[id\]/to-company/route.ts:23](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/people/%5Bid%5D/to-company/route.ts#L23) | Unresolved invocation target |
| 112 | `NEXT-ISR-001` | [src/app/api/people/orphans/route.ts:13](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/people/orphans/route.ts#L13) | Unresolved invocation target |
| 113 | `NEXT-ISR-001` | [src/app/api/profile/research-facts/route.ts:29](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/profile/research-facts/route.ts#L29) | Unresolved invocation target |
| 114 | `NEXT-ISR-001` | [src/app/api/refresh-scores/route.ts:22](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/refresh-scores/route.ts#L22) | Unresolved invocation target |
| 115 | `NEXT-ISR-001` | [src/app/api/settings/costs/route.ts:6](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/settings/costs/route.ts#L6) | Unresolved invocation target |
| 116 | `NEXT-ISR-001` | [src/app/api/settings/email/route.ts:13](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/settings/email/route.ts#L13) | Unresolved invocation target |
| 117 | `NEXT-ISR-001` | [src/app/api/settings/email/route.ts:65](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/settings/email/route.ts#L65) | Unresolved invocation target |
| 118 | `NEXT-ISR-001` | [src/app/api/settings/email/test/route.ts:58](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/settings/email/test/route.ts#L58) | Unresolved invocation target |
| 119 | `NEXT-ISR-001` | [src/app/api/settings/email/test/route.ts:92](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/settings/email/test/route.ts#L92) | Unresolved invocation target |
| 120 | `NEXT-ISR-001` | [src/app/api/tracking/\[trackingConfigId\]/run/route.ts:6](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/tracking/%5BtrackingConfigId%5D/run/route.ts#L6) | Unresolved invocation target |
| 121 | `NEXT-ISR-001` | [src/app/api/webhooks/stripe/route.ts:25](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/webhooks/stripe/route.ts#L25) | Unresolved invocation target |
| 122 | `NEXT-ISR-001` | [src/app/api/workspace/route.ts:3](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/workspace/route.ts#L3) | Unsupported invocation path |
| 123 | `NEXT-LINK-001` | [src/components/chat/tool-call-card.tsx:205](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/components/chat/tool-call-card.tsx#L205) | Cannot verify next/link#default href, as |
| 124 | `NEXT-LINK-001` | [src/components/safe-link.tsx:22](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/components/safe-link.tsx#L22) | Cannot verify next/link#default href, as |
| 125 | `NEXT-LINK-001` | [src/components/ui/markdown.tsx:68](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/components/ui/markdown.tsx#L68) | Cannot verify next/link#default href, as |
| 126 | `NEXT-RSC-001` | [src/app/email-skills/swipe/page.tsx:1](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/email-skills/swipe/page.tsx#L1) | Unresolved nested view calls |
| 127 | `NEXT-RSC-001` | [src/app/settings/billing/page.tsx:1](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/settings/billing/page.tsx#L1) | Unsupported view flow |
| 128 | `NEXT-SCRIPT-001` | [src/app/settings/billing/page.tsx:1](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/settings/billing/page.tsx#L1) | Unsupported view flow |
| 129 | `STRIPE-002` | [src/lib/billing/stripe.ts:6](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/lib/billing/stripe.ts#L6) | Unresolved argument of stripe#default |
| 130 | `STRIPE-011` | [src/app/api/webhooks/stripe/route.ts:33](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/webhooks/stripe/route.ts#L33) | Unresolved argument of stripe#default |
| 131 | `STRIPE-012` | [src/app/api/webhooks/stripe/route.ts:33](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/webhooks/stripe/route.ts#L33) | Unresolved argument of stripe#default |
| 132 | `STRIPE-013` | [src/app/api/webhooks/stripe/route.ts:33](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/app/api/webhooks/stripe/route.ts#L33) | Unresolved argument of stripe#default |
| 133 | `STRIPE-015` | [src/lib/billing/checkout.ts:85](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/lib/billing/checkout.ts#L85) | Unresolved argument of stripe#default |
| 134 | `STRIPE-015` | [src/lib/billing/prepaid-checkout.ts:96](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/lib/billing/prepaid-checkout.ts#L96) | Unresolved argument of stripe#default |
| 135 | `STRIPE-018` | [src/lib/billing/checkout.ts:85](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/lib/billing/checkout.ts#L85) | Cannot verify stripe#default payment_method_types |
| 136 | `STRIPE-018` | [src/lib/billing/prepaid-checkout.ts:96](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/lib/billing/prepaid-checkout.ts#L96) | Cannot verify stripe#default payment_method_types |
| 137 | `SUPABASE-002` | [e2e/api.auth.test.ts:67](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/e2e/api.auth.test.ts#L67) | Unresolved argument of @supabase/supabase-js#createClient |
| 138 | `SUPABASE-002` | [e2e/api.auth.test.ts:77](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/e2e/api.auth.test.ts#L77) | Unresolved argument of @supabase/supabase-js#createClient |
| 139 | `SUPABASE-002` | [e2e/helpers.ts:52](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/e2e/helpers.ts#L52) | Unresolved argument of @supabase/supabase-js#createClient |
| 140 | `SUPABASE-002` | [scripts/audit-data-quality.ts:44](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/scripts/audit-data-quality.ts#L44) | Unresolved argument of @supabase/supabase-js#createClient |
| 141 | `SUPABASE-002` | [scripts/test-signal-recipe.ts:39](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/scripts/test-signal-recipe.ts#L39) | Unresolved argument of @supabase/supabase-js#createClient |
| 142 | `SUPABASE-002` | [src/lib/supabase/admin.ts:31](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/lib/supabase/admin.ts#L31) | Unresolved argument of @supabase/supabase-js#createClient |
| 143 | `SUPABASE-003` | [e2e/api.auth.test.ts:67](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/e2e/api.auth.test.ts#L67) | Unresolved argument of @supabase/supabase-js#createClient |
| 144 | `SUPABASE-003` | [e2e/api.auth.test.ts:77](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/e2e/api.auth.test.ts#L77) | Unresolved argument of @supabase/supabase-js#createClient |
| 145 | `SUPABASE-003` | [e2e/helpers.ts:52](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/e2e/helpers.ts#L52) | Unresolved argument of @supabase/supabase-js#createClient |
| 146 | `SUPABASE-003` | [scripts/audit-data-quality.ts:44](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/scripts/audit-data-quality.ts#L44) | Unresolved argument of @supabase/supabase-js#createClient |
| 147 | `SUPABASE-003` | [scripts/test-signal-recipe.ts:39](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/scripts/test-signal-recipe.ts#L39) | Unresolved argument of @supabase/supabase-js#createClient |
| 148 | `SUPABASE-003` | [src/lib/supabase/admin.ts:31](https://github.com/jay-sahnan/signal/blob/a8d1e1781036b4079bc6874ac1f0b196e406f20e/src/lib/supabase/admin.ts#L31) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.6 | 0 | 337 | 128 | 1,768 |
| `vitest` | 4.1.4 | 0 | 0 | 0 | 690 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 558 |
| `react` | 19.2.3 | 0 | 231 | 0 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 184 | 0 | 46 |
| `ai` | 6.0.168 | 0 | 0 | 0 | 126 |
| `@supabase/supabase-js` | 2.104.0 | 0 | 7 | 12 | 0 |
| `stripe` | 23.0.0 | 0 | 7 | 8 | 1 |
| `@clerk/nextjs` | 7.2.7 | 1 | 10 | 0 | 0 |
| `nodemailer` | 9.0.3 | 0 | 0 | 0 | 11 |
| `@vitejs/plugin-react` | 6.0.1 | 0 | 6 | 0 | 1 |
| `jose` | 6.2.10 | 0 | 3 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.3 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **785** | **148** | **3,201** |

<details>
<summary>Results by rule (99 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 0 | 0 | 1 |
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 24 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 0 | 0 | 77 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 24 |
| [`CLERK-NEXT-001`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`CLERK-NEXT-005`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/routeMatcher.ts#L26-L42) | 1 | 0 | 0 | 0 |
| [`CLERK-NEXT-006`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/auth.ts#L74-L81) | 0 | 9 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 6 | 792 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 63 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 6 | 792 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 28 | 0 | 12 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 2 | 14 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 12 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 53 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 2 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 53 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 11 | 3 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 20 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REWRITE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L290-L313) | 0 | 3 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 190 | 2 | 14 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 53 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 65 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 1 | 17 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 0 | 0 | 1 |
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
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 3 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 68 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 21 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 131 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 1 | 0 | 0 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 1 | 0 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 1 | 0 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 1 | 0 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 3 | 2 | 0 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 2 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 6 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 6 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 6 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 46 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 46 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 46 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 37 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 8 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 46 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 25 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 172 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 72 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 415 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 5 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 2 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 2 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 136 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 40 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 47 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 331 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ai` 6.0.168 (rules cover 7.x), `nodemailer` 9.0.3 (rules cover 10.x), `vitest` 4.1.4 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `zod`, so their rules did not run.
- **No rule pack.** 54 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/anthropic`, `@ai-sdk/react`, `@base-ui/react`, `@browserbasehq/sdk`, `@browserbasehq/sdk-functions`, `@browserbasehq/stagehand`, `@clerk/backend`, `@clerk/mcp-tools`, `@clerk/testing`, `@clerk/ui`, `@modelcontextprotocol/sdk`, `@playwright/test`, `@supabase/ssr`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@testing-library/jest-dom`, `@types/json-schema`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `cheerio`, `class-variance-authority`, `clsx`, `dotenv`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `exa-js`, `geist`, `husky`, `imapflow`, `jsdom`, `lint-staged`, `lucide-react`, `mcp-handler`, `next-themes`, `playwright-core`, `posthog-js`, `posthog-node`, `prettier`, `react-markdown`, `reactflow`, `recharts`, `remark-gfm`, `shadcn`, `sonner`, `svix`, `tailwind-merge`, `tldts`, `tsx`, `tw-animate-css`, `typescript`, `undici`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/jay-sahnan/signal.git
cd signal
git checkout a8d1e1781036b4079bc6874ac1f0b196e406f20e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
