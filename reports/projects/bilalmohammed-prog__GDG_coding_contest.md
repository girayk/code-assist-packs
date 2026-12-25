# bilalmohammed-prog/GDG_coding_contest

The scan reported no problems. 147 of the 762 checks stayed open.

| | |
|---|---|
| Project | [bilalmohammed-prog/GDG_coding_contest](https://github.com/bilalmohammed-prog/GDG_coding_contest) |
| Commit | [`bbd80de`](https://github.com/bilalmohammed-prog/GDG_coding_contest/tree/bbd80de80e58d53f9106842213b582a4ab6ecc44) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 61 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 762 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 524 | The code follows the rule |
| Open | 147 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 91 | The rule does not concern this place or the installed version |
| **Total** | **762** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bilalmohammed-prog__GDG_coding_contest.csv](bilalmohammed-prog__GDG_coding_contest.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 110 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 37 | It is added in a way that the source does not show completely. |
| **Total** | **147** | |

<details>
<summary>All 147 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [scripts/bench-cleanup.ts:19](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/bench-cleanup.ts#L19) | Unresolved argument of bullmq#Queue |
| 2 | `BULLMQ-002` | [src/shared/queue.ts:35](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/shared/queue.ts#L35) | Unresolved argument of bullmq#Queue |
| 3 | `BULLMQ-002` | [src/worker/worker.ts:301](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/worker/worker.ts#L301) | A condition decides whether bullmq#Queue runs |
| 4 | `BULLMQ-003` | [src/worker/worker.ts:253](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/worker/worker.ts#L253) | Unresolved argument of bullmq#Worker |
| 5 | `BULLMQ-003` | [tests/integration/reconciler.test.ts:29](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/reconciler.test.ts#L29) | Unresolved argument of bullmq#Worker |
| 6 | `BULLMQ-005` | [scripts/inject-skew.ts:45](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/inject-skew.ts#L45) | Cannot verify bullmq#Queue debounce |
| 7 | `BULLMQ-005` | [tests/integration/versionSkew.test.ts:24](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/versionSkew.test.ts#L24) | Cannot verify bullmq#Queue debounce |
| 8 | `BULLMQ-006` | [scripts/inject-skew.ts:45](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/inject-skew.ts#L45) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 9 | `BULLMQ-006` | [tests/integration/versionSkew.test.ts:24](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/versionSkew.test.ts#L24) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 10 | `BULLMQ-007` | [scripts/inject-skew.ts:45](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/inject-skew.ts#L45) | Cannot verify bullmq#Queue priority |
| 11 | `BULLMQ-007` | [tests/integration/versionSkew.test.ts:24](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/versionSkew.test.ts#L24) | Cannot verify bullmq#Queue priority |
| 12 | `BULLMQ-008` | [scripts/inject-skew.ts:45](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/inject-skew.ts#L45) | Cannot verify bullmq#Queue repeat |
| 13 | `BULLMQ-008` | [tests/integration/versionSkew.test.ts:24](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/versionSkew.test.ts#L24) | Cannot verify bullmq#Queue repeat |
| 14 | `BULLMQ-016` | [scripts/inject-skew.ts:45](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/inject-skew.ts#L45) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 15 | `BULLMQ-016` | [tests/integration/versionSkew.test.ts:24](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/versionSkew.test.ts#L24) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 16 | `BULLMQ-017` | [scripts/inject-skew.ts:45](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/inject-skew.ts#L45) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 17 | `BULLMQ-017` | [tests/integration/versionSkew.test.ts:24](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/versionSkew.test.ts#L24) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 18 | `EXPRESS-007` | [src/api/server.ts:85](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/api/server.ts#L85) | A condition decides whether express#default runs |
| 19 | `EXPRESS-007` | [src/api/server.ts:91](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/api/server.ts#L91) | A condition decides whether express#default runs |
| 20 | `EXPRESS-007` | [src/api/server.ts:94](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/api/server.ts#L94) | A condition decides whether express#default runs |
| 21 | `EXPRESS-022` | [src/api/server.ts:74](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/api/server.ts#L74) | Unresolved argument of express#default |
| 22 | `EXPRESS-022` | [tests/integration/rateLimit.test.ts:120](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/rateLimit.test.ts#L120) | Unresolved argument of express#default |
| 23 | `IOREDIS-009` | [src/shared/redis.ts:62](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/shared/redis.ts#L62) | A condition decides whether ioredis#Redis runs |
| 24 | `IOREDIS-009` | [src/shared/redis.ts:63](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/shared/redis.ts#L63) | A condition decides whether ioredis#Redis runs |
| 25 | `IOREDIS-010` | [src/shared/redis.ts:62](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/shared/redis.ts#L62) | A condition decides whether ioredis#Redis runs |
| 26 | `IOREDIS-010` | [src/shared/redis.ts:63](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/shared/redis.ts#L63) | A condition decides whether ioredis#Redis runs |
| 27 | `IOREDIS-011` | [src/shared/redis.ts:62](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/shared/redis.ts#L62) | A condition decides whether ioredis#Redis runs |
| 28 | `IOREDIS-011` | [src/shared/redis.ts:63](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/shared/redis.ts#L63) | A condition decides whether ioredis#Redis runs |
| 29 | `IOREDIS-016` | [src/shared/redis.ts:62](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/shared/redis.ts#L62) | A condition decides whether ioredis#Redis runs |
| 30 | `IOREDIS-016` | [src/shared/redis.ts:63](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/shared/redis.ts#L63) | A condition decides whether ioredis#Redis runs |
| 31 | `IOREDIS-017` | [src/shared/redis.ts:62](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/shared/redis.ts#L62) | A condition decides whether ioredis#Redis runs |
| 32 | `IOREDIS-017` | [src/shared/redis.ts:63](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/shared/redis.ts#L63) | A condition decides whether ioredis#Redis runs |
| 33 | `IOREDIS-019` | [src/shared/redis.ts:62](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/shared/redis.ts#L62) | A condition decides whether ioredis#Redis runs |
| 34 | `IOREDIS-019` | [src/shared/redis.ts:63](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/shared/redis.ts#L63) | A condition decides whether ioredis#Redis runs |
| 35 | `PG-001` | [tests/helpers/testDb.ts:29](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/helpers/testDb.ts#L29) | A condition decides whether pg#default.Client runs |
| 36 | `PG-001` | [tests/integration/reconciler.test.ts:79](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/reconciler.test.ts#L79) | Unresolved argument of pg#default.Client |
| 37 | `PG-001` | [tests/integration/reconciler.test.ts:176](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/reconciler.test.ts#L176) | Unresolved argument of pg#default.Client |
| 38 | `PG-002` | [scripts/inject-skew.ts:50](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/inject-skew.ts#L50) | Unresolved argument of pg#default.Pool |
| 39 | `PG-002` | [scripts/inject-skew.ts:68](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/inject-skew.ts#L68) | A condition decides whether pg#default.Pool runs |
| 40 | `PG-002` | [src/api/server.ts:116](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/api/server.ts#L116) | A condition decides whether pg#default.Pool runs |
| 41 | `PG-002` | [tests/integration/db.test.ts:42](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L42) | Unresolved argument of pg#default.Pool |
| 42 | `PG-002` | [tests/integration/db.test.ts:45](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L45) | Unresolved argument of pg#default.Pool |
| 43 | `PG-002` | [tests/integration/db.test.ts:48](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L48) | Unresolved argument of pg#default.Pool |
| 44 | `PG-002` | [tests/integration/db.test.ts:53](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L53) | Unresolved argument of pg#default.Pool |
| 45 | `PG-002` | [tests/integration/db.test.ts:58](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L58) | Unresolved argument of pg#default.Pool |
| 46 | `PG-002` | [tests/integration/db.test.ts:161](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L161) | Unresolved argument of pg#default.Pool |
| 47 | `PG-002` | [tests/integration/db.test.ts:162](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L162) | Unresolved argument of pg#default.Pool |
| 48 | `PG-002` | [tests/integration/db.test.ts:170](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L170) | Unresolved argument of pg#default.Pool |
| 49 | `PG-002` | [tests/integration/db.test.ts:175](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L175) | Unresolved argument of pg#default.Pool |
| 50 | `PG-002` | [tests/integration/versionSkew.test.ts:40](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/versionSkew.test.ts#L40) | Unresolved argument of pg#default.Pool |
| 51 | `PG-004` | [scripts/migrate.ts:47](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/migrate.ts#L47) | Unresolved condition argument of pg#default.Client |
| 52 | `PG-004` | [tests/helpers/testDb.ts:29](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/helpers/testDb.ts#L29) | A condition decides whether pg#default.Client runs |
| 53 | `PG-004` | [tests/integration/reconciler.test.ts:79](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/reconciler.test.ts#L79) | Unresolved argument of pg#default.Client |
| 54 | `PG-004` | [tests/integration/reconciler.test.ts:176](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/reconciler.test.ts#L176) | Unresolved argument of pg#default.Client |
| 55 | `PG-005` | [scripts/inject-skew.ts:50](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/inject-skew.ts#L50) | Unresolved argument of pg#default.Pool |
| 56 | `PG-005` | [scripts/inject-skew.ts:68](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/inject-skew.ts#L68) | A condition decides whether pg#default.Pool runs |
| 57 | `PG-005` | [src/api/server.ts:116](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/api/server.ts#L116) | A condition decides whether pg#default.Pool runs |
| 58 | `PG-005` | [tests/integration/db.test.ts:42](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L42) | Unresolved argument of pg#default.Pool |
| 59 | `PG-005` | [tests/integration/db.test.ts:45](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L45) | Unresolved argument of pg#default.Pool |
| 60 | `PG-005` | [tests/integration/db.test.ts:48](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L48) | Unresolved argument of pg#default.Pool |
| 61 | `PG-005` | [tests/integration/db.test.ts:53](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L53) | Unresolved argument of pg#default.Pool |
| 62 | `PG-005` | [tests/integration/db.test.ts:58](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L58) | Unresolved argument of pg#default.Pool |
| 63 | `PG-005` | [tests/integration/db.test.ts:161](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L161) | Unresolved argument of pg#default.Pool |
| 64 | `PG-005` | [tests/integration/db.test.ts:162](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L162) | Unresolved argument of pg#default.Pool |
| 65 | `PG-005` | [tests/integration/db.test.ts:170](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L170) | Unresolved argument of pg#default.Pool |
| 66 | `PG-005` | [tests/integration/db.test.ts:175](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L175) | Unresolved argument of pg#default.Pool |
| 67 | `PG-005` | [tests/integration/versionSkew.test.ts:40](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/versionSkew.test.ts#L40) | Unresolved argument of pg#default.Pool |
| 68 | `PG-006` | [scripts/inject-skew.ts:50](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/inject-skew.ts#L50) | Unresolved argument of pg#default.Pool |
| 69 | `PG-006` | [scripts/inject-skew.ts:68](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/inject-skew.ts#L68) | A condition decides whether pg#default.Pool runs |
| 70 | `PG-006` | [scripts/migrate.ts:47](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/migrate.ts#L47) | Unresolved argument of pg#default.Client |
| 71 | `PG-006` | [src/api/server.ts:116](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/api/server.ts#L116) | A condition decides whether pg#default.Pool runs |
| 72 | `PG-006` | [tests/helpers/testDb.ts:29](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/helpers/testDb.ts#L29) | A condition decides whether pg#default.Client runs |
| 73 | `PG-006` | [tests/integration/db.test.ts:42](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L42) | Unresolved argument of pg#default.Pool |
| 74 | `PG-006` | [tests/integration/db.test.ts:45](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L45) | Unresolved argument of pg#default.Pool |
| 75 | `PG-006` | [tests/integration/db.test.ts:48](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L48) | Unresolved argument of pg#default.Pool |
| 76 | `PG-006` | [tests/integration/db.test.ts:53](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L53) | Unresolved argument of pg#default.Pool |
| 77 | `PG-006` | [tests/integration/db.test.ts:58](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L58) | Unresolved argument of pg#default.Pool |
| 78 | `PG-006` | [tests/integration/db.test.ts:161](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L161) | Unresolved argument of pg#default.Pool |
| 79 | `PG-006` | [tests/integration/db.test.ts:162](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L162) | Unresolved argument of pg#default.Pool |
| 80 | `PG-006` | [tests/integration/db.test.ts:170](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L170) | Unresolved argument of pg#default.Pool |
| 81 | `PG-006` | [tests/integration/db.test.ts:175](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L175) | Unresolved argument of pg#default.Pool |
| 82 | `PG-006` | [tests/integration/reconciler.test.ts:79](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/reconciler.test.ts#L79) | Unresolved argument of pg#default.Client |
| 83 | `PG-006` | [tests/integration/reconciler.test.ts:176](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/reconciler.test.ts#L176) | Unresolved argument of pg#default.Client |
| 84 | `PG-006` | [tests/integration/versionSkew.test.ts:40](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/versionSkew.test.ts#L40) | Unresolved argument of pg#default.Pool |
| 85 | `PG-008` | [scripts/inject-skew.ts:50](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/inject-skew.ts#L50) | Cannot verify pg#default.Pool text |
| 86 | `PG-008` | [scripts/inject-skew.ts:68](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/inject-skew.ts#L68) | A condition decides whether pg#default.Pool runs |
| 87 | `PG-008` | [scripts/migrate.ts:47](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/migrate.ts#L47) | Cannot verify pg#default.Client text |
| 88 | `PG-008` | [src/api/server.ts:116](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/api/server.ts#L116) | A condition decides whether pg#default.Pool runs |
| 89 | `PG-008` | [tests/helpers/testDb.ts:29](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/helpers/testDb.ts#L29) | A condition decides whether pg#default.Client runs |
| 90 | `PG-008` | [tests/integration/db.test.ts:42](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L42) | Cannot verify pg#default.Pool text |
| 91 | `PG-008` | [tests/integration/db.test.ts:45](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L45) | Cannot verify pg#default.Pool text |
| 92 | `PG-008` | [tests/integration/db.test.ts:48](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L48) | Cannot verify pg#default.Pool text |
| 93 | `PG-008` | [tests/integration/db.test.ts:53](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L53) | Cannot verify pg#default.Pool text |
| 94 | `PG-008` | [tests/integration/db.test.ts:58](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L58) | Cannot verify pg#default.Pool text |
| 95 | `PG-008` | [tests/integration/db.test.ts:161](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L161) | Cannot verify pg#default.Pool text |
| 96 | `PG-008` | [tests/integration/db.test.ts:162](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L162) | Cannot verify pg#default.Pool text |
| 97 | `PG-008` | [tests/integration/db.test.ts:170](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L170) | Cannot verify pg#default.Pool text |
| 98 | `PG-008` | [tests/integration/db.test.ts:175](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L175) | Cannot verify pg#default.Pool text |
| 99 | `PG-008` | [tests/integration/reconciler.test.ts:79](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/reconciler.test.ts#L79) | Cannot verify pg#default.Client text |
| 100 | `PG-008` | [tests/integration/reconciler.test.ts:176](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/reconciler.test.ts#L176) | Cannot verify pg#default.Client text |
| 101 | `PG-008` | [tests/integration/versionSkew.test.ts:40](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/versionSkew.test.ts#L40) | Cannot verify pg#default.Pool text |
| 102 | `PG-010` | [scripts/inject-skew.ts:50](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/inject-skew.ts#L50) | Unresolved argument of pg#default.Pool |
| 103 | `PG-010` | [scripts/inject-skew.ts:68](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/inject-skew.ts#L68) | A condition decides whether pg#default.Pool runs |
| 104 | `PG-010` | [scripts/migrate.ts:47](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/migrate.ts#L47) | Unresolved condition argument of pg#default.Client |
| 105 | `PG-010` | [src/api/server.ts:116](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/api/server.ts#L116) | A condition decides whether pg#default.Pool runs |
| 106 | `PG-010` | [tests/helpers/testDb.ts:29](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/helpers/testDb.ts#L29) | A condition decides whether pg#default.Client runs |
| 107 | `PG-010` | [tests/integration/db.test.ts:42](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L42) | Unresolved argument of pg#default.Pool |
| 108 | `PG-010` | [tests/integration/db.test.ts:45](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L45) | Unresolved argument of pg#default.Pool |
| 109 | `PG-010` | [tests/integration/db.test.ts:48](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L48) | Unresolved argument of pg#default.Pool |
| 110 | `PG-010` | [tests/integration/db.test.ts:53](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L53) | Unresolved argument of pg#default.Pool |
| 111 | `PG-010` | [tests/integration/db.test.ts:58](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L58) | Unresolved argument of pg#default.Pool |
| 112 | `PG-010` | [tests/integration/db.test.ts:161](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L161) | Unresolved argument of pg#default.Pool |
| 113 | `PG-010` | [tests/integration/db.test.ts:162](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L162) | Unresolved argument of pg#default.Pool |
| 114 | `PG-010` | [tests/integration/db.test.ts:170](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L170) | Unresolved argument of pg#default.Pool |
| 115 | `PG-010` | [tests/integration/db.test.ts:175](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L175) | Unresolved argument of pg#default.Pool |
| 116 | `PG-010` | [tests/integration/reconciler.test.ts:79](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/reconciler.test.ts#L79) | Unresolved argument of pg#default.Client |
| 117 | `PG-010` | [tests/integration/reconciler.test.ts:176](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/reconciler.test.ts#L176) | Unresolved argument of pg#default.Client |
| 118 | `PG-010` | [tests/integration/versionSkew.test.ts:40](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/versionSkew.test.ts#L40) | Unresolved argument of pg#default.Pool |
| 119 | `PG-011` | [scripts/bench-cleanup.ts:26](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/bench-cleanup.ts#L26) | Cannot verify pg#default.Client sslnegotiation |
| 120 | `PG-011` | [scripts/events-check.ts:26](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/events-check.ts#L26) | Cannot verify pg#default.Client sslnegotiation |
| 121 | `PG-011` | [scripts/migrate.ts:17](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/migrate.ts#L17) | Cannot verify pg#default.Client sslnegotiation |
| 122 | `PG-011` | [scripts/reset.ts:24](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/reset.ts#L24) | Cannot verify pg#default.Client sslnegotiation |
| 123 | `PG-011` | [scripts/verify.ts:48](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/verify.ts#L48) | Cannot verify pg#default.Client sslnegotiation |
| 124 | `PG-011` | [scripts/verify.ts:166](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/verify.ts#L166) | Cannot verify pg#default.Client sslnegotiation |
| 125 | `PG-011` | [src/leaderboard/rebuild.ts:16](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/leaderboard/rebuild.ts#L16) | Cannot verify pg#default.Client sslnegotiation |
| 126 | `PG-011` | [src/reconciler/reconciler.ts:218](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/reconciler/reconciler.ts#L218) | Cannot verify pg#default.Client sslnegotiation |
| 127 | `PG-011` | [tests/helpers/testDb.ts:24](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/helpers/testDb.ts#L24) | Cannot verify pg#default.Client sslnegotiation |
| 128 | `PG-011` | [tests/integration/leaderboard.test.ts:141](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/leaderboard.test.ts#L141) | Cannot verify pg#default.Client sslnegotiation |
| 129 | `PG-011` | [tests/integration/reconciler.test.ts:30](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/reconciler.test.ts#L30) | Cannot verify pg#default.Client sslnegotiation |
| 130 | `PG-011` | [tests/integration/reconciler.test.ts:184](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/reconciler.test.ts#L184) | Cannot verify pg#default.Client sslnegotiation |
| 131 | `PG-019` | [scripts/inject-skew.ts:50](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/inject-skew.ts#L50) | Unresolved argument of pg#default.Pool |
| 132 | `PG-019` | [scripts/inject-skew.ts:68](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/scripts/inject-skew.ts#L68) | A condition decides whether pg#default.Pool runs |
| 133 | `PG-019` | [src/api/server.ts:116](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/src/api/server.ts#L116) | A condition decides whether pg#default.Pool runs |
| 134 | `PG-019` | [tests/integration/db.test.ts:42](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L42) | Unresolved argument of pg#default.Pool |
| 135 | `PG-019` | [tests/integration/db.test.ts:45](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L45) | Unresolved argument of pg#default.Pool |
| 136 | `PG-019` | [tests/integration/db.test.ts:48](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L48) | Unresolved argument of pg#default.Pool |
| 137 | `PG-019` | [tests/integration/db.test.ts:53](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L53) | Unresolved argument of pg#default.Pool |
| 138 | `PG-019` | [tests/integration/db.test.ts:58](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L58) | Unresolved argument of pg#default.Pool |
| 139 | `PG-019` | [tests/integration/db.test.ts:161](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L161) | Unresolved argument of pg#default.Pool |
| 140 | `PG-019` | [tests/integration/db.test.ts:162](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L162) | Unresolved argument of pg#default.Pool |
| 141 | `PG-019` | [tests/integration/db.test.ts:170](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L170) | Unresolved argument of pg#default.Pool |
| 142 | `PG-019` | [tests/integration/db.test.ts:175](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/db.test.ts#L175) | Unresolved argument of pg#default.Pool |
| 143 | `PG-019` | [tests/integration/versionSkew.test.ts:40](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/versionSkew.test.ts#L40) | Unresolved argument of pg#default.Pool |
| 144 | `PG-021` | [tests/integration/judge.test.ts:114](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/judge.test.ts#L114) | pg#default.Pool.query may run after the instance was ended |
| 145 | `PG-021` | [tests/integration/judge.test.ts:116](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/judge.test.ts#L116) | pg#default.Pool.query may run after the instance was ended |
| 146 | `PG-021` | [tests/integration/versionSkew.test.ts:40](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/versionSkew.test.ts#L40) | pg#default.Pool.query may run after the instance was ended |
| 147 | `PG-021` | [tests/integration/versionSkew.test.ts:48](https://github.com/bilalmohammed-prog/GDG_coding_contest/blob/bbd80de80e58d53f9106842213b582a4ab6ecc44/tests/integration/versionSkew.test.ts#L48) | pg#default.Pool.query may run after the instance was ended |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 0 | 484 | 113 | 74 |
| `bullmq` | 6.3.1 | 0 | 4 | 17 | 8 |
| `express` | 5.2.1 | 0 | 18 | 5 | 6 |
| `vitest` | 5.1.2 | 0 | 13 | 0 | 0 |
| `ioredis` | 6.0.0 | 0 | 0 | 12 | 0 |
| `pino` | 10.4.0 | 0 | 5 | 0 | 3 |
| **Total** | | **0** | **524** | **147** | **91** |

<details>
<summary>Results by rule (48 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 3 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 2 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 2 | 2 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 2 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 2 | 2 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 2 | 2 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 2 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 2 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 4 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 9 | 3 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 2 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 2 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 1 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 1 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 3 | 2 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 2 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 2 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 2 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 2 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 27 | 3 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 36 | 13 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 26 | 4 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 36 | 13 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 62 | 17 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 17 | 62 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 79 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 62 | 17 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 12 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 12 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 12 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 11 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 11 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 36 | 13 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 30 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 45 | 4 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 11 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 1 | 0 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 1 | 0 | 0 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 13 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@mermaid-js/mermaid-cli`, `@opentelemetry/api`, `@opentelemetry/core`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-express`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-ioredis`, `@opentelemetry/instrumentation-pg`, `@opentelemetry/resources`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace`, `@opentelemetry/semantic-conventions`, `@types/express`, `@types/node`, `@types/pg`, `@types/ws`, `kafkajs`, `pino-pretty`, `prom-client`, `puppeteer`, `tsx`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bilalmohammed-prog/GDG_coding_contest.git
cd GDG_coding_contest
git checkout bbd80de80e58d53f9106842213b582a4ab6ecc44
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
