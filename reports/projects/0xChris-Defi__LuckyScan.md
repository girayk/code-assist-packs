# 0xChris-Defi/LuckyScan

The scan reported no problems. 46 of the 741 checks stayed open.

| | |
|---|---|
| Project | [0xChris-Defi/LuckyScan](https://github.com/0xChris-Defi/LuckyScan), "A crypto divination platform combining traditional fortune-telling methods (I Ching, Tarot, Astrology) with blockchain data analysis" |
| Commit | [`758e313`](https://github.com/0xChris-Defi/LuckyScan/tree/758e313cd23836d617cdfc100b43d84d2daaed0e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 218 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 741 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 574 | The code follows the rule |
| Open | 46 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 121 | The rule does not concern this place or the installed version |
| **Total** | **741** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [0xChris-Defi__LuckyScan.csv](0xChris-Defi__LuckyScan.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 32 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **46** | |

<details>
<summary>All 46 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [client/src/components/admin/TGBotStats.tsx:137](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/client/src/components/admin/TGBotStats.tsx#L137) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [client/src/components/admin/TGBotStats.tsx:195](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/client/src/components/admin/TGBotStats.tsx#L195) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [client/src/components/admin/TGBotStats.tsx:257](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/client/src/components/admin/TGBotStats.tsx#L257) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [client/src/pages/ComponentShowcase.tsx:485](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/client/src/pages/ComponentShowcase.tsx#L485) | A condition decides whether date-fns#format runs |
| 5 | `DATEFNS-008` | [client/src/pages/ComponentShowcase.tsx:508](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/client/src/pages/ComponentShowcase.tsx#L508) | A condition decides whether date-fns#format runs |
| 6 | `DATEFNS-008` | [client/src/pages/ComponentShowcase.tsx:530](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/client/src/pages/ComponentShowcase.tsx#L530) | A condition decides whether date-fns#format runs |
| 7 | `MYSQL2-002` | [check\_webhook.mjs:5](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/check_webhook.mjs#L5) | Cannot verify mysql2/promise#default.createConnection ssl |
| 8 | `MYSQL2-002` | [scripts/clean\_duplicate\_addresses.mjs:11](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/scripts/clean_duplicate_addresses.mjs#L11) | Cannot verify mysql2/promise#default.createConnection ssl |
| 9 | `MYSQL2-002` | [scripts/clean\_price\_cache\_duplicates.mjs:12](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/scripts/clean_price_cache_duplicates.mjs#L12) | Cannot verify mysql2/promise#default.createConnection ssl |
| 10 | `MYSQL2-002` | [seed-site-config.mjs:102](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/seed-site-config.mjs#L102) | Cannot verify mysql2/promise#default.createConnection ssl |
| 11 | `MYSQL2-003` | [check\_webhook.mjs:5](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/check_webhook.mjs#L5) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 12 | `MYSQL2-003` | [scripts/clean\_duplicate\_addresses.mjs:11](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/scripts/clean_duplicate_addresses.mjs#L11) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 13 | `MYSQL2-003` | [scripts/clean\_price\_cache\_duplicates.mjs:12](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/scripts/clean_price_cache_duplicates.mjs#L12) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 14 | `MYSQL2-003` | [seed-site-config.mjs:102](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/seed-site-config.mjs#L102) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 15 | `PASSPORT-003` | [server/oauthRouter.ts:35](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/oauthRouter.ts#L35) | A condition decides whether passport#default.use runs |
| 16 | `PASSPORT-003` | [server/oauthRouter.ts:119](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/oauthRouter.ts#L119) | A condition decides whether passport#default.use runs |
| 17 | `RHF-001` | [client/src/components/ui/form.tsx:40](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/client/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 18 | `RHF-010` | [client/src/components/ui/form.tsx:40](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/client/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 19 | `TRPC-009` | [server/\_core/trpc.ts:6](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/_core/trpc.ts#L6) | Cannot verify @trpc/server#initTRPC.context transformer |
| 20 | `TRPC-010` | [server/\_core/notification.ts:44](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/_core/notification.ts#L44) | A condition decides whether @trpc/server#TRPCError runs |
| 21 | `TRPC-010` | [server/\_core/notification.ts:51](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/_core/notification.ts#L51) | A condition decides whether @trpc/server#TRPCError runs |
| 22 | `TRPC-010` | [server/\_core/notification.ts:72](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/_core/notification.ts#L72) | A condition decides whether @trpc/server#TRPCError runs |
| 23 | `TRPC-010` | [server/\_core/notification.ts:79](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/_core/notification.ts#L79) | A condition decides whether @trpc/server#TRPCError runs |
| 24 | `TRPC-010` | [server/adminRouter.ts:744](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/adminRouter.ts#L744) | A condition decides whether @trpc/server#TRPCError runs |
| 25 | `TRPC-010` | [server/adminRouter.ts:825](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/adminRouter.ts#L825) | A condition decides whether @trpc/server#TRPCError runs |
| 26 | `TRPC-010` | [server/adminRouter.ts:1122](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/adminRouter.ts#L1122) | A condition decides whether @trpc/server#TRPCError runs |
| 27 | `TRPC-010` | [server/walletAuth.ts:89](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/walletAuth.ts#L89) | A condition decides whether @trpc/server#TRPCError runs |
| 28 | `TRPC-010` | [server/walletAuth.ts:111](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/walletAuth.ts#L111) | A condition decides whether @trpc/server#TRPCError runs |
| 29 | `TRPC-011` | [server/\_core/notification.ts:44](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/_core/notification.ts#L44) | A condition decides whether @trpc/server#TRPCError runs |
| 30 | `TRPC-011` | [server/\_core/notification.ts:51](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/_core/notification.ts#L51) | A condition decides whether @trpc/server#TRPCError runs |
| 31 | `TRPC-011` | [server/\_core/notification.ts:72](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/_core/notification.ts#L72) | A condition decides whether @trpc/server#TRPCError runs |
| 32 | `TRPC-011` | [server/\_core/notification.ts:79](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/_core/notification.ts#L79) | A condition decides whether @trpc/server#TRPCError runs |
| 33 | `TRPC-011` | [server/adminRouter.ts:744](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/adminRouter.ts#L744) | A condition decides whether @trpc/server#TRPCError runs |
| 34 | `TRPC-011` | [server/adminRouter.ts:825](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/adminRouter.ts#L825) | A condition decides whether @trpc/server#TRPCError runs |
| 35 | `TRPC-011` | [server/adminRouter.ts:1122](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/adminRouter.ts#L1122) | A condition decides whether @trpc/server#TRPCError runs |
| 36 | `TRPC-011` | [server/walletAuth.ts:89](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/walletAuth.ts#L89) | A condition decides whether @trpc/server#TRPCError runs |
| 37 | `TRPC-011` | [server/walletAuth.ts:111](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/walletAuth.ts#L111) | A condition decides whether @trpc/server#TRPCError runs |
| 38 | `TRPC-012` | [server/\_core/notification.ts:44](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/_core/notification.ts#L44) | A condition decides whether @trpc/server#TRPCError runs |
| 39 | `TRPC-012` | [server/\_core/notification.ts:51](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/_core/notification.ts#L51) | A condition decides whether @trpc/server#TRPCError runs |
| 40 | `TRPC-012` | [server/\_core/notification.ts:72](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/_core/notification.ts#L72) | A condition decides whether @trpc/server#TRPCError runs |
| 41 | `TRPC-012` | [server/\_core/notification.ts:79](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/_core/notification.ts#L79) | A condition decides whether @trpc/server#TRPCError runs |
| 42 | `TRPC-012` | [server/adminRouter.ts:744](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/adminRouter.ts#L744) | A condition decides whether @trpc/server#TRPCError runs |
| 43 | `TRPC-012` | [server/adminRouter.ts:825](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/adminRouter.ts#L825) | A condition decides whether @trpc/server#TRPCError runs |
| 44 | `TRPC-012` | [server/adminRouter.ts:1122](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/adminRouter.ts#L1122) | A condition decides whether @trpc/server#TRPCError runs |
| 45 | `TRPC-012` | [server/walletAuth.ts:89](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/walletAuth.ts#L89) | A condition decides whether @trpc/server#TRPCError runs |
| 46 | `TRPC-012` | [server/walletAuth.ts:111](https://github.com/0xChris-Defi/LuckyScan/blob/758e313cd23836d617cdfc100b43d84d2daaed0e/server/walletAuth.ts#L111) | A condition decides whether @trpc/server#TRPCError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@trpc/server` | 11.8.1 | 0 | 245 | 28 | 0 |
| `zod` | 4.3.6 | 0 | 166 | 0 | 0 |
| `react` | 19.2.3 | 0 | 112 | 0 | 0 |
| `drizzle-orm` | 0.44.7 | 0 | 0 | 0 | 50 |
| `express` | 4.22.1 | 0 | 0 | 0 | 41 |
| `mysql2` | 3.16.1 | 0 | 14 | 8 | 0 |
| `axios` | 1.13.3 | 0 | 11 | 0 | 4 |
| `passport` | 0.7.0 | 0 | 13 | 2 | 0 |
| `helmet` | 8.1.0 | 0 | 0 | 0 | 14 |
| `date-fns` | 4.1.0 | 0 | 2 | 6 | 0 |
| `@vitejs/plugin-react` | 5.1.2 | 0 | 0 | 0 | 6 |
| `vitest` | 2.1.9 | 0 | 0 | 0 | 6 |
| `@tanstack/react-query` | 5.90.20 | 0 | 5 | 0 | 0 |
| `jose` | 6.1.0 | 0 | 3 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 2 | 0 | 0 |
| `react-hook-form` | 7.71.1 | 0 | 0 | 2 | 0 |
| `react-dom` | 19.2.3 | 0 | 1 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.975.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **574** | **46** | **121** |

<details>
<summary>Results by rule (84 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 3 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 2 | 6 | 0 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 0 | 0 | 19 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 0 | 5 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 14 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-023`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 0 | 0 | 5 |
| [`DRIZZLE-024`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 0 | 0 | 5 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 2 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 15 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 6 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 2 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 11 |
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
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 0 | 4 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 4 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 5 | 0 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 9 | 0 | 0 |
| [`PASSPORT-002`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L180-L183) | 0 | 4 | 0 | 0 |
| [`PASSPORT-003`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L66) | 0 | 0 | 2 | 0 |
| [`PASSPORT-004`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L32-L35) | 0 | 4 | 0 | 0 |
| [`PASSPORT-005`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L147-L149) | 0 | 4 | 0 | 0 |
| [`PASSPORT-006`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/initialize.js#L48-L63) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 9 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 30 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 17 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 55 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 81 | 9 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 81 | 9 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 81 | 9 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 5 |
| [`VITEST-006`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L380-L400) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 56 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 11 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 6 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 93 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.1.2 (rules cover 6.x), `drizzle-orm` 0.44.7 (rules cover 0.x), `express` 4.22.1 (rules cover 5.x), `helmet` 8.1.0 (rules cover 9.x), `vite` 7.3.1 (rules cover 8.x), `vitest` 2.1.9 (rules cover 5.x).
- **No matching code.** The rules for `@aws-sdk/client-s3`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 97 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@builder.io/vite-plugin-jsx-loc`, `@hookform/resolvers`, `@napi-rs/canvas`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@radix-ui/react-visually-hidden`, `@rainbow-me/rainbowkit`, `@solana/wallet-adapter-base`, `@solana/wallet-adapter-react`, `@solana/wallet-adapter-react-ui`, `@solana/wallet-adapter-wallets`, `@solana/web3.js`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@trpc/client`, `@trpc/react-query`, `@types/cors`, `@types/express`, `@types/express-session`, `@types/google.maps`, `@types/node`, `@types/passport`, `@types/passport-google-oauth20`, `@types/passport-twitter`, `@types/react`, `@types/react-dom`, `add`, `autoprefixer`, `bs58`, `class-variance-authority`, `clsx`, `cmdk`, `cookie`, `dotenv`, `drizzle-kit`, `embla-carousel-react`, `esbuild`, `express-rate-limit`, `express-session`, `framer-motion`, `html-to-image`, `input-otp`, `lucide-react`, `lunar-typescript`, `nanoid`, `next-themes`, `passport-google-oauth20`, `passport-twitter`, `pnpm`, `postcss`, `prettier`, `react-day-picker`, `react-resizable-panels`, `recharts`, `satori`, `sharp`, `siwe`, `sonner`, `streamdown`, `superjson`, `tailwind-merge`, `tailwindcss-animate`, `telegraf`, `tsx`, `tw-animate-css`, `tweetnacl`, `typescript`, `vaul`, `viem`, `vite-plugin-manus-runtime`, `wagmi`, `wouter`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/0xChris-Defi/LuckyScan.git
cd LuckyScan
git checkout 758e313cd23836d617cdfc100b43d84d2daaed0e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
