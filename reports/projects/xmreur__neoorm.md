# xmreur/neoorm

The scan reported no problems. 144 of the 404 checks stayed open.

| | |
|---|---|
| Project | [xmreur/neoorm](https://github.com/xmreur/neoorm), "TypeScript-first PostgreSQL, SQLite, MySQL, and MariaDB ORM with schema DSL, codegen, and typed relations" |
| Commit | [`4d87c0e`](https://github.com/xmreur/neoorm/tree/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 369 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 404 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 129 | The code follows the rule |
| Open | 144 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 131 | The rule does not concern this place or the installed version |
| **Total** | **404** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [xmreur__neoorm.csv](xmreur__neoorm.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 144 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **144** | |

<details>
<summary>All 144 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PG-002` | [test/bigint.test.ts:68](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/bigint.test.ts#L68) | Unresolved argument of pg#Pool |
| 2 | `PG-002` | [test/bigint.test.ts:69](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/bigint.test.ts#L69) | Unresolved argument of pg#Pool |
| 3 | `PG-002` | [test/bigint.test.ts:79](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/bigint.test.ts#L79) | Unresolved argument of pg#Pool |
| 4 | `PG-002` | [test/db-push.test.ts:33](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/db-push.test.ts#L33) | Unresolved argument of pg#Pool |
| 5 | `PG-002` | [test/db-push.test.ts:52](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/db-push.test.ts#L52) | Unresolved argument of pg#Pool |
| 6 | `PG-002` | [test/integration.test.ts:54](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/integration.test.ts#L54) | Unresolved argument of pg#Pool |
| 7 | `PG-002` | [test/integration.test.ts:58](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/integration.test.ts#L58) | Unresolved argument of pg#Pool |
| 8 | `PG-002` | [test/integration.test.ts:62](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/integration.test.ts#L62) | Unresolved argument of pg#Pool |
| 9 | `PG-002` | [test/json-operator-injection.test.ts:90](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L90) | Unresolved argument of pg#Pool |
| 10 | `PG-002` | [test/json-operator-injection.test.ts:97](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L97) | Unresolved argument of pg#Pool |
| 11 | `PG-002` | [test/json-operator-injection.test.ts:106](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L106) | Unresolved argument of pg#Pool |
| 12 | `PG-002` | [test/json-operator-injection.test.ts:118](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L118) | Unresolved argument of pg#Pool |
| 13 | `PG-002` | [test/json-operator-injection.test.ts:142](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L142) | Unresolved argument of pg#Pool |
| 14 | `PG-002` | [test/pull-code-injection.test.ts:50](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/pull-code-injection.test.ts#L50) | Unresolved argument of pg#Pool |
| 15 | `PG-002` | [test/pull-code-injection.test.ts:56](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/pull-code-injection.test.ts#L56) | Unresolved argument of pg#Pool |
| 16 | `PG-002` | [test/take-skip-injection.test.ts:85](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L85) | Unresolved argument of pg#Pool |
| 17 | `PG-002` | [test/take-skip-injection.test.ts:86](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L86) | Unresolved argument of pg#Pool |
| 18 | `PG-002` | [test/take-skip-injection.test.ts:92](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L92) | Unresolved argument of pg#Pool |
| 19 | `PG-002` | [test/take-skip-injection.test.ts:101](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L101) | Unresolved argument of pg#Pool |
| 20 | `PG-002` | [test/where-cache-param-binding.test.ts:28](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L28) | Unresolved argument of pg#Pool |
| 21 | `PG-002` | [test/where-cache-param-binding.test.ts:36](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L36) | Unresolved argument of pg#Pool |
| 22 | `PG-002` | [test/where-cache-param-binding.test.ts:43](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L43) | Unresolved argument of pg#Pool |
| 23 | `PG-002` | [test/where-cache-param-binding.test.ts:49](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L49) | Unresolved argument of pg#Pool |
| 24 | `PG-002` | [test/where-cache-param-binding.test.ts:58](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L58) | Unresolved argument of pg#Pool |
| 25 | `PG-005` | [test/bigint.test.ts:68](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/bigint.test.ts#L68) | Unresolved argument of pg#Pool |
| 26 | `PG-005` | [test/bigint.test.ts:69](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/bigint.test.ts#L69) | Unresolved argument of pg#Pool |
| 27 | `PG-005` | [test/bigint.test.ts:79](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/bigint.test.ts#L79) | Unresolved argument of pg#Pool |
| 28 | `PG-005` | [test/db-push.test.ts:33](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/db-push.test.ts#L33) | Unresolved argument of pg#Pool |
| 29 | `PG-005` | [test/db-push.test.ts:52](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/db-push.test.ts#L52) | Unresolved argument of pg#Pool |
| 30 | `PG-005` | [test/integration.test.ts:54](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/integration.test.ts#L54) | Unresolved argument of pg#Pool |
| 31 | `PG-005` | [test/integration.test.ts:58](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/integration.test.ts#L58) | Unresolved argument of pg#Pool |
| 32 | `PG-005` | [test/integration.test.ts:62](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/integration.test.ts#L62) | Unresolved argument of pg#Pool |
| 33 | `PG-005` | [test/json-operator-injection.test.ts:90](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L90) | Unresolved argument of pg#Pool |
| 34 | `PG-005` | [test/json-operator-injection.test.ts:97](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L97) | Unresolved argument of pg#Pool |
| 35 | `PG-005` | [test/json-operator-injection.test.ts:106](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L106) | Unresolved argument of pg#Pool |
| 36 | `PG-005` | [test/json-operator-injection.test.ts:118](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L118) | Unresolved argument of pg#Pool |
| 37 | `PG-005` | [test/json-operator-injection.test.ts:142](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L142) | Unresolved argument of pg#Pool |
| 38 | `PG-005` | [test/pull-code-injection.test.ts:50](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/pull-code-injection.test.ts#L50) | Unresolved argument of pg#Pool |
| 39 | `PG-005` | [test/pull-code-injection.test.ts:56](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/pull-code-injection.test.ts#L56) | Unresolved argument of pg#Pool |
| 40 | `PG-005` | [test/take-skip-injection.test.ts:85](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L85) | Unresolved argument of pg#Pool |
| 41 | `PG-005` | [test/take-skip-injection.test.ts:86](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L86) | Unresolved argument of pg#Pool |
| 42 | `PG-005` | [test/take-skip-injection.test.ts:92](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L92) | Unresolved argument of pg#Pool |
| 43 | `PG-005` | [test/take-skip-injection.test.ts:101](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L101) | Unresolved argument of pg#Pool |
| 44 | `PG-005` | [test/where-cache-param-binding.test.ts:28](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L28) | Unresolved argument of pg#Pool |
| 45 | `PG-005` | [test/where-cache-param-binding.test.ts:36](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L36) | Unresolved argument of pg#Pool |
| 46 | `PG-005` | [test/where-cache-param-binding.test.ts:43](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L43) | Unresolved argument of pg#Pool |
| 47 | `PG-005` | [test/where-cache-param-binding.test.ts:49](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L49) | Unresolved argument of pg#Pool |
| 48 | `PG-005` | [test/where-cache-param-binding.test.ts:58](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L58) | Unresolved argument of pg#Pool |
| 49 | `PG-006` | [test/bigint.test.ts:68](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/bigint.test.ts#L68) | Unresolved argument of pg#Pool |
| 50 | `PG-006` | [test/bigint.test.ts:69](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/bigint.test.ts#L69) | Unresolved argument of pg#Pool |
| 51 | `PG-006` | [test/bigint.test.ts:79](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/bigint.test.ts#L79) | Unresolved argument of pg#Pool |
| 52 | `PG-006` | [test/db-push.test.ts:33](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/db-push.test.ts#L33) | Unresolved argument of pg#Pool |
| 53 | `PG-006` | [test/db-push.test.ts:52](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/db-push.test.ts#L52) | Unresolved argument of pg#Pool |
| 54 | `PG-006` | [test/integration.test.ts:54](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/integration.test.ts#L54) | Unresolved argument of pg#Pool |
| 55 | `PG-006` | [test/integration.test.ts:58](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/integration.test.ts#L58) | Unresolved argument of pg#Pool |
| 56 | `PG-006` | [test/integration.test.ts:62](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/integration.test.ts#L62) | Unresolved argument of pg#Pool |
| 57 | `PG-006` | [test/json-operator-injection.test.ts:90](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L90) | Unresolved argument of pg#Pool |
| 58 | `PG-006` | [test/json-operator-injection.test.ts:97](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L97) | Unresolved argument of pg#Pool |
| 59 | `PG-006` | [test/json-operator-injection.test.ts:106](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L106) | Unresolved argument of pg#Pool |
| 60 | `PG-006` | [test/json-operator-injection.test.ts:118](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L118) | Unresolved argument of pg#Pool |
| 61 | `PG-006` | [test/json-operator-injection.test.ts:142](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L142) | Unresolved argument of pg#Pool |
| 62 | `PG-006` | [test/pull-code-injection.test.ts:50](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/pull-code-injection.test.ts#L50) | Unresolved argument of pg#Pool |
| 63 | `PG-006` | [test/pull-code-injection.test.ts:56](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/pull-code-injection.test.ts#L56) | Unresolved argument of pg#Pool |
| 64 | `PG-006` | [test/take-skip-injection.test.ts:85](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L85) | Unresolved argument of pg#Pool |
| 65 | `PG-006` | [test/take-skip-injection.test.ts:86](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L86) | Unresolved argument of pg#Pool |
| 66 | `PG-006` | [test/take-skip-injection.test.ts:92](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L92) | Unresolved argument of pg#Pool |
| 67 | `PG-006` | [test/take-skip-injection.test.ts:101](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L101) | Unresolved argument of pg#Pool |
| 68 | `PG-006` | [test/where-cache-param-binding.test.ts:28](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L28) | Unresolved argument of pg#Pool |
| 69 | `PG-006` | [test/where-cache-param-binding.test.ts:36](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L36) | Unresolved argument of pg#Pool |
| 70 | `PG-006` | [test/where-cache-param-binding.test.ts:43](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L43) | Unresolved argument of pg#Pool |
| 71 | `PG-006` | [test/where-cache-param-binding.test.ts:49](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L49) | Unresolved argument of pg#Pool |
| 72 | `PG-006` | [test/where-cache-param-binding.test.ts:58](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L58) | Unresolved argument of pg#Pool |
| 73 | `PG-008` | [test/bigint.test.ts:68](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/bigint.test.ts#L68) | Cannot verify pg#Pool text |
| 74 | `PG-008` | [test/bigint.test.ts:69](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/bigint.test.ts#L69) | Cannot verify pg#Pool text |
| 75 | `PG-008` | [test/bigint.test.ts:79](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/bigint.test.ts#L79) | Cannot verify pg#Pool text |
| 76 | `PG-008` | [test/db-push.test.ts:33](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/db-push.test.ts#L33) | Cannot verify pg#Pool text |
| 77 | `PG-008` | [test/db-push.test.ts:52](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/db-push.test.ts#L52) | Cannot verify pg#Pool text |
| 78 | `PG-008` | [test/integration.test.ts:54](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/integration.test.ts#L54) | Cannot verify pg#Pool text |
| 79 | `PG-008` | [test/integration.test.ts:58](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/integration.test.ts#L58) | Cannot verify pg#Pool text |
| 80 | `PG-008` | [test/integration.test.ts:62](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/integration.test.ts#L62) | Cannot verify pg#Pool text |
| 81 | `PG-008` | [test/json-operator-injection.test.ts:90](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L90) | Cannot verify pg#Pool text |
| 82 | `PG-008` | [test/json-operator-injection.test.ts:97](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L97) | Cannot verify pg#Pool text |
| 83 | `PG-008` | [test/json-operator-injection.test.ts:106](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L106) | Cannot verify pg#Pool text |
| 84 | `PG-008` | [test/json-operator-injection.test.ts:118](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L118) | Cannot verify pg#Pool text |
| 85 | `PG-008` | [test/json-operator-injection.test.ts:142](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L142) | Cannot verify pg#Pool text |
| 86 | `PG-008` | [test/pull-code-injection.test.ts:50](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/pull-code-injection.test.ts#L50) | Cannot verify pg#Pool text |
| 87 | `PG-008` | [test/pull-code-injection.test.ts:56](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/pull-code-injection.test.ts#L56) | Cannot verify pg#Pool text |
| 88 | `PG-008` | [test/take-skip-injection.test.ts:85](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L85) | Cannot verify pg#Pool text |
| 89 | `PG-008` | [test/take-skip-injection.test.ts:86](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L86) | Cannot verify pg#Pool text |
| 90 | `PG-008` | [test/take-skip-injection.test.ts:92](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L92) | Cannot verify pg#Pool text |
| 91 | `PG-008` | [test/take-skip-injection.test.ts:101](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L101) | Cannot verify pg#Pool text |
| 92 | `PG-008` | [test/where-cache-param-binding.test.ts:28](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L28) | Cannot verify pg#Pool text |
| 93 | `PG-008` | [test/where-cache-param-binding.test.ts:36](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L36) | Cannot verify pg#Pool text |
| 94 | `PG-008` | [test/where-cache-param-binding.test.ts:43](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L43) | Cannot verify pg#Pool text |
| 95 | `PG-008` | [test/where-cache-param-binding.test.ts:49](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L49) | Cannot verify pg#Pool text |
| 96 | `PG-008` | [test/where-cache-param-binding.test.ts:58](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L58) | Cannot verify pg#Pool text |
| 97 | `PG-010` | [test/bigint.test.ts:68](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/bigint.test.ts#L68) | Unresolved argument of pg#Pool |
| 98 | `PG-010` | [test/bigint.test.ts:69](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/bigint.test.ts#L69) | Unresolved argument of pg#Pool |
| 99 | `PG-010` | [test/bigint.test.ts:79](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/bigint.test.ts#L79) | Unresolved argument of pg#Pool |
| 100 | `PG-010` | [test/db-push.test.ts:33](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/db-push.test.ts#L33) | Unresolved argument of pg#Pool |
| 101 | `PG-010` | [test/db-push.test.ts:52](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/db-push.test.ts#L52) | Unresolved argument of pg#Pool |
| 102 | `PG-010` | [test/integration.test.ts:54](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/integration.test.ts#L54) | Unresolved argument of pg#Pool |
| 103 | `PG-010` | [test/integration.test.ts:58](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/integration.test.ts#L58) | Unresolved argument of pg#Pool |
| 104 | `PG-010` | [test/integration.test.ts:62](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/integration.test.ts#L62) | Unresolved argument of pg#Pool |
| 105 | `PG-010` | [test/json-operator-injection.test.ts:90](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L90) | Unresolved argument of pg#Pool |
| 106 | `PG-010` | [test/json-operator-injection.test.ts:97](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L97) | Unresolved argument of pg#Pool |
| 107 | `PG-010` | [test/json-operator-injection.test.ts:106](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L106) | Unresolved argument of pg#Pool |
| 108 | `PG-010` | [test/json-operator-injection.test.ts:118](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L118) | Unresolved argument of pg#Pool |
| 109 | `PG-010` | [test/json-operator-injection.test.ts:142](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L142) | Unresolved argument of pg#Pool |
| 110 | `PG-010` | [test/pull-code-injection.test.ts:50](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/pull-code-injection.test.ts#L50) | Unresolved argument of pg#Pool |
| 111 | `PG-010` | [test/pull-code-injection.test.ts:56](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/pull-code-injection.test.ts#L56) | Unresolved argument of pg#Pool |
| 112 | `PG-010` | [test/take-skip-injection.test.ts:85](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L85) | Unresolved argument of pg#Pool |
| 113 | `PG-010` | [test/take-skip-injection.test.ts:86](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L86) | Unresolved argument of pg#Pool |
| 114 | `PG-010` | [test/take-skip-injection.test.ts:92](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L92) | Unresolved argument of pg#Pool |
| 115 | `PG-010` | [test/take-skip-injection.test.ts:101](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L101) | Unresolved argument of pg#Pool |
| 116 | `PG-010` | [test/where-cache-param-binding.test.ts:28](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L28) | Unresolved argument of pg#Pool |
| 117 | `PG-010` | [test/where-cache-param-binding.test.ts:36](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L36) | Unresolved argument of pg#Pool |
| 118 | `PG-010` | [test/where-cache-param-binding.test.ts:43](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L43) | Unresolved argument of pg#Pool |
| 119 | `PG-010` | [test/where-cache-param-binding.test.ts:49](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L49) | Unresolved argument of pg#Pool |
| 120 | `PG-010` | [test/where-cache-param-binding.test.ts:58](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L58) | Unresolved argument of pg#Pool |
| 121 | `PG-019` | [test/bigint.test.ts:68](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/bigint.test.ts#L68) | Unresolved argument of pg#Pool |
| 122 | `PG-019` | [test/bigint.test.ts:69](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/bigint.test.ts#L69) | Unresolved argument of pg#Pool |
| 123 | `PG-019` | [test/bigint.test.ts:79](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/bigint.test.ts#L79) | Unresolved argument of pg#Pool |
| 124 | `PG-019` | [test/db-push.test.ts:33](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/db-push.test.ts#L33) | Unresolved argument of pg#Pool |
| 125 | `PG-019` | [test/db-push.test.ts:52](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/db-push.test.ts#L52) | Unresolved argument of pg#Pool |
| 126 | `PG-019` | [test/integration.test.ts:54](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/integration.test.ts#L54) | Unresolved argument of pg#Pool |
| 127 | `PG-019` | [test/integration.test.ts:58](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/integration.test.ts#L58) | Unresolved argument of pg#Pool |
| 128 | `PG-019` | [test/integration.test.ts:62](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/integration.test.ts#L62) | Unresolved argument of pg#Pool |
| 129 | `PG-019` | [test/json-operator-injection.test.ts:90](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L90) | Unresolved argument of pg#Pool |
| 130 | `PG-019` | [test/json-operator-injection.test.ts:97](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L97) | Unresolved argument of pg#Pool |
| 131 | `PG-019` | [test/json-operator-injection.test.ts:106](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L106) | Unresolved argument of pg#Pool |
| 132 | `PG-019` | [test/json-operator-injection.test.ts:118](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L118) | Unresolved argument of pg#Pool |
| 133 | `PG-019` | [test/json-operator-injection.test.ts:142](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/json-operator-injection.test.ts#L142) | Unresolved argument of pg#Pool |
| 134 | `PG-019` | [test/pull-code-injection.test.ts:50](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/pull-code-injection.test.ts#L50) | Unresolved argument of pg#Pool |
| 135 | `PG-019` | [test/pull-code-injection.test.ts:56](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/pull-code-injection.test.ts#L56) | Unresolved argument of pg#Pool |
| 136 | `PG-019` | [test/take-skip-injection.test.ts:85](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L85) | Unresolved argument of pg#Pool |
| 137 | `PG-019` | [test/take-skip-injection.test.ts:86](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L86) | Unresolved argument of pg#Pool |
| 138 | `PG-019` | [test/take-skip-injection.test.ts:92](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L92) | Unresolved argument of pg#Pool |
| 139 | `PG-019` | [test/take-skip-injection.test.ts:101](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/take-skip-injection.test.ts#L101) | Unresolved argument of pg#Pool |
| 140 | `PG-019` | [test/where-cache-param-binding.test.ts:28](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L28) | Unresolved argument of pg#Pool |
| 141 | `PG-019` | [test/where-cache-param-binding.test.ts:36](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L36) | Unresolved argument of pg#Pool |
| 142 | `PG-019` | [test/where-cache-param-binding.test.ts:43](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L43) | Unresolved argument of pg#Pool |
| 143 | `PG-019` | [test/where-cache-param-binding.test.ts:49](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L49) | Unresolved argument of pg#Pool |
| 144 | `PG-019` | [test/where-cache-param-binding.test.ts:58](https://github.com/xmreur/neoorm/blob/4d87c0e657c74b2c877ace64853ec0ec5bf4bc90/test/where-cache-param-binding.test.ts#L58) | Unresolved argument of pg#Pool |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.0 | 0 | 9 | 144 | 64 |
| `react` | 19.3.0 | 0 | 111 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 65 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 5 | 0 | 2 |
| `@tanstack/react-table` | 9.2.4 | 0 | 1 | 0 | 0 |
| `mysql2` | 3.24.4 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.0 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **129** | **144** | **131** |

<details>
<summary>Results by rule (31 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 24 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 24 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 24 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 24 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 0 | 24 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 24 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 4 | 0 | 8 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 24 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 24 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 4 | 0 | 8 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 29 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 11 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 69 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 9 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 49 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 3 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 3 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss`, `zod` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `elysia`, so their rules did not run.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@clack/prompts`, `@codemirror/commands`, `@codemirror/lang-json`, `@codemirror/lang-sql`, `@codemirror/state`, `@codemirror/theme-one-dark`, `@codemirror/view`, `@tailwindcss/vite`, `@tanstack/react-virtual`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@xyflow/react`, `codemirror`, `commander`, `lucide-react`, `mariadb`, `marked`, `shiki`, `tsx`, `typebox`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/xmreur/neoorm.git
cd neoorm
git checkout 4d87c0e657c74b2c877ace64853ec0ec5bf4bc90
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
