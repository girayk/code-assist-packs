# 0xaje/NimiqArena

The scan reported no problems. 50 of the 525 checks stayed open.

| | |
|---|---|
| Project | [0xaje/NimiqArena](https://github.com/0xaje/NimiqArena) |
| Commit | [`b5ff450`](https://github.com/0xaje/NimiqArena/tree/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 200 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 525 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 354 | The code follows the rule |
| Open | 50 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 121 | The rule does not concern this place or the installed version |
| **Total** | **525** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [0xaje__NimiqArena.csv](0xaje__NimiqArena.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 39 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **50** | |

<details>
<summary>All 50 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MYSQL2-002` | [server/payment-verifier.integration.test.ts:176](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/payment-verifier.integration.test.ts#L176) | Cannot verify mysql2/promise#default.createPool ssl |
| 2 | `MYSQL2-002` | [server/rating.database.integration.test.ts:47](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/rating.database.integration.test.ts#L47) | Cannot verify mysql2/promise#default.createPool ssl |
| 3 | `MYSQL2-003` | [server/payment-verifier.integration.test.ts:176](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/payment-verifier.integration.test.ts#L176) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 4 | `MYSQL2-003` | [server/rating.database.integration.test.ts:47](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/rating.database.integration.test.ts#L47) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 5 | `RHF-001` | [client/src/components/ui/form.tsx:40](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/client/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 6 | `RHF-010` | [client/src/components/ui/form.tsx:40](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/client/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 7 | `TRPC-009` | [server/\_core/trpc.ts:7](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/trpc.ts#L7) | Cannot verify @trpc/server#initTRPC.context transformer |
| 8 | `TRPC-010` | [server/\_core/heartbeat.ts:47](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/heartbeat.ts#L47) | A condition decides whether @trpc/server#TRPCError runs |
| 9 | `TRPC-010` | [server/\_core/heartbeat.ts:54](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/heartbeat.ts#L54) | A condition decides whether @trpc/server#TRPCError runs |
| 10 | `TRPC-010` | [server/\_core/heartbeat.ts:117](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/heartbeat.ts#L117) | Cannot verify @trpc/server#TRPCError code |
| 11 | `TRPC-010` | [server/\_core/notification.ts:42](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/notification.ts#L42) | A condition decides whether @trpc/server#TRPCError runs |
| 12 | `TRPC-010` | [server/\_core/notification.ts:49](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/notification.ts#L49) | A condition decides whether @trpc/server#TRPCError runs |
| 13 | `TRPC-010` | [server/\_core/notification.ts:70](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/notification.ts#L70) | A condition decides whether @trpc/server#TRPCError runs |
| 14 | `TRPC-010` | [server/\_core/notification.ts:77](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/notification.ts#L77) | A condition decides whether @trpc/server#TRPCError runs |
| 15 | `TRPC-010` | [server/\_core/trpc.ts:58](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/trpc.ts#L58) | A condition decides whether @trpc/server#TRPCError runs |
| 16 | `TRPC-010` | [server/routers.ts:379](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L379) | A condition decides whether @trpc/server#TRPCError runs |
| 17 | `TRPC-010` | [server/routers.ts:501](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L501) | A condition decides whether @trpc/server#TRPCError runs |
| 18 | `TRPC-010` | [server/routers.ts:938](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L938) | Cannot verify @trpc/server#TRPCError code |
| 19 | `TRPC-010` | [server/routers.ts:960](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L960) | Cannot verify @trpc/server#TRPCError code |
| 20 | `TRPC-010` | [server/routers.ts:1098](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L1098) | A condition decides whether @trpc/server#TRPCError runs |
| 21 | `TRPC-010` | [server/routers.ts:1124](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L1124) | A condition decides whether @trpc/server#TRPCError runs |
| 22 | `TRPC-010` | [server/routers.ts:1147](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L1147) | A condition decides whether @trpc/server#TRPCError runs |
| 23 | `TRPC-010` | [server/routers.ts:1215](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L1215) | A condition decides whether @trpc/server#TRPCError runs |
| 24 | `TRPC-011` | [server/\_core/heartbeat.ts:47](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/heartbeat.ts#L47) | A condition decides whether @trpc/server#TRPCError runs |
| 25 | `TRPC-011` | [server/\_core/heartbeat.ts:54](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/heartbeat.ts#L54) | A condition decides whether @trpc/server#TRPCError runs |
| 26 | `TRPC-011` | [server/\_core/heartbeat.ts:117](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/heartbeat.ts#L117) | Cannot verify @trpc/server#TRPCError code |
| 27 | `TRPC-011` | [server/\_core/notification.ts:42](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/notification.ts#L42) | A condition decides whether @trpc/server#TRPCError runs |
| 28 | `TRPC-011` | [server/\_core/notification.ts:49](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/notification.ts#L49) | A condition decides whether @trpc/server#TRPCError runs |
| 29 | `TRPC-011` | [server/\_core/notification.ts:70](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/notification.ts#L70) | A condition decides whether @trpc/server#TRPCError runs |
| 30 | `TRPC-011` | [server/\_core/notification.ts:77](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/notification.ts#L77) | A condition decides whether @trpc/server#TRPCError runs |
| 31 | `TRPC-011` | [server/\_core/trpc.ts:58](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/trpc.ts#L58) | A condition decides whether @trpc/server#TRPCError runs |
| 32 | `TRPC-011` | [server/routers.ts:379](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L379) | A condition decides whether @trpc/server#TRPCError runs |
| 33 | `TRPC-011` | [server/routers.ts:501](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L501) | A condition decides whether @trpc/server#TRPCError runs |
| 34 | `TRPC-011` | [server/routers.ts:1098](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L1098) | A condition decides whether @trpc/server#TRPCError runs |
| 35 | `TRPC-011` | [server/routers.ts:1124](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L1124) | A condition decides whether @trpc/server#TRPCError runs |
| 36 | `TRPC-011` | [server/routers.ts:1147](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L1147) | A condition decides whether @trpc/server#TRPCError runs |
| 37 | `TRPC-011` | [server/routers.ts:1215](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L1215) | A condition decides whether @trpc/server#TRPCError runs |
| 38 | `TRPC-012` | [server/\_core/heartbeat.ts:47](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/heartbeat.ts#L47) | A condition decides whether @trpc/server#TRPCError runs |
| 39 | `TRPC-012` | [server/\_core/heartbeat.ts:54](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/heartbeat.ts#L54) | A condition decides whether @trpc/server#TRPCError runs |
| 40 | `TRPC-012` | [server/\_core/notification.ts:42](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/notification.ts#L42) | A condition decides whether @trpc/server#TRPCError runs |
| 41 | `TRPC-012` | [server/\_core/notification.ts:49](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/notification.ts#L49) | A condition decides whether @trpc/server#TRPCError runs |
| 42 | `TRPC-012` | [server/\_core/notification.ts:70](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/notification.ts#L70) | A condition decides whether @trpc/server#TRPCError runs |
| 43 | `TRPC-012` | [server/\_core/notification.ts:77](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/notification.ts#L77) | A condition decides whether @trpc/server#TRPCError runs |
| 44 | `TRPC-012` | [server/\_core/trpc.ts:58](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/_core/trpc.ts#L58) | A condition decides whether @trpc/server#TRPCError runs |
| 45 | `TRPC-012` | [server/routers.ts:379](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L379) | A condition decides whether @trpc/server#TRPCError runs |
| 46 | `TRPC-012` | [server/routers.ts:501](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L501) | A condition decides whether @trpc/server#TRPCError runs |
| 47 | `TRPC-012` | [server/routers.ts:1098](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L1098) | A condition decides whether @trpc/server#TRPCError runs |
| 48 | `TRPC-012` | [server/routers.ts:1124](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L1124) | A condition decides whether @trpc/server#TRPCError runs |
| 49 | `TRPC-012` | [server/routers.ts:1147](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L1147) | A condition decides whether @trpc/server#TRPCError runs |
| 50 | `TRPC-012` | [server/routers.ts:1215](https://github.com/0xaje/NimiqArena/blob/b5ff450ad9f928bb0b14a03502f5d60d33b4ed91/server/routers.ts#L1215) | A condition decides whether @trpc/server#TRPCError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@trpc/server` | 11.18.0 | 0 | 109 | 44 | 0 |
| `react` | 19.2.1 | 0 | 140 | 0 | 0 |
| `zod` | 4.1.12 | 0 | 96 | 0 | 0 |
| `vitest` | 2.1.9 | 0 | 0 | 0 | 57 |
| `drizzle-orm` | 0.44.7 | 0 | 0 | 0 | 35 |
| `express` | 4.21.2 | 0 | 0 | 0 | 22 |
| `@vitejs/plugin-react` | 5.0.4 | 0 | 0 | 0 | 6 |
| `mysql2` | 3.23.3 | 0 | 0 | 4 | 0 |
| `@tanstack/react-query` | 5.101.4 | 0 | 3 | 0 | 0 |
| `axios` | 1.12.2 | 0 | 2 | 0 | 1 |
| `jose` | 6.1.0 | 0 | 3 | 0 | 0 |
| `react-hook-form` | 7.64.0 | 0 | 0 | 2 | 0 |
| `react-dom` | 19.2.1 | 0 | 1 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1111.0 | 0 | 0 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.14 | 0 | 0 | 0 | 0 |
| `vite` | 7.1.9 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **354** | **50** | **121** |

<details>
<summary>Results by rule (53 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 0 | 0 | 11 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 0 | 3 |
| [`DRIZZLE-023`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 0 | 0 | 10 |
| [`DRIZZLE-024`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 0 | 0 | 10 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 2 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 9 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 4 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 2 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 0 | 2 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 2 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 10 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 42 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 14 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 72 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 34 | 16 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 36 | 14 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 37 | 13 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 31 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 11 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 14 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 47 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 45 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.0.4 (rules cover 6.x), `drizzle-orm` 0.44.7 (rules cover 0.x), `express` 4.21.2 (rules cover 5.x), `vite` 7.1.9 (rules cover 8.x), `vitest` 2.1.9 (rules cover 5.x).
- **No matching code.** The rules for `@aws-sdk/client-s3`, `date-fns`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 71 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@hookform/resolvers`, `@nimiq/hub-api`, `@nimiq/mini-app-sdk`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@trpc/client`, `@trpc/react-query`, `@types/express`, `@types/google.maps`, `@types/node`, `@types/react`, `@types/react-dom`, `add`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `cookie`, `dotenv`, `drizzle-kit`, `embla-carousel-react`, `esbuild`, `framer-motion`, `input-otp`, `lucide-react`, `nanoid`, `next-themes`, `pnpm`, `postcss`, `prettier`, `react-day-picker`, `react-resizable-panels`, `recharts`, `sonner`, `streamdown`, `superjson`, `tailwind-merge`, `tailwindcss-animate`, `tsx`, `tw-animate-css`, `typescript`, `vaul`, `vite-plugin-manus-runtime`, `wouter`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/0xaje/NimiqArena.git
cd NimiqArena
git checkout b5ff450ad9f928bb0b14a03502f5d60d33b4ed91
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
