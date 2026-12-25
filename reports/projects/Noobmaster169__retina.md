# Noobmaster169/retina

The scan reported no problems. 227 of the 6,338 checks stayed open.

| | |
|---|---|
| Project | [Noobmaster169/retina](https://github.com/Noobmaster169/retina) |
| Commit | [`f3006c8`](https://github.com/Noobmaster169/retina/tree/f3006c8e63b4338d67c5339e8a0065f482998d40) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 887 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6,338 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3,722 | The code follows the rule |
| Open | 227 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,389 | The rule does not concern this place or the installed version |
| **Total** | **6,338** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Noobmaster169__retina.csv.gz](Noobmaster169__retina.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 82 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 45 | Another function builds it. |
| The call cannot be followed | 45 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 32 | It comes from other components or from a condition. |
| A module or registration cannot be read | 23 | It is added in a way that the source does not show completely. |
| **Total** | **227** | |

<details>
<summary>All 227 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [backend/src/queues/queues.ts:20](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/queues/queues.ts#L20) | Unresolved argument of bullmq#Queue |
| 2 | `BULLMQ-002` | [backend/src/queues/queues.ts:21](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/queues/queues.ts#L21) | Unresolved argument of bullmq#Queue |
| 3 | `BULLMQ-002` | [backend/src/queues/queues.ts:22](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/queues/queues.ts#L22) | Unresolved argument of bullmq#Queue |
| 4 | `BULLMQ-002` | [backend/src/queues/queues.ts:23](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/queues/queues.ts#L23) | Unresolved argument of bullmq#Queue |
| 5 | `BULLMQ-002` | [backend/src/queues/schedulers.ts:172](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/queues/schedulers.ts#L172) | Unresolved argument of bullmq#Queue |
| 6 | `BULLMQ-003` | [backend/src/queues/schedulers.ts:185](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/queues/schedulers.ts#L185) | Unresolved argument of bullmq#Worker |
| 7 | `BULLMQ-003` | [backend/src/queues/workers.ts:147](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/queues/workers.ts#L147) | Unresolved argument of bullmq#Worker |
| 8 | `BULLMQ-003` | [backend/src/queues/workers.ts:171](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/queues/workers.ts#L171) | Unresolved argument of bullmq#Worker |
| 9 | `BULLMQ-003` | [backend/src/queues/workers.ts:191](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/queues/workers.ts#L191) | Unresolved argument of bullmq#Worker |
| 10 | `BULLMQ-003` | [backend/src/queues/workers.ts:207](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/queues/workers.ts#L207) | Unresolved argument of bullmq#Worker |
| 11 | `BULLMQ-005` | [backend/test/queues/aging.test.ts:36](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/queues/aging.test.ts#L36) | Cannot verify bullmq#Queue debounce |
| 12 | `BULLMQ-005` | [backend/test/queues/schedulers.test.ts:95](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/queues/schedulers.test.ts#L95) | Cannot verify bullmq#Queue debounce |
| 13 | `BULLMQ-005` | [backend/test/queues/schedulers.test.ts:96](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/queues/schedulers.test.ts#L96) | Cannot verify bullmq#Queue debounce |
| 14 | `BULLMQ-006` | [backend/test/queues/aging.test.ts:36](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/queues/aging.test.ts#L36) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 15 | `BULLMQ-006` | [backend/test/queues/schedulers.test.ts:95](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/queues/schedulers.test.ts#L95) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 16 | `BULLMQ-006` | [backend/test/queues/schedulers.test.ts:96](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/queues/schedulers.test.ts#L96) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 17 | `BULLMQ-007` | [backend/test/queues/aging.test.ts:36](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/queues/aging.test.ts#L36) | Cannot verify bullmq#Queue priority |
| 18 | `BULLMQ-007` | [backend/test/queues/schedulers.test.ts:95](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/queues/schedulers.test.ts#L95) | Cannot verify bullmq#Queue priority |
| 19 | `BULLMQ-007` | [backend/test/queues/schedulers.test.ts:96](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/queues/schedulers.test.ts#L96) | Cannot verify bullmq#Queue priority |
| 20 | `BULLMQ-008` | [backend/test/queues/aging.test.ts:36](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/queues/aging.test.ts#L36) | Cannot verify bullmq#Queue repeat |
| 21 | `BULLMQ-008` | [backend/test/queues/schedulers.test.ts:95](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/queues/schedulers.test.ts#L95) | Cannot verify bullmq#Queue repeat |
| 22 | `BULLMQ-008` | [backend/test/queues/schedulers.test.ts:96](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/queues/schedulers.test.ts#L96) | Cannot verify bullmq#Queue repeat |
| 23 | `BULLMQ-013` | [backend/src/queues/schedulers.ts:182](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/queues/schedulers.ts#L182) | Cannot verify bullmq#Queue pattern, every |
| 24 | `BULLMQ-016` | [backend/test/queues/aging.test.ts:36](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/queues/aging.test.ts#L36) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 25 | `BULLMQ-016` | [backend/test/queues/schedulers.test.ts:95](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/queues/schedulers.test.ts#L95) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 26 | `BULLMQ-016` | [backend/test/queues/schedulers.test.ts:96](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/queues/schedulers.test.ts#L96) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 27 | `BULLMQ-017` | [backend/test/queues/aging.test.ts:36](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/queues/aging.test.ts#L36) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 28 | `BULLMQ-017` | [backend/test/queues/schedulers.test.ts:95](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/queues/schedulers.test.ts#L95) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 29 | `BULLMQ-017` | [backend/test/queues/schedulers.test.ts:96](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/queues/schedulers.test.ts#L96) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 30 | `EXPRESS-005` | [backend/src/app.ts:94](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L94) | Unresolved condition argument of express#default |
| 31 | `EXPRESS-005` | [backend/src/app.ts:95](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L95) | Unresolved condition argument of express#default |
| 32 | `EXPRESS-005` | [backend/src/app.ts:96](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L96) | Unresolved condition argument of express#default |
| 33 | `EXPRESS-005` | [backend/src/app.ts:97](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L97) | Unresolved condition argument of express#default |
| 34 | `EXPRESS-005` | [backend/src/app.ts:98](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L98) | Unresolved condition argument of express#default |
| 35 | `EXPRESS-005` | [backend/src/app.ts:99](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L99) | Unresolved condition argument of express#default |
| 36 | `EXPRESS-005` | [backend/src/app.ts:100](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L100) | Unresolved condition argument of express#default |
| 37 | `EXPRESS-005` | [backend/src/app.ts:101](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L101) | Unresolved condition argument of express#default |
| 38 | `EXPRESS-005` | [backend/src/app.ts:102](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L102) | Unresolved condition argument of express#default |
| 39 | `EXPRESS-005` | [backend/src/app.ts:103](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L103) | Unresolved condition argument of express#default |
| 40 | `EXPRESS-005` | [backend/src/app.ts:104](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L104) | Unresolved condition argument of express#default |
| 41 | `EXPRESS-005` | [backend/src/app.ts:108](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L108) | Unresolved condition argument of express#default |
| 42 | `EXPRESS-005` | [backend/src/app.ts:109](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L109) | Unresolved condition argument of express#default |
| 43 | `EXPRESS-005` | [backend/src/app.ts:110](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L110) | Unresolved condition argument of express#default |
| 44 | `EXPRESS-005` | [backend/src/app.ts:111](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L111) | Unresolved condition argument of express#default |
| 45 | `EXPRESS-005` | [backend/src/app.ts:112](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L112) | Unresolved condition argument of express#default |
| 46 | `EXPRESS-005` | [backend/src/app.ts:113](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L113) | Unresolved condition argument of express#default |
| 47 | `EXPRESS-005` | [backend/src/app.ts:114](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L114) | Unresolved condition argument of express#default |
| 48 | `EXPRESS-005` | [backend/src/app.ts:115](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L115) | Unresolved condition argument of express#default |
| 49 | `EXPRESS-007` | [backend/src/app.ts:89](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/app.ts#L89) | Unresolved argument of express#default |
| 50 | `EXPRESS-007` | [backend/src/routes/chat.routes.ts:112](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/chat.routes.ts#L112) | A condition decides whether express#Router runs |
| 51 | `EXPRESS-007` | [backend/src/routes/chat.routes.ts:190](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/chat.routes.ts#L190) | Unresolved argument of express#Router |
| 52 | `EXPRESS-007` | [backend/src/routes/clients.routes.ts:44](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/clients.routes.ts#L44) | A condition decides whether express#Router runs |
| 53 | `EXPRESS-007` | [backend/src/routes/emails.routes.ts:53](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/emails.routes.ts#L53) | A condition decides whether express#Router runs |
| 54 | `EXPRESS-007` | [backend/src/routes/emails.routes.ts:63](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/emails.routes.ts#L63) | A condition decides whether express#Router runs |
| 55 | `EXPRESS-007` | [backend/src/routes/emails.routes.ts:83](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/emails.routes.ts#L83) | A condition decides whether express#Router runs |
| 56 | `EXPRESS-007` | [backend/src/routes/gate.routes.ts:93](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/gate.routes.ts#L93) | A condition decides whether express#Router runs |
| 57 | `EXPRESS-007` | [backend/src/routes/ontology.edit.routes.ts:56](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/ontology.edit.routes.ts#L56) | A condition decides whether express#Router runs |
| 58 | `EXPRESS-007` | [backend/src/routes/ontology.edit.routes.ts:61](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/ontology.edit.routes.ts#L61) | A condition decides whether express#Router runs |
| 59 | `EXPRESS-007` | [backend/src/routes/run-stream.routes.ts:59](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/run-stream.routes.ts#L59) | A condition decides whether express#Router runs |
| 60 | `EXPRESS-007` | [backend/src/routes/run-trace.routes.ts:92](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/run-trace.routes.ts#L92) | A condition decides whether express#Router runs |
| 61 | `EXPRESS-007` | [backend/src/routes/runs.routes.ts:63](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/runs.routes.ts#L63) | A condition decides whether express#Router runs |
| 62 | `EXPRESS-007` | [backend/src/routes/runs.routes.ts:68](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/runs.routes.ts#L68) | A condition decides whether express#Router runs |
| 63 | `EXPRESS-007` | [backend/src/routes/runs.routes.ts:103](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/runs.routes.ts#L103) | A condition decides whether express#Router runs |
| 64 | `EXPRESS-007` | [backend/src/routes/runs.routes.ts:124](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/runs.routes.ts#L124) | A condition decides whether express#Router runs |
| 65 | `EXPRESS-007` | [backend/src/routes/runs.routes.ts:178](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/runs.routes.ts#L178) | A condition decides whether express#Router runs |
| 66 | `EXPRESS-007` | [backend/src/routes/runs.routes.ts:182](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/runs.routes.ts#L182) | A condition decides whether express#Router runs |
| 67 | `EXPRESS-007` | [backend/src/routes/runs.routes.ts:193](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/runs.routes.ts#L193) | A condition decides whether express#Router runs |
| 68 | `EXPRESS-007` | [backend/src/routes/submissions.routes.ts:74](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/submissions.routes.ts#L74) | A condition decides whether express#Router runs |
| 69 | `EXPRESS-022` | [backend/src/routes/review.routes.ts:93](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/review.routes.ts#L93) | Unresolved argument of express#Router |
| 70 | `MULTER-004` | [backend/src/routes/review.routes.ts:26](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/routes/review.routes.ts#L26) | Cannot verify multer#default limits.fileSize |
| 71 | `NEXT-FETCH-001` | [frontend/app/(app)/company/\[id\]/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/company/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 72 | `NEXT-FETCH-001` | [frontend/app/(app)/port/\[id\]/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/port/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 73 | `NEXT-FETCH-001` | [frontend/app/(app)/port/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/port/page.tsx#L1) | Unresolved nested view calls |
| 74 | `NEXT-FETCH-001` | [frontend/app/(app)/runs/\[id\]/chat/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/runs/%5Bid%5D/chat/page.tsx#L1) | Unresolved nested view calls |
| 75 | `NEXT-FETCH-001` | [frontend/app/(app)/runs/\[id\]/database/\[type\]/\[entityId\]/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/runs/%5Bid%5D/database/%5Btype%5D/%5BentityId%5D/page.tsx#L1) | Unresolved nested view calls |
| 76 | `NEXT-FETCH-001` | [frontend/app/(app)/runs/\[id\]/database/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/runs/%5Bid%5D/database/page.tsx#L1) | Unresolved nested view calls |
| 77 | `NEXT-FETCH-001` | [frontend/app/(app)/runs/\[id\]/emails/\[emailId\]/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/runs/%5Bid%5D/emails/%5BemailId%5D/page.tsx#L1) | Unresolved nested view calls |
| 78 | `NEXT-FETCH-001` | [frontend/app/(app)/runs/\[id\]/inbox/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/runs/%5Bid%5D/inbox/page.tsx#L1) | Unresolved nested view calls |
| 79 | `NEXT-FETCH-001` | [frontend/app/(app)/runs/\[id\]/ontology/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/runs/%5Bid%5D/ontology/page.tsx#L1) | Unresolved nested view calls |
| 80 | `NEXT-FETCH-001` | [frontend/app/(app)/runs/\[id\]/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/runs/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 81 | `NEXT-FETCH-001` | [frontend/app/(app)/runs/\[id\]/results/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/runs/%5Bid%5D/results/page.tsx#L1) | Unresolved nested view calls |
| 82 | `NEXT-FETCH-001` | [frontend/app/(app)/runs/\[id\]/review/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/runs/%5Bid%5D/review/page.tsx#L1) | Unresolved nested view calls |
| 83 | `NEXT-FETCH-001` | [frontend/app/(app)/shipment/\[emailId\]/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/shipment/%5BemailId%5D/page.tsx#L1) | Unresolved nested view calls |
| 84 | `NEXT-FETCH-001` | [frontend/app/(app)/shipment/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/shipment/page.tsx#L1) | Unresolved nested view calls |
| 85 | `NEXT-FETCH-001` | [frontend/app/login/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/login/page.tsx#L1) | Unresolved nested view calls |
| 86 | `NEXT-FETCH-001` | [frontend/app/report/\[runId\]/\[emailId\]/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/report/%5BrunId%5D/%5BemailId%5D/page.tsx#L1) | Unresolved nested view calls |
| 87 | `NEXT-HANDLER-001` | [frontend/app/api/chat/\[id\]/messages/route.ts:49](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/chat/%5Bid%5D/messages/route.ts#L49) | Unresolved result flow for POST |
| 88 | `NEXT-HANDLER-001` | [frontend/app/api/chat/\[id\]/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/chat/%5Bid%5D/route.ts#L5) | Unresolved result flow for GET |
| 89 | `NEXT-HANDLER-001` | [frontend/app/api/chat/\[id\]/turns/route.ts:11](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/chat/%5Bid%5D/turns/route.ts#L11) | Unresolved result flow for GET |
| 90 | `NEXT-HANDLER-001` | [frontend/app/api/chat/conversations/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/chat/conversations/route.ts#L5) | Unresolved result flow for GET |
| 91 | `NEXT-HANDLER-001` | [frontend/app/api/chat/conversations/route.ts:11](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/chat/conversations/route.ts#L11) | Unresolved result flow for POST |
| 92 | `NEXT-HANDLER-001` | [frontend/app/api/chat/skills/route.ts:6](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/chat/skills/route.ts#L6) | Unresolved result for GET |
| 93 | `NEXT-HANDLER-001` | [frontend/app/api/clients/\[domain\]/route.ts:10](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/clients/%5Bdomain%5D/route.ts#L10) | Unresolved result flow for PUT |
| 94 | `NEXT-HANDLER-001` | [frontend/app/api/clients/route.ts:6](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/clients/route.ts#L6) | Unresolved result for GET |
| 95 | `NEXT-HANDLER-001` | [frontend/app/api/emails/\[emailId\]/route.ts:13](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/emails/%5BemailId%5D/route.ts#L13) | Unresolved result flow for GET |
| 96 | `NEXT-HANDLER-001` | [frontend/app/api/files/\[...key\]/route.ts:13](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/files/%5B...key%5D/route.ts#L13) | Unresolved result flow for GET |
| 97 | `NEXT-HANDLER-001` | [frontend/app/api/gate/held/\[id\]/release/route.ts:6](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/gate/held/%5Bid%5D/release/route.ts#L6) | Unresolved result flow for POST |
| 98 | `NEXT-HANDLER-001` | [frontend/app/api/gate/held/route.ts:6](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/gate/held/route.ts#L6) | Unresolved result for GET |
| 99 | `NEXT-HANDLER-001` | [frontend/app/api/gate/route.ts:6](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/gate/route.ts#L6) | Unresolved result for GET |
| 100 | `NEXT-HANDLER-001` | [frontend/app/api/gate/senders/\[principal\]/route.ts:10](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/gate/senders/%5Bprincipal%5D/route.ts#L10) | Unresolved result flow for PUT |
| 101 | `NEXT-HANDLER-001` | [frontend/app/api/gate/senders/route.ts:6](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/gate/senders/route.ts#L6) | Unresolved result for GET |
| 102 | `NEXT-HANDLER-001` | [frontend/app/api/health/route.ts:6](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/health/route.ts#L6) | Unresolved result for GET |
| 103 | `NEXT-HANDLER-001` | [frontend/app/api/inboxes/route.ts:6](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/inboxes/route.ts#L6) | Unresolved result for GET |
| 104 | `NEXT-HANDLER-001` | [frontend/app/api/models/route.ts:6](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/models/route.ts#L6) | Unresolved result for GET |
| 105 | `NEXT-HANDLER-001` | [frontend/app/api/ontology/\[type\]/\[id\]/attributes/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/ontology/%5Btype%5D/%5Bid%5D/attributes/route.ts#L5) | Unresolved result flow for PATCH |
| 106 | `NEXT-HANDLER-001` | [frontend/app/api/ontology/\[type\]/\[id\]/merge/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/ontology/%5Btype%5D/%5Bid%5D/merge/route.ts#L5) | Unresolved result flow for POST |
| 107 | `NEXT-HANDLER-001` | [frontend/app/api/ontology/\[type\]/\[id\]/rename/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/ontology/%5Btype%5D/%5Bid%5D/rename/route.ts#L5) | Unresolved result flow for POST |
| 108 | `NEXT-HANDLER-001` | [frontend/app/api/ontology/\[type\]/route.ts:6](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/ontology/%5Btype%5D/route.ts#L6) | Unresolved result flow for GET |
| 109 | `NEXT-HANDLER-001` | [frontend/app/api/ontology/entity/\[id\]/preview/route.ts:9](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/ontology/entity/%5Bid%5D/preview/route.ts#L9) | Unresolved result flow for GET |
| 110 | `NEXT-HANDLER-001` | [frontend/app/api/prompts/route.ts:6](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/prompts/route.ts#L6) | Unresolved result for GET |
| 111 | `NEXT-HANDLER-001` | [frontend/app/api/review/\[id\]/actions/route.ts:10](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/review/%5Bid%5D/actions/route.ts#L10) | Unresolved result flow for POST |
| 112 | `NEXT-HANDLER-001` | [frontend/app/api/review/\[id\]/route.ts:6](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/review/%5Bid%5D/route.ts#L6) | Unresolved result flow for GET |
| 113 | `NEXT-HANDLER-001` | [frontend/app/api/review/\[id\]/upload/route.ts:10](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/review/%5Bid%5D/upload/route.ts#L10) | Unresolved result flow for POST |
| 114 | `NEXT-HANDLER-001` | [frontend/app/api/review/route.ts:17](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/review/route.ts#L17) | Unresolved result flow for GET |
| 115 | `NEXT-HANDLER-001` | [frontend/app/api/review/stats/route.ts:9](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/review/stats/route.ts#L9) | Unresolved result flow for GET |
| 116 | `NEXT-HANDLER-001` | [frontend/app/api/runs/\[id\]/\[action\]/route.ts:15](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/%5Baction%5D/route.ts#L15) | Unresolved result flow for POST |
| 117 | `NEXT-HANDLER-001` | [frontend/app/api/runs/\[id\]/calls/route.ts:9](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/calls/route.ts#L9) | Unresolved result flow for GET |
| 118 | `NEXT-HANDLER-001` | [frontend/app/api/runs/\[id\]/emails/\[emailId\]/trace/route.ts:8](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/emails/%5BemailId%5D/trace/route.ts#L8) | Unresolved result flow for GET |
| 119 | `NEXT-HANDLER-001` | [frontend/app/api/runs/\[id\]/emails/route.ts:18](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/emails/route.ts#L18) | Unresolved result flow for GET |
| 120 | `NEXT-HANDLER-001` | [frontend/app/api/runs/\[id\]/eval/route.ts:6](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/eval/route.ts#L6) | Unresolved result flow for GET |
| 121 | `NEXT-HANDLER-001` | [frontend/app/api/runs/\[id\]/live/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/live/route.ts#L5) | Unresolved result flow for GET |
| 122 | `NEXT-HANDLER-001` | [frontend/app/api/runs/\[id\]/queues/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/queues/route.ts#L5) | Unresolved result flow for GET |
| 123 | `NEXT-HANDLER-001` | [frontend/app/api/runs/\[id\]/rename/route.ts:13](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/rename/route.ts#L13) | Unresolved result flow for POST |
| 124 | `NEXT-HANDLER-001` | [frontend/app/api/runs/\[id\]/route.ts:9](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/route.ts#L9) | Unresolved result flow for GET |
| 125 | `NEXT-HANDLER-001` | [frontend/app/api/runs/\[id\]/route.ts:19](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/route.ts#L19) | Unresolved result flow for DELETE |
| 126 | `NEXT-HANDLER-001` | [frontend/app/api/runs/\[id\]/stream/route.ts:20](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/stream/route.ts#L20) | Unresolved result flow for GET |
| 127 | `NEXT-HANDLER-001` | [frontend/app/api/runs/\[id\]/submit/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/submit/route.ts#L5) | Unresolved result flow for POST |
| 128 | `NEXT-HANDLER-001` | [frontend/app/api/runs/route.ts:15](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/route.ts#L15) | Unresolved result for GET |
| 129 | `NEXT-HANDLER-001` | [frontend/app/api/runs/route.ts:25](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/route.ts#L25) | Unresolved result flow for POST |
| 130 | `NEXT-HANDLER-001` | [frontend/app/api/shipments/\[emailId\]/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/shipments/%5BemailId%5D/route.ts#L5) | Unresolved result flow for GET |
| 131 | `NEXT-HANDLER-001` | [frontend/app/api/shipments/route.ts:16](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/shipments/route.ts#L16) | Unresolved result flow for GET |
| 132 | `NEXT-ISR-001` | [frontend/app/api/chat/\[id\]/messages/route.ts:49](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/chat/%5Bid%5D/messages/route.ts#L49) | Unresolved invocation target |
| 133 | `NEXT-ISR-001` | [frontend/app/api/chat/\[id\]/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/chat/%5Bid%5D/route.ts#L5) | Unresolved invocation target |
| 134 | `NEXT-ISR-001` | [frontend/app/api/chat/\[id\]/turns/route.ts:11](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/chat/%5Bid%5D/turns/route.ts#L11) | Unresolved invocation target |
| 135 | `NEXT-ISR-001` | [frontend/app/api/chat/conversations/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/chat/conversations/route.ts#L5) | Unresolved invocation target |
| 136 | `NEXT-ISR-001` | [frontend/app/api/chat/conversations/route.ts:11](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/chat/conversations/route.ts#L11) | Unresolved invocation target |
| 137 | `NEXT-ISR-001` | [frontend/app/api/chat/skills/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/chat/skills/route.ts#L5) | Unresolved invocation target |
| 138 | `NEXT-ISR-001` | [frontend/app/api/clients/\[domain\]/route.ts:10](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/clients/%5Bdomain%5D/route.ts#L10) | Unresolved invocation target |
| 139 | `NEXT-ISR-001` | [frontend/app/api/clients/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/clients/route.ts#L5) | Unresolved invocation target |
| 140 | `NEXT-ISR-001` | [frontend/app/api/emails/\[emailId\]/route.ts:13](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/emails/%5BemailId%5D/route.ts#L13) | Unresolved invocation target |
| 141 | `NEXT-ISR-001` | [frontend/app/api/files/\[...key\]/route.ts:13](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/files/%5B...key%5D/route.ts#L13) | Unresolved invocation target |
| 142 | `NEXT-ISR-001` | [frontend/app/api/gate/held/\[id\]/release/route.ts:6](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/gate/held/%5Bid%5D/release/route.ts#L6) | Unresolved invocation target |
| 143 | `NEXT-ISR-001` | [frontend/app/api/gate/held/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/gate/held/route.ts#L5) | Unresolved invocation target |
| 144 | `NEXT-ISR-001` | [frontend/app/api/gate/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/gate/route.ts#L5) | Unresolved invocation target |
| 145 | `NEXT-ISR-001` | [frontend/app/api/gate/senders/\[principal\]/route.ts:10](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/gate/senders/%5Bprincipal%5D/route.ts#L10) | Unresolved invocation target |
| 146 | `NEXT-ISR-001` | [frontend/app/api/gate/senders/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/gate/senders/route.ts#L5) | Unresolved invocation target |
| 147 | `NEXT-ISR-001` | [frontend/app/api/health/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/health/route.ts#L5) | Unresolved invocation target |
| 148 | `NEXT-ISR-001` | [frontend/app/api/inboxes/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/inboxes/route.ts#L5) | Unresolved invocation target |
| 149 | `NEXT-ISR-001` | [frontend/app/api/models/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/models/route.ts#L5) | Unresolved invocation target |
| 150 | `NEXT-ISR-001` | [frontend/app/api/ontology/\[type\]/\[id\]/attributes/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/ontology/%5Btype%5D/%5Bid%5D/attributes/route.ts#L5) | Unresolved invocation target |
| 151 | `NEXT-ISR-001` | [frontend/app/api/ontology/\[type\]/\[id\]/merge/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/ontology/%5Btype%5D/%5Bid%5D/merge/route.ts#L5) | Unresolved invocation target |
| 152 | `NEXT-ISR-001` | [frontend/app/api/ontology/\[type\]/\[id\]/rename/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/ontology/%5Btype%5D/%5Bid%5D/rename/route.ts#L5) | Unresolved invocation target |
| 153 | `NEXT-ISR-001` | [frontend/app/api/ontology/\[type\]/route.ts:6](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/ontology/%5Btype%5D/route.ts#L6) | Unresolved invocation target |
| 154 | `NEXT-ISR-001` | [frontend/app/api/ontology/entity/\[id\]/preview/route.ts:9](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/ontology/entity/%5Bid%5D/preview/route.ts#L9) | Unresolved invocation target |
| 155 | `NEXT-ISR-001` | [frontend/app/api/prompts/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/prompts/route.ts#L5) | Unresolved invocation target |
| 156 | `NEXT-ISR-001` | [frontend/app/api/review/\[id\]/actions/route.ts:10](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/review/%5Bid%5D/actions/route.ts#L10) | Unresolved invocation target |
| 157 | `NEXT-ISR-001` | [frontend/app/api/review/\[id\]/route.ts:6](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/review/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 158 | `NEXT-ISR-001` | [frontend/app/api/review/\[id\]/upload/route.ts:10](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/review/%5Bid%5D/upload/route.ts#L10) | Unresolved invocation target |
| 159 | `NEXT-ISR-001` | [frontend/app/api/review/route.ts:17](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/review/route.ts#L17) | Unresolved invocation target |
| 160 | `NEXT-ISR-001` | [frontend/app/api/review/stats/route.ts:9](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/review/stats/route.ts#L9) | Unresolved invocation target |
| 161 | `NEXT-ISR-001` | [frontend/app/api/runs/\[id\]/\[action\]/route.ts:15](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/%5Baction%5D/route.ts#L15) | Unresolved invocation target |
| 162 | `NEXT-ISR-001` | [frontend/app/api/runs/\[id\]/calls/route.ts:9](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/calls/route.ts#L9) | Unresolved invocation target |
| 163 | `NEXT-ISR-001` | [frontend/app/api/runs/\[id\]/emails/\[emailId\]/trace/route.ts:8](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/emails/%5BemailId%5D/trace/route.ts#L8) | Unresolved invocation target |
| 164 | `NEXT-ISR-001` | [frontend/app/api/runs/\[id\]/emails/route.ts:18](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/emails/route.ts#L18) | Unresolved invocation target |
| 165 | `NEXT-ISR-001` | [frontend/app/api/runs/\[id\]/eval/route.ts:6](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/eval/route.ts#L6) | Unsupported invocation path |
| 166 | `NEXT-ISR-001` | [frontend/app/api/runs/\[id\]/live/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/live/route.ts#L5) | Unresolved invocation target |
| 167 | `NEXT-ISR-001` | [frontend/app/api/runs/\[id\]/queues/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/queues/route.ts#L5) | Unresolved invocation target |
| 168 | `NEXT-ISR-001` | [frontend/app/api/runs/\[id\]/rename/route.ts:13](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/rename/route.ts#L13) | Unresolved invocation target |
| 169 | `NEXT-ISR-001` | [frontend/app/api/runs/\[id\]/route.ts:9](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/route.ts#L9) | Unresolved invocation target |
| 170 | `NEXT-ISR-001` | [frontend/app/api/runs/\[id\]/route.ts:19](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/route.ts#L19) | Unresolved invocation target |
| 171 | `NEXT-ISR-001` | [frontend/app/api/runs/\[id\]/stream/route.ts:20](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/stream/route.ts#L20) | Unresolved invocation target |
| 172 | `NEXT-ISR-001` | [frontend/app/api/runs/\[id\]/submit/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/%5Bid%5D/submit/route.ts#L5) | Unresolved invocation target |
| 173 | `NEXT-ISR-001` | [frontend/app/api/runs/route.ts:14](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/route.ts#L14) | Unresolved invocation target |
| 174 | `NEXT-ISR-001` | [frontend/app/api/runs/route.ts:25](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/runs/route.ts#L25) | Unresolved invocation target |
| 175 | `NEXT-ISR-001` | [frontend/app/api/shipments/\[emailId\]/route.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/shipments/%5BemailId%5D/route.ts#L5) | Unresolved invocation target |
| 176 | `NEXT-ISR-001` | [frontend/app/api/shipments/route.ts:16](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/api/shipments/route.ts#L16) | Unresolved invocation target |
| 177 | `NEXT-LINK-001` | [frontend/app/(app)/shipment/\[emailId\]/record-parts.tsx:34](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/shipment/%5BemailId%5D/record-parts.tsx#L34) | Cannot verify next/link#default href, as |
| 178 | `NEXT-LINK-001` | [frontend/app/(app)/shipment/\[emailId\]/shipment-record.tsx:75](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/shipment/%5BemailId%5D/shipment-record.tsx#L75) | Cannot verify next/link#default href, as |
| 179 | `NEXT-LINK-001` | [frontend/app/(app)/shipment/\[emailId\]/shipment-record.tsx:89](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/shipment/%5BemailId%5D/shipment-record.tsx#L89) | Cannot verify next/link#default href, as |
| 180 | `NEXT-LINK-001` | [frontend/components/business/counterpart-list.tsx:25](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/components/business/counterpart-list.tsx#L25) | Cannot verify next/link#default href, as |
| 181 | `NEXT-LINK-001` | [frontend/components/business/entity-card.tsx:47](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/components/business/entity-card.tsx#L47) | Cannot verify next/link#default href, as |
| 182 | `NEXT-LINK-001` | [frontend/components/business/map/map-panel.tsx:111](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/components/business/map/map-panel.tsx#L111) | Cannot verify next/link#default href, as |
| 183 | `NEXT-LINK-001` | [frontend/components/chat/entity-mention.tsx:37](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/components/chat/entity-mention.tsx#L37) | Cannot verify next/link#default href, as |
| 184 | `NEXT-LINK-001` | [frontend/components/database/database-header.tsx:55](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/components/database/database-header.tsx#L55) | Cannot verify next/link#default href, as |
| 185 | `NEXT-LINK-001` | [frontend/components/database/row-drawer.tsx:28](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/components/database/row-drawer.tsx#L28) | Cannot verify next/link#default href, as |
| 186 | `NEXT-LINK-001` | [frontend/components/database/row-grid.tsx:77](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/components/database/row-grid.tsx#L77) | Cannot verify next/link#default href, as |
| 187 | `NEXT-LINK-001` | [frontend/components/database/thing-list.tsx:59](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/components/database/thing-list.tsx#L59) | Cannot verify next/link#default href, as |
| 188 | `NEXT-LINK-001` | [frontend/components/database/thing-open.tsx:38](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/components/database/thing-open.tsx#L38) | Cannot verify next/link#default href, as |
| 189 | `NEXT-LINK-001` | [frontend/components/dock/dock-header.tsx:80](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/components/dock/dock-header.tsx#L80) | Cannot verify next/link#default href, as |
| 190 | `NEXT-LINK-001` | [frontend/components/ontology/email-list.tsx:32](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/components/ontology/email-list.tsx#L32) | Cannot verify next/link#default href, as |
| 191 | `NEXT-LINK-001` | [frontend/components/ontology/graph-inspector.tsx:83](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/components/ontology/graph-inspector.tsx#L83) | Cannot verify next/link#default href, as |
| 192 | `NEXT-LINK-001` | [frontend/components/ontology/insight/facet-list.tsx:46](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/components/ontology/insight/facet-list.tsx#L46) | Cannot verify next/link#default href, as |
| 193 | `NEXT-LINK-001` | [frontend/components/ontology/record-tab.tsx:32](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/components/ontology/record-tab.tsx#L32) | Cannot verify next/link#default href, as |
| 194 | `NEXT-LINK-001` | [frontend/components/ontology/shipment-list.tsx:41](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/components/ontology/shipment-list.tsx#L41) | Cannot verify next/link#default href, as |
| 195 | `NEXT-LINK-001` | [frontend/components/ontology/tabs.tsx:37](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/components/ontology/tabs.tsx#L37) | Cannot verify next/link#default href, as |
| 196 | `NEXT-LINK-001` | [frontend/components/ontology/type-rail.tsx:71](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/components/ontology/type-rail.tsx#L71) | Cannot verify next/link#default href, as |
| 197 | `NEXT-LINK-001` | [frontend/components/shell/top-bar.tsx:59](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/components/shell/top-bar.tsx#L59) | Cannot verify next/link#default href, as |
| 198 | `NEXT-RSC-001` | [frontend/app/(app)/company/\[id\]/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/company/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 199 | `NEXT-RSC-001` | [frontend/app/(app)/port/\[id\]/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/port/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 200 | `NEXT-RSC-001` | [frontend/app/(app)/port/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/port/page.tsx#L1) | Unresolved nested view calls |
| 201 | `NEXT-RSC-001` | [frontend/app/(app)/runs/\[id\]/chat/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/runs/%5Bid%5D/chat/page.tsx#L1) | Unresolved nested view calls |
| 202 | `NEXT-RSC-001` | [frontend/app/(app)/runs/\[id\]/database/\[type\]/\[entityId\]/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/runs/%5Bid%5D/database/%5Btype%5D/%5BentityId%5D/page.tsx#L1) | Unresolved nested view calls |
| 203 | `NEXT-RSC-001` | [frontend/app/(app)/runs/\[id\]/database/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/runs/%5Bid%5D/database/page.tsx#L1) | Unresolved nested view calls |
| 204 | `NEXT-RSC-001` | [frontend/app/(app)/runs/\[id\]/emails/\[emailId\]/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/runs/%5Bid%5D/emails/%5BemailId%5D/page.tsx#L1) | Unresolved nested view calls |
| 205 | `NEXT-RSC-001` | [frontend/app/(app)/runs/\[id\]/inbox/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/runs/%5Bid%5D/inbox/page.tsx#L1) | Unresolved nested view calls |
| 206 | `NEXT-RSC-001` | [frontend/app/(app)/runs/\[id\]/ontology/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/runs/%5Bid%5D/ontology/page.tsx#L1) | Unresolved nested view calls |
| 207 | `NEXT-RSC-001` | [frontend/app/(app)/runs/\[id\]/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/runs/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 208 | `NEXT-RSC-001` | [frontend/app/(app)/runs/\[id\]/results/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/runs/%5Bid%5D/results/page.tsx#L1) | Unresolved nested view calls |
| 209 | `NEXT-RSC-001` | [frontend/app/(app)/runs/\[id\]/review/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/runs/%5Bid%5D/review/page.tsx#L1) | Unresolved nested view calls |
| 210 | `NEXT-RSC-001` | [frontend/app/(app)/shipment/\[emailId\]/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/shipment/%5BemailId%5D/page.tsx#L1) | Unresolved nested view calls |
| 211 | `NEXT-RSC-001` | [frontend/app/(app)/shipment/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/%28app%29/shipment/page.tsx#L1) | Unresolved nested view calls |
| 212 | `NEXT-RSC-001` | [frontend/app/login/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/login/page.tsx#L1) | Unresolved nested view calls |
| 213 | `NEXT-RSC-001` | [frontend/app/report/\[runId\]/\[emailId\]/page.tsx:1](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/app/report/%5BrunId%5D/%5BemailId%5D/page.tsx#L1) | Unresolved nested view calls |
| 214 | `PG-001` | [backend/test/global-setup.ts:18](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/global-setup.ts#L18) | A condition decides whether pg#Client runs |
| 215 | `PG-004` | [backend/db/migrate.mjs:80](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/db/migrate.mjs#L80) | Unresolved condition argument of pg#Client |
| 216 | `PG-004` | [backend/test/global-setup.ts:18](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/global-setup.ts#L18) | A condition decides whether pg#Client runs |
| 217 | `PG-006` | [backend/db/migrate.mjs:80](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/db/migrate.mjs#L80) | Unresolved argument of pg#Client |
| 218 | `PG-006` | [backend/test/global-setup.ts:18](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/global-setup.ts#L18) | A condition decides whether pg#Client runs |
| 219 | `PG-008` | [backend/db/migrate.mjs:80](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/db/migrate.mjs#L80) | Cannot verify pg#Client text |
| 220 | `PG-008` | [backend/test/global-setup.ts:18](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/global-setup.ts#L18) | A condition decides whether pg#Client runs |
| 221 | `PG-010` | [backend/db/migrate.mjs:80](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/db/migrate.mjs#L80) | Unresolved condition argument of pg#Client |
| 222 | `PG-010` | [backend/test/global-setup.ts:18](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/test/global-setup.ts#L18) | A condition decides whether pg#Client runs |
| 223 | `PINO-007` | [backend/src/lib/logger.ts:5](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/lib/logger.ts#L5) | Cannot verify pino#default transport.targets |
| 224 | `REACT-013` | [frontend/lib/use-media-query.ts:24](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/frontend/lib/use-media-query.ts#L24) | Unresolved argument of react#useSyncExternalStore |
| 225 | `ZOD-027` | [backend/src/agents/concepts.ts:66](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/agents/concepts.ts#L66) | Unresolved argument of zod#z.object |
| 226 | `ZOD-027` | [backend/src/agents/extract.ts:18](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/agents/extract.ts#L18) | Unresolved argument of zod#z.object |
| 227 | `ZOD-027` | [backend/src/agents/field-judge.ts:25](https://github.com/Noobmaster169/retina/blob/f3006c8e63b4338d67c5339e8a0065f482998d40/backend/src/agents/field-judge.ts#L25) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.0 | 0 | 324 | 143 | 2,343 |
| `zod` | 4.6.5 | 0 | 2,221 | 3 | 0 |
| `supertest` | 7.2.2 | 0 | 770 | 0 | 0 |
| `express` | 5.2.1 | 0 | 135 | 40 | 0 |
| `react` | 19.2.8 | 0 | 160 | 1 | 0 |
| `pg` | 8.23.0 | 0 | 53 | 9 | 13 |
| `vitest` | 5.0.1 | 0 | 44 | 0 | 0 |
| `bullmq` | 6.3.6 | 0 | 4 | 29 | 0 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 20 |
| `@anthropic-ai/sdk` | 0.117.1 | 0 | 0 | 0 | 10 |
| `multer` | 2.4.0 | 0 | 7 | 1 | 0 |
| `pino` | 10.3.1 | 0 | 4 | 1 | 3 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **3,722** | **227** | **2,389** |

<details>
<summary>Results by rule (110 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-003`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7902-L7908) | 0 | 0 | 0 | 2 |
| [`ANTHROPIC-004`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7811-L7827) | 0 | 0 | 0 | 2 |
| [`ANTHROPIC-005`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7830-L7900) | 0 | 0 | 0 | 2 |
| [`ANTHROPIC-006`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L385-L397) | 0 | 0 | 0 | 2 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 2 | 5 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 5 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 3 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 3 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 3 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 3 | 0 |
| [`BULLMQ-012`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L137-L141) | 0 | 1 | 0 | 0 |
| [`BULLMQ-013`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L143-L147) | 0 | 0 | 1 | 0 |
| [`BULLMQ-014`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L149-L153) | 0 | 1 | 0 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 3 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 3 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 4 | 19 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 66 | 20 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 64 | 1 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 3 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 3 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 3 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 2 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 3 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 3 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 3 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 1 | 0 | 1,080 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 63 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 1,081 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 46 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 7 | 16 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 8 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 45 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 45 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 24 | 21 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 15 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 23 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REVALIDATE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45) | 0 | 5 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 170 | 16 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 45 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 65 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 4 | 0 | 18 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 8 | 1 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 7 | 2 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 7 | 2 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 7 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 9 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 7 | 2 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 2 | 0 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 0 | 0 | 1 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 2 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 2 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 0 | 0 | 1 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 9 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 1 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 0 | 0 | 1 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 1 | 0 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 1 | 0 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 5 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 6 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 7 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 32 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 20 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 88 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 167 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 418 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 171 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 14 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 36 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 2 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 6 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 46 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 3 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 444 | 3 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 158 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 216 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 1,350 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.117.1 (rules cover 1.x), `ioredis` 5.11.1 (rules cover 6.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@modelcontextprotocol/sdk`, `@tailwindcss/postcss`, `@types/d3-geo`, `@types/d3-sankey`, `@types/express`, `@types/geojson`, `@types/multer`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/topojson-client`, `@types/topojson-specification`, `@xyflow/react`, `country-flag-icons`, `d3-geo`, `d3-sankey`, `eslint`, `eslint-config-next`, `lucide-react`, `minio`, `motion`, `pino-http`, `pino-pretty`, `radix-ui`, `react-markdown`, `remark-gfm`, `swr`, `topojson-client`, `tsx`, `typescript`, `world-atlas`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Noobmaster169/retina.git
cd retina
git checkout f3006c8e63b4338d67c5339e8a0065f482998d40
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
