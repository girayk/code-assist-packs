# NickolasBenakis/hookgres

The scan reported no problems. 181 of the 383 checks stayed open.

| | |
|---|---|
| Project | [NickolasBenakis/hookgres](https://github.com/NickolasBenakis/hookgres), "Transactional outbox for webhooks on Postgres: webhook delivery that commits with your data. Signed with Standard Webhooks, retried, logged. TypeScript, no extra infrastructure." |
| Commit | [`75fb7db`](https://github.com/NickolasBenakis/hookgres/tree/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 74 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 383 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 201 | The code follows the rule |
| Open | 181 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **383** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [NickolasBenakis__hookgres.csv](NickolasBenakis__hookgres.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 181 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **181** | |

<details>
<summary>All 181 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-005` | [docs/snippets/orms/drizzle.ts:13](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/docs/snippets/orms/drizzle.ts#L13) | Unresolved argument of drizzle-orm#sql.join |
| 2 | `DRIZZLE-008` | [docs/snippets/orms/drizzle.ts:11](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/docs/snippets/orms/drizzle.ts#L11) | Unresolved argument of drizzle-orm#sql.raw |
| 3 | `PG-001` | [test/hookgres.test.ts:1844](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/test/hookgres.test.ts#L1844) | Unresolved argument of pg#default.Client |
| 4 | `PG-002` | [examples/basic.ts:51](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/basic.ts#L51) | Unresolved argument of pg#default.Pool |
| 5 | `PG-002` | [examples/basic.ts:77](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/basic.ts#L77) | Unresolved argument of pg#default.Pool |
| 6 | `PG-002` | [examples/playground/server.ts:188](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L188) | Unresolved argument of pg#default.Pool |
| 7 | `PG-002` | [examples/playground/server.ts:199](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L199) | Unresolved argument of pg#default.Pool |
| 8 | `PG-002` | [examples/playground/server.ts:208](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L208) | Unresolved argument of pg#default.Pool |
| 9 | `PG-002` | [examples/playground/server.ts:212](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L212) | Unresolved argument of pg#default.Pool |
| 10 | `PG-002` | [examples/retries-and-replay.ts:18](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/retries-and-replay.ts#L18) | Unresolved argument of pg#default.Pool |
| 11 | `PG-002` | [examples/retries-and-replay.ts:68](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/retries-and-replay.ts#L68) | Unresolved argument of pg#default.Pool |
| 12 | `PG-002` | [examples/secret-rotation.ts:14](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/secret-rotation.ts#L14) | Unresolved argument of pg#default.Pool |
| 13 | `PG-002` | [examples/secret-rotation.ts:46](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/secret-rotation.ts#L46) | Unresolved argument of pg#default.Pool |
| 14 | `PG-002` | [examples/serverless.ts:14](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/serverless.ts#L14) | Unresolved argument of pg#default.Pool |
| 15 | `PG-002` | [examples/serverless.ts:41](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/serverless.ts#L41) | Unresolved argument of pg#default.Pool |
| 16 | `PG-002` | [examples/transactional.ts:12](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/transactional.ts#L12) | Unresolved argument of pg#default.Pool |
| 17 | `PG-002` | [examples/transactional.ts:14](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/transactional.ts#L14) | Unresolved argument of pg#default.Pool |
| 18 | `PG-002` | [examples/transactional.ts:64](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/transactional.ts#L64) | Unresolved argument of pg#default.Pool |
| 19 | `PG-002` | [scripts/check-examples.mjs:111](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/check-examples.mjs#L111) | Unresolved argument of pg#default.Pool |
| 20 | `PG-002` | [scripts/db-cost.ts:54](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L54) | Unresolved argument of pg#default.Pool |
| 21 | `PG-002` | [scripts/db-cost.ts:63](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L63) | Unresolved argument of pg#default.Pool |
| 22 | `PG-002` | [scripts/db-cost.ts:71](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L71) | Unresolved argument of pg#default.Pool |
| 23 | `PG-002` | [scripts/db-cost.ts:77](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L77) | Unresolved argument of pg#default.Pool |
| 24 | `PG-002` | [scripts/db-cost.ts:84](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L84) | Unresolved argument of pg#default.Pool |
| 25 | `PG-002` | [scripts/db-cost.ts:148](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L148) | Unresolved argument of pg#default.Pool |
| 26 | `PG-002` | [scripts/db-cost.ts:167](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L167) | Unresolved argument of pg#default.Pool |
| 27 | `PG-002` | [scripts/db-cost.ts:192](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L192) | Unresolved argument of pg#default.Pool |
| 28 | `PG-002` | [scripts/db-cost.ts:235](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L235) | Unresolved argument of pg#default.Pool |
| 29 | `PG-002` | [scripts/load-test.ts:45](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/load-test.ts#L45) | Unresolved argument of pg#default.Pool |
| 30 | `PG-002` | [scripts/load-test.ts:77](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/load-test.ts#L77) | Unresolved argument of pg#default.Pool |
| 31 | `PG-002` | [scripts/load-test.ts:100](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/load-test.ts#L100) | Unresolved argument of pg#default.Pool |
| 32 | `PG-004` | [test/hookgres.test.ts:1844](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/test/hookgres.test.ts#L1844) | Unresolved argument of pg#default.Client |
| 33 | `PG-005` | [examples/basic.ts:51](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/basic.ts#L51) | Unresolved argument of pg#default.Pool |
| 34 | `PG-005` | [examples/basic.ts:77](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/basic.ts#L77) | Unresolved argument of pg#default.Pool |
| 35 | `PG-005` | [examples/playground/server.ts:188](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L188) | Unresolved argument of pg#default.Pool |
| 36 | `PG-005` | [examples/playground/server.ts:199](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L199) | Unresolved argument of pg#default.Pool |
| 37 | `PG-005` | [examples/playground/server.ts:208](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L208) | Unresolved argument of pg#default.Pool |
| 38 | `PG-005` | [examples/playground/server.ts:212](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L212) | Unresolved argument of pg#default.Pool |
| 39 | `PG-005` | [examples/retries-and-replay.ts:18](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/retries-and-replay.ts#L18) | Unresolved argument of pg#default.Pool |
| 40 | `PG-005` | [examples/retries-and-replay.ts:68](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/retries-and-replay.ts#L68) | Unresolved argument of pg#default.Pool |
| 41 | `PG-005` | [examples/secret-rotation.ts:14](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/secret-rotation.ts#L14) | Unresolved argument of pg#default.Pool |
| 42 | `PG-005` | [examples/secret-rotation.ts:46](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/secret-rotation.ts#L46) | Unresolved argument of pg#default.Pool |
| 43 | `PG-005` | [examples/serverless.ts:14](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/serverless.ts#L14) | Unresolved argument of pg#default.Pool |
| 44 | `PG-005` | [examples/serverless.ts:41](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/serverless.ts#L41) | Unresolved argument of pg#default.Pool |
| 45 | `PG-005` | [examples/transactional.ts:12](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/transactional.ts#L12) | Unresolved argument of pg#default.Pool |
| 46 | `PG-005` | [examples/transactional.ts:14](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/transactional.ts#L14) | Unresolved argument of pg#default.Pool |
| 47 | `PG-005` | [examples/transactional.ts:64](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/transactional.ts#L64) | Unresolved argument of pg#default.Pool |
| 48 | `PG-005` | [scripts/check-examples.mjs:111](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/check-examples.mjs#L111) | Unresolved argument of pg#default.Pool |
| 49 | `PG-005` | [scripts/db-cost.ts:54](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L54) | Unresolved argument of pg#default.Pool |
| 50 | `PG-005` | [scripts/db-cost.ts:63](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L63) | Unresolved argument of pg#default.Pool |
| 51 | `PG-005` | [scripts/db-cost.ts:71](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L71) | Unresolved argument of pg#default.Pool |
| 52 | `PG-005` | [scripts/db-cost.ts:77](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L77) | Unresolved argument of pg#default.Pool |
| 53 | `PG-005` | [scripts/db-cost.ts:84](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L84) | Unresolved argument of pg#default.Pool |
| 54 | `PG-005` | [scripts/db-cost.ts:148](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L148) | Unresolved argument of pg#default.Pool |
| 55 | `PG-005` | [scripts/db-cost.ts:167](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L167) | Unresolved argument of pg#default.Pool |
| 56 | `PG-005` | [scripts/db-cost.ts:192](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L192) | Unresolved argument of pg#default.Pool |
| 57 | `PG-005` | [scripts/db-cost.ts:235](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L235) | Unresolved argument of pg#default.Pool |
| 58 | `PG-005` | [scripts/load-test.ts:45](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/load-test.ts#L45) | Unresolved argument of pg#default.Pool |
| 59 | `PG-005` | [scripts/load-test.ts:77](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/load-test.ts#L77) | Unresolved argument of pg#default.Pool |
| 60 | `PG-005` | [scripts/load-test.ts:100](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/load-test.ts#L100) | Unresolved argument of pg#default.Pool |
| 61 | `PG-006` | [examples/basic.ts:51](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/basic.ts#L51) | Unresolved argument of pg#default.Pool |
| 62 | `PG-006` | [examples/basic.ts:77](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/basic.ts#L77) | Unresolved argument of pg#default.Pool |
| 63 | `PG-006` | [examples/playground/server.ts:188](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L188) | Unresolved argument of pg#default.Pool |
| 64 | `PG-006` | [examples/playground/server.ts:199](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L199) | Unresolved argument of pg#default.Pool |
| 65 | `PG-006` | [examples/playground/server.ts:208](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L208) | Unresolved argument of pg#default.Pool |
| 66 | `PG-006` | [examples/playground/server.ts:212](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L212) | Unresolved argument of pg#default.Pool |
| 67 | `PG-006` | [examples/retries-and-replay.ts:18](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/retries-and-replay.ts#L18) | Unresolved argument of pg#default.Pool |
| 68 | `PG-006` | [examples/retries-and-replay.ts:68](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/retries-and-replay.ts#L68) | Unresolved argument of pg#default.Pool |
| 69 | `PG-006` | [examples/secret-rotation.ts:14](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/secret-rotation.ts#L14) | Unresolved argument of pg#default.Pool |
| 70 | `PG-006` | [examples/secret-rotation.ts:46](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/secret-rotation.ts#L46) | Unresolved argument of pg#default.Pool |
| 71 | `PG-006` | [examples/serverless.ts:14](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/serverless.ts#L14) | Unresolved argument of pg#default.Pool |
| 72 | `PG-006` | [examples/serverless.ts:41](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/serverless.ts#L41) | Unresolved argument of pg#default.Pool |
| 73 | `PG-006` | [examples/transactional.ts:12](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/transactional.ts#L12) | Unresolved argument of pg#default.Pool |
| 74 | `PG-006` | [examples/transactional.ts:14](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/transactional.ts#L14) | Unresolved argument of pg#default.Pool |
| 75 | `PG-006` | [examples/transactional.ts:64](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/transactional.ts#L64) | Unresolved argument of pg#default.Pool |
| 76 | `PG-006` | [scripts/check-examples.mjs:111](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/check-examples.mjs#L111) | Unresolved argument of pg#default.Pool |
| 77 | `PG-006` | [scripts/db-cost.ts:54](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L54) | Unresolved argument of pg#default.Pool |
| 78 | `PG-006` | [scripts/db-cost.ts:63](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L63) | Unresolved argument of pg#default.Pool |
| 79 | `PG-006` | [scripts/db-cost.ts:71](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L71) | Unresolved argument of pg#default.Pool |
| 80 | `PG-006` | [scripts/db-cost.ts:77](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L77) | Unresolved argument of pg#default.Pool |
| 81 | `PG-006` | [scripts/db-cost.ts:84](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L84) | Unresolved argument of pg#default.Pool |
| 82 | `PG-006` | [scripts/db-cost.ts:148](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L148) | Unresolved argument of pg#default.Pool |
| 83 | `PG-006` | [scripts/db-cost.ts:167](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L167) | Unresolved argument of pg#default.Pool |
| 84 | `PG-006` | [scripts/db-cost.ts:192](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L192) | Unresolved argument of pg#default.Pool |
| 85 | `PG-006` | [scripts/db-cost.ts:235](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L235) | Unresolved argument of pg#default.Pool |
| 86 | `PG-006` | [scripts/load-test.ts:45](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/load-test.ts#L45) | Unresolved argument of pg#default.Pool |
| 87 | `PG-006` | [scripts/load-test.ts:77](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/load-test.ts#L77) | Unresolved argument of pg#default.Pool |
| 88 | `PG-006` | [scripts/load-test.ts:100](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/load-test.ts#L100) | Unresolved argument of pg#default.Pool |
| 89 | `PG-006` | [test/hookgres.test.ts:1844](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/test/hookgres.test.ts#L1844) | Unresolved argument of pg#default.Client |
| 90 | `PG-008` | [examples/basic.ts:51](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/basic.ts#L51) | Cannot verify pg#default.Pool text |
| 91 | `PG-008` | [examples/basic.ts:77](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/basic.ts#L77) | Cannot verify pg#default.Pool text |
| 92 | `PG-008` | [examples/playground/server.ts:188](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L188) | Cannot verify pg#default.Pool text |
| 93 | `PG-008` | [examples/playground/server.ts:199](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L199) | Cannot verify pg#default.Pool text |
| 94 | `PG-008` | [examples/playground/server.ts:208](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L208) | Cannot verify pg#default.Pool text |
| 95 | `PG-008` | [examples/playground/server.ts:212](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L212) | Cannot verify pg#default.Pool text |
| 96 | `PG-008` | [examples/retries-and-replay.ts:18](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/retries-and-replay.ts#L18) | Cannot verify pg#default.Pool text |
| 97 | `PG-008` | [examples/retries-and-replay.ts:68](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/retries-and-replay.ts#L68) | Cannot verify pg#default.Pool text |
| 98 | `PG-008` | [examples/secret-rotation.ts:14](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/secret-rotation.ts#L14) | Cannot verify pg#default.Pool text |
| 99 | `PG-008` | [examples/secret-rotation.ts:46](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/secret-rotation.ts#L46) | Cannot verify pg#default.Pool text |
| 100 | `PG-008` | [examples/serverless.ts:14](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/serverless.ts#L14) | Cannot verify pg#default.Pool text |
| 101 | `PG-008` | [examples/serverless.ts:41](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/serverless.ts#L41) | Cannot verify pg#default.Pool text |
| 102 | `PG-008` | [examples/transactional.ts:12](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/transactional.ts#L12) | Cannot verify pg#default.Pool text |
| 103 | `PG-008` | [examples/transactional.ts:14](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/transactional.ts#L14) | Cannot verify pg#default.Pool text |
| 104 | `PG-008` | [examples/transactional.ts:64](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/transactional.ts#L64) | Cannot verify pg#default.Pool text |
| 105 | `PG-008` | [scripts/check-examples.mjs:111](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/check-examples.mjs#L111) | Cannot verify pg#default.Pool text |
| 106 | `PG-008` | [scripts/db-cost.ts:54](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L54) | Cannot verify pg#default.Pool text |
| 107 | `PG-008` | [scripts/db-cost.ts:63](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L63) | Cannot verify pg#default.Pool text |
| 108 | `PG-008` | [scripts/db-cost.ts:71](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L71) | Cannot verify pg#default.Pool text |
| 109 | `PG-008` | [scripts/db-cost.ts:77](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L77) | Cannot verify pg#default.Pool text |
| 110 | `PG-008` | [scripts/db-cost.ts:84](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L84) | Cannot verify pg#default.Pool text |
| 111 | `PG-008` | [scripts/db-cost.ts:148](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L148) | Cannot verify pg#default.Pool text |
| 112 | `PG-008` | [scripts/db-cost.ts:167](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L167) | Cannot verify pg#default.Pool text |
| 113 | `PG-008` | [scripts/db-cost.ts:192](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L192) | Cannot verify pg#default.Pool text |
| 114 | `PG-008` | [scripts/db-cost.ts:235](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L235) | Cannot verify pg#default.Pool text |
| 115 | `PG-008` | [scripts/load-test.ts:45](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/load-test.ts#L45) | Cannot verify pg#default.Pool text |
| 116 | `PG-008` | [scripts/load-test.ts:77](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/load-test.ts#L77) | Cannot verify pg#default.Pool text |
| 117 | `PG-008` | [scripts/load-test.ts:100](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/load-test.ts#L100) | Cannot verify pg#default.Pool text |
| 118 | `PG-008` | [test/hookgres.test.ts:1844](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/test/hookgres.test.ts#L1844) | Cannot verify pg#default.Client text |
| 119 | `PG-010` | [examples/basic.ts:51](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/basic.ts#L51) | Unresolved argument of pg#default.Pool |
| 120 | `PG-010` | [examples/basic.ts:77](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/basic.ts#L77) | Unresolved argument of pg#default.Pool |
| 121 | `PG-010` | [examples/playground/server.ts:188](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L188) | Unresolved argument of pg#default.Pool |
| 122 | `PG-010` | [examples/playground/server.ts:199](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L199) | Unresolved argument of pg#default.Pool |
| 123 | `PG-010` | [examples/playground/server.ts:208](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L208) | Unresolved argument of pg#default.Pool |
| 124 | `PG-010` | [examples/playground/server.ts:212](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L212) | Unresolved argument of pg#default.Pool |
| 125 | `PG-010` | [examples/retries-and-replay.ts:18](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/retries-and-replay.ts#L18) | Unresolved argument of pg#default.Pool |
| 126 | `PG-010` | [examples/retries-and-replay.ts:68](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/retries-and-replay.ts#L68) | Unresolved argument of pg#default.Pool |
| 127 | `PG-010` | [examples/secret-rotation.ts:14](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/secret-rotation.ts#L14) | Unresolved argument of pg#default.Pool |
| 128 | `PG-010` | [examples/secret-rotation.ts:46](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/secret-rotation.ts#L46) | Unresolved argument of pg#default.Pool |
| 129 | `PG-010` | [examples/serverless.ts:14](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/serverless.ts#L14) | Unresolved argument of pg#default.Pool |
| 130 | `PG-010` | [examples/serverless.ts:41](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/serverless.ts#L41) | Unresolved argument of pg#default.Pool |
| 131 | `PG-010` | [examples/transactional.ts:12](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/transactional.ts#L12) | Unresolved argument of pg#default.Pool |
| 132 | `PG-010` | [examples/transactional.ts:14](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/transactional.ts#L14) | Unresolved argument of pg#default.Pool |
| 133 | `PG-010` | [examples/transactional.ts:64](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/transactional.ts#L64) | Unresolved argument of pg#default.Pool |
| 134 | `PG-010` | [scripts/check-examples.mjs:111](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/check-examples.mjs#L111) | Unresolved argument of pg#default.Pool |
| 135 | `PG-010` | [scripts/db-cost.ts:54](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L54) | Unresolved argument of pg#default.Pool |
| 136 | `PG-010` | [scripts/db-cost.ts:63](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L63) | Unresolved argument of pg#default.Pool |
| 137 | `PG-010` | [scripts/db-cost.ts:71](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L71) | Unresolved argument of pg#default.Pool |
| 138 | `PG-010` | [scripts/db-cost.ts:77](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L77) | Unresolved argument of pg#default.Pool |
| 139 | `PG-010` | [scripts/db-cost.ts:84](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L84) | Unresolved argument of pg#default.Pool |
| 140 | `PG-010` | [scripts/db-cost.ts:148](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L148) | Unresolved argument of pg#default.Pool |
| 141 | `PG-010` | [scripts/db-cost.ts:167](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L167) | Unresolved argument of pg#default.Pool |
| 142 | `PG-010` | [scripts/db-cost.ts:192](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L192) | Unresolved argument of pg#default.Pool |
| 143 | `PG-010` | [scripts/db-cost.ts:235](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L235) | Unresolved argument of pg#default.Pool |
| 144 | `PG-010` | [scripts/load-test.ts:45](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/load-test.ts#L45) | Unresolved argument of pg#default.Pool |
| 145 | `PG-010` | [scripts/load-test.ts:77](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/load-test.ts#L77) | Unresolved argument of pg#default.Pool |
| 146 | `PG-010` | [scripts/load-test.ts:100](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/load-test.ts#L100) | Unresolved argument of pg#default.Pool |
| 147 | `PG-010` | [test/hookgres.test.ts:1844](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/test/hookgres.test.ts#L1844) | Unresolved argument of pg#default.Client |
| 148 | `PG-011` | [test/hookgres.test.ts:1840](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/test/hookgres.test.ts#L1840) | Cannot verify pg#default.Client sslnegotiation |
| 149 | `PG-019` | [examples/basic.ts:51](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/basic.ts#L51) | Unresolved argument of pg#default.Pool |
| 150 | `PG-019` | [examples/basic.ts:77](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/basic.ts#L77) | Unresolved argument of pg#default.Pool |
| 151 | `PG-019` | [examples/playground/server.ts:188](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L188) | Unresolved argument of pg#default.Pool |
| 152 | `PG-019` | [examples/playground/server.ts:199](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L199) | Unresolved argument of pg#default.Pool |
| 153 | `PG-019` | [examples/playground/server.ts:208](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L208) | Unresolved argument of pg#default.Pool |
| 154 | `PG-019` | [examples/playground/server.ts:212](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/playground/server.ts#L212) | Unresolved argument of pg#default.Pool |
| 155 | `PG-019` | [examples/retries-and-replay.ts:18](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/retries-and-replay.ts#L18) | Unresolved argument of pg#default.Pool |
| 156 | `PG-019` | [examples/retries-and-replay.ts:68](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/retries-and-replay.ts#L68) | Unresolved argument of pg#default.Pool |
| 157 | `PG-019` | [examples/secret-rotation.ts:14](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/secret-rotation.ts#L14) | Unresolved argument of pg#default.Pool |
| 158 | `PG-019` | [examples/secret-rotation.ts:46](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/secret-rotation.ts#L46) | Unresolved argument of pg#default.Pool |
| 159 | `PG-019` | [examples/serverless.ts:14](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/serverless.ts#L14) | Unresolved argument of pg#default.Pool |
| 160 | `PG-019` | [examples/serverless.ts:41](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/serverless.ts#L41) | Unresolved argument of pg#default.Pool |
| 161 | `PG-019` | [examples/transactional.ts:12](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/transactional.ts#L12) | Unresolved argument of pg#default.Pool |
| 162 | `PG-019` | [examples/transactional.ts:14](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/transactional.ts#L14) | Unresolved argument of pg#default.Pool |
| 163 | `PG-019` | [examples/transactional.ts:64](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/examples/transactional.ts#L64) | Unresolved argument of pg#default.Pool |
| 164 | `PG-019` | [scripts/check-examples.mjs:111](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/check-examples.mjs#L111) | Unresolved argument of pg#default.Pool |
| 165 | `PG-019` | [scripts/db-cost.ts:54](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L54) | Unresolved argument of pg#default.Pool |
| 166 | `PG-019` | [scripts/db-cost.ts:63](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L63) | Unresolved argument of pg#default.Pool |
| 167 | `PG-019` | [scripts/db-cost.ts:71](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L71) | Unresolved argument of pg#default.Pool |
| 168 | `PG-019` | [scripts/db-cost.ts:77](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L77) | Unresolved argument of pg#default.Pool |
| 169 | `PG-019` | [scripts/db-cost.ts:84](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L84) | Unresolved argument of pg#default.Pool |
| 170 | `PG-019` | [scripts/db-cost.ts:148](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L148) | Unresolved argument of pg#default.Pool |
| 171 | `PG-019` | [scripts/db-cost.ts:167](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L167) | Unresolved argument of pg#default.Pool |
| 172 | `PG-019` | [scripts/db-cost.ts:192](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L192) | Unresolved argument of pg#default.Pool |
| 173 | `PG-019` | [scripts/db-cost.ts:235](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/db-cost.ts#L235) | Unresolved argument of pg#default.Pool |
| 174 | `PG-019` | [scripts/load-test.ts:45](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/load-test.ts#L45) | Unresolved argument of pg#default.Pool |
| 175 | `PG-019` | [scripts/load-test.ts:77](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/load-test.ts#L77) | Unresolved argument of pg#default.Pool |
| 176 | `PG-019` | [scripts/load-test.ts:100](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/scripts/load-test.ts#L100) | Unresolved argument of pg#default.Pool |
| 177 | `SEQUELIZE-005` | [test/orm-recipes.test.ts:33](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/test/orm-recipes.test.ts#L33) | Cannot verify sequelize#Sequelize operatorsAliases |
| 178 | `SEQUELIZE-009` | [test/orm-recipes.test.ts:33](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/test/orm-recipes.test.ts#L33) | Cannot verify sequelize#Sequelize dialect |
| 179 | `SEQUELIZE-010` | [test/orm-recipes.test.ts:33](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/test/orm-recipes.test.ts#L33) | Cannot verify sequelize#Sequelize timezone |
| 180 | `VALIBOT-007` | [test/typed-events.test.ts:290](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/test/typed-events.test.ts#L290) | Cannot verify valibot#pipe ~run |
| 181 | `VALIBOT-008` | [test/typed-events.test.ts:290](https://github.com/NickolasBenakis/hookgres/blob/75fb7dbb4aaa0e0f3d8d352879332a32397a6b58/test/typed-events.test.ts#L290) | Unresolved argument of valibot#pipe |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 0 | 105 | 174 | 1 |
| `vitest` | 5.1.0 | 0 | 42 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 26 | 0 | 0 |
| `kysely` | 0.29.8 | 0 | 13 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 5 | 2 | 0 |
| `valibot` | 1.5.0 | 0 | 4 | 2 | 0 |
| `sequelize` | 6.37.8 | 0 | 2 | 3 | 0 |
| `typeorm` | 1.1.2 | 0 | 2 | 0 | 0 |
| `@mikro-orm/core` | 7.2.8 | 0 | 1 | 0 | 0 |
| `@mikro-orm/postgresql` | 7.2.8 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **201** | **181** | **1** |

<details>
<summary>Results by rule (47 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-015`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 1 | 0 | 0 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 1 | 0 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 8 | 0 | 0 |
| [`KYSELY-006`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L1056-L1081) | 0 | 3 | 0 | 0 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 0 | 1 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 28 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 1 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 28 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 29 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 29 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 29 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 29 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 4 | 0 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 4 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 14 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 28 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 1 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 32 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 14 | 0 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 4 | 0 | 0 |
| [`SEQUELIZE-001`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/package.json#L41-L43) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-004`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1178-L1189) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 1 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 1 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 1 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 4 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 9 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 32 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 13 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 13 | 0 | 0 |

</details>

## Not covered

- **Version not found.** The lock file does not show a usable version of `express`, `pg`, so their rules did not run.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@changesets/changelog-github`, `@changesets/cli`, `@opentelemetry/api`, `@opentelemetry/context-async-hooks`, `@opentelemetry/core`, `@opentelemetry/instrumentation-undici`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-trace`, `@testcontainers/postgresql`, `@types/express`, `@types/node`, `@types/pg`, `@vitest/coverage-v8`, `arktype`, `knex`, `postgres`, `standardwebhooks`, `testcontainers`, `typescript`, `vitepress`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/NickolasBenakis/hookgres.git
cd hookgres
git checkout 75fb7dbb4aaa0e0f3d8d352879332a32397a6b58
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
