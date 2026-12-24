# stackrb/ai

The scan reported no problems. 84 of the 1,223 checks stayed open.

| | |
|---|---|
| Project | [stackrb/ai](https://github.com/stackrb/ai), "Standalone AI translation service (NestJS + Ollama + PostgreSQL)" |
| Commit | [`8e1b594`](https://github.com/stackrb/ai/tree/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 421 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,223 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 943 | The code follows the rule |
| Open | 84 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 196 | The rule does not concern this place or the installed version |
| **Total** | **1,223** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [stackrb__ai.csv](stackrb__ai.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 34 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 34 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 16 | Another function builds it. |
| **Total** | **84** | |

<details>
<summary>All 84 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [apps/api/bench/serializer.bench.ts:53](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/bench/serializer.bench.ts#L53) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [apps/api/bench/serializer.bench.ts:140](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/bench/serializer.bench.ts#L140) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-016` | [apps/api/bench/serializer.bench.ts:53](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/bench/serializer.bench.ts#L53) | Cannot verify fastify#default bodyLimit |
| 4 | `FASTIFY-016` | [apps/api/bench/serializer.bench.ts:140](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/bench/serializer.bench.ts#L140) | Cannot verify fastify#default bodyLimit |
| 5 | `FASTIFY-021` | [apps/api/bench/serializer.bench.ts:53](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/bench/serializer.bench.ts#L53) | Cannot verify fastify#default schema.body |
| 6 | `FASTIFY-021` | [apps/api/bench/serializer.bench.ts:140](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/bench/serializer.bench.ts#L140) | Cannot verify fastify#default schema.body |
| 7 | `FASTIFY-021` | [apps/api/src/utils/response-schema.spec.ts:79](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/utils/response-schema.spec.ts#L79) | Cannot verify fastify#default schema.body |
| 8 | `NEST-CIRC-002` | [apps/api/src/db/drizzle.module.ts:21](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/db/drizzle.module.ts#L21) | Unresolved factory cycle |
| 9 | `NEST-CIRC-002` | [apps/api/src/resources/audio/audio.module.ts:16](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/audio/audio.module.ts#L16) | Unresolved factory cycle |
| 10 | `NEST-CIRC-003` | [apps/api/src/db/drizzle.module.ts:21](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/db/drizzle.module.ts#L21) | Unresolved factory cycle |
| 11 | `NEST-CIRC-003` | [apps/api/src/resources/audio/audio.module.ts:16](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/audio/audio.module.ts#L16) | Unresolved factory cycle |
| 12 | `NEST-DI-001` | [apps/api/src/db/drizzle.module.ts:22](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/db/drizzle.module.ts#L22) | unavailable value ConfigService at apps/api/src/db/drizzle.module.ts:22 |
| 13 | `NEST-DI-001` | [apps/api/src/resources/audio/audio.module.ts:17](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/audio/audio.module.ts#L17) | unavailable value ConfigService at apps/api/src/resources/audio/audio.module.ts:17 |
| 14 | `NEST-DI-002` | [apps/api/src/bootstrap.ts:36](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/bootstrap.ts#L36) | Unresolved lookup lifetime |
| 15 | `NEST-DI-003` | [apps/api/src/bootstrap.ts:36](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/bootstrap.ts#L36) | Unresolved lookup lifetime |
| 16 | `NEST-DI-006` | [apps/api/src/db/database-health.indicator.ts:21](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/db/database-health.indicator.ts#L21) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [apps/api/src/db/drizzle.module.ts:22](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/db/drizzle.module.ts#L22) | unavailable value ConfigService at apps/api/src/db/drizzle.module.ts:22 |
| 18 | `NEST-DI-006` | [apps/api/src/db/seed.service.ts:21](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/db/seed.service.ts#L21) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [apps/api/src/guards/auth.guard.ts:21](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/guards/auth.guard.ts#L21) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [apps/api/src/resources/ai/ai.service.ts:57](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/ai/ai.service.ts#L57) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [apps/api/src/resources/ai/pipeline-loader.ts:43](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/ai/pipeline-loader.ts#L43) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [apps/api/src/resources/audio/audio.module.ts:17](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/audio/audio.module.ts#L17) | unavailable value ConfigService at apps/api/src/resources/audio/audio.module.ts:17 |
| 23 | `NEST-DI-006` | [apps/api/src/resources/auth/auth.controller.ts:38](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/auth/auth.controller.ts#L38) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [apps/api/src/resources/health/health.controller.ts:15](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/health/health.controller.ts#L15) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [apps/api/src/resources/translate/translate.gateway.ts:97](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.gateway.ts#L97) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [apps/api/src/resources/translate/translate.gateway.ts:98](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.gateway.ts#L98) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [apps/api/src/resources/translate/translate.service.ts:46](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.service.ts#L46) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [apps/api/src/resources/translate/translate.service.ts:47](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.service.ts#L47) | Unsupported or implicit key |
| 29 | `NEST-DI-009` | [apps/api/src/db/drizzle.module.ts:22](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/db/drizzle.module.ts#L22) | unavailable value ConfigService at apps/api/src/db/drizzle.module.ts:22 |
| 30 | `NEST-DI-009` | [apps/api/src/guards/auth.guard.ts:21](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/guards/auth.guard.ts#L21) | Unsupported or implicit key |
| 31 | `NEST-DI-009` | [apps/api/src/resources/audio/audio.module.ts:17](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/audio/audio.module.ts#L17) | unavailable value ConfigService at apps/api/src/resources/audio/audio.module.ts:17 |
| 32 | `NEST-GLOBAL-001` | [apps/api/src/app.module.ts:67](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/app.module.ts#L67) | Unresolved shared registration |
| 33 | `NEST-GLOBAL-002` | [apps/api/src/app.module.ts:67](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/app.module.ts#L67) | Unresolved shared registration |
| 34 | `NEST-GLOBAL-003` | [apps/api/src/app.module.ts:67](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/app.module.ts#L67) | Unresolved shared registration |
| 35 | `NEST-MOD-001` | [apps/api/src/app.module.ts:30](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/app.module.ts#L30) | Unresolved import marker |
| 36 | `NEST-MOD-001` | [apps/api/src/app.module.ts:47](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/app.module.ts#L47) | Unresolved import marker |
| 37 | `NEST-MOD-001` | [apps/api/src/modules/queue/ai-task-queue.module.ts:22](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/modules/queue/ai-task-queue.module.ts#L22) | Unresolved import marker |
| 38 | `NEST-MOD-001` | [apps/api/src/modules/queue/ai-task-queue.module.ts:26](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/modules/queue/ai-task-queue.module.ts#L26) | Unresolved import marker |
| 39 | `NEST-MOD-001` | [apps/api/src/resources/health/health.module.ts:11](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/health/health.module.ts#L11) | Unresolved import marker |
| 40 | `NEST-MOD-001` | [apps/api/src/resources/translate/translate.module.ts:25](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.module.ts#L25) | Unresolved import marker |
| 41 | `NEST-MOD-001` | [apps/api/src/resources/translate/translate.module.ts:26](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.module.ts#L26) | Unresolved import marker |
| 42 | `NEST-MOD-001` | [apps/api/src/resources/translate/translate.module.ts:52](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.module.ts#L52) | Unresolved import marker |
| 43 | `NEST-MOD-002` | [apps/api/src/app.module.ts:30](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/app.module.ts#L30) | Unresolved import marker |
| 44 | `NEST-MOD-002` | [apps/api/src/app.module.ts:47](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/app.module.ts#L47) | Unresolved import marker |
| 45 | `NEST-MOD-002` | [apps/api/src/modules/queue/ai-task-queue.module.ts:22](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/modules/queue/ai-task-queue.module.ts#L22) | Unresolved import marker |
| 46 | `NEST-MOD-002` | [apps/api/src/modules/queue/ai-task-queue.module.ts:26](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/modules/queue/ai-task-queue.module.ts#L26) | Unresolved import marker |
| 47 | `NEST-MOD-002` | [apps/api/src/resources/health/health.module.ts:11](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/health/health.module.ts#L11) | Unresolved import marker |
| 48 | `NEST-MOD-002` | [apps/api/src/resources/translate/translate.module.ts:25](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.module.ts#L25) | Unresolved import marker |
| 49 | `NEST-MOD-002` | [apps/api/src/resources/translate/translate.module.ts:26](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.module.ts#L26) | Unresolved import marker |
| 50 | `NEST-MOD-002` | [apps/api/src/resources/translate/translate.module.ts:52](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.module.ts#L52) | Unresolved import marker |
| 51 | `NEST-MOD-003` | [apps/api/src/app.module.ts:30](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/app.module.ts#L30) | Unresolved import marker |
| 52 | `NEST-MOD-003` | [apps/api/src/app.module.ts:47](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/app.module.ts#L47) | Unresolved import marker |
| 53 | `NEST-MOD-003` | [apps/api/src/modules/queue/ai-task-queue.module.ts:22](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/modules/queue/ai-task-queue.module.ts#L22) | Unresolved import marker |
| 54 | `NEST-MOD-003` | [apps/api/src/modules/queue/ai-task-queue.module.ts:26](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/modules/queue/ai-task-queue.module.ts#L26) | Unresolved import marker |
| 55 | `NEST-MOD-003` | [apps/api/src/resources/health/health.module.ts:11](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/health/health.module.ts#L11) | Unresolved import marker |
| 56 | `NEST-MOD-003` | [apps/api/src/resources/translate/translate.module.ts:25](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.module.ts#L25) | Unresolved import marker |
| 57 | `NEST-MOD-003` | [apps/api/src/resources/translate/translate.module.ts:26](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.module.ts#L26) | Unresolved import marker |
| 58 | `NEST-MOD-003` | [apps/api/src/resources/translate/translate.module.ts:52](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.module.ts#L52) | Unresolved import marker |
| 59 | `NEST-MOD-004` | [apps/api/src/app.module.ts:30](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/app.module.ts#L30) | Unresolved collection entry |
| 60 | `NEST-MOD-004` | [apps/api/src/app.module.ts:47](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/app.module.ts#L47) | Unresolved collection entry |
| 61 | `NEST-MOD-004` | [apps/api/src/modules/queue/ai-task-queue.module.ts:22](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/modules/queue/ai-task-queue.module.ts#L22) | Unresolved collection entry |
| 62 | `NEST-MOD-004` | [apps/api/src/modules/queue/ai-task-queue.module.ts:26](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/modules/queue/ai-task-queue.module.ts#L26) | Unresolved collection entry |
| 63 | `NEST-MOD-004` | [apps/api/src/resources/health/health.module.ts:11](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/health/health.module.ts#L11) | Unresolved collection entry |
| 64 | `NEST-MOD-004` | [apps/api/src/resources/translate/translate.module.ts:25](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.module.ts#L25) | Unresolved collection entry |
| 65 | `NEST-MOD-004` | [apps/api/src/resources/translate/translate.module.ts:26](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.module.ts#L26) | Unresolved collection entry |
| 66 | `NEST-MOD-004` | [apps/api/src/resources/translate/translate.module.ts:52](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.module.ts#L52) | Unresolved collection entry |
| 67 | `NEST-MOD-005` | [apps/api/src/app.module.ts:30](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/app.module.ts#L30) | Unresolved collection entry |
| 68 | `NEST-MOD-005` | [apps/api/src/app.module.ts:47](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/app.module.ts#L47) | Unresolved collection entry |
| 69 | `NEST-MOD-005` | [apps/api/src/modules/queue/ai-task-queue.module.ts:22](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/modules/queue/ai-task-queue.module.ts#L22) | Unresolved collection entry |
| 70 | `NEST-MOD-005` | [apps/api/src/modules/queue/ai-task-queue.module.ts:26](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/modules/queue/ai-task-queue.module.ts#L26) | Unresolved collection entry |
| 71 | `NEST-MOD-005` | [apps/api/src/resources/health/health.module.ts:11](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/health/health.module.ts#L11) | Unresolved collection entry |
| 72 | `NEST-MOD-005` | [apps/api/src/resources/translate/translate.module.ts:25](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.module.ts#L25) | Unresolved collection entry |
| 73 | `NEST-MOD-005` | [apps/api/src/resources/translate/translate.module.ts:26](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.module.ts#L26) | Unresolved collection entry |
| 74 | `NEST-MOD-005` | [apps/api/src/resources/translate/translate.module.ts:52](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.module.ts#L52) | Unresolved collection entry |
| 75 | `NEST-PRV-001` | [apps/api/src/app.module.ts:67](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/app.module.ts#L67) | Unresolved registration strategy |
| 76 | `NEST-REFLECTOR-001` | [apps/api/src/modules/auth/basic.ts:57](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/modules/auth/basic.ts#L57) | Unresolved argument of @nestjs/core#Reflector |
| 77 | `NEST-VALIDATE-001` | [apps/api/src/app.module.ts:63](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/app.module.ts#L63) | Unresolved argument of @nestjs/common#StandardSchemaValidationPipe |
| 78 | `NEST-WS-004` | [apps/api/src/resources/translate/translate.gateway.ts:85](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/translate/translate.gateway.ts#L85) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 79 | `TQ-QUERY-002` | [apps/web/src/lib/languages.test.tsx:90](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/web/src/lib/languages.test.tsx#L90) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 80 | `TQ-QUERY-002` | [apps/web/src/main.tsx:42](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/web/src/main.tsx#L42) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 81 | `TQ-QUERY-006` | [apps/web/src/lib/languages.ts:28](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/web/src/lib/languages.ts#L28) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 82 | `TQ-ROUTER-004` | [apps/web/src/main.tsx:19](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/web/src/main.tsx#L19) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 83 | `TQ-ROUTER-005` | [apps/web/src/main.tsx:43](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/web/src/main.tsx#L43) | Cannot verify @tanstack/react-router#RouterProvider router |
| 84 | `ZOD-031` | [apps/api/src/resources/ai-messages/ai-messages.controller.ts:51](https://github.com/stackrb/ai/blob/8e1b5947e9c0e94b5e7bd18659715faea20dc1b0/apps/api/src/resources/ai-messages/ai-messages.controller.ts#L51) | Unresolved argument of zod#z.array |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 323 | 0 | 59 |
| `@nestjs/core` | 12.5.1 | 0 | 193 | 70 | 8 |
| `zod` | 4.6.7 | 0 | 192 | 1 | 0 |
| `drizzle-orm` | 1.0.0-rc.5 | 0 | 0 | 0 | 82 |
| `@tanstack/react-query` | 5.108.0 | 0 | 73 | 3 | 0 |
| `pg` | 8.23.1 | 0 | 25 | 0 | 28 |
| `@tanstack/react-router` | 1.170.46 | 0 | 43 | 2 | 0 |
| `fastify` | 5.12.8 | 0 | 14 | 7 | 12 |
| `@nestjs/throttler` | 6.8.0 | 0 | 21 | 0 | 0 |
| `@nestjs/testing` | 12.5.1 | 0 | 19 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 6 | 0 | 3 |
| `openapi-fetch` | 0.17.0 | 0 | 7 | 0 | 2 |
| `react` | 19.3.1 | 0 | 8 | 0 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 6 | 0 | 1 |
| `@nestjs/websockets` | 12.5.1 | 0 | 5 | 1 | 0 |
| `@nestjs/swagger` | 12.1.2 | 0 | 1 | 0 | 1 |
| `@nestjs/cli` | 12.0.13 | 0 | 1 | 0 | 0 |
| `ai` | 7.0.177 | 0 | 1 | 0 | 0 |
| `pg-boss` | 12.38.2 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `socket.io` | 4.8.4 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.1 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.5.1 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.2.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **943** | **84** | **196** |

<details>
<summary>Results by rule (115 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 5 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 0 | 26 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 44 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 5 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 0 | 0 | 2 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 4 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 6 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 4 | 2 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 6 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 4 | 2 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 2 | 3 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 2 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 3 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 3 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 3 |
| [`NEST-CONTEXT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/execution-context-host.ts#L38-L55) | 0 | 0 | 0 | 6 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 8 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 1 | 2 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 23 | 13 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 33 | 3 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 17 | 8 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 17 | 8 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 17 | 8 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 17 | 8 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 17 | 8 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 17 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 8 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 6 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 19 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 9 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 9 | 0 | 0 |
| [`NEST-VALIDATE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/standard-schema-validation.pipe.ts) | 0 | 0 | 1 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 2 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 0 | 1 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 2 | 0 | 0 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 5 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 24 | 0 | 2 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 26 |
| [`PGBOSS-006`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/package.json#L1-L13) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 20 | 0 | 32 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 10 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 52 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 10 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 32 | 0 | 20 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 3 | 0 | 7 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 133 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 52 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 11 | 2 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 3 | 1 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 16 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 13 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 8 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 8 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 8 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 8 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 4 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 6 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 50 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 13 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 11 | 1 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 106 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.5 (rules cover 0.x).
- **No matching code.** The rules for `@nestjs/platform-fastify`, `@nestjs/terminus`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 56 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/openai-compatible`, `@commitlint/cli`, `@commitlint/config-conventional`, `@fastify/helmet`, `@fastify/otel`, `@fastify/static`, `@huggingface/transformers`, `@nestjs/ai`, `@nestjs/common`, `@nestjs/platform-socket.io`, `@nestjs/resilience`, `@nestjs/schematics`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/auto-instrumentations-web`, `@opentelemetry/context-async-hooks`, `@opentelemetry/context-zone`, `@opentelemetry/core`, `@opentelemetry/exporter-prometheus`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-socket.io`, `@opentelemetry/propagator-b3`, `@opentelemetry/resources`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace`, `@opentelemetry/sdk-trace-web`, `@opentelemetry/semantic-conventions`, `@stackrb/eslint-config`, `@stylistic/eslint-plugin`, `@swc/core`, `@tanstack/router-plugin`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@vitest/coverage-istanbul`, `@vitest/coverage-v8`, `@wavezync/nestjs-pgboss`, `drizzle-kit`, `eslint`, `eslint-plugin-unicorn`, `globals`, `husky`, `jsdom`, `knip`, `nest-basic-auth`, `nestjs-otel`, `node-av`, `openapi-typescript`, `pg-connection-string`, `prettier`, `reflect-metadata`, `socket.io-client`, `typescript`, `webgpu`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/stackrb/ai.git
cd ai
git checkout 8e1b5947e9c0e94b5e7bd18659715faea20dc1b0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
