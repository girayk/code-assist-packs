# SaadAslam55/money-flow-fyp

The scan reported 4 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [SaadAslam55/money-flow-fyp](https://github.com/SaadAslam55/money-flow-fyp), "Complete business management platform for invoicing, inventory management, and accounting" |
| Commit | [`f6246dd`](https://github.com/SaadAslam55/money-flow-fyp/tree/f6246ddce66a30d5a78df6e76a858432aa014102) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 647 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,474 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 4 | Code Assist found that the code breaks the rule |
| Passed | 867 | The code follows the rule |
| Open | 289 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,314 | The rule does not concern this place or the installed version |
| **Total** | **2,474** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [SaadAslam55__money-flow-fyp.csv](SaadAslam55__money-flow-fyp.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 4 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 4 places</summary>

- [apps/api/src/common/interceptors/cache-control.interceptor.ts:8](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/apps/api/src/common/interceptors/cache-control.interceptor.ts#L8)
- [apps/api/src/common/interceptors/logging.interceptor.ts:3](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/apps/api/src/common/interceptors/logging.interceptor.ts#L3)
- [apps/api/src/common/interceptors/performance.interceptor.ts:8](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/apps/api/src/common/interceptors/performance.interceptor.ts#L8)
- [apps/api/src/common/interceptors/transform.interceptor.ts:3](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/apps/api/src/common/interceptors/transform.interceptor.ts#L3)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 185 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| No separate reason recorded | 104 | Usually a project-wide gap, listed below, keeps these checks open. |
| **Total** | **289** | |

The scan also recorded these project-wide gaps:

- Syntax error TS1005 ([tests/integration/invoice-creation.test.ts:108](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L108))
- Syntax error TS1005 ([tests/integration/invoice-creation.test.ts:49](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L49))
- Syntax error TS1005 ([tests/integration/invoice-creation.test.ts:92](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L92))
- Syntax error TS1005 ([tests/integration/auth-flow.test.ts:29](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L29))
- Syntax error TS1005 ([tests/integration/auth-flow.test.ts:38](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L38))
- Syntax error TS1005 ([tests/integration/auth-flow.test.ts:50](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L50))
- Syntax error TS1005 ([tests/integration/auth-flow.test.ts:71](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L71))
- Syntax error TS1005 ([tests/integration/auth-flow.test.ts:89](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L89))
- Syntax error TS1109 ([tests/integration/invoice-creation.test.ts:108](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L108))
- Syntax error TS1109 ([tests/integration/invoice-creation.test.ts:109](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L109))
- and 5 more

<details>
<summary>All 289 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MYSQL2-002` | [apps/api/src/database/tidb/tidb-direct.service.ts:56](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/apps/api/src/database/tidb/tidb-direct.service.ts#L56) | Cannot verify mysql2/promise#createPool ssl |
| 2 | `MYSQL2-002` | [scripts/manage-tidb-partitions.cjs:48](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/manage-tidb-partitions.cjs#L48) | Cannot verify mysql2/promise#default.createConnection ssl |
| 3 | `MYSQL2-002` | [scripts/test-tidb-connection.cjs:69](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/test-tidb-connection.cjs#L69) | Cannot verify mysql2/promise#default.createConnection ssl |
| 4 | `MYSQL2-002` | [scripts/test-tidb-performance.cjs:44](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/test-tidb-performance.cjs#L44) | Cannot verify mysql2/promise#default.createConnection ssl |
| 5 | `MYSQL2-002` | [scripts/validate-tidb-schema.cjs:58](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/validate-tidb-schema.cjs#L58) | Cannot verify mysql2/promise#default.createConnection ssl |
| 6 | `MYSQL2-003` | [apps/api/src/database/tidb/tidb-direct.service.ts:56](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/apps/api/src/database/tidb/tidb-direct.service.ts#L56) | Cannot verify mysql2/promise#createPool maxPreparedStatements |
| 7 | `MYSQL2-003` | [scripts/manage-tidb-partitions.cjs:48](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/manage-tidb-partitions.cjs#L48) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 8 | `MYSQL2-003` | [scripts/test-tidb-connection.cjs:69](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/test-tidb-connection.cjs#L69) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 9 | `MYSQL2-003` | [scripts/test-tidb-performance.cjs:44](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/test-tidb-performance.cjs#L44) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 10 | `MYSQL2-003` | [scripts/validate-tidb-schema.cjs:58](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/validate-tidb-schema.cjs#L58) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 11 | `SUPABASE-002` | [scripts/cutover/final-sync.ts:62](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/cutover/final-sync.ts#L62) | Unresolved argument of @supabase/supabase-js#createClient |
| 12 | `SUPABASE-002` | [scripts/cutover/validate-sync.ts:51](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/cutover/validate-sync.ts#L51) | Unresolved argument of @supabase/supabase-js#createClient |
| 13 | `SUPABASE-002` | [scripts/test-supabase-connection.ts:136](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/test-supabase-connection.ts#L136) | Unresolved argument of @supabase/supabase-js#createClient |
| 14 | `SUPABASE-002` | [scripts/test-supabase-connection.ts:168](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/test-supabase-connection.ts#L168) | Unresolved argument of @supabase/supabase-js#createClient |
| 15 | `SUPABASE-002` | [scripts/test-supabase-connection.ts:260](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/test-supabase-connection.ts#L260) | Unresolved argument of @supabase/supabase-js#createClient |
| 16 | `SUPABASE-002` | [scripts/test-supabase-connection.ts:316](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/test-supabase-connection.ts#L316) | Unresolved argument of @supabase/supabase-js#createClient |
| 17 | `SUPABASE-002` | [src/services/supabase/client-untyped.ts:12](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/services/supabase/client-untyped.ts#L12) | Unresolved argument of @supabase/supabase-js#createClient |
| 18 | `SUPABASE-002` | [src/services/supabase/client.ts:76](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/services/supabase/client.ts#L76) | Unresolved argument of @supabase/supabase-js#createClient |
| 19 | `SUPABASE-002` | [src/services/supabase/client.ts:137](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/services/supabase/client.ts#L137) | Unresolved argument of @supabase/supabase-js#createClient |
| 20 | `SUPABASE-002` | [workers/moneyflow-edge/src/middleware/auth.ts:111](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/workers/moneyflow-edge/src/middleware/auth.ts#L111) | Unresolved argument of @supabase/supabase-js#createClient |
| 21 | `SUPABASE-002` | [workers/moneyflow-edge/src/routes/auth.ts:26](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/workers/moneyflow-edge/src/routes/auth.ts#L26) | Unresolved argument of @supabase/supabase-js#createClient |
| 22 | `SUPABASE-002` | [workers/moneyflow-edge/src/routes/auth.ts:61](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/workers/moneyflow-edge/src/routes/auth.ts#L61) | Unresolved argument of @supabase/supabase-js#createClient |
| 23 | `SUPABASE-002` | [workers/moneyflow-edge/src/routes/auth.ts:111](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/workers/moneyflow-edge/src/routes/auth.ts#L111) | Unresolved argument of @supabase/supabase-js#createClient |
| 24 | `SUPABASE-003` | [scripts/cutover/final-sync.ts:62](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/cutover/final-sync.ts#L62) | Unresolved argument of @supabase/supabase-js#createClient |
| 25 | `SUPABASE-003` | [scripts/cutover/validate-sync.ts:51](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/cutover/validate-sync.ts#L51) | Unresolved argument of @supabase/supabase-js#createClient |
| 26 | `SUPABASE-003` | [scripts/test-supabase-connection.ts:136](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/test-supabase-connection.ts#L136) | Unresolved argument of @supabase/supabase-js#createClient |
| 27 | `SUPABASE-003` | [scripts/test-supabase-connection.ts:168](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/test-supabase-connection.ts#L168) | Unresolved argument of @supabase/supabase-js#createClient |
| 28 | `SUPABASE-003` | [scripts/test-supabase-connection.ts:260](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/test-supabase-connection.ts#L260) | Unresolved argument of @supabase/supabase-js#createClient |
| 29 | `SUPABASE-003` | [scripts/test-supabase-connection.ts:316](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/scripts/test-supabase-connection.ts#L316) | Unresolved argument of @supabase/supabase-js#createClient |
| 30 | `SUPABASE-003` | [src/services/supabase/client-untyped.ts:12](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/services/supabase/client-untyped.ts#L12) | Unresolved argument of @supabase/supabase-js#createClient |
| 31 | `SUPABASE-003` | [src/services/supabase/client.ts:76](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/services/supabase/client.ts#L76) | Unresolved argument of @supabase/supabase-js#createClient |
| 32 | `SUPABASE-003` | [src/services/supabase/client.ts:137](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/services/supabase/client.ts#L137) | Unresolved argument of @supabase/supabase-js#createClient |
| 33 | `SUPABASE-003` | [workers/moneyflow-edge/src/middleware/auth.ts:111](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/workers/moneyflow-edge/src/middleware/auth.ts#L111) | Unresolved argument of @supabase/supabase-js#createClient |
| 34 | `SUPABASE-003` | [workers/moneyflow-edge/src/routes/auth.ts:26](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/workers/moneyflow-edge/src/routes/auth.ts#L26) | Unresolved argument of @supabase/supabase-js#createClient |
| 35 | `SUPABASE-003` | [workers/moneyflow-edge/src/routes/auth.ts:61](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/workers/moneyflow-edge/src/routes/auth.ts#L61) | Unresolved argument of @supabase/supabase-js#createClient |
| 36 | `SUPABASE-003` | [workers/moneyflow-edge/src/routes/auth.ts:111](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/workers/moneyflow-edge/src/routes/auth.ts#L111) | Unresolved argument of @supabase/supabase-js#createClient |
| 37 | `TLR-009` | [tests/integration/auth-flow.test.ts:43](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L43) | - |
| 38 | `TLR-009` | [tests/integration/auth-flow.test.ts:58](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L58) | - |
| 39 | `TLR-009` | [tests/integration/auth-flow.test.ts:82](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L82) | - |
| 40 | `TLR-009` | [tests/integration/auth-flow.test.ts:100](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L100) | - |
| 41 | `TLR-009` | [tests/integration/invoice-creation.test.ts:80](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L80) | - |
| 42 | `TLR-009` | [tests/integration/invoice-creation.test.ts:98](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L98) | - |
| 43 | `TLR-009` | [tests/integration/invoice-creation.test.ts:123](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L123) | - |
| 44 | `TLUE-010` | [tests/integration/auth-flow.test.ts:41](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L41) | - |
| 45 | `TLUE-010` | [tests/integration/auth-flow.test.ts:53](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L53) | - |
| 46 | `TLUE-010` | [tests/integration/auth-flow.test.ts:56](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L56) | - |
| 47 | `TLUE-010` | [tests/integration/auth-flow.test.ts:76](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L76) | - |
| 48 | `TLUE-010` | [tests/integration/auth-flow.test.ts:77](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L77) | - |
| 49 | `TLUE-010` | [tests/integration/auth-flow.test.ts:80](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L80) | - |
| 50 | `TLUE-010` | [tests/integration/auth-flow.test.ts:94](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L94) | - |
| 51 | `TLUE-010` | [tests/integration/auth-flow.test.ts:95](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L95) | - |
| 52 | `TLUE-010` | [tests/integration/auth-flow.test.ts:98](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L98) | - |
| 53 | `TLUE-010` | [tests/integration/invoice-creation.test.ts:54](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L54) | - |
| 54 | `TLUE-010` | [tests/integration/invoice-creation.test.ts:55](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L55) | - |
| 55 | `TLUE-010` | [tests/integration/invoice-creation.test.ts:60](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L60) | - |
| 56 | `TLUE-010` | [tests/integration/invoice-creation.test.ts:61](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L61) | - |
| 57 | `TLUE-010` | [tests/integration/invoice-creation.test.ts:65](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L65) | - |
| 58 | `TLUE-010` | [tests/integration/invoice-creation.test.ts:69](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L69) | - |
| 59 | `TLUE-010` | [tests/integration/invoice-creation.test.ts:70](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L70) | - |
| 60 | `TLUE-010` | [tests/integration/invoice-creation.test.ts:73](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L73) | - |
| 61 | `TLUE-010` | [tests/integration/invoice-creation.test.ts:77](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L77) | - |
| 62 | `TLUE-010` | [tests/integration/invoice-creation.test.ts:96](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L96) | - |
| 63 | `TLUE-010` | [tests/integration/invoice-creation.test.ts:113](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L113) | - |
| 64 | `TLUE-010` | [tests/integration/invoice-creation.test.ts:119](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L119) | - |
| 65 | `TLUE-010` | [tests/integration/invoice-creation.test.ts:120](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L120) | - |
| 66 | `TLUE-011` | [tests/integration/auth-flow.test.ts:41](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L41) | - |
| 67 | `TLUE-011` | [tests/integration/auth-flow.test.ts:56](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L56) | - |
| 68 | `TLUE-011` | [tests/integration/auth-flow.test.ts:80](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L80) | - |
| 69 | `TLUE-011` | [tests/integration/auth-flow.test.ts:98](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L98) | - |
| 70 | `TLUE-011` | [tests/integration/invoice-creation.test.ts:54](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L54) | - |
| 71 | `TLUE-011` | [tests/integration/invoice-creation.test.ts:55](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L55) | - |
| 72 | `TLUE-011` | [tests/integration/invoice-creation.test.ts:65](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L65) | - |
| 73 | `TLUE-011` | [tests/integration/invoice-creation.test.ts:69](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L69) | - |
| 74 | `TLUE-011` | [tests/integration/invoice-creation.test.ts:70](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L70) | - |
| 75 | `TLUE-011` | [tests/integration/invoice-creation.test.ts:77](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L77) | - |
| 76 | `TLUE-011` | [tests/integration/invoice-creation.test.ts:96](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L96) | - |
| 77 | `TLUE-011` | [tests/integration/invoice-creation.test.ts:113](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L113) | - |
| 78 | `TLUE-012` | [tests/integration/auth-flow.test.ts:53](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L53) | - |
| 79 | `TLUE-012` | [tests/integration/auth-flow.test.ts:76](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L76) | - |
| 80 | `TLUE-012` | [tests/integration/auth-flow.test.ts:77](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L77) | - |
| 81 | `TLUE-012` | [tests/integration/auth-flow.test.ts:94](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L94) | - |
| 82 | `TLUE-012` | [tests/integration/auth-flow.test.ts:95](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L95) | - |
| 83 | `TLUE-012` | [tests/integration/invoice-creation.test.ts:60](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L60) | - |
| 84 | `TLUE-012` | [tests/integration/invoice-creation.test.ts:61](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L61) | - |
| 85 | `TLUE-012` | [tests/integration/invoice-creation.test.ts:73](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L73) | - |
| 86 | `TLUE-012` | [tests/integration/invoice-creation.test.ts:119](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L119) | - |
| 87 | `TLUE-012` | [tests/integration/invoice-creation.test.ts:120](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L120) | - |
| 88 | `TLUE-023` | [tests/integration/auth-flow.test.ts:53](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L53) | - |
| 89 | `TLUE-023` | [tests/integration/auth-flow.test.ts:76](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L76) | - |
| 90 | `TLUE-023` | [tests/integration/auth-flow.test.ts:77](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L77) | - |
| 91 | `TLUE-023` | [tests/integration/auth-flow.test.ts:94](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L94) | - |
| 92 | `TLUE-023` | [tests/integration/auth-flow.test.ts:95](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L95) | - |
| 93 | `TLUE-023` | [tests/integration/invoice-creation.test.ts:60](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L60) | - |
| 94 | `TLUE-023` | [tests/integration/invoice-creation.test.ts:61](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L61) | - |
| 95 | `TLUE-023` | [tests/integration/invoice-creation.test.ts:73](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L73) | - |
| 96 | `TLUE-023` | [tests/integration/invoice-creation.test.ts:119](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L119) | - |
| 97 | `TLUE-023` | [tests/integration/invoice-creation.test.ts:120](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L120) | - |
| 98 | `TLUE-027` | [tests/integration/auth-flow.test.ts:37](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L37) | - |
| 99 | `TLUE-027` | [tests/integration/auth-flow.test.ts:49](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L49) | - |
| 100 | `TLUE-027` | [tests/integration/auth-flow.test.ts:64](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L64) | - |
| 101 | `TLUE-027` | [tests/integration/auth-flow.test.ts:88](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L88) | - |
| 102 | `TLUE-027` | [tests/integration/invoice-creation.test.ts:47](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L47) | - |
| 103 | `TLUE-027` | [tests/integration/invoice-creation.test.ts:90](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L90) | - |
| 104 | `TLUE-027` | [tests/integration/invoice-creation.test.ts:106](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L106) | - |
| 105 | `TLUE-028` | [tests/integration/auth-flow.test.ts:37](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L37) | - |
| 106 | `TLUE-028` | [tests/integration/auth-flow.test.ts:49](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L49) | - |
| 107 | `TLUE-028` | [tests/integration/auth-flow.test.ts:64](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L64) | - |
| 108 | `TLUE-028` | [tests/integration/auth-flow.test.ts:88](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L88) | - |
| 109 | `TLUE-028` | [tests/integration/invoice-creation.test.ts:47](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L47) | - |
| 110 | `TLUE-028` | [tests/integration/invoice-creation.test.ts:90](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L90) | - |
| 111 | `TLUE-028` | [tests/integration/invoice-creation.test.ts:106](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L106) | - |
| 112 | `TLUE-029` | [tests/integration/auth-flow.test.ts:53](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L53) | - |
| 113 | `TLUE-029` | [tests/integration/auth-flow.test.ts:76](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L76) | - |
| 114 | `TLUE-029` | [tests/integration/auth-flow.test.ts:77](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L77) | - |
| 115 | `TLUE-029` | [tests/integration/auth-flow.test.ts:94](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L94) | - |
| 116 | `TLUE-029` | [tests/integration/auth-flow.test.ts:95](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L95) | - |
| 117 | `TLUE-029` | [tests/integration/invoice-creation.test.ts:60](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L60) | - |
| 118 | `TLUE-029` | [tests/integration/invoice-creation.test.ts:61](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L61) | - |
| 119 | `TLUE-029` | [tests/integration/invoice-creation.test.ts:73](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L73) | - |
| 120 | `TLUE-029` | [tests/integration/invoice-creation.test.ts:119](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L119) | - |
| 121 | `TLUE-029` | [tests/integration/invoice-creation.test.ts:120](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L120) | - |
| 122 | `TLUE-030` | [tests/integration/auth-flow.test.ts:41](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L41) | - |
| 123 | `TLUE-030` | [tests/integration/auth-flow.test.ts:56](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L56) | - |
| 124 | `TLUE-030` | [tests/integration/auth-flow.test.ts:80](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L80) | - |
| 125 | `TLUE-030` | [tests/integration/auth-flow.test.ts:98](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L98) | - |
| 126 | `TLUE-030` | [tests/integration/invoice-creation.test.ts:54](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L54) | - |
| 127 | `TLUE-030` | [tests/integration/invoice-creation.test.ts:55](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L55) | - |
| 128 | `TLUE-030` | [tests/integration/invoice-creation.test.ts:65](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L65) | - |
| 129 | `TLUE-030` | [tests/integration/invoice-creation.test.ts:69](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L69) | - |
| 130 | `TLUE-030` | [tests/integration/invoice-creation.test.ts:70](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L70) | - |
| 131 | `TLUE-030` | [tests/integration/invoice-creation.test.ts:77](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L77) | - |
| 132 | `TLUE-030` | [tests/integration/invoice-creation.test.ts:96](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L96) | - |
| 133 | `TLUE-030` | [tests/integration/invoice-creation.test.ts:113](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L113) | - |
| 134 | `TQ-QUERY-002` | [tests/setup/testUtils.tsx:59](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/setup/testUtils.tsx#L59) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 135 | `TQ-QUERY-006` | [src/hooks/api/use-customers.ts:33](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-customers.ts#L33) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 136 | `TQ-QUERY-006` | [src/hooks/api/use-customers.ts:54](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-customers.ts#L54) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 137 | `TQ-QUERY-006` | [src/hooks/api/use-customers.ts:68](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-customers.ts#L68) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 138 | `TQ-QUERY-006` | [src/hooks/api/use-customers.ts:86](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-customers.ts#L86) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 139 | `TQ-QUERY-006` | [src/hooks/api/use-invoices.ts:57](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-invoices.ts#L57) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 140 | `TQ-QUERY-006` | [src/hooks/api/use-invoices.ts:82](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-invoices.ts#L82) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 141 | `TQ-QUERY-006` | [src/hooks/api/use-invoices.ts:96](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-invoices.ts#L96) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 142 | `TQ-QUERY-006` | [src/hooks/api/use-invoices.ts:110](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-invoices.ts#L110) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 143 | `TQ-QUERY-006` | [src/hooks/api/use-invoices.ts:124](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-invoices.ts#L124) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 144 | `TQ-QUERY-006` | [src/hooks/api/use-products.ts:35](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-products.ts#L35) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 145 | `TQ-QUERY-006` | [src/hooks/api/use-products.ts:58](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-products.ts#L58) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 146 | `TQ-QUERY-006` | [src/hooks/api/use-products.ts:72](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-products.ts#L72) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 147 | `TQ-QUERY-006` | [src/hooks/api/use-products.ts:86](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-products.ts#L86) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 148 | `TQ-QUERY-006` | [src/hooks/api/use-products.ts:100](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-products.ts#L100) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 149 | `TQ-QUERY-006` | [src/hooks/useApiQuery.ts:55](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useApiQuery.ts#L55) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 150 | `TQ-QUERY-006` | [src/hooks/useDashboard.ts:40](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L40) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 151 | `TQ-QUERY-006` | [src/hooks/useDashboard.ts:49](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L49) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 152 | `TQ-QUERY-006` | [src/hooks/useDashboard.ts:57](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L57) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 153 | `TQ-QUERY-006` | [src/hooks/useDashboard.ts:65](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L65) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 154 | `TQ-QUERY-006` | [src/hooks/useDashboard.ts:76](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L76) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 155 | `TQ-QUERY-006` | [src/hooks/useDashboard.ts:84](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L84) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 156 | `TQ-QUERY-006` | [src/hooks/useDashboard.ts:95](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L95) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 157 | `TQ-QUERY-006` | [src/hooks/useFetch.ts:38](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useFetch.ts#L38) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 158 | `TQ-QUERY-012` | [src/components/common/OrganizationSwitcher.tsx:31](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/components/common/OrganizationSwitcher.tsx#L31) | Cannot verify @tanstack/react-query#useQuery enabled |
| 159 | `TQ-QUERY-012` | [src/components/customers/CustomerStats.tsx:14](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/components/customers/CustomerStats.tsx#L14) | Cannot verify @tanstack/react-query#useQuery enabled |
| 160 | `TQ-QUERY-012` | [src/components/subscription/UsageLimits.tsx:29](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/components/subscription/UsageLimits.tsx#L29) | Cannot verify @tanstack/react-query#useQuery enabled |
| 161 | `TQ-QUERY-012` | [src/hooks/api/use-customers.ts:54](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-customers.ts#L54) | Cannot verify @tanstack/react-query#useQuery enabled |
| 162 | `TQ-QUERY-012` | [src/hooks/api/use-customers.ts:68](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-customers.ts#L68) | Cannot verify @tanstack/react-query#useQuery enabled |
| 163 | `TQ-QUERY-012` | [src/hooks/api/use-invoices.ts:82](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-invoices.ts#L82) | Cannot verify @tanstack/react-query#useQuery enabled |
| 164 | `TQ-QUERY-012` | [src/hooks/api/use-invoices.ts:124](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-invoices.ts#L124) | Cannot verify @tanstack/react-query#useQuery enabled |
| 165 | `TQ-QUERY-012` | [src/hooks/api/use-products.ts:58](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-products.ts#L58) | Cannot verify @tanstack/react-query#useQuery enabled |
| 166 | `TQ-QUERY-012` | [src/hooks/api/use-products.ts:100](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/api/use-products.ts#L100) | Cannot verify @tanstack/react-query#useQuery enabled |
| 167 | `TQ-QUERY-012` | [src/hooks/useAI.ts:31](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useAI.ts#L31) | Cannot verify @tanstack/react-query#useQuery enabled |
| 168 | `TQ-QUERY-012` | [src/hooks/useAI.ts:54](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useAI.ts#L54) | Cannot verify @tanstack/react-query#useQuery enabled |
| 169 | `TQ-QUERY-012` | [src/hooks/useAI.ts:74](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useAI.ts#L74) | Cannot verify @tanstack/react-query#useQuery enabled |
| 170 | `TQ-QUERY-012` | [src/hooks/useAI.ts:96](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useAI.ts#L96) | Cannot verify @tanstack/react-query#useQuery enabled |
| 171 | `TQ-QUERY-012` | [src/hooks/useAI.ts:219](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useAI.ts#L219) | Cannot verify @tanstack/react-query#useQuery enabled |
| 172 | `TQ-QUERY-012` | [src/hooks/useAI.ts:347](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useAI.ts#L347) | Cannot verify @tanstack/react-query#useQuery enabled |
| 173 | `TQ-QUERY-012` | [src/hooks/useAI.ts:375](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useAI.ts#L375) | Cannot verify @tanstack/react-query#useQuery enabled |
| 174 | `TQ-QUERY-012` | [src/hooks/useAdmin.ts:20](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useAdmin.ts#L20) | Cannot verify @tanstack/react-query#useQuery enabled |
| 175 | `TQ-QUERY-012` | [src/hooks/useAdmin.ts:74](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useAdmin.ts#L74) | Cannot verify @tanstack/react-query#useQuery enabled |
| 176 | `TQ-QUERY-012` | [src/hooks/useAdmin.ts:98](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useAdmin.ts#L98) | Cannot verify @tanstack/react-query#useQuery enabled |
| 177 | `TQ-QUERY-012` | [src/hooks/useAdmin.ts:122](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useAdmin.ts#L122) | Cannot verify @tanstack/react-query#useQuery enabled |
| 178 | `TQ-QUERY-012` | [src/hooks/useApiQuery.ts:55](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useApiQuery.ts#L55) | Cannot verify @tanstack/react-query#useQuery enabled |
| 179 | `TQ-QUERY-012` | [src/hooks/useAuditLogs.ts:21](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useAuditLogs.ts#L21) | Cannot verify @tanstack/react-query#useQuery enabled |
| 180 | `TQ-QUERY-012` | [src/hooks/useBankAccounts.ts:15](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useBankAccounts.ts#L15) | Cannot verify @tanstack/react-query#useQuery enabled |
| 181 | `TQ-QUERY-012` | [src/hooks/useBankAccounts.ts:106](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useBankAccounts.ts#L106) | Cannot verify @tanstack/react-query#useQuery enabled |
| 182 | `TQ-QUERY-012` | [src/hooks/useBankAccounts.ts:127](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useBankAccounts.ts#L127) | Cannot verify @tanstack/react-query#useQuery enabled |
| 183 | `TQ-QUERY-012` | [src/hooks/useBankAccounts.ts:191](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useBankAccounts.ts#L191) | Cannot verify @tanstack/react-query#useQuery enabled |
| 184 | `TQ-QUERY-012` | [src/hooks/useBankAccounts.ts:212](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useBankAccounts.ts#L212) | Cannot verify @tanstack/react-query#useQuery enabled |
| 185 | `TQ-QUERY-012` | [src/hooks/useBillingHistory.ts:14](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useBillingHistory.ts#L14) | Cannot verify @tanstack/react-query#useQuery enabled |
| 186 | `TQ-QUERY-012` | [src/hooks/useBillingHistory.ts:48](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useBillingHistory.ts#L48) | Cannot verify @tanstack/react-query#useQuery enabled |
| 187 | `TQ-QUERY-012` | [src/hooks/useCustomers.ts:13](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useCustomers.ts#L13) | Cannot verify @tanstack/react-query#useQuery enabled |
| 188 | `TQ-QUERY-012` | [src/hooks/useCustomers.ts:113](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useCustomers.ts#L113) | Cannot verify @tanstack/react-query#useQuery enabled |
| 189 | `TQ-QUERY-012` | [src/hooks/useDashboard.ts:40](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L40) | Cannot verify @tanstack/react-query#useQuery enabled |
| 190 | `TQ-QUERY-012` | [src/hooks/useDashboard.ts:49](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L49) | Cannot verify @tanstack/react-query#useQuery enabled |
| 191 | `TQ-QUERY-012` | [src/hooks/useDashboard.ts:57](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L57) | Cannot verify @tanstack/react-query#useQuery enabled |
| 192 | `TQ-QUERY-012` | [src/hooks/useDashboard.ts:65](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L65) | Cannot verify @tanstack/react-query#useQuery enabled |
| 193 | `TQ-QUERY-012` | [src/hooks/useDashboard.ts:76](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L76) | Cannot verify @tanstack/react-query#useQuery enabled |
| 194 | `TQ-QUERY-012` | [src/hooks/useDashboard.ts:84](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L84) | Cannot verify @tanstack/react-query#useQuery enabled |
| 195 | `TQ-QUERY-012` | [src/hooks/useDashboard.ts:95](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L95) | Cannot verify @tanstack/react-query#useQuery enabled |
| 196 | `TQ-QUERY-012` | [src/hooks/useExpenseCategories.ts:15](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useExpenseCategories.ts#L15) | Cannot verify @tanstack/react-query#useQuery enabled |
| 197 | `TQ-QUERY-012` | [src/hooks/useExpenseCategories.ts:107](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useExpenseCategories.ts#L107) | Cannot verify @tanstack/react-query#useQuery enabled |
| 198 | `TQ-QUERY-012` | [src/hooks/useExpenseCategories.ts:139](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useExpenseCategories.ts#L139) | Cannot verify @tanstack/react-query#useQuery enabled |
| 199 | `TQ-QUERY-012` | [src/hooks/useExpenseCategories.ts:158](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useExpenseCategories.ts#L158) | Cannot verify @tanstack/react-query#useQuery enabled |
| 200 | `TQ-QUERY-012` | [src/hooks/useExpenseCategories.ts:178](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useExpenseCategories.ts#L178) | Cannot verify @tanstack/react-query#useQuery enabled |
| 201 | `TQ-QUERY-012` | [src/hooks/useFetch.ts:38](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useFetch.ts#L38) | Cannot verify @tanstack/react-query#useQuery enabled |
| 202 | `TQ-QUERY-012` | [src/hooks/useInvoices.ts:15](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useInvoices.ts#L15) | Cannot verify @tanstack/react-query#useQuery enabled |
| 203 | `TQ-QUERY-012` | [src/hooks/useInvoices.ts:187](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useInvoices.ts#L187) | Cannot verify @tanstack/react-query#useQuery enabled |
| 204 | `TQ-QUERY-012` | [src/hooks/useOrganization.ts:17](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useOrganization.ts#L17) | Cannot verify @tanstack/react-query#useQuery enabled |
| 205 | `TQ-QUERY-012` | [src/hooks/useOrganization.ts:63](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useOrganization.ts#L63) | Cannot verify @tanstack/react-query#useQuery enabled |
| 206 | `TQ-QUERY-012` | [src/hooks/useProducts.ts:13](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useProducts.ts#L13) | Cannot verify @tanstack/react-query#useQuery enabled |
| 207 | `TQ-QUERY-012` | [src/hooks/useProducts.ts:133](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useProducts.ts#L133) | Cannot verify @tanstack/react-query#useQuery enabled |
| 208 | `TQ-QUERY-012` | [src/hooks/useProducts.ts:150](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useProducts.ts#L150) | Cannot verify @tanstack/react-query#useQuery enabled |
| 209 | `TQ-QUERY-012` | [src/hooks/useProducts.ts:168](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useProducts.ts#L168) | Cannot verify @tanstack/react-query#useQuery enabled |
| 210 | `TQ-QUERY-012` | [src/hooks/useReports.ts:13](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useReports.ts#L13) | Cannot verify @tanstack/react-query#useQuery enabled |
| 211 | `TQ-QUERY-012` | [src/hooks/useReports.ts:27](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useReports.ts#L27) | Cannot verify @tanstack/react-query#useQuery enabled |
| 212 | `TQ-QUERY-012` | [src/hooks/useReports.ts:41](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useReports.ts#L41) | Cannot verify @tanstack/react-query#useQuery enabled |
| 213 | `TQ-QUERY-012` | [src/hooks/useReports.ts:55](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useReports.ts#L55) | Cannot verify @tanstack/react-query#useQuery enabled |
| 214 | `TQ-QUERY-012` | [src/hooks/useReports.ts:69](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useReports.ts#L69) | Cannot verify @tanstack/react-query#useQuery enabled |
| 215 | `TQ-QUERY-012` | [src/hooks/useReports.ts:83](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useReports.ts#L83) | Cannot verify @tanstack/react-query#useQuery enabled |
| 216 | `TQ-QUERY-012` | [src/hooks/useReports.ts:97](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useReports.ts#L97) | Cannot verify @tanstack/react-query#useQuery enabled |
| 217 | `TQ-QUERY-012` | [src/hooks/useReports.ts:111](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useReports.ts#L111) | Cannot verify @tanstack/react-query#useQuery enabled |
| 218 | `TQ-QUERY-012` | [src/hooks/useSettings.ts:24](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useSettings.ts#L24) | Cannot verify @tanstack/react-query#useQuery enabled |
| 219 | `TQ-QUERY-012` | [src/hooks/useSettings.ts:67](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useSettings.ts#L67) | Cannot verify @tanstack/react-query#useQuery enabled |
| 220 | `TQ-QUERY-012` | [src/hooks/useSettings.ts:110](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useSettings.ts#L110) | Cannot verify @tanstack/react-query#useQuery enabled |
| 221 | `TQ-QUERY-012` | [src/hooks/useSettings.ts:153](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useSettings.ts#L153) | Cannot verify @tanstack/react-query#useQuery enabled |
| 222 | `TQ-QUERY-012` | [src/hooks/useSettings.ts:226](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useSettings.ts#L226) | Cannot verify @tanstack/react-query#useQuery enabled |
| 223 | `TQ-QUERY-012` | [src/hooks/useSettings.ts:298](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useSettings.ts#L298) | Cannot verify @tanstack/react-query#useQuery enabled |
| 224 | `TQ-QUERY-012` | [src/hooks/useSubscription.ts:18](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useSubscription.ts#L18) | Cannot verify @tanstack/react-query#useQuery enabled |
| 225 | `TQ-QUERY-012` | [src/hooks/useSubscription.ts:143](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useSubscription.ts#L143) | Cannot verify @tanstack/react-query#useQuery enabled |
| 226 | `TQ-QUERY-012` | [src/hooks/useTransactions.ts:16](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useTransactions.ts#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 227 | `TQ-QUERY-012` | [src/hooks/useTransactions.ts:114](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useTransactions.ts#L114) | Cannot verify @tanstack/react-query#useQuery enabled |
| 228 | `TQ-QUERY-012` | [src/hooks/useTransactions.ts:138](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useTransactions.ts#L138) | Cannot verify @tanstack/react-query#useQuery enabled |
| 229 | `TQ-QUERY-012` | [src/hooks/useTransactions.ts:162](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useTransactions.ts#L162) | Cannot verify @tanstack/react-query#useQuery enabled |
| 230 | `TQ-QUERY-012` | [src/hooks/useTransactions.ts:186](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useTransactions.ts#L186) | Cannot verify @tanstack/react-query#useQuery enabled |
| 231 | `TQ-QUERY-012` | [src/hooks/useUsageLimits.ts:127](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useUsageLimits.ts#L127) | Cannot verify @tanstack/react-query#useQuery enabled |
| 232 | `TQ-QUERY-012` | [src/hooks/useUser.ts:16](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useUser.ts#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 233 | `TQ-QUERY-012` | [src/hooks/useUser.ts:68](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useUser.ts#L68) | Cannot verify @tanstack/react-query#useQuery enabled |
| 234 | `TQ-QUERY-012` | [src/hooks/useUser.ts:155](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useUser.ts#L155) | Cannot verify @tanstack/react-query#useQuery enabled |
| 235 | `TQ-QUERY-012` | [src/hooks/useUser.ts:180](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useUser.ts#L180) | Cannot verify @tanstack/react-query#useQuery enabled |
| 236 | `TQ-QUERY-013` | [tests/setup/testUtils.tsx:43](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/setup/testUtils.tsx#L43) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 237 | `TQ-QUERY-014` | [src/hooks/useApiQuery.ts:55](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useApiQuery.ts#L55) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 238 | `TQ-QUERY-014` | [src/hooks/useDashboard.ts:40](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L40) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 239 | `TQ-QUERY-014` | [src/hooks/useDashboard.ts:49](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L49) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 240 | `TQ-QUERY-014` | [src/hooks/useDashboard.ts:57](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L57) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 241 | `TQ-QUERY-014` | [src/hooks/useDashboard.ts:65](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L65) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 242 | `TQ-QUERY-014` | [src/hooks/useDashboard.ts:76](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L76) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 243 | `TQ-QUERY-014` | [src/hooks/useDashboard.ts:84](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L84) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 244 | `TQ-QUERY-014` | [src/hooks/useDashboard.ts:95](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L95) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 245 | `TQ-QUERY-014` | [src/hooks/useFetch.ts:38](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useFetch.ts#L38) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 246 | `TQ-QUERY-015` | [src/hooks/useApiQuery.ts:55](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useApiQuery.ts#L55) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 247 | `TQ-QUERY-015` | [src/hooks/useApiQuery.ts:115](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useApiQuery.ts#L115) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 248 | `TQ-QUERY-015` | [src/hooks/useDashboard.ts:40](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L40) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 249 | `TQ-QUERY-015` | [src/hooks/useDashboard.ts:49](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L49) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 250 | `TQ-QUERY-015` | [src/hooks/useDashboard.ts:57](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L57) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 251 | `TQ-QUERY-015` | [src/hooks/useDashboard.ts:65](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L65) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 252 | `TQ-QUERY-015` | [src/hooks/useDashboard.ts:76](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L76) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 253 | `TQ-QUERY-015` | [src/hooks/useDashboard.ts:84](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L84) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 254 | `TQ-QUERY-015` | [src/hooks/useDashboard.ts:95](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L95) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 255 | `TQ-QUERY-015` | [src/hooks/useFetch.ts:38](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useFetch.ts#L38) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 256 | `TQ-QUERY-016` | [src/hooks/useApiQuery.ts:55](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useApiQuery.ts#L55) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 257 | `TQ-QUERY-016` | [src/hooks/useDashboard.ts:40](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L40) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 258 | `TQ-QUERY-016` | [src/hooks/useDashboard.ts:49](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L49) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 259 | `TQ-QUERY-016` | [src/hooks/useDashboard.ts:57](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L57) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 260 | `TQ-QUERY-016` | [src/hooks/useDashboard.ts:65](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L65) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 261 | `TQ-QUERY-016` | [src/hooks/useDashboard.ts:76](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L76) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 262 | `TQ-QUERY-016` | [src/hooks/useDashboard.ts:84](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L84) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 263 | `TQ-QUERY-016` | [src/hooks/useDashboard.ts:95](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L95) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 264 | `TQ-QUERY-016` | [src/hooks/useFetch.ts:38](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useFetch.ts#L38) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 265 | `TQ-QUERY-017` | [src/hooks/useApiQuery.ts:55](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useApiQuery.ts#L55) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 266 | `TQ-QUERY-017` | [src/hooks/useDashboard.ts:40](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L40) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 267 | `TQ-QUERY-017` | [src/hooks/useDashboard.ts:49](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L49) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 268 | `TQ-QUERY-017` | [src/hooks/useDashboard.ts:57](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L57) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 269 | `TQ-QUERY-017` | [src/hooks/useDashboard.ts:65](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L65) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 270 | `TQ-QUERY-017` | [src/hooks/useDashboard.ts:76](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L76) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 271 | `TQ-QUERY-017` | [src/hooks/useDashboard.ts:84](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L84) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 272 | `TQ-QUERY-017` | [src/hooks/useDashboard.ts:95](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L95) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 273 | `TQ-QUERY-017` | [src/hooks/useFetch.ts:38](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useFetch.ts#L38) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 274 | `TQ-QUERY-019` | [src/hooks/useApiQuery.ts:55](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useApiQuery.ts#L55) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 275 | `TQ-QUERY-019` | [src/hooks/useDashboard.ts:40](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L40) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 276 | `TQ-QUERY-019` | [src/hooks/useDashboard.ts:49](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L49) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 277 | `TQ-QUERY-019` | [src/hooks/useDashboard.ts:57](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L57) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 278 | `TQ-QUERY-019` | [src/hooks/useDashboard.ts:65](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L65) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 279 | `TQ-QUERY-019` | [src/hooks/useDashboard.ts:76](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L76) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 280 | `TQ-QUERY-019` | [src/hooks/useDashboard.ts:84](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L84) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 281 | `TQ-QUERY-019` | [src/hooks/useDashboard.ts:95](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useDashboard.ts#L95) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 282 | `TQ-QUERY-019` | [src/hooks/useFetch.ts:38](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/src/hooks/useFetch.ts#L38) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 283 | `VITEST-002` | [tests/integration/auth-flow.test.ts:24](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L24) | - |
| 284 | `VITEST-002` | [tests/integration/invoice-creation.test.ts:42](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L42) | - |
| 285 | `VITEST-004` | [tests/integration/auth-flow.test.ts:15](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L15) | - |
| 286 | `VITEST-004` | [tests/integration/auth-flow.test.ts:67](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/auth-flow.test.ts#L67) | - |
| 287 | `VITEST-004` | [tests/integration/invoice-creation.test.ts:17](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L17) | - |
| 288 | `VITEST-004` | [tests/integration/invoice-creation.test.ts:24](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L24) | - |
| 289 | `VITEST-004` | [tests/integration/invoice-creation.test.ts:31](https://github.com/SaadAslam55/money-flow-fyp/blob/f6246ddce66a30d5a78df6e76a858432aa014102/tests/integration/invoice-creation.test.ts#L31) | - |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.90.11 | 0 | 706 | 149 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 557 |
| `react` | 18.3.1 | 0 | 0 | 0 | 431 |
| `@nestjs/core` | 10.4.20 | 0 | 0 | 0 | 198 |
| `react-hook-form` | 7.66.1 | 0 | 138 | 0 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 3 | 90 | 0 |
| `@supabase/supabase-js` | 2.85.0 | 0 | 18 | 26 | 0 |
| `@testing-library/react` | 14.3.1 | 0 | 0 | 7 | 37 |
| `zustand` | 4.5.7 | 0 | 0 | 0 | 23 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 19 |
| `vitest` | 1.6.1, 4.0.10 | 0 | 0 | 7 | 10 |
| `helmet` | 7.2.0 | 0 | 0 | 0 | 14 |
| `mysql2` | 3.15.3 | 0 | 1 | 10 | 0 |
| `@nestjs/config` | 3.3.0 | 0 | 0 | 0 | 7 |
| `@nestjs/jwt` | 10.2.0 | 0 | 0 | 0 | 4 |
| `rxjs` | 7.8.2 | 4 | 0 | 0 | 0 |
| `@nestjs/testing` | 10.4.20 | 0 | 0 | 0 | 3 |
| `vite` | 7.2.2 | 0 | 0 | 0 | 3 |
| `@nestjs/throttler` | 5.2.0 | 0 | 0 | 0 | 2 |
| `@nestjs/cli` | 10.4.9 | 0 | 0 | 0 | 1 |
| `@nestjs/passport` | 10.0.3 | 0 | 0 | 0 | 1 |
| `@nestjs/swagger` | 7.4.2 | 0 | 0 | 0 | 1 |
| `date-fns` | 3.6.0 | 0 | 0 | 0 | 1 |
| `hono` | 4.10.7 | 0 | 0 | 0 | 1 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 1 |
| `supertest` | 6.3.4, 7.1.4 | 0 | 1 | 0 | 0 |
| `@prisma/client` | 5.22.0 | 0 | 0 | 0 | 0 |
| `ioredis` | 5.8.2 | 0 | 0 | 0 | 0 |
| `jose` | 5.10.0 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.18 | 0 | 0 | 0 | 0 |
| **Total** | | **4** | **867** | **289** | **1,314** |

<details>
<summary>Results by rule (120 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 0 | 1 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 0 | 5 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 5 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 0 | 0 | 4 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 8 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 1 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 1 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 25 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 25 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 1 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 6 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 18 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 18 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 18 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 18 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 18 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 14 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 8 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 12 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 1 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 3 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 0 | 0 | 1 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 0 | 0 | 1 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 2 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 4 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 0 | 2 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 79 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 117 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 26 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 203 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 1 | 0 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 27 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 27 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 27 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 27 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 27 | 0 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 1 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 4 | 0 | 0 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 2 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 1 | 13 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 1 | 13 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 14 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 12 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 0 | 0 | 1 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 0 | 12 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 0 | 7 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 12 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 0 | 22 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 0 | 12 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 0 | 10 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 0 | 10 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 1 | 7 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 1 | 7 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 0 | 10 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 0 | 12 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 163 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 3 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 63 | 23 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 8 | 78 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 4 | 1 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 77 | 9 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 153 | 10 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 77 | 9 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 77 | 9 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 77 | 9 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 0 | 1 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 3 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 2 | 6 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 5 | 2 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 2 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 80 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 63 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 21 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 392 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 0 | 0 | 1 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 0 | 0 | 11 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 0 | 0 | 11 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/cli` 10.4.9 (rules cover 12.x), `@nestjs/config` 3.3.0 (rules cover 12.x), `@nestjs/core` 10.4.20 (rules cover 12.x), `@nestjs/jwt` 10.2.0 (rules cover 12.x), `@nestjs/passport` 10.0.3 (rules cover 12.x), `@nestjs/swagger` 7.4.2 (rules cover 12.x), `@nestjs/testing` 10.4.20 (rules cover 12.x), `@nestjs/throttler` 5.2.0 (rules cover 6.x), `@prisma/client` 5.22.0 (rules cover 7.x), `@testing-library/react` 14.3.1 (rules cover 16.x), `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `date-fns` 3.6.0 (rules cover 4.x), `helmet` 7.2.0 (rules cover 9.x), `hono` 4.10.7 (rules cover 5.x), `ioredis` 5.8.2 (rules cover 6.x), `jose` 5.10.0 (rules cover 6.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `supertest` 6.3.4 (rules cover 7.x), `tailwindcss` 3.4.18 (rules cover 4.x), `vite` 7.2.2 (rules cover 8.x), `vitest` 1.6.1, 4.0.10 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x), `zustand` 4.5.7 (rules cover 5.x).
- **No matching code.** The rules for `passport` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 112 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@chromatic-com/storybook`, `@cloudflare/workers-types`, `@hookform/resolvers`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@playwright/test`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-toolbar`, `@radix-ui/react-tooltip`, `@storybook/addon-a11y`, `@storybook/addon-essentials`, `@storybook/addon-interactions`, `@storybook/addon-links`, `@storybook/addon-themes`, `@storybook/blocks`, `@storybook/react`, `@storybook/react-vite`, `@storybook/test`, `@tailwindcss/aspect-ratio`, `@tailwindcss/forms`, `@tailwindcss/typography`, `@tanstack/react-query-devtools`, `@testing-library/jest-dom`, `@types/bcryptjs`, `@types/compression`, `@types/crypto-js`, `@types/express`, `@types/jest`, `@types/node`, `@types/passport-jwt`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@upstash/redis`, `@vitest/coverage-v8`, `@vitest/ui`, `autoprefixer`, `bcryptjs`, `class-transformer`, `class-validator`, `class-variance-authority`, `clsx`, `cmdk`, `compression`, `crypto-js`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint-plugin-storybook`, `framer-motion`, `gsap`, `husky`, `jest`, `jsdom`, `lint-staged`, `lucide-react`, `msw`, `npm-check-updates`, `passport-jwt`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `prisma`, `react-aria-components`, `react-countup`, `react-router-dom`, `recharts`, `reflect-metadata`, `sonner`, `source-map-support`, `storybook`, `supabase`, `tailwind-merge`, `tailwindcss-animate`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `vite-plugin-pwa`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/SaadAslam55/money-flow-fyp.git
cd money-flow-fyp
git checkout f6246ddce66a30d5a78df6e76a858432aa014102
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
