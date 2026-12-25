# guyavrhm/orion

The scan reported no problems. 89 of the 721 checks stayed open.

| | |
|---|---|
| Project | [guyavrhm/orion](https://github.com/guyavrhm/orion), "Orion Media Streamer (PWA & Home Server)" |
| Commit | [`3acf236`](https://github.com/guyavrhm/orion/tree/3acf236e7220e8a07775d5613011a4b70fb59bd9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 88 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 721 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 341 | The code follows the rule |
| Open | 89 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 291 | The rule does not concern this place or the installed version |
| **Total** | **721** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [guyavrhm__orion.csv](guyavrhm__orion.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 88 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **89** | |

<details>
<summary>All 89 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [src/main/queues/index.ts:45](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/queues/index.ts#L45) | Unresolved argument of bullmq#Queue |
| 2 | `BULLMQ-002` | [src/main/queues/index.ts:53](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/queues/index.ts#L53) | Unresolved argument of bullmq#Queue |
| 3 | `BULLMQ-002` | [src/main/queues/index.ts:61](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/queues/index.ts#L61) | Unresolved argument of bullmq#Queue |
| 4 | `BULLMQ-002` | [src/main/queues/index.ts:69](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/queues/index.ts#L69) | Unresolved argument of bullmq#Queue |
| 5 | `BULLMQ-002` | [src/main/queues/index.ts:77](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/queues/index.ts#L77) | Unresolved argument of bullmq#Queue |
| 6 | `BULLMQ-003` | [src/main/workers/downloadWorker.ts:647](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/workers/downloadWorker.ts#L647) | Unresolved argument of bullmq#Worker |
| 7 | `BULLMQ-003` | [src/main/workers/finalizeWorker.ts:108](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/workers/finalizeWorker.ts#L108) | Unresolved argument of bullmq#Worker |
| 8 | `BULLMQ-003` | [src/main/workers/subtitleWorker.ts:675](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/workers/subtitleWorker.ts#L675) | Unresolved argument of bullmq#Worker |
| 9 | `BULLMQ-003` | [src/main/workers/transcodeWorker.ts:329](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/workers/transcodeWorker.ts#L329) | Unresolved argument of bullmq#Worker |
| 10 | `BULLMQ-005` | [src/main/routes/api.ts:449](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/api.ts#L449) | Cannot verify bullmq#Queue debounce |
| 11 | `BULLMQ-005` | [src/main/workers/downloadWorker.ts:356](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/workers/downloadWorker.ts#L356) | Cannot verify bullmq#Queue debounce |
| 12 | `BULLMQ-005` | [src/main/workers/downloadWorker.ts:591](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/workers/downloadWorker.ts#L591) | Cannot verify bullmq#Queue debounce |
| 13 | `BULLMQ-006` | [src/main/routes/api.ts:449](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/api.ts#L449) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 14 | `BULLMQ-006` | [src/main/workers/downloadWorker.ts:356](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/workers/downloadWorker.ts#L356) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 15 | `BULLMQ-006` | [src/main/workers/downloadWorker.ts:591](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/workers/downloadWorker.ts#L591) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 16 | `BULLMQ-007` | [src/main/routes/api.ts:449](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/api.ts#L449) | Cannot verify bullmq#Queue priority |
| 17 | `BULLMQ-007` | [src/main/workers/downloadWorker.ts:356](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/workers/downloadWorker.ts#L356) | Cannot verify bullmq#Queue priority |
| 18 | `BULLMQ-007` | [src/main/workers/downloadWorker.ts:591](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/workers/downloadWorker.ts#L591) | Cannot verify bullmq#Queue priority |
| 19 | `BULLMQ-008` | [src/main/routes/api.ts:449](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/api.ts#L449) | Cannot verify bullmq#Queue repeat |
| 20 | `BULLMQ-008` | [src/main/workers/downloadWorker.ts:356](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/workers/downloadWorker.ts#L356) | Cannot verify bullmq#Queue repeat |
| 21 | `BULLMQ-008` | [src/main/workers/downloadWorker.ts:591](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/workers/downloadWorker.ts#L591) | Cannot verify bullmq#Queue repeat |
| 22 | `BULLMQ-016` | [src/main/routes/api.ts:449](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/api.ts#L449) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 23 | `BULLMQ-016` | [src/main/workers/downloadWorker.ts:356](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/workers/downloadWorker.ts#L356) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 24 | `BULLMQ-016` | [src/main/workers/downloadWorker.ts:591](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/workers/downloadWorker.ts#L591) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 25 | `BULLMQ-017` | [src/main/routes/api.ts:449](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/api.ts#L449) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 26 | `BULLMQ-017` | [src/main/workers/downloadWorker.ts:356](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/workers/downloadWorker.ts#L356) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 27 | `BULLMQ-017` | [src/main/workers/downloadWorker.ts:591](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/workers/downloadWorker.ts#L591) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 28 | `EXPRESS-005` | [src/main/server.ts:54](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/server.ts#L54) | Unresolved condition argument of express#default |
| 29 | `EXPRESS-007` | [src/main/routes/api.ts:473](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/api.ts#L473) | Unresolved argument of express#default.Router |
| 30 | `EXPRESS-007` | [src/main/routes/stream.ts:43](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/stream.ts#L43) | Unresolved argument of express#default.Router |
| 31 | `EXPRESS-007` | [src/main/routes/stream.ts:66](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/stream.ts#L66) | Unresolved argument of express#default.Router |
| 32 | `EXPRESS-014` | [src/main/server.ts:81](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/server.ts#L81) | Unresolved argument of express#default |
| 33 | `EXPRESS-021` | [src/main/server.ts:81](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/server.ts#L81) | Unresolved argument of express#default |
| 34 | `EXPRESS-022` | [src/main/routes/api.ts:87](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/api.ts#L87) | Unresolved argument of express#default.Router |
| 35 | `EXPRESS-022` | [src/main/routes/api.ts:120](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/api.ts#L120) | Unresolved argument of express#default.Router |
| 36 | `EXPRESS-022` | [src/main/routes/api.ts:158](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/api.ts#L158) | Unresolved argument of express#default.Router |
| 37 | `EXPRESS-022` | [src/main/routes/api.ts:180](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/api.ts#L180) | Unresolved argument of express#default.Router |
| 38 | `EXPRESS-022` | [src/main/routes/api.ts:222](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/api.ts#L222) | Unresolved argument of express#default.Router |
| 39 | `EXPRESS-022` | [src/main/routes/api.ts:277](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/api.ts#L277) | Unresolved argument of express#default.Router |
| 40 | `EXPRESS-022` | [src/main/routes/api.ts:291](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/api.ts#L291) | Unresolved argument of express#default.Router |
| 41 | `EXPRESS-022` | [src/main/routes/api.ts:310](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/api.ts#L310) | Unresolved argument of express#default.Router |
| 42 | `EXPRESS-022` | [src/main/routes/api.ts:333](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/api.ts#L333) | Unresolved argument of express#default.Router |
| 43 | `EXPRESS-022` | [src/main/routes/stream.ts:20](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/stream.ts#L20) | Unresolved argument of express#default.Router |
| 44 | `EXPRESS-022` | [src/main/routes/stream.ts:47](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/routes/stream.ts#L47) | Unresolved argument of express#default.Router |
| 45 | `EXPRESS-022` | [src/main/server.ts:61](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/server.ts#L61) | Unresolved argument of express#default |
| 46 | `EXPRESS-022` | [src/main/server.ts:69](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/server.ts#L69) | Unresolved argument of express#default |
| 47 | `IOREDIS-009` | [src/main/config/redis.ts:44](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/config/redis.ts#L44) | Cannot verify ioredis#Redis protocol |
| 48 | `IOREDIS-010` | [src/main/config/redis.ts:44](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/config/redis.ts#L44) | Cannot verify ioredis#Redis sentinels |
| 49 | `IOREDIS-011` | [src/main/config/redis.ts:44](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/config/redis.ts#L44) | Cannot verify ioredis#Redis name |
| 50 | `IOREDIS-016` | [src/main/config/redis.ts:44](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/config/redis.ts#L44) | Cannot verify ioredis#Redis retryStrategy |
| 51 | `IOREDIS-017` | [src/main/config/redis.ts:44](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/config/redis.ts#L44) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 52 | `IOREDIS-019` | [src/main/config/redis.ts:44](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/main/config/redis.ts#L44) | Cannot verify ioredis#Redis himportFieldsets |
| 53 | `REACT-DOM-001` | [src/client/main.tsx:24](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/src/client/main.tsx#L24) | A condition decides whether react-dom/client#default.createRoot runs |
| 54 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:134](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L134) | Unresolved argument of supertest#default |
| 55 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:155](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L155) | Unresolved argument of supertest#default |
| 56 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:178](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L178) | Unresolved argument of supertest#default |
| 57 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:198](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L198) | Unresolved argument of supertest#default |
| 58 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:230](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L230) | Unresolved argument of supertest#default |
| 59 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:258](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L258) | Unresolved argument of supertest#default |
| 60 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:285](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L285) | Unresolved argument of supertest#default |
| 61 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:309](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L309) | Unresolved argument of supertest#default |
| 62 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:347](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L347) | Unresolved argument of supertest#default |
| 63 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:362](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L362) | Unresolved argument of supertest#default |
| 64 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:393](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L393) | Unresolved argument of supertest#default |
| 65 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:412](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L412) | Unresolved argument of supertest#default |
| 66 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:438](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L438) | Unresolved argument of supertest#default |
| 67 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:464](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L464) | Unresolved argument of supertest#default |
| 68 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:547](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L547) | Unresolved argument of supertest#default |
| 69 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:565](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L565) | Unresolved argument of supertest#default |
| 70 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:576](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L576) | Unresolved argument of supertest#default |
| 71 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:747](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L747) | Unresolved argument of supertest#default |
| 72 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:762](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L762) | Unresolved argument of supertest#default |
| 73 | `SUPERTEST-007` | [tests/integration/routes-api.test.ts:782](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-api.test.ts#L782) | Unresolved argument of supertest#default |
| 74 | `SUPERTEST-007` | [tests/integration/routes-stream.test.ts:80](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-stream.test.ts#L80) | Unresolved argument of supertest#default |
| 75 | `SUPERTEST-007` | [tests/integration/routes-stream.test.ts:90](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-stream.test.ts#L90) | Unresolved argument of supertest#default |
| 76 | `SUPERTEST-007` | [tests/integration/routes-stream.test.ts:100](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-stream.test.ts#L100) | Unresolved argument of supertest#default |
| 77 | `SUPERTEST-007` | [tests/integration/routes-stream.test.ts:108](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-stream.test.ts#L108) | Unresolved argument of supertest#default |
| 78 | `SUPERTEST-007` | [tests/integration/routes-stream.test.ts:115](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-stream.test.ts#L115) | Unresolved argument of supertest#default |
| 79 | `SUPERTEST-007` | [tests/integration/routes-stream.test.ts:127](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-stream.test.ts#L127) | Unresolved argument of supertest#default |
| 80 | `SUPERTEST-007` | [tests/integration/routes-stream.test.ts:137](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-stream.test.ts#L137) | Unresolved argument of supertest#default |
| 81 | `SUPERTEST-007` | [tests/integration/routes-stream.test.ts:145](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-stream.test.ts#L145) | Unresolved argument of supertest#default |
| 82 | `SUPERTEST-007` | [tests/integration/routes-stream.test.ts:152](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-stream.test.ts#L152) | Unresolved argument of supertest#default |
| 83 | `SUPERTEST-007` | [tests/integration/routes-stream.test.ts:164](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-stream.test.ts#L164) | Unresolved argument of supertest#default |
| 84 | `SUPERTEST-007` | [tests/integration/routes-stream.test.ts:172](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-stream.test.ts#L172) | Unresolved argument of supertest#default |
| 85 | `SUPERTEST-007` | [tests/integration/routes-stream.test.ts:179](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-stream.test.ts#L179) | Unresolved argument of supertest#default |
| 86 | `SUPERTEST-007` | [tests/integration/routes-stream.test.ts:186](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-stream.test.ts#L186) | Unresolved argument of supertest#default |
| 87 | `SUPERTEST-007` | [tests/integration/routes-stream.test.ts:193](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-stream.test.ts#L193) | Unresolved argument of supertest#default |
| 88 | `SUPERTEST-007` | [tests/integration/routes-stream.test.ts:209](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-stream.test.ts#L209) | Unresolved argument of supertest#default |
| 89 | `SUPERTEST-007` | [tests/integration/routes-stream.test.ts:213](https://github.com/guyavrhm/orion/blob/3acf236e7220e8a07775d5613011a4b70fb59bd9/tests/integration/routes-stream.test.ts#L213) | Unresolved argument of supertest#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.1.11 | 0 | 0 | 0 | 283 |
| `react` | 19.2.8 | 0 | 193 | 0 | 0 |
| `supertest` | 7.2.2 | 0 | 119 | 36 | 0 |
| `express` | 5.2.1 | 0 | 19 | 19 | 6 |
| `bullmq` | 6.1.2 | 0 | 1 | 27 | 0 |
| `ioredis` | 6.0.0 | 0 | 3 | 6 | 0 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 5 | 0 | 2 |
| `react-dom` | 19.2.8 | 0 | 0 | 1 | 0 |
| `vite` | 8.1.5 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **341** | **89** | **291** |

<details>
<summary>Results by rule (49 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 5 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 4 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 3 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 3 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 3 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 3 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 3 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 3 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 3 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 12 | 1 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 3 | 0 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 3 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 3 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 3 | 13 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 2 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 9 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 51 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 124 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 48 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 58 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 12 | 36 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 222 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 43 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 13 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tailwindcss/vite`, `@types/express`, `@types/fluent-ffmpeg`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/webtorrent`, `@vitest/coverage-v8`, `clsx`, `fluent-ffmpeg`, `hls.js`, `lucide-react`, `motion`, `tailwind-merge`, `tsx`, `typescript`, `vite-plugin-pwa`, `webtorrent`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/guyavrhm/orion.git
cd orion
git checkout 3acf236e7220e8a07775d5613011a4b70fb59bd9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
