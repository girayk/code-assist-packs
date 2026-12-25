# Effect-TS/effect

The scan reported no problems. 77 of the 306 checks stayed open.

| | |
|---|---|
| Project | [Effect-TS/effect](https://github.com/Effect-TS/effect) |
| Commit | [`c68adb5`](https://github.com/Effect-TS/effect/tree/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3,557 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 306 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 200 | The code follows the rule |
| Open | 77 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 29 | The rule does not concern this place or the installed version |
| **Total** | **306** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Effect-TS__effect.csv](Effect-TS__effect.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 70 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| **Total** | **77** | |

<details>
<summary>All 77 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-002` | [packages/effect/test/jose/Jws.test.ts:74](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/test/jose/Jws.test.ts#L74) | Unresolved argument of jose#importJWK |
| 2 | `JOSE-002` | [packages/effect/test/jose/Jws.test.ts:132](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/test/jose/Jws.test.ts#L132) | A condition decides whether jose#importJWK runs |
| 3 | `JOSE-002` | [packages/effect/test/jose/Jws.test.ts:134](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/test/jose/Jws.test.ts#L134) | A condition decides whether jose#importJWK runs |
| 4 | `JOSE-003` | [packages/effect/test/jose/Jws.test.ts:145](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/test/jose/Jws.test.ts#L145) | Unresolved argument of jose#CompactSign |
| 5 | `JOSE-003` | [packages/effect/test/jose/Jwt.test.ts:159](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/test/jose/Jwt.test.ts#L159) | Unresolved argument of jose#CompactSign |
| 6 | `JOSE-004` | [packages/effect/test/jose/Jwe.test.ts:26](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/test/jose/Jwe.test.ts#L26) | Unresolved argument of jose#CompactEncrypt |
| 7 | `JOSE-004` | [packages/effect/test/jose/Jwe.test.ts:61](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/test/jose/Jwe.test.ts#L61) | Unresolved argument of jose#CompactEncrypt |
| 8 | `JOSE-010` | [packages/effect/test/jose/Jws.test.ts:132](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/test/jose/Jws.test.ts#L132) | A condition decides whether jose#importJWK runs |
| 9 | `JOSE-010` | [packages/effect/test/jose/Jws.test.ts:134](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/test/jose/Jws.test.ts#L134) | A condition decides whether jose#importJWK runs |
| 10 | `MYSQL2-002` | [packages/sql/mysql2/src/MysqlClient.ts:378](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/sql/mysql2/src/MysqlClient.ts#L378) | Cannot verify mysql2#createPool ssl |
| 11 | `MYSQL2-002` | [packages/sql/mysql2/src/MysqlClient.ts:632](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/sql/mysql2/src/MysqlClient.ts#L632) | Cannot verify mysql2#createConnection ssl |
| 12 | `MYSQL2-003` | [packages/sql/mysql2/src/MysqlClient.ts:378](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/sql/mysql2/src/MysqlClient.ts#L378) | Cannot verify mysql2#createPool maxPreparedStatements |
| 13 | `MYSQL2-003` | [packages/sql/mysql2/src/MysqlClient.ts:632](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/sql/mysql2/src/MysqlClient.ts#L632) | Cannot verify mysql2#createConnection maxPreparedStatements |
| 14 | `REACT-013` | [packages/atom/react/src/Hooks.ts:101](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/atom/react/src/Hooks.ts#L101) | Unresolved argument of react#useSyncExternalStore |
| 15 | `REACT-013` | [packages/atom/react/src/Hooks.ts:117](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/atom/react/src/Hooks.ts#L117) | Unresolved argument of react#useSyncExternalStore |
| 16 | `REACT-014` | [packages/atom/react/src/Hooks.ts:101](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/atom/react/src/Hooks.ts#L101) | Unresolved argument of react#useSyncExternalStore |
| 17 | `REACT-018` | [packages/atom/react/src/Hooks.ts:217](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/atom/react/src/Hooks.ts#L217) | A condition decides whether react#useCallback runs |
| 18 | `REDIS-002` | [packages/platform/node/src/NodeRedis.ts:86](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/platform/node/src/NodeRedis.ts#L86) | Cannot verify redis#createClient unstableResp3, unstableResp3Modules |
| 19 | `REDIS-003` | [packages/platform/node/src/NodeRedis.ts:86](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/platform/node/src/NodeRedis.ts#L86) | Cannot verify redis#createClient RESP |
| 20 | `REDIS-006` | [packages/platform/node/src/NodeRedis.ts:86](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/platform/node/src/NodeRedis.ts#L86) | Cannot verify redis#createClient RESP |
| 21 | `REDIS-007` | [packages/platform/node/src/NodeRedis.ts:86](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/platform/node/src/NodeRedis.ts#L86) | Cannot verify redis#createClient emitInvalidate |
| 22 | `REDIS-008` | [packages/platform/node/src/NodeRedis.ts:86](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/platform/node/src/NodeRedis.ts#L86) | Cannot verify redis#createClient RESP |
| 23 | `VALIBOT-006` | [packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts:66](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts#L66) | A condition decides whether valibot#is runs |
| 24 | `VALIBOT-006` | [packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts:67](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts#L67) | A condition decides whether valibot#parse runs |
| 25 | `VALIBOT-006` | [packages/effect/runtimeperf/suites/moltar/fixtures/valibot.ts:26](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/moltar/fixtures/valibot.ts#L26) | Cannot verify valibot#parse ~run |
| 26 | `VALIBOT-006` | [packages/effect/runtimeperf/suites/moltar/fixtures/valibot.ts:32](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/moltar/fixtures/valibot.ts#L32) | Cannot verify valibot#parse ~run |
| 27 | `VALIBOT-006` | [packages/effect/runtimeperf/suites/moltar/fixtures/valibot.ts:41](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/moltar/fixtures/valibot.ts#L41) | Cannot verify valibot#is ~run |
| 28 | `VALIBOT-006` | [packages/effect/runtimeperf/suites/moltar/fixtures/valibot.ts:44](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/moltar/fixtures/valibot.ts#L44) | Cannot verify valibot#is ~run |
| 29 | `VALIBOT-006` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:47](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L47) | Cannot verify valibot#is ~run |
| 30 | `VALIBOT-006` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:58](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L58) | Cannot verify valibot#safeParse ~run |
| 31 | `VALIBOT-007` | [packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts:13](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts#L13) | Cannot verify valibot#pipe ~run |
| 32 | `VALIBOT-007` | [packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts:28](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts#L28) | Cannot verify valibot#pipe ~run |
| 33 | `VALIBOT-007` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:12](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L12) | Cannot verify valibot#pipe ~run |
| 34 | `VALIBOT-007` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:15](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L15) | Cannot verify valibot#pipe ~run |
| 35 | `VALIBOT-007` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:19](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L19) | Cannot verify valibot#pipe ~run |
| 36 | `VALIBOT-007` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:20](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L20) | Cannot verify valibot#pipe ~run |
| 37 | `VALIBOT-007` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:21](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L21) | Cannot verify valibot#pipe ~run |
| 38 | `VALIBOT-007` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:27](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L27) | Cannot verify valibot#pipe ~run |
| 39 | `VALIBOT-007` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:28](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L28) | Cannot verify valibot#pipe ~run |
| 40 | `VALIBOT-007` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:29](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L29) | Cannot verify valibot#pipe ~run |
| 41 | `VALIBOT-007` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:30](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L30) | Cannot verify valibot#pipe ~run |
| 42 | `VALIBOT-007` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:31](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L31) | Cannot verify valibot#pipe ~run |
| 43 | `VALIBOT-007` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:32](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L32) | Cannot verify valibot#pipe ~run |
| 44 | `VALIBOT-007` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:33](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L33) | Cannot verify valibot#pipe ~run |
| 45 | `VALIBOT-008` | [packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts:13](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts#L13) | Unresolved argument of valibot#pipe |
| 46 | `VALIBOT-008` | [packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts:28](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts#L28) | Unresolved argument of valibot#pipe |
| 47 | `VALIBOT-008` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:12](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L12) | Unresolved argument of valibot#pipe |
| 48 | `VALIBOT-008` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:15](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L15) | Unresolved argument of valibot#pipe |
| 49 | `VALIBOT-008` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:19](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L19) | Unresolved argument of valibot#pipe |
| 50 | `VALIBOT-008` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:20](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L20) | Unresolved argument of valibot#pipe |
| 51 | `VALIBOT-008` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:21](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L21) | Unresolved argument of valibot#pipe |
| 52 | `VALIBOT-008` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:27](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L27) | Unresolved argument of valibot#pipe |
| 53 | `VALIBOT-008` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:28](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L28) | Unresolved argument of valibot#pipe |
| 54 | `VALIBOT-008` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:29](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L29) | Unresolved argument of valibot#pipe |
| 55 | `VALIBOT-008` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:30](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L30) | Unresolved argument of valibot#pipe |
| 56 | `VALIBOT-008` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:31](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L31) | Unresolved argument of valibot#pipe |
| 57 | `VALIBOT-008` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:32](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L32) | Unresolved argument of valibot#pipe |
| 58 | `VALIBOT-008` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:33](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L33) | Unresolved argument of valibot#pipe |
| 59 | `VALIBOT-013` | [packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts:28](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts#L28) | Unresolved argument of valibot#transform |
| 60 | `VALIBOT-015` | [packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts:8](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts#L8) | Cannot verify valibot#array ~run |
| 61 | `VALIBOT-015` | [packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts:10](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts#L10) | Cannot verify valibot#record ~run |
| 62 | `VALIBOT-015` | [packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts:12](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts#L12) | Cannot verify valibot#record ~run |
| 63 | `VALIBOT-015` | [packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts:34](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts#L34) | Cannot verify valibot#optional ~run |
| 64 | `VALIBOT-015` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:22](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L22) | Cannot verify valibot#array ~run |
| 65 | `VALIBOT-015` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:31](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L31) | Cannot verify valibot#nullable ~run |
| 66 | `VALIBOT-015` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:33](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L33) | Cannot verify valibot#array ~run |
| 67 | `VALIBOT-015` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:34](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L34) | Cannot verify valibot#array ~run |
| 68 | `VALIBOT-015` | [packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts:35](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/schema-benchmarks/fixtures/valibot.ts#L35) | Cannot verify valibot#array ~run |
| 69 | `VALIBOT-016` | [packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts:26](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts#L26) | Unresolved argument of valibot#object |
| 70 | `VALIBOT-016` | [packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts:33](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/compiler-rebuild/fixtures/valibot.ts#L33) | Unresolved argument of valibot#object |
| 71 | `VALIBOT-016` | [packages/effect/runtimeperf/suites/moltar/fixtures/valibot.ts:19](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/moltar/fixtures/valibot.ts#L19) | Unresolved argument of valibot#object |
| 72 | `VALIBOT-016` | [packages/effect/runtimeperf/suites/moltar/fixtures/valibot.ts:20](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/effect/runtimeperf/suites/moltar/fixtures/valibot.ts#L20) | Unresolved argument of valibot#looseObject |
| 73 | `VITEST-002` | [packages/vitest/src/internal/internal.ts:310](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/vitest/src/internal/internal.ts#L310) | Unresolved argument of vitest#beforeAll |
| 74 | `VITEST-002` | [packages/vitest/src/internal/internal.ts:323](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/vitest/src/internal/internal.ts#L323) | Unresolved argument of vitest#beforeEach |
| 75 | `VUE-009` | [packages/atom/vue/src/index.ts:101](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/atom/vue/src/index.ts#L101) | Unresolved argument of vue#computed |
| 76 | `VUE-009` | [packages/atom/vue/src/index.ts:243](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/atom/vue/src/index.ts#L243) | Unresolved argument of vue#computed |
| 77 | `VUE-009` | [packages/atom/vue/src/index.ts:258](https://github.com/Effect-TS/effect/blob/c68adb5cfad8e78caead531ce9baf1e7ea6c24cf/packages/atom/vue/src/index.ts#L258) | Unresolved argument of vue#computed |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 80 | 0 | 25 |
| `valibot` | 1.6.0 | 0 | 23 | 50 | 0 |
| `react` | 19.2.0, 19.3.0, 19.3.1 | 0 | 59 | 4 | 0 |
| `jose` | 6.2.18 | 0 | 24 | 9 | 1 |
| `nodemailer` | 10.6.1 | 0 | 4 | 0 | 3 |
| `vitest` | 5.1.2 | 0 | 5 | 2 | 0 |
| `redis` | 6.4.0 | 0 | 1 | 5 | 0 |
| `mysql2` | 3.24.6 | 0 | 1 | 4 | 0 |
| `react-dom` | 19.3.1 | 0 | 3 | 0 | 0 |
| `vue` | 3.5.46 | 0 | 0 | 3 | 0 |
| `hono` | 4.13.23 | 0 | 0 | 0 | 0 |
| `playwright` | 1.65.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.0 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **200** | **77** | **29** |

<details>
<summary>Results by rule (52 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 0 | 3 | 0 |
| [`JOSE-003`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jws/flattened/sign.ts#L43-L46) | 0 | 0 | 2 | 0 |
| [`JOSE-004`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwe/flattened/encrypt.ts#L41-L44) | 0 | 0 | 2 | 0 |
| [`JOSE-008`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwk/thumbprint.ts#L70-L74) | 0 | 4 | 0 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 2 | 1 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 2 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 16 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 2 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 0 | 2 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 2 | 0 |
| [`MYSQL2-005`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/base/connection.js#L940) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 16 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 13 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 3 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 8 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 13 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 2 | 0 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 1 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 24 | 0 | 1 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 25 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 1 | 0 | 24 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 5 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 25 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 8 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 14 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 14 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 14 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 1 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 1 | 1 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 9 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 7 | 4 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 4 | 2 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 0 | 3 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.23 (rules cover 5.x).
- **No matching code.** The rules for `playwright`, `tailwindcss`, `vite`, `zod` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 137 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@alchemy.run/cloudflare`, `@babel/cli`, `@babel/code-frame`, `@babel/core`, `@babel/plugin-transform-export-namespace-from`, `@babel/plugin-transform-modules-commonjs`, `@babel/runtime`, `@changesets/changelog-github`, `@changesets/cli`, `@clickhouse/client`, `@cloudflare/workers-types`, `@db/redis`, `@effect/markdown-toc`, `@effect/tsgo`, `@effect/wa-sqlite`, `@electric-sql/pglite`, `@faker-js/faker`, `@fontsource-variable/geist`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`, `@libsql/client`, `@op-engineering/op-sqlite`, `@opentelemetry/api`, `@opentelemetry/context-async-hooks`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/exporter-prometheus`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/otlp-exporter-base`, `@opentelemetry/resources`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-trace`, `@opentelemetry/semantic-conventions`, `@opentui/core`, `@oxlint/plugins`, `@react-native-community/cli`, `@react-native-community/cli-platform-apple`, `@react-native/babel-preset`, `@react-native/metro-config`, `@rollup/plugin-node-resolve`, `@rollup/plugin-replace`, `@rollup/plugin-terser`, `@shoelace-style/shoelace`, `@std/assert`, `@std/fs`, `@std/media-types`, `@std/path`, `@std/streams`, `@tailwindcss/vite`, `@testcontainers/mssqlserver`, `@testcontainers/mysql`, `@testcontainers/postgresql`, `@testcontainers/redis`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/babel__code-frame`, `@types/bun`, `@types/deno`, `@types/doctrine`, `@types/jscodeshift`, `@types/mdast`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `@types/scheduler`, `@types/semver`, `@types/swagger2openapi`, `@types/ws`, `@vitest/coverage-v8`, `@vitest/web-worker`, `ajv`, `ajv-draft-04`, `alchemy`, `ast-types`, `babel-plugin-annotate-pure-calls`, `chalk`, `commonmark-spec`, `dfx`, `doctrine`, `dprint`, `esbuild`, `expo`, `expo-dev-client`, `fake-indexeddb`, `fast-check`, `flow-remove-types`, `glob`, `happy-dom`, `immer`, `jscodeshift`, `jsdom`, `json-schema-typed`, `lalph`, `lucide`, `madge`, `mdast-util-from-markdown`, `mdast-util-gfm`, `micromark-extension-gfm`, `miniflare`, `mock-xmlhttprequest`, `openapi-typescript`, `oxlint`, `pkg-pr-new`, `postgres`, `prettier`, `protobufjs`, `react-error-boundary`, `react-native`, `react-native-macos`, `rolldown`, `rollup`, `rollup-plugin-bundle-stats`, `rollup-plugin-esbuild`, `rollup-plugin-visualizer`, `scheduler`, `semver`, `shiki`, `solid-js`, `sucrase`, `swagger2openapi`, `tar`, `tedious`, `terser`, `testcontainers`, `tinybench`, `ts-morph`, `tsconfck`, `tstyche`, `tsx`, `typescript`, `typescript-compiler`, `undici`, `vanilla-colorful`, `vitest-websocket-mock`, `ws`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Effect-TS/effect.git
cd effect
git checkout c68adb5cfad8e78caead531ce9baf1e7ea6c24cf
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
