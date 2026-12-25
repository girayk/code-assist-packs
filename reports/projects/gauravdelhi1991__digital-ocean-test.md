# gauravdelhi1991/digital-ocean-test

The scan reported no problems. 143 of the 315 checks stayed open.

| | |
|---|---|
| Project | [gauravdelhi1991/digital-ocean-test](https://github.com/gauravdelhi1991/digital-ocean-test), "A durable asynchronous job service, deployed on DigitalOcean." |
| Commit | [`7a0acae`](https://github.com/gauravdelhi1991/digital-ocean-test/tree/7a0acaeb248c6b07af8236980c0c3954b7d622ef) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 19 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 315 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 94 | The code follows the rule |
| Open | 143 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 78 | The rule does not concern this place or the installed version |
| **Total** | **315** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [gauravdelhi1991__digital-ocean-test.csv](gauravdelhi1991__digital-ocean-test.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 143 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **143** | |

<details>
<summary>All 143 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [src/job-queue.ts:50](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/src/job-queue.ts#L50) | Unresolved argument of bullmq#Queue |
| 2 | `BULLMQ-002` | [src/queue-operations.ts:61](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/src/queue-operations.ts#L61) | Unresolved argument of bullmq#Queue |
| 3 | `BULLMQ-002` | [tests/integration/outbox.test.ts:47](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L47) | Unresolved argument of bullmq#Queue |
| 4 | `BULLMQ-002` | [tests/integration/outbox.test.ts:50](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L50) | Unresolved argument of bullmq#Queue |
| 5 | `BULLMQ-003` | [src/job-worker.ts:219](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/src/job-worker.ts#L219) | Unresolved argument of bullmq#Worker |
| 6 | `BULLMQ-005` | [tests/integration/outbox.test.ts:221](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L221) | Cannot verify bullmq#Queue debounce |
| 7 | `BULLMQ-006` | [tests/integration/outbox.test.ts:221](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L221) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 8 | `BULLMQ-007` | [src/job-queue.ts:56](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/src/job-queue.ts#L56) | Cannot verify bullmq#Queue priority |
| 9 | `BULLMQ-007` | [tests/integration/outbox.test.ts:221](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L221) | Cannot verify bullmq#Queue priority |
| 10 | `BULLMQ-008` | [tests/integration/outbox.test.ts:221](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L221) | Cannot verify bullmq#Queue repeat |
| 11 | `BULLMQ-016` | [tests/integration/outbox.test.ts:221](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L221) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 12 | `BULLMQ-017` | [tests/integration/outbox.test.ts:221](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L221) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 13 | `FASTIFY-014` | [src/app.ts:65](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/src/app.ts#L65) | Cannot verify fastify#default handlerTimeout |
| 14 | `FASTIFY-014` | [src/app.ts:67](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/src/app.ts#L67) | Cannot verify fastify#default handlerTimeout |
| 15 | `FASTIFY-014` | [src/app.ts:77](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/src/app.ts#L77) | Cannot verify fastify#default handlerTimeout |
| 16 | `FASTIFY-014` | [src/app.ts:188](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/src/app.ts#L188) | Cannot verify fastify#default handlerTimeout |
| 17 | `FASTIFY-016` | [src/app.ts:65](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/src/app.ts#L65) | Cannot verify fastify#default bodyLimit |
| 18 | `FASTIFY-016` | [src/app.ts:67](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/src/app.ts#L67) | Cannot verify fastify#default bodyLimit |
| 19 | `FASTIFY-016` | [src/app.ts:77](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/src/app.ts#L77) | Cannot verify fastify#default bodyLimit |
| 20 | `FASTIFY-016` | [src/app.ts:188](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/src/app.ts#L188) | Cannot verify fastify#default bodyLimit |
| 21 | `FASTIFY-021` | [src/app.ts:65](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/src/app.ts#L65) | Cannot verify fastify#default schema.body |
| 22 | `FASTIFY-021` | [src/app.ts:67](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/src/app.ts#L67) | Cannot verify fastify#default schema.body |
| 23 | `FASTIFY-021` | [src/app.ts:77](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/src/app.ts#L77) | Cannot verify fastify#default schema.body |
| 24 | `PG-002` | [tests/integration/outbox.test.ts:87](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L87) | Unresolved argument of pg#Pool |
| 25 | `PG-002` | [tests/integration/outbox.test.ts:110](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L110) | Unresolved argument of pg#Pool |
| 26 | `PG-002` | [tests/integration/outbox.test.ts:121](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L121) | Unresolved argument of pg#Pool |
| 27 | `PG-002` | [tests/integration/outbox.test.ts:138](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L138) | Unresolved argument of pg#Pool |
| 28 | `PG-002` | [tests/integration/outbox.test.ts:158](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L158) | Unresolved argument of pg#Pool |
| 29 | `PG-002` | [tests/integration/outbox.test.ts:170](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L170) | Unresolved argument of pg#Pool |
| 30 | `PG-002` | [tests/integration/outbox.test.ts:214](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L214) | Unresolved argument of pg#Pool |
| 31 | `PG-002` | [tests/integration/outbox.test.ts:267](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L267) | Unresolved argument of pg#Pool |
| 32 | `PG-002` | [tests/integration/outbox.test.ts:295](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L295) | Unresolved argument of pg#Pool |
| 33 | `PG-002` | [tests/integration/outbox.test.ts:308](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L308) | Unresolved argument of pg#Pool |
| 34 | `PG-002` | [tests/integration/outbox.test.ts:320](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L320) | Unresolved argument of pg#Pool |
| 35 | `PG-002` | [tests/integration/outbox.test.ts:326](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L326) | Unresolved argument of pg#Pool |
| 36 | `PG-002` | [tests/integration/outbox.test.ts:354](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L354) | Unresolved argument of pg#Pool |
| 37 | `PG-002` | [tests/integration/outbox.test.ts:361](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L361) | Unresolved argument of pg#Pool |
| 38 | `PG-002` | [tests/integration/outbox.test.ts:376](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L376) | Unresolved argument of pg#Pool |
| 39 | `PG-002` | [tests/integration/outbox.test.ts:411](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L411) | Unresolved argument of pg#Pool |
| 40 | `PG-002` | [tests/integration/outbox.test.ts:463](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L463) | Unresolved argument of pg#Pool |
| 41 | `PG-002` | [tests/integration/outbox.test.ts:490](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L490) | Unresolved argument of pg#Pool |
| 42 | `PG-002` | [tests/integration/outbox.test.ts:502](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L502) | Unresolved argument of pg#Pool |
| 43 | `PG-002` | [tests/integration/outbox.test.ts:503](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L503) | Unresolved argument of pg#Pool |
| 44 | `PG-005` | [tests/integration/outbox.test.ts:87](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L87) | Unresolved argument of pg#Pool |
| 45 | `PG-005` | [tests/integration/outbox.test.ts:110](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L110) | Unresolved argument of pg#Pool |
| 46 | `PG-005` | [tests/integration/outbox.test.ts:121](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L121) | Unresolved argument of pg#Pool |
| 47 | `PG-005` | [tests/integration/outbox.test.ts:138](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L138) | Unresolved argument of pg#Pool |
| 48 | `PG-005` | [tests/integration/outbox.test.ts:158](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L158) | Unresolved argument of pg#Pool |
| 49 | `PG-005` | [tests/integration/outbox.test.ts:170](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L170) | Unresolved argument of pg#Pool |
| 50 | `PG-005` | [tests/integration/outbox.test.ts:214](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L214) | Unresolved argument of pg#Pool |
| 51 | `PG-005` | [tests/integration/outbox.test.ts:267](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L267) | Unresolved argument of pg#Pool |
| 52 | `PG-005` | [tests/integration/outbox.test.ts:295](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L295) | Unresolved argument of pg#Pool |
| 53 | `PG-005` | [tests/integration/outbox.test.ts:308](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L308) | Unresolved argument of pg#Pool |
| 54 | `PG-005` | [tests/integration/outbox.test.ts:320](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L320) | Unresolved argument of pg#Pool |
| 55 | `PG-005` | [tests/integration/outbox.test.ts:326](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L326) | Unresolved argument of pg#Pool |
| 56 | `PG-005` | [tests/integration/outbox.test.ts:354](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L354) | Unresolved argument of pg#Pool |
| 57 | `PG-005` | [tests/integration/outbox.test.ts:361](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L361) | Unresolved argument of pg#Pool |
| 58 | `PG-005` | [tests/integration/outbox.test.ts:376](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L376) | Unresolved argument of pg#Pool |
| 59 | `PG-005` | [tests/integration/outbox.test.ts:411](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L411) | Unresolved argument of pg#Pool |
| 60 | `PG-005` | [tests/integration/outbox.test.ts:463](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L463) | Unresolved argument of pg#Pool |
| 61 | `PG-005` | [tests/integration/outbox.test.ts:490](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L490) | Unresolved argument of pg#Pool |
| 62 | `PG-005` | [tests/integration/outbox.test.ts:502](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L502) | Unresolved argument of pg#Pool |
| 63 | `PG-005` | [tests/integration/outbox.test.ts:503](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L503) | Unresolved argument of pg#Pool |
| 64 | `PG-006` | [tests/integration/outbox.test.ts:87](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L87) | Unresolved argument of pg#Pool |
| 65 | `PG-006` | [tests/integration/outbox.test.ts:110](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L110) | Unresolved argument of pg#Pool |
| 66 | `PG-006` | [tests/integration/outbox.test.ts:121](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L121) | Unresolved argument of pg#Pool |
| 67 | `PG-006` | [tests/integration/outbox.test.ts:138](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L138) | Unresolved argument of pg#Pool |
| 68 | `PG-006` | [tests/integration/outbox.test.ts:158](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L158) | Unresolved argument of pg#Pool |
| 69 | `PG-006` | [tests/integration/outbox.test.ts:170](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L170) | Unresolved argument of pg#Pool |
| 70 | `PG-006` | [tests/integration/outbox.test.ts:214](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L214) | Unresolved argument of pg#Pool |
| 71 | `PG-006` | [tests/integration/outbox.test.ts:267](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L267) | Unresolved argument of pg#Pool |
| 72 | `PG-006` | [tests/integration/outbox.test.ts:295](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L295) | Unresolved argument of pg#Pool |
| 73 | `PG-006` | [tests/integration/outbox.test.ts:308](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L308) | Unresolved argument of pg#Pool |
| 74 | `PG-006` | [tests/integration/outbox.test.ts:320](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L320) | Unresolved argument of pg#Pool |
| 75 | `PG-006` | [tests/integration/outbox.test.ts:326](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L326) | Unresolved argument of pg#Pool |
| 76 | `PG-006` | [tests/integration/outbox.test.ts:354](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L354) | Unresolved argument of pg#Pool |
| 77 | `PG-006` | [tests/integration/outbox.test.ts:361](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L361) | Unresolved argument of pg#Pool |
| 78 | `PG-006` | [tests/integration/outbox.test.ts:376](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L376) | Unresolved argument of pg#Pool |
| 79 | `PG-006` | [tests/integration/outbox.test.ts:411](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L411) | Unresolved argument of pg#Pool |
| 80 | `PG-006` | [tests/integration/outbox.test.ts:463](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L463) | Unresolved argument of pg#Pool |
| 81 | `PG-006` | [tests/integration/outbox.test.ts:490](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L490) | Unresolved argument of pg#Pool |
| 82 | `PG-006` | [tests/integration/outbox.test.ts:502](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L502) | Unresolved argument of pg#Pool |
| 83 | `PG-006` | [tests/integration/outbox.test.ts:503](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L503) | Unresolved argument of pg#Pool |
| 84 | `PG-008` | [tests/integration/outbox.test.ts:87](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L87) | Cannot verify pg#Pool text |
| 85 | `PG-008` | [tests/integration/outbox.test.ts:110](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L110) | Cannot verify pg#Pool text |
| 86 | `PG-008` | [tests/integration/outbox.test.ts:121](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L121) | Cannot verify pg#Pool text |
| 87 | `PG-008` | [tests/integration/outbox.test.ts:138](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L138) | Cannot verify pg#Pool text |
| 88 | `PG-008` | [tests/integration/outbox.test.ts:158](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L158) | Cannot verify pg#Pool text |
| 89 | `PG-008` | [tests/integration/outbox.test.ts:170](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L170) | Cannot verify pg#Pool text |
| 90 | `PG-008` | [tests/integration/outbox.test.ts:214](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L214) | Cannot verify pg#Pool text |
| 91 | `PG-008` | [tests/integration/outbox.test.ts:267](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L267) | Cannot verify pg#Pool text |
| 92 | `PG-008` | [tests/integration/outbox.test.ts:295](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L295) | Cannot verify pg#Pool text |
| 93 | `PG-008` | [tests/integration/outbox.test.ts:308](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L308) | Cannot verify pg#Pool text |
| 94 | `PG-008` | [tests/integration/outbox.test.ts:320](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L320) | Cannot verify pg#Pool text |
| 95 | `PG-008` | [tests/integration/outbox.test.ts:326](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L326) | Cannot verify pg#Pool text |
| 96 | `PG-008` | [tests/integration/outbox.test.ts:354](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L354) | Cannot verify pg#Pool text |
| 97 | `PG-008` | [tests/integration/outbox.test.ts:361](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L361) | Cannot verify pg#Pool text |
| 98 | `PG-008` | [tests/integration/outbox.test.ts:376](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L376) | Cannot verify pg#Pool text |
| 99 | `PG-008` | [tests/integration/outbox.test.ts:411](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L411) | Cannot verify pg#Pool text |
| 100 | `PG-008` | [tests/integration/outbox.test.ts:463](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L463) | Cannot verify pg#Pool text |
| 101 | `PG-008` | [tests/integration/outbox.test.ts:490](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L490) | Cannot verify pg#Pool text |
| 102 | `PG-008` | [tests/integration/outbox.test.ts:502](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L502) | Cannot verify pg#Pool text |
| 103 | `PG-008` | [tests/integration/outbox.test.ts:503](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L503) | Cannot verify pg#Pool text |
| 104 | `PG-010` | [tests/integration/outbox.test.ts:87](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L87) | Unresolved argument of pg#Pool |
| 105 | `PG-010` | [tests/integration/outbox.test.ts:110](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L110) | Unresolved argument of pg#Pool |
| 106 | `PG-010` | [tests/integration/outbox.test.ts:121](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L121) | Unresolved argument of pg#Pool |
| 107 | `PG-010` | [tests/integration/outbox.test.ts:138](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L138) | Unresolved argument of pg#Pool |
| 108 | `PG-010` | [tests/integration/outbox.test.ts:158](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L158) | Unresolved argument of pg#Pool |
| 109 | `PG-010` | [tests/integration/outbox.test.ts:170](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L170) | Unresolved argument of pg#Pool |
| 110 | `PG-010` | [tests/integration/outbox.test.ts:214](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L214) | Unresolved argument of pg#Pool |
| 111 | `PG-010` | [tests/integration/outbox.test.ts:267](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L267) | Unresolved argument of pg#Pool |
| 112 | `PG-010` | [tests/integration/outbox.test.ts:295](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L295) | Unresolved argument of pg#Pool |
| 113 | `PG-010` | [tests/integration/outbox.test.ts:308](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L308) | Unresolved argument of pg#Pool |
| 114 | `PG-010` | [tests/integration/outbox.test.ts:320](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L320) | Unresolved argument of pg#Pool |
| 115 | `PG-010` | [tests/integration/outbox.test.ts:326](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L326) | Unresolved argument of pg#Pool |
| 116 | `PG-010` | [tests/integration/outbox.test.ts:354](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L354) | Unresolved argument of pg#Pool |
| 117 | `PG-010` | [tests/integration/outbox.test.ts:361](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L361) | Unresolved argument of pg#Pool |
| 118 | `PG-010` | [tests/integration/outbox.test.ts:376](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L376) | Unresolved argument of pg#Pool |
| 119 | `PG-010` | [tests/integration/outbox.test.ts:411](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L411) | Unresolved argument of pg#Pool |
| 120 | `PG-010` | [tests/integration/outbox.test.ts:463](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L463) | Unresolved argument of pg#Pool |
| 121 | `PG-010` | [tests/integration/outbox.test.ts:490](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L490) | Unresolved argument of pg#Pool |
| 122 | `PG-010` | [tests/integration/outbox.test.ts:502](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L502) | Unresolved argument of pg#Pool |
| 123 | `PG-010` | [tests/integration/outbox.test.ts:503](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L503) | Unresolved argument of pg#Pool |
| 124 | `PG-019` | [tests/integration/outbox.test.ts:87](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L87) | Unresolved argument of pg#Pool |
| 125 | `PG-019` | [tests/integration/outbox.test.ts:110](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L110) | Unresolved argument of pg#Pool |
| 126 | `PG-019` | [tests/integration/outbox.test.ts:121](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L121) | Unresolved argument of pg#Pool |
| 127 | `PG-019` | [tests/integration/outbox.test.ts:138](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L138) | Unresolved argument of pg#Pool |
| 128 | `PG-019` | [tests/integration/outbox.test.ts:158](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L158) | Unresolved argument of pg#Pool |
| 129 | `PG-019` | [tests/integration/outbox.test.ts:170](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L170) | Unresolved argument of pg#Pool |
| 130 | `PG-019` | [tests/integration/outbox.test.ts:214](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L214) | Unresolved argument of pg#Pool |
| 131 | `PG-019` | [tests/integration/outbox.test.ts:267](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L267) | Unresolved argument of pg#Pool |
| 132 | `PG-019` | [tests/integration/outbox.test.ts:295](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L295) | Unresolved argument of pg#Pool |
| 133 | `PG-019` | [tests/integration/outbox.test.ts:308](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L308) | Unresolved argument of pg#Pool |
| 134 | `PG-019` | [tests/integration/outbox.test.ts:320](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L320) | Unresolved argument of pg#Pool |
| 135 | `PG-019` | [tests/integration/outbox.test.ts:326](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L326) | Unresolved argument of pg#Pool |
| 136 | `PG-019` | [tests/integration/outbox.test.ts:354](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L354) | Unresolved argument of pg#Pool |
| 137 | `PG-019` | [tests/integration/outbox.test.ts:361](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L361) | Unresolved argument of pg#Pool |
| 138 | `PG-019` | [tests/integration/outbox.test.ts:376](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L376) | Unresolved argument of pg#Pool |
| 139 | `PG-019` | [tests/integration/outbox.test.ts:411](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L411) | Unresolved argument of pg#Pool |
| 140 | `PG-019` | [tests/integration/outbox.test.ts:463](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L463) | Unresolved argument of pg#Pool |
| 141 | `PG-019` | [tests/integration/outbox.test.ts:490](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L490) | Unresolved argument of pg#Pool |
| 142 | `PG-019` | [tests/integration/outbox.test.ts:502](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L502) | Unresolved argument of pg#Pool |
| 143 | `PG-019` | [tests/integration/outbox.test.ts:503](https://github.com/gauravdelhi1991/digital-ocean-test/blob/7a0acaeb248c6b07af8236980c0c3954b7d622ef/tests/integration/outbox.test.ts#L503) | Unresolved argument of pg#Pool |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 0 | 73 | 120 | 50 |
| `fastify` | 5.12.7 | 0 | 12 | 11 | 16 |
| `bullmq` | 6.3.16 | 0 | 3 | 12 | 3 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 9 |
| `vitest` | 5.0.5 | 0 | 5 | 0 | 0 |
| `ioredis` | 6.0.0 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **94** | **143** | **78** |

<details>
<summary>Results by rule (34 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 4 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 1 | 1 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 1 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 2 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 1 | 1 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 1 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 1 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 8 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 4 | 4 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 8 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 4 | 4 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 1 | 3 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 8 | 20 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 8 | 20 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 8 | 20 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 20 | 8 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 8 | 0 | 20 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 8 | 20 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 8 | 0 | 1 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 8 | 20 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 8 | 0 | 20 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 8 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 4 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 2 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 6 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `zod` 3.25.76 (rules cover 4.x).
- **No rule pack.** 4 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`, `@types/pg`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/gauravdelhi1991/digital-ocean-test.git
cd digital-ocean-test
git checkout 7a0acaeb248c6b07af8236980c0c3954b7d622ef
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
