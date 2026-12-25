# DylanSolarteR/sigue-tu-cobro

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [DylanSolarteR/sigue-tu-cobro](https://github.com/DylanSolarteR/sigue-tu-cobro) |
| Commit | [`73c8be8`](https://github.com/DylanSolarteR/sigue-tu-cobro/tree/73c8be88fe38f3247877e7ca0811d8179adcda57) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 175 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,530 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 808 | The code follows the rule |
| Open | 75 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 646 | The rule does not concern this place or the installed version |
| **Total** | **1,530** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DylanSolarteR__sigue-tu-cobro.csv](DylanSolarteR__sigue-tu-cobro.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `CLERK-NEXT-005`, 1 place

| | |
|---|---|
| Rule | `CLERK-NEXT-005` ([source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/routeMatcher.ts#L26-L42)) |
| Severity | Warning |
| Library | `@clerk/nextjs` 7.9.25 |
| Review | Confirmed by reading the code |

**Problem.** createRouteMatcher() is deprecated since 7.5.14: it emits a deprecation warning and middleware-based path matching can diverge from how Next.js routes requests.

**Fix.** Move the auth check into each page, layout, Route Handler or Server Action that accesses protected data.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 44 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The code may not run | 10 | It depends on a condition that the source does not settle. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| An export or result cannot be read | 3 | Another function builds it. |
| A configuration value cannot be read | 1 | For example, a function builds the configuration. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **75** | |

<details>
<summary>All 75 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MYSQL2-002` | [src/server/db/index.ts:20](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/db/index.ts#L20) | A condition decides whether mysql2/promise#createPool runs |
| 2 | `MYSQL2-003` | [src/server/db/index.ts:20](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/db/index.ts#L20) | A condition decides whether mysql2/promise#createPool runs |
| 3 | `MYSQL2-003` | [src/server/restore/database.ts:24](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/restore/database.ts#L24) | Cannot verify mysql2/promise#createConnection maxPreparedStatements |
| 4 | `NEXT-ACTION-001` | [src/app/tests/e2e/harness/store.ts:10](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/app/tests/e2e/harness/store.ts#L10) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [src/app/tests/e2e/harness/store.ts:11](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/app/tests/e2e/harness/store.ts#L11) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [src/app/tests/e2e/harness/store.ts:21](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/app/tests/e2e/harness/store.ts#L21) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [src/app/tests/e2e/harness/store.ts:36](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/app/tests/e2e/harness/store.ts#L36) | Conditional module reachability |
| 8 | `NEXT-ACTION-001` | [src/app/tests/e2e/harness/store.ts:37](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/app/tests/e2e/harness/store.ts#L37) | Conditional module reachability |
| 9 | `NEXT-CACHE-001` | [src/app/tests/e2e/harness/store.ts:10](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/app/tests/e2e/harness/store.ts#L10) | Conditional module reachability |
| 10 | `NEXT-CACHE-001` | [src/app/tests/e2e/harness/store.ts:11](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/app/tests/e2e/harness/store.ts#L11) | Conditional module reachability |
| 11 | `NEXT-CACHE-001` | [src/app/tests/e2e/harness/store.ts:21](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/app/tests/e2e/harness/store.ts#L21) | Conditional module reachability |
| 12 | `NEXT-CACHE-001` | [src/app/tests/e2e/harness/store.ts:36](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/app/tests/e2e/harness/store.ts#L36) | Conditional module reachability |
| 13 | `NEXT-CACHE-001` | [src/app/tests/e2e/harness/store.ts:37](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/app/tests/e2e/harness/store.ts#L37) | Conditional module reachability |
| 14 | `NEXT-CONFIG-002` | [next.config.js:15](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/next.config.js#L15) | Unresolved configuration field distDir |
| 15 | `NEXT-FETCH-001` | [src/app/(dashboard)/dashboard/resumen/page.tsx:1](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/app/%28dashboard%29/dashboard/resumen/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [src/app/page.tsx:1](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/app/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-HANDLER-001` | [src/app/api/e2e-control/route.ts:3](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/app/api/e2e-control/route.ts#L3) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [src/app/api/trpc/\[trpc\]/route.ts:19](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/app/api/trpc/%5Btrpc%5D/route.ts#L19) | Unresolved result for GET |
| 19 | `NEXT-HANDLER-001` | [src/app/api/trpc/\[trpc\]/route.ts:19](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/app/api/trpc/%5Btrpc%5D/route.ts#L19) | Unresolved result for POST |
| 20 | `NEXT-ISR-001` | [src/app/api/e2e-control/route.ts:3](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/app/api/e2e-control/route.ts#L3) | Unresolved invocation target |
| 21 | `NEXT-LINK-001` | [src/app/(dashboard)/dashboard/resumen/page.tsx:22](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/app/%28dashboard%29/dashboard/resumen/page.tsx#L22) | Cannot verify next/link#default href, as |
| 22 | `NEXT-LINK-001` | [src/components/SidebarDashboard.tsx:52](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/components/SidebarDashboard.tsx#L52) | Cannot verify next/link#default href, as |
| 23 | `NEXT-LINK-001` | [src/components/SidebarDashboard.tsx:120](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/components/SidebarDashboard.tsx#L120) | Cannot verify next/link#default href, as |
| 24 | `NEXT-RSC-001` | [src/app/(dashboard)/dashboard/resumen/page.tsx:1](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/app/%28dashboard%29/dashboard/resumen/page.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-RSC-001` | [src/app/page.tsx:1](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/app/page.tsx#L1) | Unresolved nested view calls |
| 26 | `TQ-QUERY-002` | [src/trpc/react.tsx:64](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/trpc/react.tsx#L64) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 27 | `TRPC-009` | [src/server/api/trpc.ts:42](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/trpc.ts#L42) | Cannot verify @trpc/server#initTRPC.context transformer |
| 28 | `TRPC-010` | [src/server/api/routers/actor.ts:168](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/actor.ts#L168) | A condition decides whether @trpc/server#TRPCError runs |
| 29 | `TRPC-010` | [src/server/api/routers/billing-statement-item.ts:33](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L33) | A condition decides whether @trpc/server#TRPCError runs |
| 30 | `TRPC-010` | [src/server/api/routers/billing-statement-item.ts:42](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L42) | A condition decides whether @trpc/server#TRPCError runs |
| 31 | `TRPC-010` | [src/server/api/routers/billing-statement-item.ts:45](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L45) | A condition decides whether @trpc/server#TRPCError runs |
| 32 | `TRPC-010` | [src/server/api/routers/billing-statement-item.ts:48](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L48) | A condition decides whether @trpc/server#TRPCError runs |
| 33 | `TRPC-010` | [src/server/api/routers/billing-statement-item.ts:53](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L53) | A condition decides whether @trpc/server#TRPCError runs |
| 34 | `TRPC-010` | [src/server/api/routers/billing-statement-item.ts:62](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L62) | A condition decides whether @trpc/server#TRPCError runs |
| 35 | `TRPC-010` | [src/server/api/routers/billing-statement-item.ts:63](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L63) | A condition decides whether @trpc/server#TRPCError runs |
| 36 | `TRPC-010` | [src/server/api/routers/billing-statement.ts:310](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement.ts#L310) | A condition decides whether @trpc/server#TRPCError runs |
| 37 | `TRPC-010` | [src/server/api/routers/billing-statement.ts:328](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement.ts#L328) | A condition decides whether @trpc/server#TRPCError runs |
| 38 | `TRPC-010` | [src/server/api/routers/billing-statement.ts:384](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement.ts#L384) | A condition decides whether @trpc/server#TRPCError runs |
| 39 | `TRPC-010` | [src/server/api/routers/billing-statement.ts:440](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement.ts#L440) | A condition decides whether @trpc/server#TRPCError runs |
| 40 | `TRPC-010` | [src/server/api/routers/billing-statement.ts:483](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement.ts#L483) | A condition decides whether @trpc/server#TRPCError runs |
| 41 | `TRPC-010` | [src/server/api/routers/billing-statement.ts:488](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement.ts#L488) | A condition decides whether @trpc/server#TRPCError runs |
| 42 | `TRPC-011` | [src/server/api/routers/actor.ts:168](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/actor.ts#L168) | A condition decides whether @trpc/server#TRPCError runs |
| 43 | `TRPC-011` | [src/server/api/routers/billing-statement-item.ts:33](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L33) | A condition decides whether @trpc/server#TRPCError runs |
| 44 | `TRPC-011` | [src/server/api/routers/billing-statement-item.ts:42](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L42) | A condition decides whether @trpc/server#TRPCError runs |
| 45 | `TRPC-011` | [src/server/api/routers/billing-statement-item.ts:45](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L45) | A condition decides whether @trpc/server#TRPCError runs |
| 46 | `TRPC-011` | [src/server/api/routers/billing-statement-item.ts:48](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L48) | A condition decides whether @trpc/server#TRPCError runs |
| 47 | `TRPC-011` | [src/server/api/routers/billing-statement-item.ts:53](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L53) | A condition decides whether @trpc/server#TRPCError runs |
| 48 | `TRPC-011` | [src/server/api/routers/billing-statement-item.ts:62](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L62) | A condition decides whether @trpc/server#TRPCError runs |
| 49 | `TRPC-011` | [src/server/api/routers/billing-statement-item.ts:63](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L63) | A condition decides whether @trpc/server#TRPCError runs |
| 50 | `TRPC-011` | [src/server/api/routers/billing-statement.ts:310](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement.ts#L310) | A condition decides whether @trpc/server#TRPCError runs |
| 51 | `TRPC-011` | [src/server/api/routers/billing-statement.ts:328](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement.ts#L328) | A condition decides whether @trpc/server#TRPCError runs |
| 52 | `TRPC-011` | [src/server/api/routers/billing-statement.ts:384](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement.ts#L384) | A condition decides whether @trpc/server#TRPCError runs |
| 53 | `TRPC-011` | [src/server/api/routers/billing-statement.ts:440](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement.ts#L440) | A condition decides whether @trpc/server#TRPCError runs |
| 54 | `TRPC-011` | [src/server/api/routers/billing-statement.ts:483](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement.ts#L483) | A condition decides whether @trpc/server#TRPCError runs |
| 55 | `TRPC-011` | [src/server/api/routers/billing-statement.ts:488](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement.ts#L488) | A condition decides whether @trpc/server#TRPCError runs |
| 56 | `TRPC-012` | [src/server/api/routers/actor.ts:168](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/actor.ts#L168) | A condition decides whether @trpc/server#TRPCError runs |
| 57 | `TRPC-012` | [src/server/api/routers/billing-statement-item.ts:33](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L33) | A condition decides whether @trpc/server#TRPCError runs |
| 58 | `TRPC-012` | [src/server/api/routers/billing-statement-item.ts:42](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L42) | A condition decides whether @trpc/server#TRPCError runs |
| 59 | `TRPC-012` | [src/server/api/routers/billing-statement-item.ts:45](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L45) | A condition decides whether @trpc/server#TRPCError runs |
| 60 | `TRPC-012` | [src/server/api/routers/billing-statement-item.ts:48](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L48) | A condition decides whether @trpc/server#TRPCError runs |
| 61 | `TRPC-012` | [src/server/api/routers/billing-statement-item.ts:53](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L53) | A condition decides whether @trpc/server#TRPCError runs |
| 62 | `TRPC-012` | [src/server/api/routers/billing-statement-item.ts:62](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L62) | A condition decides whether @trpc/server#TRPCError runs |
| 63 | `TRPC-012` | [src/server/api/routers/billing-statement-item.ts:63](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement-item.ts#L63) | A condition decides whether @trpc/server#TRPCError runs |
| 64 | `TRPC-012` | [src/server/api/routers/billing-statement.ts:310](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement.ts#L310) | A condition decides whether @trpc/server#TRPCError runs |
| 65 | `TRPC-012` | [src/server/api/routers/billing-statement.ts:328](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement.ts#L328) | A condition decides whether @trpc/server#TRPCError runs |
| 66 | `TRPC-012` | [src/server/api/routers/billing-statement.ts:384](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement.ts#L384) | A condition decides whether @trpc/server#TRPCError runs |
| 67 | `TRPC-012` | [src/server/api/routers/billing-statement.ts:440](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement.ts#L440) | A condition decides whether @trpc/server#TRPCError runs |
| 68 | `TRPC-012` | [src/server/api/routers/billing-statement.ts:483](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement.ts#L483) | A condition decides whether @trpc/server#TRPCError runs |
| 69 | `TRPC-012` | [src/server/api/routers/billing-statement.ts:488](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/server/api/routers/billing-statement.ts#L488) | A condition decides whether @trpc/server#TRPCError runs |
| 70 | `ZOD-056` | [src/actions/billing-statement.api.ts:64](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/actions/billing-statement.api.ts#L64) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 71 | `ZOD-056` | [src/actions/billing-statement.api.ts:85](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/actions/billing-statement.api.ts#L85) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 72 | `ZOD-056` | [src/actions/billing-statement.api.ts:168](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/actions/billing-statement.api.ts#L168) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 73 | `ZOD-056` | [src/actions/billing-statement.item.api.ts:15](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/actions/billing-statement.item.api.ts#L15) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 74 | `ZOD-056` | [src/actions/billing-statement.item.api.ts:25](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/actions/billing-statement.item.api.ts#L25) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 75 | `ZOD-056` | [src/actions/billing-statement.item.api.ts:57](https://github.com/DylanSolarteR/sigue-tu-cobro/blob/73c8be88fe38f3247877e7ca0811d8179adcda57/src/actions/billing-statement.item.api.ts#L57) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.6 | 0 | 169 | 22 | 400 |
| `@testing-library/react` | 16.3.3 | 0 | 416 | 0 | 108 |
| `zod` | 4.6.7 | 0 | 172 | 6 | 0 |
| `vitest` | 3.2.7 | 0 | 0 | 0 | 138 |
| `@trpc/server` | 11.26.0 | 0 | 5 | 43 | 0 |
| `react` | 19.3.1 | 0 | 32 | 0 | 0 |
| `mysql2` | 3.24.6 | 0 | 7 | 3 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 4 | 0 | 0 |
| `@tanstack/react-query` | 5.107.1 | 0 | 2 | 1 | 0 |
| `@clerk/nextjs` | 7.9.25 | 1 | 1 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **808** | **75** | **646** |

<details>
<summary>Results by rule (66 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CLERK-NEXT-005`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/routeMatcher.ts#L26-L42) | 1 | 0 | 0 | 0 |
| [`CLERK-NEXT-006`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/auth.ts#L74-L81) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-013`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/singlestore-core/columns/enum.ts#L73-L84) | 0 | 4 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 1 | 1 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 2 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 6 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 23 | 5 | 148 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 18 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 5 | 171 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 34 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 15 | 2 | 1 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 10 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 3 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 2 | 1 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 28 | 3 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 18 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 47 | 2 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 20 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 16 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 2 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 13 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 108 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 108 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 108 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 25 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 67 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 108 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 1 | 14 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 1 | 14 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 1 | 14 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 10 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 43 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 13 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 66 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 6 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 30 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 20 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 9 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 108 | 6 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 3.2.7 (rules cover 5.x).
- **No matching code.** The rules for `date-fns`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 38 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@clerk/ui`, `@libsql/client`, `@playwright/test`, `@react-pdf/renderer`, `@svgr/webpack`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@trpc/client`, `@trpc/react-query`, `@types/eslint`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `clsx`, `daisyui`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-config-next`, `eslint-plugin-drizzle`, `geist`, `jsdom`, `lucide-react`, `next-themes`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `react-svg-spinners`, `server-only`, `sonner`, `superjson`, `tailwind-merge`, `tailwindcss-animate`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DylanSolarteR/sigue-tu-cobro.git
cd sigue-tu-cobro
git checkout 73c8be88fe38f3247877e7ca0811d8179adcda57
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
