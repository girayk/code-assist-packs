# dimension-studios-inc/better-bull-board

The scan reported no problems. 192 of the 1,857 checks stayed open.

| | |
|---|---|
| Project | [dimension-studios-inc/better-bull-board](https://github.com/dimension-studios-inc/better-bull-board) |
| Commit | [`ee45acb`](https://github.com/dimension-studios-inc/better-bull-board/tree/ee45acb86a1ac0f78d2457af39af91c76ca958ca) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 315 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,857 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 996 | The code follows the rule |
| Open | 192 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 669 | The rule does not concern this place or the installed version |
| **Total** | **1,857** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [dimension-studios-inc__better-bull-board.csv](dimension-studios-inc__better-bull-board.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 84 | Another function builds it. |
| A value cannot be read with certainty | 62 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The code may not run | 20 | It depends on a condition that the source does not settle. |
| The call cannot be followed | 14 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 8 | It comes from other components or from a condition. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **192** | |

<details>
<summary>All 192 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [apps/app/src/app/api/jobs/create/handler.ts:17](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/create/handler.ts#L17) | Unresolved argument of bullmq#Queue |
| 2 | `BULLMQ-002` | [apps/app/src/lib/queue-mutations.ts:18](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/lib/queue-mutations.ts#L18) | Unresolved argument of bullmq#Queue |
| 3 | `BULLMQ-002` | [apps/ingest/src/repeats/queues.ts:161](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/ingest/src/repeats/queues.ts#L161) | Unresolved argument of bullmq#Queue |
| 4 | `BULLMQ-002` | [apps/ingest/src/repeats/queues.ts:219](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/ingest/src/repeats/queues.ts#L219) | Unresolved argument of bullmq#Queue |
| 5 | `BULLMQ-002` | [apps/ingest/src/repeats/reconcile-jobs.ts:235](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/ingest/src/repeats/reconcile-jobs.ts#L235) | Unresolved argument of bullmq#Queue |
| 6 | `BULLMQ-002` | [apps/ingest/src/repeats/stalled.ts:29](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/ingest/src/repeats/stalled.ts#L29) | Unresolved argument of bullmq#Queue |
| 7 | `BULLMQ-002` | [packages/bull-demo/debug/stress-job-stream.ts:308](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/bull-demo/debug/stress-job-stream.ts#L308) | Unresolved argument of bullmq#Queue |
| 8 | `BULLMQ-002` | [packages/client/src/lib/cancellation.ts:64](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/client/src/lib/cancellation.ts#L64) | Unresolved argument of bullmq#Queue |
| 9 | `BULLMQ-002` | [packages/client/src/worker.ts:56](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/client/src/worker.ts#L56) | Unresolved argument of bullmq#Queue |
| 10 | `BULLMQ-002` | [packages/mcp/src/actions.ts:16](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/mcp/src/actions.ts#L16) | Unresolved argument of bullmq#Queue |
| 11 | `BULLMQ-004` | [packages/client/src/worker.ts:76](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/client/src/worker.ts#L76) | A condition decides whether bullmq#QueueEvents runs |
| 12 | `BULLMQ-005` | [apps/app/src/lib/queue-mutations.ts:36](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/lib/queue-mutations.ts#L36) | Cannot verify bullmq#Queue debounce |
| 13 | `BULLMQ-005` | [packages/mcp/src/actions.ts:34](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/mcp/src/actions.ts#L34) | Cannot verify bullmq#Queue debounce |
| 14 | `BULLMQ-006` | [apps/app/src/lib/queue-mutations.ts:36](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/lib/queue-mutations.ts#L36) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 15 | `BULLMQ-006` | [packages/mcp/src/actions.ts:34](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/mcp/src/actions.ts#L34) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 16 | `BULLMQ-007` | [apps/app/src/app/api/jobs/create/handler.ts:20](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/create/handler.ts#L20) | Cannot verify bullmq#Queue priority |
| 17 | `BULLMQ-007` | [apps/app/src/lib/queue-mutations.ts:36](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/lib/queue-mutations.ts#L36) | Cannot verify bullmq#Queue priority |
| 18 | `BULLMQ-007` | [packages/mcp/src/actions.ts:34](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/mcp/src/actions.ts#L34) | Cannot verify bullmq#Queue priority |
| 19 | `BULLMQ-008` | [apps/app/src/lib/queue-mutations.ts:36](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/lib/queue-mutations.ts#L36) | Cannot verify bullmq#Queue repeat |
| 20 | `BULLMQ-008` | [packages/mcp/src/actions.ts:34](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/mcp/src/actions.ts#L34) | Cannot verify bullmq#Queue repeat |
| 21 | `BULLMQ-016` | [apps/app/src/lib/queue-mutations.ts:36](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/lib/queue-mutations.ts#L36) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 22 | `BULLMQ-016` | [packages/mcp/src/actions.ts:34](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/mcp/src/actions.ts#L34) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 23 | `BULLMQ-017` | [apps/app/src/lib/queue-mutations.ts:36](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/lib/queue-mutations.ts#L36) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 24 | `BULLMQ-017` | [packages/mcp/src/actions.ts:34](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/mcp/src/actions.ts#L34) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 25 | `DATEFNS-008` | [apps/app/src/components/date-time-picker.tsx:74](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/components/date-time-picker.tsx#L74) | A condition decides whether date-fns#format runs |
| 26 | `DATEFNS-008` | [apps/app/src/lib/utils/date.ts:13](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/lib/utils/date.ts#L13) | Unresolved argument of date-fns#format |
| 27 | `DATEFNS-011` | [apps/app/src/components/date-time-picker.tsx:27](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/components/date-time-picker.tsx#L27) | A condition decides whether date-fns#parse runs |
| 28 | `DRIZZLE-005` | [apps/app/src/app/api/dashboard/summary/handler.ts:178](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/dashboard/summary/handler.ts#L178) | A condition decides whether drizzle-orm#sql.join runs |
| 29 | `DRIZZLE-005` | [apps/app/src/app/api/dashboard/summary/handler.ts:213](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/dashboard/summary/handler.ts#L213) | Unresolved argument of drizzle-orm#sql.join |
| 30 | `DRIZZLE-005` | [packages/core/src/jobs.ts:160](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/core/src/jobs.ts#L160) | Unresolved argument of drizzle-orm#sql.join |
| 31 | `DRIZZLE-005` | [packages/core/src/jobs.ts:161](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/core/src/jobs.ts#L161) | Unresolved argument of drizzle-orm#sql.join |
| 32 | `DRIZZLE-008` | [apps/ingest/src/sync/job-upsert.ts:92](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/ingest/src/sync/job-upsert.ts#L92) | Unresolved argument of drizzle-orm#sql.raw |
| 33 | `DRIZZLE-008` | [apps/ingest/src/sync/job-upsert.ts:145](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/ingest/src/sync/job-upsert.ts#L145) | Unresolved argument of drizzle-orm#sql.raw |
| 34 | `DRIZZLE-008` | [apps/ingest/src/sync/job-upsert.ts:146](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/ingest/src/sync/job-upsert.ts#L146) | Unresolved argument of drizzle-orm#sql.raw |
| 35 | `DRIZZLE-008` | [packages/core/src/top-errors.ts:86](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/core/src/top-errors.ts#L86) | Unresolved argument of drizzle-orm#sql.raw |
| 36 | `DRIZZLE-008` | [packages/core/src/top-errors.ts:92](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/core/src/top-errors.ts#L92) | Unresolved argument of drizzle-orm#sql.raw |
| 37 | `DRIZZLE-008` | [packages/core/src/top-errors.ts:109](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/core/src/top-errors.ts#L109) | Unresolved argument of drizzle-orm#sql.raw |
| 38 | `DRIZZLE-008` | [packages/db/src/lib/utils.ts:42](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/db/src/lib/utils.ts#L42) | Unresolved argument of drizzle-orm#sql.raw |
| 39 | `DRIZZLE-008` | [packages/db/src/utils/conflict-update.ts:9](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/db/src/utils/conflict-update.ts#L9) | Unresolved argument of drizzle-orm#sql.raw |
| 40 | `IOREDIS-017` | [apps/app/src/lib/redis.ts:17](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/lib/redis.ts#L17) | Cannot verify ioredis#default maxRetriesPerRequest |
| 41 | `IOREDIS-017` | [apps/ingest/src/lib/redis.ts:15](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/ingest/src/lib/redis.ts#L15) | Cannot verify ioredis#default maxRetriesPerRequest |
| 42 | `IOREDIS-017` | [packages/bull-demo/src/lib/redis.ts:15](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/bull-demo/src/lib/redis.ts#L15) | Cannot verify ioredis#default maxRetriesPerRequest |
| 43 | `IOREDIS-017` | [packages/mcp/src/redis.ts:16](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/mcp/src/redis.ts#L16) | Cannot verify ioredis#default maxRetriesPerRequest |
| 44 | `NEXT-ACTION-001` | [apps/app/src/app/\_components/chart-config.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/_components/chart-config.ts#L5) | Conditional module reachability |
| 45 | `NEXT-ACTION-001` | [apps/app/src/app/\_components/chart-config.ts:8](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/_components/chart-config.ts#L8) | Conditional module reachability |
| 46 | `NEXT-ACTION-001` | [apps/app/src/app/\_components/queue-bar-chart.tsx:92](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/_components/queue-bar-chart.tsx#L92) | Conditional module reachability |
| 47 | `NEXT-ACTION-001` | [apps/app/src/app/\_components/queue-count-chart.tsx:17](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/_components/queue-count-chart.tsx#L17) | Conditional module reachability |
| 48 | `NEXT-ACTION-001` | [apps/app/src/app/\_components/queue-duration-chart.tsx:21](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/_components/queue-duration-chart.tsx#L21) | Conditional module reachability |
| 49 | `NEXT-ACTION-001` | [apps/app/src/app/\_components/run-graph-chart.tsx:61](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/_components/run-graph-chart.tsx#L61) | Conditional module reachability |
| 50 | `NEXT-ACTION-001` | [apps/app/src/app/queues/\[name\]/\_components/queue-charts.tsx:160](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/queues/%5Bname%5D/_components/queue-charts.tsx#L160) | Conditional module reachability |
| 51 | `NEXT-ACTION-001` | [apps/app/src/app/queues/\[name\]/\_components/queue-charts.tsx:217](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/queues/%5Bname%5D/_components/queue-charts.tsx#L217) | Conditional module reachability |
| 52 | `NEXT-ACTION-001` | [apps/app/src/app/queues/\[name\]/\_components/queue-charts.tsx:280](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/queues/%5Bname%5D/_components/queue-charts.tsx#L280) | Conditional module reachability |
| 53 | `NEXT-ACTION-001` | [apps/app/src/app/queues/\_components/queue-mini-chart.tsx:17](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/queues/_components/queue-mini-chart.tsx#L17) | Conditional module reachability |
| 54 | `NEXT-CACHE-001` | [apps/app/src/app/\_components/chart-config.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/_components/chart-config.ts#L5) | Conditional module reachability |
| 55 | `NEXT-CACHE-001` | [apps/app/src/app/\_components/chart-config.ts:8](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/_components/chart-config.ts#L8) | Conditional module reachability |
| 56 | `NEXT-CACHE-001` | [apps/app/src/app/\_components/queue-bar-chart.tsx:92](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/_components/queue-bar-chart.tsx#L92) | Conditional module reachability |
| 57 | `NEXT-CACHE-001` | [apps/app/src/app/\_components/queue-count-chart.tsx:17](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/_components/queue-count-chart.tsx#L17) | Conditional module reachability |
| 58 | `NEXT-CACHE-001` | [apps/app/src/app/\_components/queue-duration-chart.tsx:21](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/_components/queue-duration-chart.tsx#L21) | Conditional module reachability |
| 59 | `NEXT-CACHE-001` | [apps/app/src/app/\_components/run-graph-chart.tsx:61](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/_components/run-graph-chart.tsx#L61) | Conditional module reachability |
| 60 | `NEXT-CACHE-001` | [apps/app/src/app/queues/\[name\]/\_components/queue-charts.tsx:160](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/queues/%5Bname%5D/_components/queue-charts.tsx#L160) | Conditional module reachability |
| 61 | `NEXT-CACHE-001` | [apps/app/src/app/queues/\[name\]/\_components/queue-charts.tsx:217](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/queues/%5Bname%5D/_components/queue-charts.tsx#L217) | Conditional module reachability |
| 62 | `NEXT-CACHE-001` | [apps/app/src/app/queues/\[name\]/\_components/queue-charts.tsx:280](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/queues/%5Bname%5D/_components/queue-charts.tsx#L280) | Conditional module reachability |
| 63 | `NEXT-CACHE-001` | [apps/app/src/app/queues/\_components/queue-mini-chart.tsx:17](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/queues/_components/queue-mini-chart.tsx#L17) | Conditional module reachability |
| 64 | `NEXT-FETCH-001` | [apps/app/src/app/bq-runs/\[queueName\]/\[runId\]/page.tsx:1](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/bq-runs/%5BqueueName%5D/%5BrunId%5D/page.tsx#L1) | Unresolved nested view calls |
| 65 | `NEXT-FETCH-001` | [apps/app/src/app/layout.tsx:1](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 66 | `NEXT-FETCH-001` | [apps/app/src/app/mcp/authorize/page.tsx:1](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/mcp/authorize/page.tsx#L1) | Unsupported view flow |
| 67 | `NEXT-HANDLER-001` | [apps/app/src/app/.well-known/oauth-authorization-server/route.ts:8](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/.well-known/oauth-authorization-server/route.ts#L8) | Unresolved result flow for GET |
| 68 | `NEXT-HANDLER-001` | [apps/app/src/app/.well-known/oauth-protected-resource/route.ts:8](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/.well-known/oauth-protected-resource/route.ts#L8) | Unresolved result flow for GET |
| 69 | `NEXT-HANDLER-001` | [apps/app/src/app/api/api-keys/\[id\]/revoke/route.ts:11](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/api-keys/%5Bid%5D/revoke/route.ts#L11) | Unresolved entry POST |
| 70 | `NEXT-HANDLER-001` | [apps/app/src/app/api/api-keys/route.ts:21](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/api-keys/route.ts#L21) | Unresolved entry GET |
| 71 | `NEXT-HANDLER-001` | [apps/app/src/app/api/api-keys/route.ts:32](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/api-keys/route.ts#L32) | Unresolved entry POST |
| 72 | `NEXT-HANDLER-001` | [apps/app/src/app/api/auth/login/route.ts:12](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/auth/login/route.ts#L12) | Unresolved result flow for POST |
| 73 | `NEXT-HANDLER-001` | [apps/app/src/app/api/auth/logout/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/auth/logout/route.ts#L5) | Unresolved result flow for POST |
| 74 | `NEXT-HANDLER-001` | [apps/app/src/app/api/auth/me/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/auth/me/route.ts#L5) | Unresolved result flow for GET |
| 75 | `NEXT-HANDLER-001` | [apps/app/src/app/api/dashboard/enhanced-stats/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/dashboard/enhanced-stats/route.ts#L5) | Unresolved entry POST |
| 76 | `NEXT-HANDLER-001` | [apps/app/src/app/api/dashboard/queue-performance/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/dashboard/queue-performance/route.ts#L5) | Unresolved entry POST |
| 77 | `NEXT-HANDLER-001` | [apps/app/src/app/api/dashboard/run-graph/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/dashboard/run-graph/route.ts#L5) | Unresolved entry POST |
| 78 | `NEXT-HANDLER-001` | [apps/app/src/app/api/dashboard/summary/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/dashboard/summary/route.ts#L5) | Unresolved entry POST |
| 79 | `NEXT-HANDLER-001` | [apps/app/src/app/api/dashboard/top-errors/route.ts:7](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/dashboard/top-errors/route.ts#L7) | Unresolved entry POST |
| 80 | `NEXT-HANDLER-001` | [apps/app/src/app/api/dashboard/top-queues-count/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/dashboard/top-queues-count/route.ts#L5) | Unresolved entry POST |
| 81 | `NEXT-HANDLER-001` | [apps/app/src/app/api/dashboard/top-queues-duration/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/dashboard/top-queues-duration/route.ts#L5) | Unresolved entry POST |
| 82 | `NEXT-HANDLER-001` | [apps/app/src/app/api/jobs/\[id\]/route.ts:7](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/%5Bid%5D/route.ts#L7) | Unresolved entry GET |
| 83 | `NEXT-HANDLER-001` | [apps/app/src/app/api/jobs/bulk-cancel-by-filters/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/bulk-cancel-by-filters/route.ts#L6) | Unresolved entry POST |
| 84 | `NEXT-HANDLER-001` | [apps/app/src/app/api/jobs/bulk-cancel/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/bulk-cancel/route.ts#L6) | Unresolved entry POST |
| 85 | `NEXT-HANDLER-001` | [apps/app/src/app/api/jobs/bulk-replay-by-filters/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/bulk-replay-by-filters/route.ts#L6) | Unresolved entry POST |
| 86 | `NEXT-HANDLER-001` | [apps/app/src/app/api/jobs/bulk-replay/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/bulk-replay/route.ts#L6) | Unresolved entry POST |
| 87 | `NEXT-HANDLER-001` | [apps/app/src/app/api/jobs/cancel/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/cancel/route.ts#L6) | Unresolved entry POST |
| 88 | `NEXT-HANDLER-001` | [apps/app/src/app/api/jobs/count/route.ts:7](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/count/route.ts#L7) | Unresolved entry POST |
| 89 | `NEXT-HANDLER-001` | [apps/app/src/app/api/jobs/create/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/create/route.ts#L6) | Unresolved entry POST |
| 90 | `NEXT-HANDLER-001` | [apps/app/src/app/api/jobs/last-run-data/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/last-run-data/route.ts#L6) | Unresolved entry POST |
| 91 | `NEXT-HANDLER-001` | [apps/app/src/app/api/jobs/logs/route.ts:7](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/logs/route.ts#L7) | Unresolved entry POST |
| 92 | `NEXT-HANDLER-001` | [apps/app/src/app/api/jobs/logs/single/route.ts:7](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/logs/single/route.ts#L7) | Unresolved entry POST |
| 93 | `NEXT-HANDLER-001` | [apps/app/src/app/api/jobs/replay/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/replay/route.ts#L6) | Unresolved entry POST |
| 94 | `NEXT-HANDLER-001` | [apps/app/src/app/api/jobs/stuck/route.ts:7](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/stuck/route.ts#L7) | Unresolved entry POST |
| 95 | `NEXT-HANDLER-001` | [apps/app/src/app/api/jobs/table/route.ts:7](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/table/route.ts#L7) | Unresolved entry POST |
| 96 | `NEXT-HANDLER-001` | [apps/app/src/app/api/mcp/oauth/authorize/approve/route.ts:14](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/mcp/oauth/authorize/approve/route.ts#L14) | Unresolved result flow for POST |
| 97 | `NEXT-HANDLER-001` | [apps/app/src/app/api/mcp/oauth/authorize/route.ts:13](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/mcp/oauth/authorize/route.ts#L13) | Unresolved result flow for GET |
| 98 | `NEXT-HANDLER-001` | [apps/app/src/app/api/mcp/oauth/register/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/mcp/oauth/register/route.ts#L5) | Unresolved result flow for POST |
| 99 | `NEXT-HANDLER-001` | [apps/app/src/app/api/mcp/oauth/revoke/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/mcp/oauth/revoke/route.ts#L5) | Unresolved result flow for POST |
| 100 | `NEXT-HANDLER-001` | [apps/app/src/app/api/mcp/oauth/token/route.ts:9](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/mcp/oauth/token/route.ts#L9) | Unresolved result flow for POST |
| 101 | `NEXT-HANDLER-001` | [apps/app/src/app/api/queues/delete/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/queues/delete/route.ts#L6) | Unresolved entry POST |
| 102 | `NEXT-HANDLER-001` | [apps/app/src/app/api/queues/details/route.ts:10](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/queues/details/route.ts#L10) | Unresolved entry POST |
| 103 | `NEXT-HANDLER-001` | [apps/app/src/app/api/queues/name/route.ts:9](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/queues/name/route.ts#L9) | Unresolved entry POST |
| 104 | `NEXT-HANDLER-001` | [apps/app/src/app/api/queues/pause/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/queues/pause/route.ts#L6) | Unresolved entry POST |
| 105 | `NEXT-HANDLER-001` | [apps/app/src/app/api/queues/resume/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/queues/resume/route.ts#L6) | Unresolved entry POST |
| 106 | `NEXT-HANDLER-001` | [apps/app/src/app/api/queues/stats/route.ts:9](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/queues/stats/route.ts#L9) | Unresolved entry POST |
| 107 | `NEXT-HANDLER-001` | [apps/app/src/app/api/queues/summary/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/queues/summary/route.ts#L5) | Unresolved entry POST |
| 108 | `NEXT-HANDLER-001` | [apps/app/src/app/api/queues/table/route.ts:43](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/queues/table/route.ts#L43) | Unresolved entry POST |
| 109 | `NEXT-HANDLER-001` | [apps/app/src/app/api/schedulers/table/route.ts:7](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/schedulers/table/route.ts#L7) | Unresolved entry POST |
| 110 | `NEXT-HANDLER-001` | [apps/app/src/app/api/tags/route.ts:10](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/tags/route.ts#L10) | Unresolved entry POST |
| 111 | `NEXT-HANDLER-001` | [apps/app/src/app/api/websocket-ticket/route.ts:11](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/websocket-ticket/route.ts#L11) | Unresolved entry POST |
| 112 | `NEXT-HANDLER-001` | [apps/app/src/app/health/route.ts:4](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/health/route.ts#L4) | Unresolved result for GET |
| 113 | `NEXT-HANDLER-001` | [apps/app/src/app/live/route.ts:4](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/live/route.ts#L4) | Unresolved result for GET |
| 114 | `NEXT-HANDLER-001` | [apps/app/src/app/mcp/route.ts:34](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/mcp/route.ts#L34) | Unresolved result flow for POST |
| 115 | `NEXT-HANDLER-001` | [apps/app/src/app/ready/route.ts:4](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/ready/route.ts#L4) | Unresolved result for GET |
| 116 | `NEXT-ISR-001` | [apps/app/src/app/.well-known/oauth-authorization-server/route.ts:8](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/.well-known/oauth-authorization-server/route.ts#L8) | Unresolved invocation target |
| 117 | `NEXT-ISR-001` | [apps/app/src/app/.well-known/oauth-protected-resource/route.ts:8](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/.well-known/oauth-protected-resource/route.ts#L8) | Unresolved invocation target |
| 118 | `NEXT-ISR-001` | [apps/app/src/app/api/api-keys/\[id\]/revoke/route.ts:11](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/api-keys/%5Bid%5D/revoke/route.ts#L11) | Unresolved entry POST |
| 119 | `NEXT-ISR-001` | [apps/app/src/app/api/api-keys/route.ts:21](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/api-keys/route.ts#L21) | Unresolved entry GET |
| 120 | `NEXT-ISR-001` | [apps/app/src/app/api/api-keys/route.ts:32](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/api-keys/route.ts#L32) | Unresolved entry POST |
| 121 | `NEXT-ISR-001` | [apps/app/src/app/api/auth/login/route.ts:12](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/auth/login/route.ts#L12) | Unsupported invocation path |
| 122 | `NEXT-ISR-001` | [apps/app/src/app/api/auth/logout/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/auth/logout/route.ts#L5) | Unresolved invocation target |
| 123 | `NEXT-ISR-001` | [apps/app/src/app/api/auth/me/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/auth/me/route.ts#L5) | Unresolved invocation target |
| 124 | `NEXT-ISR-001` | [apps/app/src/app/api/dashboard/enhanced-stats/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/dashboard/enhanced-stats/route.ts#L5) | Unresolved entry POST |
| 125 | `NEXT-ISR-001` | [apps/app/src/app/api/dashboard/queue-performance/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/dashboard/queue-performance/route.ts#L5) | Unresolved entry POST |
| 126 | `NEXT-ISR-001` | [apps/app/src/app/api/dashboard/run-graph/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/dashboard/run-graph/route.ts#L5) | Unresolved entry POST |
| 127 | `NEXT-ISR-001` | [apps/app/src/app/api/dashboard/summary/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/dashboard/summary/route.ts#L5) | Unresolved entry POST |
| 128 | `NEXT-ISR-001` | [apps/app/src/app/api/dashboard/top-errors/route.ts:7](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/dashboard/top-errors/route.ts#L7) | Unresolved entry POST |
| 129 | `NEXT-ISR-001` | [apps/app/src/app/api/dashboard/top-queues-count/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/dashboard/top-queues-count/route.ts#L5) | Unresolved entry POST |
| 130 | `NEXT-ISR-001` | [apps/app/src/app/api/dashboard/top-queues-duration/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/dashboard/top-queues-duration/route.ts#L5) | Unresolved entry POST |
| 131 | `NEXT-ISR-001` | [apps/app/src/app/api/jobs/\[id\]/route.ts:7](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/%5Bid%5D/route.ts#L7) | Unresolved entry GET |
| 132 | `NEXT-ISR-001` | [apps/app/src/app/api/jobs/bulk-cancel-by-filters/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/bulk-cancel-by-filters/route.ts#L6) | Unresolved entry POST |
| 133 | `NEXT-ISR-001` | [apps/app/src/app/api/jobs/bulk-cancel/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/bulk-cancel/route.ts#L6) | Unresolved entry POST |
| 134 | `NEXT-ISR-001` | [apps/app/src/app/api/jobs/bulk-replay-by-filters/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/bulk-replay-by-filters/route.ts#L6) | Unresolved entry POST |
| 135 | `NEXT-ISR-001` | [apps/app/src/app/api/jobs/bulk-replay/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/bulk-replay/route.ts#L6) | Unresolved entry POST |
| 136 | `NEXT-ISR-001` | [apps/app/src/app/api/jobs/cancel/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/cancel/route.ts#L6) | Unresolved entry POST |
| 137 | `NEXT-ISR-001` | [apps/app/src/app/api/jobs/count/route.ts:7](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/count/route.ts#L7) | Unresolved entry POST |
| 138 | `NEXT-ISR-001` | [apps/app/src/app/api/jobs/create/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/create/route.ts#L6) | Unresolved entry POST |
| 139 | `NEXT-ISR-001` | [apps/app/src/app/api/jobs/last-run-data/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/last-run-data/route.ts#L6) | Unresolved entry POST |
| 140 | `NEXT-ISR-001` | [apps/app/src/app/api/jobs/logs/route.ts:7](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/logs/route.ts#L7) | Unresolved entry POST |
| 141 | `NEXT-ISR-001` | [apps/app/src/app/api/jobs/logs/single/route.ts:7](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/logs/single/route.ts#L7) | Unresolved entry POST |
| 142 | `NEXT-ISR-001` | [apps/app/src/app/api/jobs/replay/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/replay/route.ts#L6) | Unresolved entry POST |
| 143 | `NEXT-ISR-001` | [apps/app/src/app/api/jobs/stuck/route.ts:7](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/stuck/route.ts#L7) | Unresolved entry POST |
| 144 | `NEXT-ISR-001` | [apps/app/src/app/api/jobs/table/route.ts:7](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/jobs/table/route.ts#L7) | Unresolved entry POST |
| 145 | `NEXT-ISR-001` | [apps/app/src/app/api/mcp/oauth/authorize/approve/route.ts:14](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/mcp/oauth/authorize/approve/route.ts#L14) | Unresolved invocation target |
| 146 | `NEXT-ISR-001` | [apps/app/src/app/api/mcp/oauth/authorize/route.ts:13](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/mcp/oauth/authorize/route.ts#L13) | Unresolved invocation target |
| 147 | `NEXT-ISR-001` | [apps/app/src/app/api/mcp/oauth/register/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/mcp/oauth/register/route.ts#L5) | Unsupported invocation path |
| 148 | `NEXT-ISR-001` | [apps/app/src/app/api/mcp/oauth/revoke/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/mcp/oauth/revoke/route.ts#L5) | Unsupported invocation path |
| 149 | `NEXT-ISR-001` | [apps/app/src/app/api/mcp/oauth/token/route.ts:9](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/mcp/oauth/token/route.ts#L9) | Unsupported invocation path |
| 150 | `NEXT-ISR-001` | [apps/app/src/app/api/queues/delete/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/queues/delete/route.ts#L6) | Unresolved entry POST |
| 151 | `NEXT-ISR-001` | [apps/app/src/app/api/queues/details/route.ts:10](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/queues/details/route.ts#L10) | Unresolved entry POST |
| 152 | `NEXT-ISR-001` | [apps/app/src/app/api/queues/name/route.ts:9](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/queues/name/route.ts#L9) | Unresolved entry POST |
| 153 | `NEXT-ISR-001` | [apps/app/src/app/api/queues/pause/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/queues/pause/route.ts#L6) | Unresolved entry POST |
| 154 | `NEXT-ISR-001` | [apps/app/src/app/api/queues/resume/route.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/queues/resume/route.ts#L6) | Unresolved entry POST |
| 155 | `NEXT-ISR-001` | [apps/app/src/app/api/queues/stats/route.ts:9](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/queues/stats/route.ts#L9) | Unresolved entry POST |
| 156 | `NEXT-ISR-001` | [apps/app/src/app/api/queues/summary/route.ts:5](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/queues/summary/route.ts#L5) | Unresolved entry POST |
| 157 | `NEXT-ISR-001` | [apps/app/src/app/api/queues/table/route.ts:43](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/queues/table/route.ts#L43) | Unresolved entry POST |
| 158 | `NEXT-ISR-001` | [apps/app/src/app/api/schedulers/table/route.ts:7](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/schedulers/table/route.ts#L7) | Unresolved entry POST |
| 159 | `NEXT-ISR-001` | [apps/app/src/app/api/tags/route.ts:10](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/tags/route.ts#L10) | Unresolved entry POST |
| 160 | `NEXT-ISR-001` | [apps/app/src/app/api/websocket-ticket/route.ts:11](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/api/websocket-ticket/route.ts#L11) | Unresolved entry POST |
| 161 | `NEXT-ISR-001` | [apps/app/src/app/health/route.ts:3](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/health/route.ts#L3) | Unresolved invocation target |
| 162 | `NEXT-ISR-001` | [apps/app/src/app/live/route.ts:3](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/live/route.ts#L3) | Unresolved invocation target |
| 163 | `NEXT-ISR-001` | [apps/app/src/app/mcp/route.ts:34](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/mcp/route.ts#L34) | Unresolved invocation target |
| 164 | `NEXT-ISR-001` | [apps/app/src/app/ready/route.ts:3](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/ready/route.ts#L3) | Unresolved invocation target |
| 165 | `NEXT-LINK-001` | [apps/app/src/app/\_components/enhanced-stats-cards.tsx:87](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/_components/enhanced-stats-cards.tsx#L87) | Cannot verify next/link#default href, as |
| 166 | `NEXT-LINK-001` | [apps/app/src/app/\_components/queue-performance-table.tsx:73](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/_components/queue-performance-table.tsx#L73) | Cannot verify next/link#default href, as |
| 167 | `NEXT-LINK-001` | [apps/app/src/app/queues/\[name\]/\_components/queue-summary-cards.tsx:89](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/queues/%5Bname%5D/_components/queue-summary-cards.tsx#L89) | Cannot verify next/link#default href, as |
| 168 | `NEXT-LINK-001` | [apps/app/src/app/queues/\_components/queues-table.tsx:64](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/queues/_components/queues-table.tsx#L64) | Cannot verify next/link#default href, as |
| 169 | `NEXT-LINK-001` | [apps/app/src/app/runs/\_components/run-error-preview.tsx:77](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/runs/_components/run-error-preview.tsx#L77) | Cannot verify next/link#default href, as |
| 170 | `NEXT-LINK-001` | [apps/app/src/app/runs/\_components/run-error-preview.tsx:116](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/runs/_components/run-error-preview.tsx#L116) | Cannot verify next/link#default href, as |
| 171 | `NEXT-LINK-001` | [apps/app/src/components/app-sidebar.tsx:77](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/components/app-sidebar.tsx#L77) | Cannot verify next/link#default href, as |
| 172 | `NEXT-LINK-001` | [apps/app/src/components/site-header.tsx:44](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/components/site-header.tsx#L44) | Cannot verify next/link#default href, as |
| 173 | `NEXT-RSC-001` | [apps/app/src/app/bq-runs/\[queueName\]/\[runId\]/page.tsx:1](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/bq-runs/%5BqueueName%5D/%5BrunId%5D/page.tsx#L1) | Unresolved nested view calls |
| 174 | `NEXT-RSC-001` | [apps/app/src/app/layout.tsx:1](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 175 | `NEXT-RSC-001` | [apps/app/src/app/mcp/authorize/page.tsx:1](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/mcp/authorize/page.tsx#L1) | Unsupported view flow |
| 176 | `NEXT-SCRIPT-001` | [apps/app/src/app/bq-runs/\[queueName\]/\[runId\]/page.tsx:1](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/bq-runs/%5BqueueName%5D/%5BrunId%5D/page.tsx#L1) | Unsupported view flow |
| 177 | `NEXT-SCRIPT-001` | [apps/app/src/app/mcp/authorize/page.tsx:1](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/mcp/authorize/page.tsx#L1) | Unsupported view flow |
| 178 | `PG-011` | [apps/ingest/src/migration.ts:43](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/ingest/src/migration.ts#L43) | Cannot verify pg#Client sslnegotiation |
| 179 | `PINO-003` | [packages/client/src/lib/log.ts:6](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/packages/client/src/lib/log.ts#L6) | Cannot verify pino#pino transport |
| 180 | `TQ-QUERY-002` | [apps/app/src/app/providers.tsx:44](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/providers.tsx#L44) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 181 | `TQ-QUERY-006` | [apps/app/src/app/runs/\_components/runs-table.tsx:337](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/runs/_components/runs-table.tsx#L337) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 182 | `TQ-QUERY-006` | [apps/app/src/lib/auth/context.tsx:48](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/lib/auth/context.tsx#L48) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 183 | `TQ-QUERY-012` | [apps/app/src/app/\_components/enhanced-dashboard.tsx:49](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/_components/enhanced-dashboard.tsx#L49) | Cannot verify @tanstack/react-query#useQuery enabled |
| 184 | `TQ-QUERY-012` | [apps/app/src/app/\_components/top-errors-card.tsx:122](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/_components/top-errors-card.tsx#L122) | Cannot verify @tanstack/react-query#useQuery enabled |
| 185 | `TQ-QUERY-012` | [apps/app/src/app/queues/\[name\]/page.tsx:60](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/queues/%5Bname%5D/page.tsx#L60) | Cannot verify @tanstack/react-query#useQuery enabled |
| 186 | `TQ-QUERY-012` | [apps/app/src/app/runs/\[id\]/\_components/log-details-selection.tsx:34](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/runs/%5Bid%5D/_components/log-details-selection.tsx#L34) | Cannot verify @tanstack/react-query#useQuery enabled |
| 187 | `TQ-QUERY-012` | [apps/app/src/app/runs/\[id\]/page.tsx:37](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/runs/%5Bid%5D/page.tsx#L37) | Cannot verify @tanstack/react-query#useQuery enabled |
| 188 | `TQ-QUERY-012` | [apps/app/src/app/runs/\[id\]/page.tsx:54](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/runs/%5Bid%5D/page.tsx#L54) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 189 | `TQ-QUERY-012` | [apps/app/src/app/runs/\_components/runs-filters.tsx:101](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/runs/_components/runs-filters.tsx#L101) | Cannot verify @tanstack/react-query#useQuery enabled |
| 190 | `TQ-QUERY-012` | [apps/app/src/app/runs/\_components/runs-table.tsx:355](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/runs/_components/runs-table.tsx#L355) | Cannot verify @tanstack/react-query#useQuery enabled |
| 191 | `TQ-QUERY-012` | [apps/app/src/app/runs/\_components/runs-table.tsx:408](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/runs/_components/runs-table.tsx#L408) | Cannot verify @tanstack/react-query#useQuery enabled |
| 192 | `TQ-QUERY-012` | [apps/app/src/app/runs/create/page.tsx:37](https://github.com/dimension-studios-inc/better-bull-board/blob/ee45acb86a1ac0f78d2457af39af91c76ca958ca/apps/app/src/app/runs/create/page.tsx#L37) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.1 | 0 | 218 | 134 | 648 |
| `zod` | 4.6.7 | 0 | 501 | 0 | 0 |
| `@tanstack/react-query` | 5.108.6 | 0 | 168 | 13 | 0 |
| `react` | 19.3.1 | 0 | 58 | 0 | 0 |
| `bullmq` | 6.7.13 | 0 | 12 | 24 | 4 |
| `ioredis` | 6.1.1 | 0 | 13 | 4 | 12 |
| `drizzle-orm` | 0.45.4 | 0 | 15 | 12 | 0 |
| `pg` | 8.23.1 | 0 | 5 | 1 | 2 |
| `pino` | 10.4.0 | 0 | 3 | 1 | 3 |
| `date-fns` | 4.4.0 | 0 | 0 | 3 | 0 |
| `jose` | 6.3.0 | 0 | 3 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **996** | **192** | **669** |

<details>
<summary>Results by rule (100 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 2 | 10 | 0 |
| [`BULLMQ-004`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 2 | 2 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 1 | 2 | 1 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 3 | 1 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 2 | 2 | 0 |
| [`BULLMQ-012`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L137-L141) | 0 | 1 | 0 | 0 |
| [`BULLMQ-013`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L143-L147) | 0 | 1 | 0 | 0 |
| [`BULLMQ-014`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L149-L153) | 0 | 1 | 0 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 1 | 2 | 1 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 1 | 2 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 2 | 0 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 11 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 4 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 8 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 1 | 0 | 0 |
| [`IOREDIS-002`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L155) | 0 | 2 | 0 | 0 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 4 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 4 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 4 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 2 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 4 | 0 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 4 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 4 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 10 | 249 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 59 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 10 | 249 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 10 | 0 | 14 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 3 | 5 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 8 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 49 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 49 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 12 | 8 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 12 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REWRITE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L290-L313) | 0 | 3 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 105 | 3 | 5 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 49 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 60 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 2 | 9 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 1 | 0 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 1 | 0 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 1 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 1 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 10 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 13 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 28 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 31 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 17 | 2 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 9 | 10 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 31 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 19 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-004`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 93 | 0 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 17 | 0 | 0 |
| [`ZOD-030`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 9 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 35 | 0 | 0 |
| [`ZOD-032`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 341 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 46 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@commitlint/cli`, `@commitlint/config-conventional`, `@date-fns/utc`, `@modelcontextprotocol/sdk`, `@rharkor/logger`, `@shadcn/lint`, `@t3-oss/env-core`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@types/bun`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/ws`, `class-variance-authority`, `cn`, `cookies-next`, `cron-parser`, `cronstrue`, `dotenv`, `drizzle-kit`, `drizzle-zod`, `knip`, `lefthook`, `lucide-react`, `motion`, `next-themes`, `node-cron`, `nuqs`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `react-day-picker`, `react-doctor`, `recharts`, `redlock`, `shadcn`, `shiki`, `sonner`, `tsdown`, `turbo`, `tw-animate-css`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/dimension-studios-inc/better-bull-board.git
cd better-bull-board
git checkout ee45acb86a1ac0f78d2457af39af91c76ca958ca
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
