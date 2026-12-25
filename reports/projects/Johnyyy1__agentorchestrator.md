# Johnyyy1/agentorchestrator

The scan reported no problems. 100 of the 1,006 checks stayed open.

| | |
|---|---|
| Project | [Johnyyy1/agentorchestrator](https://github.com/Johnyyy1/agentorchestrator), "Local task orchestrator with a PostgreSQL queue, Codex/Antigravity workers and an Ollama planner" |
| Commit | [`e871007`](https://github.com/Johnyyy1/agentorchestrator/tree/e871007d42622611e46d8dd133ee9c03429d1a8e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 151 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,006 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 651 | The code follows the rule |
| Open | 100 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 255 | The rule does not concern this place or the installed version |
| **Total** | **1,006** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Johnyyy1__agentorchestrator.csv](Johnyyy1__agentorchestrator.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 49 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 25 | It comes from other components or from a condition. |
| A module or registration cannot be read | 12 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 12 | Another function builds it. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **100** | |

<details>
<summary>All 100 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-006` | [src/orchestration/service.ts:277](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/orchestration/service.ts#L277) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 2 | `DRIZZLE-006` | [src/queue/task-worker.ts:61](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/queue/task-worker.ts#L61) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 3 | `DRIZZLE-007` | [src/orchestration/service.ts:110](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/orchestration/service.ts#L110) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 4 | `DRIZZLE-007` | [src/orchestration/service.ts:150](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/orchestration/service.ts#L150) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 5 | `DRIZZLE-007` | [src/orchestration/service.ts:204](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/orchestration/service.ts#L204) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 6 | `DRIZZLE-007` | [src/orchestration/service.ts:223](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/orchestration/service.ts#L223) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 7 | `DRIZZLE-007` | [src/orchestration/service.ts:230](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/orchestration/service.ts#L230) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 8 | `DRIZZLE-007` | [src/queue/task-worker.ts:53](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/queue/task-worker.ts#L53) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 9 | `DRIZZLE-007` | [src/queue/task-worker.ts:143](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/queue/task-worker.ts#L143) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 10 | `DRIZZLE-018` | [src/control-plane/db-integration.ts:31](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/control-plane/db-integration.ts#L31) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 11 | `DRIZZLE-018` | [src/control-plane/db-integration.ts:65](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/control-plane/db-integration.ts#L65) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 12 | `DRIZZLE-018` | [src/control-plane/db-integration.ts:67](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/control-plane/db-integration.ts#L67) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 13 | `DRIZZLE-018` | [src/control-plane/db-integration.ts:68](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/control-plane/db-integration.ts#L68) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 14 | `DRIZZLE-018` | [src/orchestration/integration.test.ts:343](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/orchestration/integration.test.ts#L343) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 15 | `DRIZZLE-018` | [src/orchestration/service.ts:132](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/orchestration/service.ts#L132) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 16 | `NEXT-FETCH-001` | [apps/control-plane/app/activity/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/activity/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-FETCH-001` | [apps/control-plane/app/agents/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/agents/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-FETCH-001` | [apps/control-plane/app/decisions/\[id\]/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/decisions/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-FETCH-001` | [apps/control-plane/app/decisions/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/decisions/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-FETCH-001` | [apps/control-plane/app/layout.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/layout.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-FETCH-001` | [apps/control-plane/app/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/page.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-FETCH-001` | [apps/control-plane/app/projects/\[key\]/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/projects/%5Bkey%5D/page.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-FETCH-001` | [apps/control-plane/app/projects/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/projects/page.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-FETCH-001` | [apps/control-plane/app/repositories/\[key\]/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/repositories/%5Bkey%5D/page.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-FETCH-001` | [apps/control-plane/app/repositories/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/repositories/page.tsx#L1) | Unresolved nested view calls |
| 26 | `NEXT-FETCH-001` | [apps/control-plane/app/tasks/\[id\]/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/tasks/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 27 | `NEXT-FETCH-001` | [apps/control-plane/app/tasks/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/tasks/page.tsx#L1) | Unsupported view flow |
| 28 | `NEXT-HANDLER-001` | [apps/control-plane/app/api/commands/\[operation\]/route.ts:12](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/api/commands/%5Boperation%5D/route.ts#L12) | Unresolved result flow for POST |
| 29 | `NEXT-HANDLER-001` | [apps/control-plane/app/api/projects/\[id\]/\[operation\]/route.ts:4](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/api/projects/%5Bid%5D/%5Boperation%5D/route.ts#L4) | Unresolved result for POST |
| 30 | `NEXT-HANDLER-001` | [apps/control-plane/app/api/projects/\[id\]/route.ts:4](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/api/projects/%5Bid%5D/route.ts#L4) | Unresolved result for GET |
| 31 | `NEXT-HANDLER-001` | [apps/control-plane/app/api/projects/\[id\]/route.ts:4](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/api/projects/%5Bid%5D/route.ts#L4) | Unresolved result for PATCH |
| 32 | `NEXT-HANDLER-001` | [apps/control-plane/app/api/projects/route.ts:4](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/api/projects/route.ts#L4) | Unresolved result for GET |
| 33 | `NEXT-HANDLER-001` | [apps/control-plane/app/api/projects/route.ts:5](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/api/projects/route.ts#L5) | Unresolved result for POST |
| 34 | `NEXT-HANDLER-001` | [apps/control-plane/app/api/providers/route.ts:5](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/api/providers/route.ts#L5) | Unresolved result flow for GET |
| 35 | `NEXT-HEADER-001` | [apps/control-plane/next.config.ts:12](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/next.config.ts#L12) | Unresolved collection headers |
| 36 | `NEXT-ISR-001` | [apps/control-plane/app/api/commands/\[operation\]/route.ts:12](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/api/commands/%5Boperation%5D/route.ts#L12) | Unsupported invocation path |
| 37 | `NEXT-ISR-001` | [apps/control-plane/app/api/projects/\[id\]/\[operation\]/route.ts:4](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/api/projects/%5Bid%5D/%5Boperation%5D/route.ts#L4) | Invocation leaves the entry scope |
| 38 | `NEXT-ISR-001` | [apps/control-plane/app/api/projects/\[id\]/route.ts:5](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/api/projects/%5Bid%5D/route.ts#L5) | Invocation leaves the entry scope |
| 39 | `NEXT-ISR-001` | [apps/control-plane/app/api/projects/\[id\]/route.ts:6](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/api/projects/%5Bid%5D/route.ts#L6) | Invocation leaves the entry scope |
| 40 | `NEXT-ISR-001` | [apps/control-plane/app/api/projects/route.ts:4](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/api/projects/route.ts#L4) | Invocation leaves the entry scope |
| 41 | `NEXT-ISR-001` | [apps/control-plane/app/api/projects/route.ts:5](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/api/projects/route.ts#L5) | Invocation leaves the entry scope |
| 42 | `NEXT-ISR-001` | [apps/control-plane/app/api/providers/route.ts:5](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/api/providers/route.ts#L5) | Unsupported invocation path |
| 43 | `NEXT-LINK-001` | [apps/control-plane/components/navigation.tsx:11](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/components/navigation.tsx#L11) | Cannot verify next/link#default href, as |
| 44 | `NEXT-LINK-001` | [apps/control-plane/components/primitives.tsx:11](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/components/primitives.tsx#L11) | Cannot verify next/link#default href, as |
| 45 | `NEXT-RSC-001` | [apps/control-plane/app/activity/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/activity/page.tsx#L1) | Unresolved nested view calls |
| 46 | `NEXT-RSC-001` | [apps/control-plane/app/agents/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/agents/page.tsx#L1) | Unresolved nested view calls |
| 47 | `NEXT-RSC-001` | [apps/control-plane/app/decisions/\[id\]/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/decisions/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 48 | `NEXT-RSC-001` | [apps/control-plane/app/decisions/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/decisions/page.tsx#L1) | Unresolved nested view calls |
| 49 | `NEXT-RSC-001` | [apps/control-plane/app/layout.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/layout.tsx#L1) | Unresolved nested view calls |
| 50 | `NEXT-RSC-001` | [apps/control-plane/app/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/page.tsx#L1) | Unresolved nested view calls |
| 51 | `NEXT-RSC-001` | [apps/control-plane/app/projects/\[key\]/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/projects/%5Bkey%5D/page.tsx#L1) | Unresolved nested view calls |
| 52 | `NEXT-RSC-001` | [apps/control-plane/app/projects/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/projects/page.tsx#L1) | Unresolved nested view calls |
| 53 | `NEXT-RSC-001` | [apps/control-plane/app/repositories/\[key\]/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/repositories/%5Bkey%5D/page.tsx#L1) | Unresolved nested view calls |
| 54 | `NEXT-RSC-001` | [apps/control-plane/app/repositories/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/repositories/page.tsx#L1) | Unresolved nested view calls |
| 55 | `NEXT-RSC-001` | [apps/control-plane/app/tasks/\[id\]/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/tasks/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 56 | `NEXT-RSC-001` | [apps/control-plane/app/tasks/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/tasks/page.tsx#L1) | Unsupported view flow |
| 57 | `NEXT-SCRIPT-001` | [apps/control-plane/app/tasks/page.tsx:1](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/apps/control-plane/app/tasks/page.tsx#L1) | Unsupported view flow |
| 58 | `PG-002` | [src/projects/db-integration.ts:24](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L24) | Unresolved argument of pg#Pool |
| 59 | `PG-002` | [src/projects/db-integration.ts:37](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L37) | Unresolved argument of pg#Pool |
| 60 | `PG-002` | [src/projects/db-integration.ts:45](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L45) | Unresolved argument of pg#Pool |
| 61 | `PG-002` | [src/projects/db-integration.ts:53](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L53) | Unresolved argument of pg#Pool |
| 62 | `PG-002` | [src/projects/db-integration.ts:56](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L56) | Unresolved argument of pg#Pool |
| 63 | `PG-002` | [src/projects/db-integration.ts:65](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L65) | Unresolved argument of pg#Pool |
| 64 | `PG-002` | [src/projects/db-integration.ts:76](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L76) | Unresolved argument of pg#Pool |
| 65 | `PG-005` | [src/projects/db-integration.ts:24](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L24) | Unresolved argument of pg#Pool |
| 66 | `PG-005` | [src/projects/db-integration.ts:37](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L37) | Unresolved argument of pg#Pool |
| 67 | `PG-005` | [src/projects/db-integration.ts:45](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L45) | Unresolved argument of pg#Pool |
| 68 | `PG-005` | [src/projects/db-integration.ts:53](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L53) | Unresolved argument of pg#Pool |
| 69 | `PG-005` | [src/projects/db-integration.ts:56](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L56) | Unresolved argument of pg#Pool |
| 70 | `PG-005` | [src/projects/db-integration.ts:65](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L65) | Unresolved argument of pg#Pool |
| 71 | `PG-005` | [src/projects/db-integration.ts:76](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L76) | Unresolved argument of pg#Pool |
| 72 | `PG-006` | [src/projects/db-integration.ts:24](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L24) | Unresolved argument of pg#Pool |
| 73 | `PG-006` | [src/projects/db-integration.ts:37](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L37) | Unresolved argument of pg#Pool |
| 74 | `PG-006` | [src/projects/db-integration.ts:45](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L45) | Unresolved argument of pg#Pool |
| 75 | `PG-006` | [src/projects/db-integration.ts:53](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L53) | Unresolved argument of pg#Pool |
| 76 | `PG-006` | [src/projects/db-integration.ts:56](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L56) | Unresolved argument of pg#Pool |
| 77 | `PG-006` | [src/projects/db-integration.ts:65](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L65) | Unresolved argument of pg#Pool |
| 78 | `PG-006` | [src/projects/db-integration.ts:76](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L76) | Unresolved argument of pg#Pool |
| 79 | `PG-008` | [src/projects/db-integration.ts:24](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L24) | Cannot verify pg#Pool text |
| 80 | `PG-008` | [src/projects/db-integration.ts:37](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L37) | Cannot verify pg#Pool text |
| 81 | `PG-008` | [src/projects/db-integration.ts:45](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L45) | Cannot verify pg#Pool text |
| 82 | `PG-008` | [src/projects/db-integration.ts:53](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L53) | Cannot verify pg#Pool text |
| 83 | `PG-008` | [src/projects/db-integration.ts:56](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L56) | Cannot verify pg#Pool text |
| 84 | `PG-008` | [src/projects/db-integration.ts:65](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L65) | Cannot verify pg#Pool text |
| 85 | `PG-008` | [src/projects/db-integration.ts:76](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L76) | Cannot verify pg#Pool text |
| 86 | `PG-010` | [src/projects/db-integration.ts:24](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L24) | Unresolved argument of pg#Pool |
| 87 | `PG-010` | [src/projects/db-integration.ts:37](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L37) | Unresolved argument of pg#Pool |
| 88 | `PG-010` | [src/projects/db-integration.ts:45](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L45) | Unresolved argument of pg#Pool |
| 89 | `PG-010` | [src/projects/db-integration.ts:53](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L53) | Unresolved argument of pg#Pool |
| 90 | `PG-010` | [src/projects/db-integration.ts:56](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L56) | Unresolved argument of pg#Pool |
| 91 | `PG-010` | [src/projects/db-integration.ts:65](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L65) | Unresolved argument of pg#Pool |
| 92 | `PG-010` | [src/projects/db-integration.ts:76](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L76) | Unresolved argument of pg#Pool |
| 93 | `PG-019` | [src/projects/db-integration.ts:24](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L24) | Unresolved argument of pg#Pool |
| 94 | `PG-019` | [src/projects/db-integration.ts:37](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L37) | Unresolved argument of pg#Pool |
| 95 | `PG-019` | [src/projects/db-integration.ts:45](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L45) | Unresolved argument of pg#Pool |
| 96 | `PG-019` | [src/projects/db-integration.ts:53](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L53) | Unresolved argument of pg#Pool |
| 97 | `PG-019` | [src/projects/db-integration.ts:56](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L56) | Unresolved argument of pg#Pool |
| 98 | `PG-019` | [src/projects/db-integration.ts:65](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L65) | Unresolved argument of pg#Pool |
| 99 | `PG-019` | [src/projects/db-integration.ts:76](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/projects/db-integration.ts#L76) | Unresolved argument of pg#Pool |
| 100 | `PGBOSS-007` | [src/test-queue.ts:180](https://github.com/Johnyyy1/agentorchestrator/blob/e871007d42622611e46d8dd133ee9c03429d1a8e/src/test-queue.ts#L180) | Unresolved argument of pg-boss#PgBoss |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.8 | 0 | 99 | 42 | 232 |
| `drizzle-orm` | 0.45.3 | 0 | 280 | 15 | 0 |
| `zod` | 4.6.5 | 0 | 219 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 28 | 42 | 23 |
| `pg-boss` | 12.35.0 | 0 | 17 | 1 | 0 |
| `react` | 19.3.0 | 0 | 8 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **651** | **100** | **255** |

<details>
<summary>Results by rule (67 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 9 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 20 | 2 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 7 | 7 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 224 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 18 | 6 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 82 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 16 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 82 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 24 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 12 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 7 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 7 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 7 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 48 | 2 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 12 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 12 | 12 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 7 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 17 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 10 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 7 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 7 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 7 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 7 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 7 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 7 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 2 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 2 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 14 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 7 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 9 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 14 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 2 | 0 | 0 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 1 | 0 | 0 |
| [`PGBOSS-002`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L12-L18) | 0 | 5 | 0 | 0 |
| [`PGBOSS-003`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/workers.md#L11-L16) | 0 | 1 | 0 | 0 |
| [`PGBOSS-006`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/package.json#L1-L13) | 0 | 1 | 0 | 0 |
| [`PGBOSS-007`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L149-L157) | 0 | 4 | 1 | 0 |
| [`PGBOSS-008`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L171-L179) | 0 | 5 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 3 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 3 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 5 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 5 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 39 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 21 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 38 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 107 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@mastra/core`, `@playwright/test`, `@tailwindcss/postcss`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-config-next`, `execa`, `lucide-react`, `mastra`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Johnyyy1/agentorchestrator.git
cd agentorchestrator
git checkout e871007d42622611e46d8dd133ee9c03429d1a8e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
