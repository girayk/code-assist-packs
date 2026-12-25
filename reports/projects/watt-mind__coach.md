# watt-mind/coach

The scan reported 14 warnings. The review gave each of them a verdict: 13 right, 1 unclear.

| | |
|---|---|
| Project | [watt-mind/coach](https://github.com/watt-mind/coach) |
| Commit | [`4d8d65c`](https://github.com/watt-mind/coach/tree/4d8d65c297cb326897b74553ee4766ead971b6a7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,924 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,000 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 14 | Code Assist found that the code breaks the rule |
| Passed | 1,740 | The code follows the rule |
| Open | 47 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,199 | The rule does not concern this place or the installed version |
| **Total** | **3,000** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [watt-mind__coach.csv](watt-mind__coach.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `PRISMA-009`, 7 places

| | |
|---|---|
| Rule | `PRISMA-009` ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766)) |
| Severity | Warning |
| Library | `@prisma/client` 7.8.0 |
| Review | Confirmed by reading the code |

**Problem.** $queryRawUnsafe() receives the SQL text verbatim, so interpolated runtime values bypass parameter binding.

**Fix.** Keep the SQL static and pass values as parameters: prisma.$queryRawUnsafe('SELECT * FROM t WHERE id = $1', id).

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

### 2. Warning: `PRISMA-011`, 6 places

| | |
|---|---|
| Rule | `PRISMA-011` ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266)) |
| Severity | Warning, because this version of the library was not reviewed for the rule |
| Library | `@prisma/client` 7.8.0 |
| Review | Confirmed by reading the code |

**Problem.** new PrismaClient() requires exactly one of adapter or accelerateUrl; providing neither or both throws.

**Fix.** Pass a driver adapter, for example new PrismaClient({ adapter }), or an Accelerate URL, new PrismaClient({ accelerateUrl }).

<details>
<summary>All 6 places</summary>

- [scripts/backfill-intervals-pacing.ts:24](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/scripts/backfill-intervals-pacing.ts#L24)
- [scripts/check-fit-file-table.ts:4](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/scripts/check-fit-file-table.ts#L4)
- [scripts/check-nutrition.ts:3](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/scripts/check-nutrition.ts#L3)
- [scripts/check-workouts.ts:3](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/scripts/check-workouts.ts#L3)
- [scripts/check\_reports.ts:3](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/scripts/check_reports.ts#L3)
- [scripts/debug-planned-workouts.ts:4](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/scripts/debug-planned-workouts.ts#L4)

</details>

### 3. Warning: `PRISMA-010`, 1 place

| | |
|---|---|
| Rule | `PRISMA-010` ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658)) |
| Severity | Warning |
| Library | `@prisma/client` 7.8.0 |
| Review | Unclear |

**Problem.** $executeRawUnsafe() receives the SQL text verbatim, so interpolated runtime values bypass parameter binding.

**Fix.** Keep the SQL static and pass values as parameters: prisma.$executeRawUnsafe('UPDATE t SET a = $1 WHERE id = $2', a, id).

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 28 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 3 | Another function builds it. |
| **Total** | **47** | |

<details>
<summary>All 47 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AI-SDK-009` | [server/api/integrations/telegram/webhook.post.ts:264](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/server/api/integrations/telegram/webhook.post.ts#L264) | A condition decides whether ai#generateText runs |
| 2 | `AI-SDK-009` | [trigger/summarize-chat.ts:117](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/trigger/summarize-chat.ts#L117) | A condition decides whether ai#generateText runs |
| 3 | `AI-SDK-009` | [trigger/summarize-chat.ts:158](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/trigger/summarize-chat.ts#L158) | A condition decides whether ai#generateText runs |
| 4 | `DATEFNS-008` | [cli/debug/form.ts:433](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/debug/form.ts#L433) | A condition decides whether date-fns#format runs |
| 5 | `DATEFNS-008` | [cli/debug/ultrahuman-ingest.ts:68](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/debug/ultrahuman-ingest.ts#L68) | Unresolved argument of date-fns#format |
| 6 | `DATEFNS-008` | [cli/debug/ultrahuman-ingest.ts:68](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/debug/ultrahuman-ingest.ts#L68) | Unresolved argument of date-fns#format |
| 7 | `DATEFNS-008` | [cli/debug/wellness/compare-sources.ts:42](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/debug/wellness/compare-sources.ts#L42) | Unresolved argument of date-fns#format |
| 8 | `DATEFNS-008` | [cli/debug/wellness/sync.ts:50](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/debug/wellness/sync.ts#L50) | Unresolved argument of date-fns#format |
| 9 | `DATEFNS-008` | [cli/debug/wellness/sync.ts:50](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/debug/wellness/sync.ts#L50) | Unresolved argument of date-fns#format |
| 10 | `DATEFNS-008` | [cli/debug/wellness/sync.ts:73](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/debug/wellness/sync.ts#L73) | Unresolved argument of date-fns#format |
| 11 | `DATEFNS-008` | [cli/users/growth.ts:124](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/users/growth.ts#L124) | Unresolved argument of date-fns#format |
| 12 | `DATEFNS-008` | [cli/users/growth.ts:126](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/users/growth.ts#L126) | Unresolved argument of date-fns#format |
| 13 | `DATEFNS-008` | [server/utils/services/nutritionPlanService.ts:29](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/server/utils/services/nutritionPlanService.ts#L29) | A condition decides whether date-fns#format runs |
| 14 | `DATEFNS-008` | [server/utils/services/nutritionPlanService.ts:39](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/server/utils/services/nutritionPlanService.ts#L39) | Unresolved argument of date-fns#format |
| 15 | `DATEFNS-010` | [server/utils/date.ts:337](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/server/utils/date.ts#L337) | Unresolved argument of date-fns#addDays |
| 16 | `DATEFNS-012` | [server/api/coaching/overview.get.ts:54](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/server/api/coaching/overview.get.ts#L54) | Cannot verify date-fns#eachDayOfInterval start, end |
| 17 | `DATEFNS-012` | [server/api/scores/workout-trends.get.ts:120](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/server/api/scores/workout-trends.get.ts#L120) | Cannot verify date-fns#eachDayOfInterval start, end |
| 18 | `PG-006` | [scripts/apply-sync.ts:30](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/scripts/apply-sync.ts#L30) | Unresolved argument of pg#default.Pool |
| 19 | `PG-008` | [scripts/apply-sync.ts:30](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/scripts/apply-sync.ts#L30) | Cannot verify pg#default.Pool text |
| 20 | `PG-010` | [scripts/apply-sync.ts:30](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/scripts/apply-sync.ts#L30) | Unresolved condition argument of pg#default.Pool |
| 21 | `PG-011` | [scripts/migrate-workout-stream-v2-cross.ts:83](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/scripts/migrate-workout-stream-v2-cross.ts#L83) | Cannot verify pg#default.Client sslnegotiation |
| 22 | `PG-011` | [scripts/migrate-workout-stream-v2-cross.ts:84](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/scripts/migrate-workout-stream-v2-cross.ts#L84) | Cannot verify pg#default.Client sslnegotiation |
| 23 | `PG-019` | [scripts/apply-sync.ts:30](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/scripts/apply-sync.ts#L30) | Unresolved argument of pg#default.Pool |
| 24 | `PLAYWRIGHT-005` | [scripts/capture-doc-screenshots.mjs:139](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/scripts/capture-doc-screenshots.mjs#L139) | A condition decides whether playwright#chromium.launch.newContext.newPage runs |
| 25 | `PLAYWRIGHT-005` | [scripts/capture-doc-screenshots.mjs:168](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/scripts/capture-doc-screenshots.mjs#L168) | A condition decides whether playwright#chromium.launch.newContext.newPage runs |
| 26 | `PRISMA-004` | [cli/backfill/max-watts.ts:57](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/backfill/max-watts.ts#L57) | A condition decides whether @prisma/client#PrismaClient runs |
| 27 | `PRISMA-005` | [scripts/comprehensive-schema-fix.ts:624](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/scripts/comprehensive-schema-fix.ts#L624) | A condition decides whether @prisma/client#PrismaClient runs |
| 28 | `PRISMA-009` | [cli/backfill/max-watts.ts:57](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/backfill/max-watts.ts#L57) | A condition decides whether @prisma/client#PrismaClient runs |
| 29 | `PRISMA-009` | [cli/backfill/power-summary-from-streams.ts:152](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/backfill/power-summary-from-streams.ts#L152) | Unresolved argument of @prisma/client#PrismaClient |
| 30 | `PRISMA-009` | [cli/backfill/power-summary-from-streams.ts:163](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/backfill/power-summary-from-streams.ts#L163) | Unresolved argument of @prisma/client#PrismaClient |
| 31 | `PRISMA-009` | [cli/backfill/power-summary-from-streams.ts:219](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/backfill/power-summary-from-streams.ts#L219) | Unresolved argument of @prisma/client#PrismaClient |
| 32 | `PRISMA-009` | [cli/db/sql.ts:27](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/db/sql.ts#L27) | Unresolved argument of @prisma/client#PrismaClient |
| 33 | `PRISMA-009` | [scripts/diagnose-migration.ts:17](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/scripts/diagnose-migration.ts#L17) | Unresolved argument of @prisma/client#PrismaClient |
| 34 | `PRISMA-009` | [scripts/diagnose-migration.ts:39](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/scripts/diagnose-migration.ts#L39) | Unresolved argument of @prisma/client#PrismaClient |
| 35 | `PRISMA-010` | [scripts/comprehensive-schema-fix.ts:624](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/scripts/comprehensive-schema-fix.ts#L624) | A condition decides whether @prisma/client#PrismaClient runs |
| 36 | `PRISMA-011` | [cli/nutrition/replay-model.ts:72](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/nutrition/replay-model.ts#L72) | A condition decides whether @prisma/client#PrismaClient runs |
| 37 | `PRISMA-012` | [cli/nutrition/replay-model.ts:72](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/nutrition/replay-model.ts#L72) | A condition decides whether @prisma/client#PrismaClient runs |
| 38 | `PRISMA-015` | [cli/nutrition/replay-model.ts:72](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/nutrition/replay-model.ts#L72) | A condition decides whether @prisma/client#PrismaClient runs |
| 39 | `PRISMA-016` | [cli/nutrition/replay-model.ts:72](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/nutrition/replay-model.ts#L72) | A condition decides whether @prisma/client#PrismaClient runs |
| 40 | `PRISMA-017` | [cli/nutrition/replay-model.ts:72](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/nutrition/replay-model.ts#L72) | A condition decides whether @prisma/client#PrismaClient runs |
| 41 | `PRISMA-018` | [cli/nutrition/replay-model.ts:72](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/nutrition/replay-model.ts#L72) | A condition decides whether @prisma/client#PrismaClient runs |
| 42 | `PRISMA-019` | [cli/nutrition/replay-model.ts:72](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/cli/nutrition/replay-model.ts#L72) | A condition decides whether @prisma/client#PrismaClient runs |
| 43 | `RESEND-004` | [server/utils/email.ts:16](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/server/utils/email.ts#L16) | Unresolved argument of resend#Resend |
| 44 | `VUE-008` | [app/composables/useUserRuns.ts:266](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/app/composables/useUserRuns.ts#L266) | A condition decides whether vue#watch runs |
| 45 | `VUE-010` | [app/composables/usePlannedWorkoutNeighbors.ts:43](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/app/composables/usePlannedWorkoutNeighbors.ts#L43) | Unresolved argument of vue#readonly |
| 46 | `VUE-010` | [app/composables/usePlannedWorkoutNeighbors.ts:44](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/app/composables/usePlannedWorkoutNeighbors.ts#L44) | Unresolved argument of vue#readonly |
| 47 | `VUE-010` | [app/composables/usePlannedWorkoutNeighbors.ts:45](https://github.com/watt-mind/coach/blob/4d8d65c297cb326897b74553ee4766ead971b6a7/app/composables/usePlannedWorkoutNeighbors.ts#L45) | Unresolved argument of vue#readonly |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@prisma/client` | 7.8.0 | 14 | 1,190 | 17 | 0 |
| `vitest` | 4.1.10 | 0 | 0 | 0 | 1,103 |
| `pg` | 8.22.0 | 0 | 361 | 6 | 21 |
| `ai` | 7.0.37 | 0 | 106 | 3 | 0 |
| `zod` | 4.4.3 | 0 | 41 | 0 | 0 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 37 |
| `date-fns` | 4.4.0 | 0 | 12 | 14 | 0 |
| `stripe` | 22.3.0 | 0 | 0 | 0 | 26 |
| `vue` | 3.5.40, 3.5.41 | 0 | 19 | 4 | 0 |
| `playwright` | 1.62.0 | 0 | 9 | 2 | 0 |
| `bullmq` | 5.79.3 | 0 | 0 | 0 | 9 |
| `@sentry/node` | 10.64.0 | 0 | 0 | 0 | 3 |
| `resend` | 6.17.2 | 0 | 1 | 1 | 0 |
| `nuxt` | 4.5.0 | 0 | 1 | 0 | 0 |
| `next-auth` | 4.21.1 | 0 | 0 | 0 | 0 |
| `react` | 18.3.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **14** | **1,740** | **47** | **1,199** |

<details>
<summary>Results by rule (79 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 1 | 0 | 0 |
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 12 | 0 | 0 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 85 | 0 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 8 | 3 | 0 |
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 0 | 0 | 1 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 4 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 4 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 10 | 11 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 1 | 1 | 0 |
| [`DATEFNS-012`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89) | 0 | 0 | 2 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 6 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 6 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 6 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 6 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 6 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 6 |
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 5 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 15 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 5 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 15 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 19 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 19 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 20 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 19 | 1 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 2 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 2 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 2 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 4 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 111 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 14 | 1 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 5 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 15 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 111 | 0 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 3 | 2 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 3 | 0 | 0 |
| [`PRISMA-004`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766) | 0 | 15 | 1 | 0 |
| [`PRISMA-005`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658) | 0 | 14 | 1 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-009`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766) | 7 | 2 | 7 | 0 |
| [`PRISMA-010`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658) | 1 | 13 | 1 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 6 | 154 | 1 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 160 | 1 | 0 |
| [`PRISMA-014`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/core/request/createPrismaPromise.ts#L24-L74) | 0 | 31 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 160 | 1 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 160 | 1 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 160 | 1 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 160 | 1 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 160 | 1 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`SENTRY-NODE-001`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/node/package.json#L9-L11) | 0 | 0 | 0 | 1 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 0 | 0 | 2 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 0 | 0 | 1 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 5 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 5 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 5 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 5 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 5 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 84 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 283 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 42 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 680 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 13 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 8 | 1 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 11 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 0 | 3 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 29 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sentry/node` 10.64.0 (rules cover 11.x), `bullmq` 5.79.3 (rules cover 6.x), `ioredis` 5.11.1 (rules cover 6.x), `react` 18.3.1 (rules cover 19.x), `stripe` 22.3.0 (rules cover 23.x), `vitest` 4.1.10 (rules cover 5.x).
- **No matching code.** The rules for `next-auth`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 115 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/google`, `@ai-sdk/vue`, `@auth/core`, `@google-cloud/storage`, `@googlemaps/polyline-codec`, `@iconify-json/heroicons`, `@iconify-json/lucide`, `@iconify-json/material-symbols`, `@iconify-json/ph`, `@iconify-json/simple-icons`, `@iconify-json/tabler`, `@internationalized/date`, `@lhci/cli`, `@markw65/fit-file-writer`, `@modelcontextprotocol/node`, `@modelcontextprotocol/server`, `@next-auth/prisma-adapter`, `@nuxt/content`, `@nuxt/eslint`, `@nuxt/icon`, `@nuxt/test-utils`, `@nuxt/ui`, `@nuxtjs/mdc`, `@openfoodfacts/openfoodfacts-nodejs`, `@pinia/nuxt`, `@playwright/test`, `@prisma/adapter-pg`, `@release-it/conventional-changelog`, `@resvg/resvg-js`, `@sentry/esbuild-plugin`, `@sentry/nuxt`, `@sidebase/nuxt-auth`, `@stefanobartoletti/nuxt-social-share`, `@tiptap/core`, `@tiptap/extension-image`, `@tiptap/extension-link`, `@tiptap/extension-placeholder`, `@tiptap/extension-text-align`, `@tiptap/pm`, `@tiptap/starter-kit`, `@tiptap/vue-3`, `@tolgee/cli`, `@tolgee/format-icu`, `@tolgee/vue`, `@tolgee/web`, `@trigger.dev/build`, `@trigger.dev/core`, `@trigger.dev/sdk`, `@types/bcrypt`, `@types/geoip-lite`, `@types/leaflet`, `@types/node`, `@types/pg`, `@types/qrcode`, `@types/turndown`, `@types/uuid`, `@vitest/coverage-v8`, `@vue-email/compiler`, `@vue-email/nuxt`, `@vue-leaflet/vue-leaflet`, `@vue/test-utils`, `@vueuse/core`, `bcrypt`, `better-sqlite3`, `chalk`, `chart.js`, `chartjs-adapter-date-fns`, `chartjs-plugin-annotation`, `chartjs-plugin-datalabels`, `chartjs-plugin-zoom`, `cli-table3`, `commander`, `date-fns-tz`, `dotenv`, `esbuild-plugin-copy`, `eslint`, `eslint-config-prettier`, `fit-file-parser`, `geoip-lite`, `glob`, `h3`, `happy-dom`, `husky`, `import-in-the-middle`, `jimp`, `leaflet`, `lint-staged`, `magicast`, `marked`, `motion-v`, `nuxt-api-shield`, `nuxt-gtag`, `ofetch`, `pinia`, `prettier`, `prisma`, `qrcode`, `release-it`, `release-it-pnpm`, `svix`, `tsx`, `turndown`, `typescript`, `uncrypto`, `unhead`, `uuid`, `vue-chartjs`, `vue-email`, `vue-json-pretty`, `vue-router`, `vue-tsc`, `vuedraggable`, `xmlbuilder2`, `yazio`, `zod-to-json-schema`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/watt-mind/coach.git
cd coach
git checkout 4d8d65c297cb326897b74553ee4766ead971b6a7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
