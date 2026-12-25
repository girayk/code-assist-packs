# EuphoriaTheme/backend

The scan reported no problems. 139 of the 274 checks stayed open.

| | |
|---|---|
| Project | [EuphoriaTheme/backend](https://github.com/EuphoriaTheme/backend) |
| Commit | [`8171552`](https://github.com/EuphoriaTheme/backend/tree/81715524ac78f3c57b62c217135927a077bffa36) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 36 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 274 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 61 | The code follows the rule |
| Open | 139 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 74 | The rule does not concern this place or the installed version |
| **Total** | **274** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [EuphoriaTheme__backend.csv](EuphoriaTheme__backend.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 129 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| **Total** | **139** | |

<details>
<summary>All 139 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-013` | [server.ts:411](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/server.ts#L411) | A condition decides whether fastify#default runs |
| 2 | `FASTIFY-013` | [server.ts:424](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/server.ts#L424) | A condition decides whether fastify#default runs |
| 3 | `FASTIFY-014` | [scripts/telemetryPreview.ts:10](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/scripts/telemetryPreview.ts#L10) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [server.ts:411](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/server.ts#L411) | A condition decides whether fastify#default runs |
| 5 | `FASTIFY-014` | [server.ts:424](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/server.ts#L424) | A condition decides whether fastify#default runs |
| 6 | `FASTIFY-014` | [server.ts:452](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/server.ts#L452) | Cannot verify fastify#default handlerTimeout |
| 7 | `FASTIFY-014` | [server.ts:464](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/server.ts#L464) | Cannot verify fastify#default handlerTimeout |
| 8 | `FASTIFY-015` | [server.ts:411](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/server.ts#L411) | A condition decides whether fastify#default runs |
| 9 | `FASTIFY-015` | [server.ts:424](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/server.ts#L424) | A condition decides whether fastify#default runs |
| 10 | `FASTIFY-016` | [scripts/telemetryPreview.ts:10](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/scripts/telemetryPreview.ts#L10) | Cannot verify fastify#default bodyLimit |
| 11 | `FASTIFY-016` | [server.ts:411](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/server.ts#L411) | A condition decides whether fastify#default runs |
| 12 | `FASTIFY-016` | [server.ts:424](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/server.ts#L424) | A condition decides whether fastify#default runs |
| 13 | `FASTIFY-016` | [server.ts:452](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/server.ts#L452) | Cannot verify fastify#default bodyLimit |
| 14 | `FASTIFY-016` | [server.ts:464](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/server.ts#L464) | Cannot verify fastify#default bodyLimit |
| 15 | `FASTIFY-021` | [scripts/telemetryPreview.ts:10](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/scripts/telemetryPreview.ts#L10) | Cannot verify fastify#default schema.body |
| 16 | `FASTIFY-021` | [server.ts:411](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/server.ts#L411) | A condition decides whether fastify#default runs |
| 17 | `FASTIFY-021` | [server.ts:424](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/server.ts#L424) | A condition decides whether fastify#default runs |
| 18 | `FASTIFY-021` | [server.ts:452](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/server.ts#L452) | Cannot verify fastify#default schema.body |
| 19 | `FASTIFY-021` | [server.ts:464](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/server.ts#L464) | Cannot verify fastify#default schema.body |
| 20 | `PG-002` | [config/telemetryStore.ts:63](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/config/telemetryStore.ts#L63) | Unresolved argument of pg#Pool |
| 21 | `PG-002` | [config/telemetryStore.ts:67](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/config/telemetryStore.ts#L67) | Unresolved argument of pg#Pool |
| 22 | `PG-002` | [tests/telemetry-postgres.test.ts:36](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L36) | Unresolved argument of pg#Pool |
| 23 | `PG-002` | [tests/telemetry-postgres.test.ts:39](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L39) | Unresolved argument of pg#Pool |
| 24 | `PG-002` | [tests/telemetry-postgres.test.ts:45](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L45) | Unresolved argument of pg#Pool |
| 25 | `PG-002` | [tests/telemetry-postgres.test.ts:58](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L58) | Unresolved argument of pg#Pool |
| 26 | `PG-002` | [tests/telemetry-postgres.test.ts:67](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L67) | Unresolved argument of pg#Pool |
| 27 | `PG-002` | [tests/telemetry-postgres.test.ts:80](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L80) | Unresolved argument of pg#Pool |
| 28 | `PG-002` | [tests/telemetry-postgres.test.ts:87](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L87) | Unresolved argument of pg#Pool |
| 29 | `PG-002` | [tests/telemetry-postgres.test.ts:106](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L106) | Unresolved argument of pg#Pool |
| 30 | `PG-002` | [tests/telemetry-postgres.test.ts:115](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L115) | Unresolved argument of pg#Pool |
| 31 | `PG-002` | [tests/telemetry-postgres.test.ts:122](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L122) | Unresolved argument of pg#Pool |
| 32 | `PG-002` | [tests/telemetry-postgres.test.ts:128](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L128) | Unresolved argument of pg#Pool |
| 33 | `PG-002` | [tests/telemetry-postgres.test.ts:133](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L133) | Unresolved argument of pg#Pool |
| 34 | `PG-002` | [tests/telemetry-postgres.test.ts:143](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L143) | Unresolved argument of pg#Pool |
| 35 | `PG-002` | [tests/telemetry-postgres.test.ts:150](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L150) | Unresolved argument of pg#Pool |
| 36 | `PG-002` | [tests/telemetry-postgres.test.ts:202](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L202) | Unresolved argument of pg#Pool |
| 37 | `PG-002` | [tests/telemetry-postgres.test.ts:210](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L210) | Unresolved argument of pg#Pool |
| 38 | `PG-002` | [tests/telemetry-postgres.test.ts:228](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L228) | Unresolved argument of pg#Pool |
| 39 | `PG-002` | [tests/telemetry-postgres.test.ts:230](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L230) | Unresolved argument of pg#Pool |
| 40 | `PG-005` | [config/telemetryStore.ts:63](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/config/telemetryStore.ts#L63) | Unresolved argument of pg#Pool |
| 41 | `PG-005` | [config/telemetryStore.ts:67](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/config/telemetryStore.ts#L67) | Unresolved argument of pg#Pool |
| 42 | `PG-005` | [tests/telemetry-postgres.test.ts:36](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L36) | Unresolved argument of pg#Pool |
| 43 | `PG-005` | [tests/telemetry-postgres.test.ts:39](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L39) | Unresolved argument of pg#Pool |
| 44 | `PG-005` | [tests/telemetry-postgres.test.ts:45](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L45) | Unresolved argument of pg#Pool |
| 45 | `PG-005` | [tests/telemetry-postgres.test.ts:58](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L58) | Unresolved argument of pg#Pool |
| 46 | `PG-005` | [tests/telemetry-postgres.test.ts:67](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L67) | Unresolved argument of pg#Pool |
| 47 | `PG-005` | [tests/telemetry-postgres.test.ts:80](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L80) | Unresolved argument of pg#Pool |
| 48 | `PG-005` | [tests/telemetry-postgres.test.ts:87](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L87) | Unresolved argument of pg#Pool |
| 49 | `PG-005` | [tests/telemetry-postgres.test.ts:106](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L106) | Unresolved argument of pg#Pool |
| 50 | `PG-005` | [tests/telemetry-postgres.test.ts:115](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L115) | Unresolved argument of pg#Pool |
| 51 | `PG-005` | [tests/telemetry-postgres.test.ts:122](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L122) | Unresolved argument of pg#Pool |
| 52 | `PG-005` | [tests/telemetry-postgres.test.ts:128](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L128) | Unresolved argument of pg#Pool |
| 53 | `PG-005` | [tests/telemetry-postgres.test.ts:133](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L133) | Unresolved argument of pg#Pool |
| 54 | `PG-005` | [tests/telemetry-postgres.test.ts:143](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L143) | Unresolved argument of pg#Pool |
| 55 | `PG-005` | [tests/telemetry-postgres.test.ts:150](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L150) | Unresolved argument of pg#Pool |
| 56 | `PG-005` | [tests/telemetry-postgres.test.ts:202](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L202) | Unresolved argument of pg#Pool |
| 57 | `PG-005` | [tests/telemetry-postgres.test.ts:210](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L210) | Unresolved argument of pg#Pool |
| 58 | `PG-005` | [tests/telemetry-postgres.test.ts:228](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L228) | Unresolved argument of pg#Pool |
| 59 | `PG-005` | [tests/telemetry-postgres.test.ts:230](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L230) | Unresolved argument of pg#Pool |
| 60 | `PG-006` | [config/telemetryStore.ts:63](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/config/telemetryStore.ts#L63) | Unresolved argument of pg#Pool |
| 61 | `PG-006` | [config/telemetryStore.ts:67](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/config/telemetryStore.ts#L67) | Unresolved argument of pg#Pool |
| 62 | `PG-006` | [tests/telemetry-postgres.test.ts:36](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L36) | Unresolved argument of pg#Pool |
| 63 | `PG-006` | [tests/telemetry-postgres.test.ts:39](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L39) | Unresolved argument of pg#Pool |
| 64 | `PG-006` | [tests/telemetry-postgres.test.ts:45](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L45) | Unresolved argument of pg#Pool |
| 65 | `PG-006` | [tests/telemetry-postgres.test.ts:58](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L58) | Unresolved argument of pg#Pool |
| 66 | `PG-006` | [tests/telemetry-postgres.test.ts:67](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L67) | Unresolved argument of pg#Pool |
| 67 | `PG-006` | [tests/telemetry-postgres.test.ts:80](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L80) | Unresolved argument of pg#Pool |
| 68 | `PG-006` | [tests/telemetry-postgres.test.ts:87](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L87) | Unresolved argument of pg#Pool |
| 69 | `PG-006` | [tests/telemetry-postgres.test.ts:106](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L106) | Unresolved argument of pg#Pool |
| 70 | `PG-006` | [tests/telemetry-postgres.test.ts:115](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L115) | Unresolved argument of pg#Pool |
| 71 | `PG-006` | [tests/telemetry-postgres.test.ts:122](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L122) | Unresolved argument of pg#Pool |
| 72 | `PG-006` | [tests/telemetry-postgres.test.ts:128](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L128) | Unresolved argument of pg#Pool |
| 73 | `PG-006` | [tests/telemetry-postgres.test.ts:133](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L133) | Unresolved argument of pg#Pool |
| 74 | `PG-006` | [tests/telemetry-postgres.test.ts:143](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L143) | Unresolved argument of pg#Pool |
| 75 | `PG-006` | [tests/telemetry-postgres.test.ts:150](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L150) | Unresolved argument of pg#Pool |
| 76 | `PG-006` | [tests/telemetry-postgres.test.ts:202](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L202) | Unresolved argument of pg#Pool |
| 77 | `PG-006` | [tests/telemetry-postgres.test.ts:210](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L210) | Unresolved argument of pg#Pool |
| 78 | `PG-006` | [tests/telemetry-postgres.test.ts:228](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L228) | Unresolved argument of pg#Pool |
| 79 | `PG-006` | [tests/telemetry-postgres.test.ts:230](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L230) | Unresolved argument of pg#Pool |
| 80 | `PG-008` | [config/telemetryStore.ts:63](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/config/telemetryStore.ts#L63) | Cannot verify pg#Pool text |
| 81 | `PG-008` | [config/telemetryStore.ts:67](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/config/telemetryStore.ts#L67) | Cannot verify pg#Pool text |
| 82 | `PG-008` | [tests/telemetry-postgres.test.ts:36](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L36) | Cannot verify pg#Pool text |
| 83 | `PG-008` | [tests/telemetry-postgres.test.ts:39](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L39) | Cannot verify pg#Pool text |
| 84 | `PG-008` | [tests/telemetry-postgres.test.ts:45](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L45) | Cannot verify pg#Pool text |
| 85 | `PG-008` | [tests/telemetry-postgres.test.ts:58](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L58) | Cannot verify pg#Pool text |
| 86 | `PG-008` | [tests/telemetry-postgres.test.ts:67](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L67) | Cannot verify pg#Pool text |
| 87 | `PG-008` | [tests/telemetry-postgres.test.ts:80](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L80) | Cannot verify pg#Pool text |
| 88 | `PG-008` | [tests/telemetry-postgres.test.ts:87](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L87) | Cannot verify pg#Pool text |
| 89 | `PG-008` | [tests/telemetry-postgres.test.ts:106](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L106) | Cannot verify pg#Pool text |
| 90 | `PG-008` | [tests/telemetry-postgres.test.ts:115](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L115) | Cannot verify pg#Pool text |
| 91 | `PG-008` | [tests/telemetry-postgres.test.ts:122](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L122) | Cannot verify pg#Pool text |
| 92 | `PG-008` | [tests/telemetry-postgres.test.ts:128](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L128) | Cannot verify pg#Pool text |
| 93 | `PG-008` | [tests/telemetry-postgres.test.ts:133](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L133) | Cannot verify pg#Pool text |
| 94 | `PG-008` | [tests/telemetry-postgres.test.ts:143](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L143) | Cannot verify pg#Pool text |
| 95 | `PG-008` | [tests/telemetry-postgres.test.ts:150](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L150) | Cannot verify pg#Pool text |
| 96 | `PG-008` | [tests/telemetry-postgres.test.ts:202](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L202) | Cannot verify pg#Pool text |
| 97 | `PG-008` | [tests/telemetry-postgres.test.ts:210](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L210) | Cannot verify pg#Pool text |
| 98 | `PG-008` | [tests/telemetry-postgres.test.ts:228](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L228) | Cannot verify pg#Pool text |
| 99 | `PG-008` | [tests/telemetry-postgres.test.ts:230](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L230) | Cannot verify pg#Pool text |
| 100 | `PG-010` | [config/telemetryStore.ts:63](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/config/telemetryStore.ts#L63) | Unresolved argument of pg#Pool |
| 101 | `PG-010` | [config/telemetryStore.ts:67](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/config/telemetryStore.ts#L67) | Unresolved argument of pg#Pool |
| 102 | `PG-010` | [tests/telemetry-postgres.test.ts:36](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L36) | Unresolved argument of pg#Pool |
| 103 | `PG-010` | [tests/telemetry-postgres.test.ts:39](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L39) | Unresolved argument of pg#Pool |
| 104 | `PG-010` | [tests/telemetry-postgres.test.ts:45](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L45) | Unresolved argument of pg#Pool |
| 105 | `PG-010` | [tests/telemetry-postgres.test.ts:58](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L58) | Unresolved argument of pg#Pool |
| 106 | `PG-010` | [tests/telemetry-postgres.test.ts:67](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L67) | Unresolved argument of pg#Pool |
| 107 | `PG-010` | [tests/telemetry-postgres.test.ts:80](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L80) | Unresolved argument of pg#Pool |
| 108 | `PG-010` | [tests/telemetry-postgres.test.ts:87](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L87) | Unresolved argument of pg#Pool |
| 109 | `PG-010` | [tests/telemetry-postgres.test.ts:106](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L106) | Unresolved argument of pg#Pool |
| 110 | `PG-010` | [tests/telemetry-postgres.test.ts:115](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L115) | Unresolved argument of pg#Pool |
| 111 | `PG-010` | [tests/telemetry-postgres.test.ts:122](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L122) | Unresolved argument of pg#Pool |
| 112 | `PG-010` | [tests/telemetry-postgres.test.ts:128](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L128) | Unresolved argument of pg#Pool |
| 113 | `PG-010` | [tests/telemetry-postgres.test.ts:133](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L133) | Unresolved argument of pg#Pool |
| 114 | `PG-010` | [tests/telemetry-postgres.test.ts:143](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L143) | Unresolved argument of pg#Pool |
| 115 | `PG-010` | [tests/telemetry-postgres.test.ts:150](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L150) | Unresolved argument of pg#Pool |
| 116 | `PG-010` | [tests/telemetry-postgres.test.ts:202](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L202) | Unresolved argument of pg#Pool |
| 117 | `PG-010` | [tests/telemetry-postgres.test.ts:210](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L210) | Unresolved argument of pg#Pool |
| 118 | `PG-010` | [tests/telemetry-postgres.test.ts:228](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L228) | Unresolved argument of pg#Pool |
| 119 | `PG-010` | [tests/telemetry-postgres.test.ts:230](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L230) | Unresolved argument of pg#Pool |
| 120 | `PG-019` | [config/telemetryStore.ts:63](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/config/telemetryStore.ts#L63) | Unresolved argument of pg#Pool |
| 121 | `PG-019` | [config/telemetryStore.ts:67](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/config/telemetryStore.ts#L67) | Unresolved argument of pg#Pool |
| 122 | `PG-019` | [tests/telemetry-postgres.test.ts:36](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L36) | Unresolved argument of pg#Pool |
| 123 | `PG-019` | [tests/telemetry-postgres.test.ts:39](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L39) | Unresolved argument of pg#Pool |
| 124 | `PG-019` | [tests/telemetry-postgres.test.ts:45](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L45) | Unresolved argument of pg#Pool |
| 125 | `PG-019` | [tests/telemetry-postgres.test.ts:58](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L58) | Unresolved argument of pg#Pool |
| 126 | `PG-019` | [tests/telemetry-postgres.test.ts:67](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L67) | Unresolved argument of pg#Pool |
| 127 | `PG-019` | [tests/telemetry-postgres.test.ts:80](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L80) | Unresolved argument of pg#Pool |
| 128 | `PG-019` | [tests/telemetry-postgres.test.ts:87](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L87) | Unresolved argument of pg#Pool |
| 129 | `PG-019` | [tests/telemetry-postgres.test.ts:106](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L106) | Unresolved argument of pg#Pool |
| 130 | `PG-019` | [tests/telemetry-postgres.test.ts:115](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L115) | Unresolved argument of pg#Pool |
| 131 | `PG-019` | [tests/telemetry-postgres.test.ts:122](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L122) | Unresolved argument of pg#Pool |
| 132 | `PG-019` | [tests/telemetry-postgres.test.ts:128](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L128) | Unresolved argument of pg#Pool |
| 133 | `PG-019` | [tests/telemetry-postgres.test.ts:133](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L133) | Unresolved argument of pg#Pool |
| 134 | `PG-019` | [tests/telemetry-postgres.test.ts:143](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L143) | Unresolved argument of pg#Pool |
| 135 | `PG-019` | [tests/telemetry-postgres.test.ts:150](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L150) | Unresolved argument of pg#Pool |
| 136 | `PG-019` | [tests/telemetry-postgres.test.ts:202](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L202) | Unresolved argument of pg#Pool |
| 137 | `PG-019` | [tests/telemetry-postgres.test.ts:210](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L210) | Unresolved argument of pg#Pool |
| 138 | `PG-019` | [tests/telemetry-postgres.test.ts:228](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L228) | Unresolved argument of pg#Pool |
| 139 | `PG-019` | [tests/telemetry-postgres.test.ts:230](https://github.com/EuphoriaTheme/backend/blob/81715524ac78f3c57b62c217135927a077bffa36/tests/telemetry-postgres.test.ts#L230) | Unresolved argument of pg#Pool |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 0 | 1 | 120 | 56 |
| `fastify` | 5.12.5 | 0 | 18 | 19 | 6 |
| `axios` | 1.20.0 | 0 | 28 | 0 | 0 |
| `redis` | 6.2.1 | 0 | 14 | 0 | 12 |
| **Total** | | **0** | **61** | **139** | **74** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 6 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 1 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 6 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 6 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 1 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 6 | 0 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 3 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 3 | 0 | 0 |
| [`FASTIFY-010`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/decorate.js#L115-L129) | 0 | 3 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 8 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 2 | 3 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 5 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 2 | 3 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 5 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 5 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 20 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 20 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 20 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 20 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 0 | 20 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 20 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 0 | 0 | 2 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 0 | 0 | 2 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 0 | 0 | 4 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 20 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 22 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 4 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 0 | 0 | 2 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 3 | 0 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 3 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 3 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 3 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 3 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 10 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@fastify/cors`, `@fastify/formbody`, `@fastify/rate-limit`, `@fastify/static`, `@types/node`, `@types/pg`, `dotenv`, `eslint`, `gamedig`, `globals`, `js-yaml`, `nodemon`, `prettier`, `rcon-client`, `rcon-srcds`, `sharp`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/EuphoriaTheme/backend.git
cd backend
git checkout 81715524ac78f3c57b62c217135927a077bffa36
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
