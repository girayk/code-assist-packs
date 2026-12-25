# fatihkunak/nichevo

The scan reported no problems. 65 of the 495 checks stayed open.

| | |
|---|---|
| Project | [fatihkunak/nichevo](https://github.com/fatihkunak/nichevo) |
| Commit | [`406ca1c`](https://github.com/fatihkunak/nichevo/tree/406ca1cc391860d00ef4bfd990d2c192128fae4f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 163 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 495 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 362 | The code follows the rule |
| Open | 65 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 68 | The rule does not concern this place or the installed version |
| **Total** | **495** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [fatihkunak__nichevo.csv](fatihkunak__nichevo.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 47 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 18 | It is added in a way that the source does not show completely. |
| **Total** | **65** | |

<details>
<summary>All 65 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-011` | [server/db.ts:12](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/server/db.ts#L12) | A condition decides whether drizzle-orm/mysql2#drizzle runs |
| 2 | `FASTIFY-014` | [nichevo-backend/src/app.ts:249](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L249) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-014` | [nichevo-backend/src/app.ts:254](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L254) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [nichevo-backend/src/app.ts:259](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L259) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-014` | [nichevo-backend/src/app.ts:284](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L284) | Cannot verify fastify#default handlerTimeout |
| 6 | `FASTIFY-014` | [nichevo-backend/src/app.ts:299](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L299) | Cannot verify fastify#default handlerTimeout |
| 7 | `FASTIFY-014` | [nichevo-backend/src/app.ts:324](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L324) | Cannot verify fastify#default handlerTimeout |
| 8 | `FASTIFY-014` | [nichevo-backend/src/app.ts:343](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L343) | Cannot verify fastify#default handlerTimeout |
| 9 | `FASTIFY-014` | [nichevo-backend/src/app.ts:345](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L345) | Cannot verify fastify#default handlerTimeout |
| 10 | `FASTIFY-014` | [nichevo-backend/src/app.ts:355](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L355) | Cannot verify fastify#default handlerTimeout |
| 11 | `FASTIFY-014` | [nichevo-backend/src/app.ts:396](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L396) | Cannot verify fastify#default handlerTimeout |
| 12 | `FASTIFY-014` | [nichevo-backend/src/app.ts:455](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L455) | Cannot verify fastify#default handlerTimeout |
| 13 | `FASTIFY-014` | [nichevo-backend/src/app.ts:474](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L474) | Cannot verify fastify#default handlerTimeout |
| 14 | `FASTIFY-016` | [nichevo-backend/src/app.ts:249](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L249) | Cannot verify fastify#default bodyLimit |
| 15 | `FASTIFY-016` | [nichevo-backend/src/app.ts:254](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L254) | Cannot verify fastify#default bodyLimit |
| 16 | `FASTIFY-016` | [nichevo-backend/src/app.ts:259](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L259) | Cannot verify fastify#default bodyLimit |
| 17 | `FASTIFY-016` | [nichevo-backend/src/app.ts:284](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L284) | Cannot verify fastify#default bodyLimit |
| 18 | `FASTIFY-016` | [nichevo-backend/src/app.ts:299](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L299) | Cannot verify fastify#default bodyLimit |
| 19 | `FASTIFY-016` | [nichevo-backend/src/app.ts:324](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L324) | Cannot verify fastify#default bodyLimit |
| 20 | `FASTIFY-016` | [nichevo-backend/src/app.ts:343](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L343) | Cannot verify fastify#default bodyLimit |
| 21 | `FASTIFY-016` | [nichevo-backend/src/app.ts:345](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L345) | Cannot verify fastify#default bodyLimit |
| 22 | `FASTIFY-016` | [nichevo-backend/src/app.ts:355](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L355) | Cannot verify fastify#default bodyLimit |
| 23 | `FASTIFY-016` | [nichevo-backend/src/app.ts:396](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L396) | Cannot verify fastify#default bodyLimit |
| 24 | `FASTIFY-016` | [nichevo-backend/src/app.ts:455](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L455) | Cannot verify fastify#default bodyLimit |
| 25 | `FASTIFY-016` | [nichevo-backend/src/app.ts:474](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L474) | Cannot verify fastify#default bodyLimit |
| 26 | `FASTIFY-021` | [nichevo-backend/src/app.ts:249](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L249) | Cannot verify fastify#default schema.body |
| 27 | `FASTIFY-021` | [nichevo-backend/src/app.ts:254](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L254) | Cannot verify fastify#default schema.body |
| 28 | `FASTIFY-021` | [nichevo-backend/src/app.ts:343](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L343) | Cannot verify fastify#default schema.body |
| 29 | `FASTIFY-021` | [nichevo-backend/src/app.ts:345](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L345) | Cannot verify fastify#default schema.body |
| 30 | `FASTIFY-021` | [nichevo-backend/src/app.ts:355](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/app.ts#L355) | Cannot verify fastify#default schema.body |
| 31 | `PG-001` | [nichevo-backend/test/setup.ts:19](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/test/setup.ts#L19) | A condition decides whether pg#default.Client runs |
| 32 | `PG-002` | [nichevo-backend/src/server.ts:55](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/server.ts#L55) | Unresolved argument of pg#default.Pool |
| 33 | `PG-004` | [nichevo-backend/src/migrate.ts:22](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/migrate.ts#L22) | Unresolved condition argument of pg#default.Client |
| 34 | `PG-004` | [nichevo-backend/src/migrate.ts:29](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/migrate.ts#L29) | Unresolved condition argument of pg#default.Client |
| 35 | `PG-004` | [nichevo-backend/test/setup.ts:19](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/test/setup.ts#L19) | A condition decides whether pg#default.Client runs |
| 36 | `PG-005` | [nichevo-backend/src/server.ts:55](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/server.ts#L55) | Unresolved argument of pg#default.Pool |
| 37 | `PG-006` | [nichevo-backend/src/migrate.ts:22](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/migrate.ts#L22) | Unresolved argument of pg#default.Client |
| 38 | `PG-006` | [nichevo-backend/src/migrate.ts:29](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/migrate.ts#L29) | Unresolved argument of pg#default.Client |
| 39 | `PG-006` | [nichevo-backend/src/server.ts:55](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/server.ts#L55) | Unresolved argument of pg#default.Pool |
| 40 | `PG-006` | [nichevo-backend/test/setup.ts:19](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/test/setup.ts#L19) | A condition decides whether pg#default.Client runs |
| 41 | `PG-008` | [nichevo-backend/src/migrate.ts:22](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/migrate.ts#L22) | Cannot verify pg#default.Client text |
| 42 | `PG-008` | [nichevo-backend/src/migrate.ts:29](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/migrate.ts#L29) | Cannot verify pg#default.Client text |
| 43 | `PG-008` | [nichevo-backend/src/server.ts:55](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/server.ts#L55) | Cannot verify pg#default.Pool text |
| 44 | `PG-008` | [nichevo-backend/test/setup.ts:19](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/test/setup.ts#L19) | A condition decides whether pg#default.Client runs |
| 45 | `PG-010` | [nichevo-backend/src/migrate.ts:22](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/migrate.ts#L22) | Unresolved condition argument of pg#default.Client |
| 46 | `PG-010` | [nichevo-backend/src/migrate.ts:29](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/migrate.ts#L29) | Unresolved condition argument of pg#default.Client |
| 47 | `PG-010` | [nichevo-backend/src/server.ts:55](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/server.ts#L55) | Unresolved argument of pg#default.Pool |
| 48 | `PG-010` | [nichevo-backend/test/setup.ts:19](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/test/setup.ts#L19) | A condition decides whether pg#default.Client runs |
| 49 | `PG-011` | [nichevo-backend/src/migrate.ts:10](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/migrate.ts#L10) | Cannot verify pg#default.Client sslnegotiation |
| 50 | `PG-011` | [nichevo-backend/test/setup.ts:15](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/test/setup.ts#L15) | Cannot verify pg#default.Client sslnegotiation |
| 51 | `PG-019` | [nichevo-backend/src/server.ts:55](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/nichevo-backend/src/server.ts#L55) | Unresolved argument of pg#default.Pool |
| 52 | `TQ-QUERY-002` | [app/\_layout.tsx:111](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/app/_layout.tsx#L111) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 53 | `TRPC-009` | [server/\_core/trpc.ts:6](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/server/_core/trpc.ts#L6) | Cannot verify @trpc/server#initTRPC.context transformer |
| 54 | `TRPC-010` | [server/\_core/notification.ts:39](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/server/_core/notification.ts#L39) | A condition decides whether @trpc/server#TRPCError runs |
| 55 | `TRPC-010` | [server/\_core/notification.ts:46](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/server/_core/notification.ts#L46) | A condition decides whether @trpc/server#TRPCError runs |
| 56 | `TRPC-010` | [server/\_core/notification.ts:65](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/server/_core/notification.ts#L65) | A condition decides whether @trpc/server#TRPCError runs |
| 57 | `TRPC-010` | [server/\_core/notification.ts:72](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/server/_core/notification.ts#L72) | A condition decides whether @trpc/server#TRPCError runs |
| 58 | `TRPC-011` | [server/\_core/notification.ts:39](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/server/_core/notification.ts#L39) | A condition decides whether @trpc/server#TRPCError runs |
| 59 | `TRPC-011` | [server/\_core/notification.ts:46](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/server/_core/notification.ts#L46) | A condition decides whether @trpc/server#TRPCError runs |
| 60 | `TRPC-011` | [server/\_core/notification.ts:65](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/server/_core/notification.ts#L65) | A condition decides whether @trpc/server#TRPCError runs |
| 61 | `TRPC-011` | [server/\_core/notification.ts:72](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/server/_core/notification.ts#L72) | A condition decides whether @trpc/server#TRPCError runs |
| 62 | `TRPC-012` | [server/\_core/notification.ts:39](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/server/_core/notification.ts#L39) | A condition decides whether @trpc/server#TRPCError runs |
| 63 | `TRPC-012` | [server/\_core/notification.ts:46](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/server/_core/notification.ts#L46) | A condition decides whether @trpc/server#TRPCError runs |
| 64 | `TRPC-012` | [server/\_core/notification.ts:65](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/server/_core/notification.ts#L65) | A condition decides whether @trpc/server#TRPCError runs |
| 65 | `TRPC-012` | [server/\_core/notification.ts:72](https://github.com/fatihkunak/nichevo/blob/406ca1cc391860d00ef4bfd990d2c192128fae4f/server/_core/notification.ts#L72) | A condition decides whether @trpc/server#TRPCError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.0 | 0 | 118 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 78 | 21 | 14 |
| `zod` | 4.6.7 | 0 | 87 | 0 | 0 |
| `fastify` | 5.12.7 | 0 | 17 | 29 | 36 |
| `@trpc/server` | 11.17.0 | 0 | 14 | 13 | 0 |
| `vitest` | 5.1.1 | 0 | 25 | 0 | 0 |
| `express` | 4.22.3 | 0 | 0 | 0 | 12 |
| `jose` | 6.1.0, 6.2.12 | 0 | 11 | 0 | 1 |
| `nodemailer` | 10.6.1 | 0 | 5 | 0 | 4 |
| `drizzle-orm` | 0.45.4 | 0 | 3 | 1 | 0 |
| `@tanstack/react-query` | 5.100.9 | 0 | 2 | 1 | 0 |
| `axios` | 1.21.1 | 0 | 2 | 0 | 1 |
| `mysql2` | 3.22.3 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **362** | **65** | **68** |

<details>
<summary>Results by rule (71 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-023`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-024`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 4 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 4 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 1 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 18 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 6 | 12 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 18 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 6 | 12 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 1 | 5 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 3 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 4 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 3 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 10 | 1 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 2 | 1 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 8 | 3 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 2 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 10 | 4 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 4 | 10 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 14 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 10 | 4 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 2 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 2 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 2 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 2 | 1 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 11 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 2 | 0 | 1 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 1 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 26 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 13 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 76 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 4 | 4 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 4 | 4 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 4 | 4 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 24 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 29 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 5 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 48 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.22.3 (rules cover 5.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 7.3.8 (rules cover 8.x).
- **No matching code.** The rules for `mysql2`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 67 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@expo/dom-webview`, `@expo/ngrok`, `@expo/vector-icons`, `@react-native-async-storage/async-storage`, `@react-navigation/bottom-tabs`, `@react-navigation/elements`, `@react-navigation/native`, `@trpc/client`, `@trpc/react-query`, `@types/cookie`, `@types/express`, `@types/node`, `@types/nodemailer`, `@types/pg`, `@types/qrcode`, `@types/react`, `clsx`, `concurrently`, `cookie`, `cross-env`, `dotenv`, `drizzle-kit`, `esbuild`, `eslint`, `eslint-config-expo`, `expo`, `expo-asset`, `expo-audio`, `expo-build-properties`, `expo-constants`, `expo-file-system`, `expo-font`, `expo-haptics`, `expo-image`, `expo-keep-awake`, `expo-linear-gradient`, `expo-linking`, `expo-notifications`, `expo-print`, `expo-router`, `expo-secure-store`, `expo-sharing`, `expo-splash-screen`, `expo-status-bar`, `expo-symbols`, `expo-system-ui`, `expo-video`, `expo-web-browser`, `nativewind`, `playwright-core`, `prettier`, `qrcode`, `react-native`, `react-native-chart-kit`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-svg`, `react-native-web`, `react-native-webview`, `react-native-worklets`, `superjson`, `tailwind-merge`, `tsx`, `typescript`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/fatihkunak/nichevo.git
cd nichevo
git checkout 406ca1cc391860d00ef4bfd990d2c192128fae4f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
