# public/ducat

The scan reported no problems. 54 of the 288 checks stayed open.

| | |
|---|---|
| Project | [public/ducat](https://github.com/public/ducat), "Exact, fast, typed Money for TypeScript: integer minor units, bigint fallback, Stripe/Adyen views, allocation, cash rounding, Prisma helpers." |
| Commit | [`d68194d`](https://github.com/public/ducat/tree/d68194d9ecc6b9946753b5b469c180d28df0925c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 494 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 288 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 131 | The code follows the rule |
| Open | 54 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 103 | The rule does not concern this place or the installed version |
| **Total** | **288** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [public__ducat.csv](public__ducat.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 52 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **54** | |

<details>
<summary>All 54 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `KYSELY-002` | [test/kysely-scenario.ts:118](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/kysely-scenario.ts#L118) | Cannot verify kysely#Kysely dialect |
| 2 | `KYSELY-002` | [test/kysely-scenario.ts:432](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/kysely-scenario.ts#L432) | Cannot verify kysely#Kysely dialect |
| 3 | `KYSELY-002` | [test/kysely-scenario.ts:466](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/kysely-scenario.ts#L466) | Cannot verify kysely#Kysely dialect |
| 4 | `KYSELY-003` | [src/kysely.ts:231](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/src/kysely.ts#L231) | Unresolved argument of kysely#sql.lit |
| 5 | `KYSELY-003` | [src/kysely.ts:232](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/src/kysely.ts#L232) | Unresolved argument of kysely#sql.raw |
| 6 | `KYSELY-003` | [src/kysely.ts:394](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/src/kysely.ts#L394) | A condition decides whether kysely#sql.lit runs |
| 7 | `KYSELY-003` | [src/kysely.ts:408](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/src/kysely.ts#L408) | Unresolved argument of kysely#sql.lit |
| 8 | `KYSELY-003` | [src/kysely.ts:472](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/src/kysely.ts#L472) | Unresolved argument of kysely#sql.lit |
| 9 | `KYSELY-003` | [src/kysely.ts:477](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/src/kysely.ts#L477) | A condition decides whether kysely#sql.lit runs |
| 10 | `KYSELY-003` | [test/kysely-scenario.ts:127](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/kysely-scenario.ts#L127) | Unresolved argument of kysely#sql.raw |
| 11 | `MYSQL2-003` | [test/db/drizzle.test.ts:503](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/drizzle.test.ts#L503) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 12 | `MYSQL2-003` | [test/db/drizzle.test.ts:598](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/drizzle.test.ts#L598) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 13 | `MYSQL2-003` | [test/db/drizzle.test.ts:623](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/drizzle.test.ts#L623) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 14 | `MYSQL2-003` | [test/db/kysely.test.ts:43](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/kysely.test.ts#L43) | Cannot verify mysql2#createPool maxPreparedStatements |
| 15 | `MYSQL2-003` | [test/db/mysql.test.ts:23](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/mysql.test.ts#L23) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 16 | `MYSQL2-003` | [test/db/mysql.test.ts:67](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/mysql.test.ts#L67) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 17 | `MYSQL2-004` | [test/db/mysql.test.ts:47](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/mysql.test.ts#L47) | Unresolved argument of mysql2/promise#default.createConnection |
| 18 | `MYSQL2-004` | [test/db/mysql.test.ts:50](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/mysql.test.ts#L50) | Unresolved argument of mysql2/promise#default.createConnection |
| 19 | `MYSQL2-004` | [test/db/mysql.test.ts:53](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/mysql.test.ts#L53) | Unresolved argument of mysql2/promise#default.createConnection |
| 20 | `PG-004` | [test/db/pg-types.test.ts:33](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/pg-types.test.ts#L33) | Unresolved condition argument of pg#default.Client |
| 21 | `PG-004` | [test/db/postgres.test.ts:38](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/postgres.test.ts#L38) | Unresolved condition argument of pg#default.Client |
| 22 | `PG-004` | [test/db/postgres.test.ts:41](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/postgres.test.ts#L41) | Unresolved condition argument of pg#default.Client |
| 23 | `PG-004` | [test/db/postgres.test.ts:44](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/postgres.test.ts#L44) | Unresolved condition argument of pg#default.Client |
| 24 | `PG-006` | [test/db/pg-types.test.ts:33](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/pg-types.test.ts#L33) | Unresolved argument of pg#default.Client |
| 25 | `PG-006` | [test/db/postgres.test.ts:38](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/postgres.test.ts#L38) | Unresolved argument of pg#default.Client |
| 26 | `PG-006` | [test/db/postgres.test.ts:41](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/postgres.test.ts#L41) | Unresolved argument of pg#default.Client |
| 27 | `PG-006` | [test/db/postgres.test.ts:44](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/postgres.test.ts#L44) | Unresolved argument of pg#default.Client |
| 28 | `PG-008` | [test/db/pg-types.test.ts:33](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/pg-types.test.ts#L33) | Cannot verify pg#default.Client text |
| 29 | `PG-008` | [test/db/postgres.test.ts:38](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/postgres.test.ts#L38) | Cannot verify pg#default.Client text |
| 30 | `PG-008` | [test/db/postgres.test.ts:41](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/postgres.test.ts#L41) | Cannot verify pg#default.Client text |
| 31 | `PG-008` | [test/db/postgres.test.ts:44](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/postgres.test.ts#L44) | Cannot verify pg#default.Client text |
| 32 | `PG-010` | [test/db/pg-types.test.ts:33](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/pg-types.test.ts#L33) | Unresolved condition argument of pg#default.Client |
| 33 | `PG-010` | [test/db/postgres.test.ts:38](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/postgres.test.ts#L38) | Unresolved condition argument of pg#default.Client |
| 34 | `PG-010` | [test/db/postgres.test.ts:41](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/postgres.test.ts#L41) | Unresolved condition argument of pg#default.Client |
| 35 | `PG-010` | [test/db/postgres.test.ts:44](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/postgres.test.ts#L44) | Unresolved condition argument of pg#default.Client |
| 36 | `PG-011` | [test/db/drizzle.test.ts:384](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/drizzle.test.ts#L384) | Cannot verify pg#default.Client sslnegotiation |
| 37 | `PG-011` | [test/db/pg-types.test.ts:27](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/pg-types.test.ts#L27) | Cannot verify pg#default.Client sslnegotiation |
| 38 | `PG-011` | [test/db/pg-types.test.ts:42](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/pg-types.test.ts#L42) | Cannot verify pg#default.Client sslnegotiation |
| 39 | `PG-011` | [test/db/pg-types.test.ts:76](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/pg-types.test.ts#L76) | Cannot verify pg#default.Client sslnegotiation |
| 40 | `PG-011` | [test/db/pg-types.test.ts:178](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/pg-types.test.ts#L178) | Cannot verify pg#default.Client sslnegotiation |
| 41 | `PG-011` | [test/db/postgres.test.ts:25](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/postgres.test.ts#L25) | Cannot verify pg#default.Client sslnegotiation |
| 42 | `PG-011` | [test/db/postgres.test.ts:67](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/db/postgres.test.ts#L67) | Cannot verify pg#default.Client sslnegotiation |
| 43 | `TYPEORM-011` | [test/typeorm-scenario.ts:101](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/typeorm-scenario.ts#L101) | Unresolved argument of typeorm#DataSource |
| 44 | `VALIBOT-006` | [test/schema.test.ts:26](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/schema.test.ts#L26) | Cannot verify valibot#safeParse ~run |
| 45 | `VALIBOT-006` | [test/schema.test.ts:208](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/schema.test.ts#L208) | Cannot verify valibot#parse ~run |
| 46 | `VALIBOT-006` | [test/schema.test.ts:242](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/schema.test.ts#L242) | Cannot verify valibot#parse ~run |
| 47 | `VALIBOT-006` | [test/schema.test.ts:245](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/schema.test.ts#L245) | Cannot verify valibot#safeParse ~run |
| 48 | `VALIBOT-006` | [test/types.ts:152](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/types.ts#L152) | Cannot verify valibot#parse ~run |
| 49 | `VALIBOT-006` | [test/types.ts:167](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/types.ts#L167) | Cannot verify valibot#parse ~run |
| 50 | `VALIBOT-006` | [test/types.ts:169](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/test/types.ts#L169) | Cannot verify valibot#parse ~run |
| 51 | `VALIBOT-007` | [src/valibot.ts:56](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/src/valibot.ts#L56) | Cannot verify valibot#pipe ~run |
| 52 | `VALIBOT-007` | [src/valibot.ts:78](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/src/valibot.ts#L78) | Cannot verify valibot#pipe ~run |
| 53 | `VALIBOT-008` | [src/valibot.ts:56](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/src/valibot.ts#L56) | Unresolved argument of valibot#pipe |
| 54 | `VALIBOT-008` | [src/valibot.ts:78](https://github.com/public/ducat/blob/d68194d9ecc6b9946753b5b469c180d28df0925c/src/valibot.ts#L78) | Unresolved argument of valibot#pipe |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 0 | 65 | 23 | 14 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 71 |
| `mysql2` | 3.24.6 | 0 | 24 | 9 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 23 | 0 | 3 |
| `kysely` | 0.29.8 | 0 | 10 | 10 | 0 |
| `@prisma/client` | 6.19.3, 7.10.1 | 0 | 0 | 0 | 15 |
| `valibot` | 1.5.0 | 0 | 2 | 11 | 0 |
| `zod` | 4.6.7 | 0 | 5 | 0 | 0 |
| `typeorm` | 1.1.2 | 0 | 2 | 1 | 0 |
| **Total** | | **0** | **131** | **54** | **103** |

<details>
<summary>Results by rule (50 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 0 | 3 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 8 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 1 | 0 | 0 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 1 | 3 | 0 |
| [`KYSELY-003`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/raw-builder/sql.ts#L429-L441) | 0 | 0 | 7 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 8 | 0 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 6 | 0 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 6 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 5 | 3 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 12 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 11 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 7 | 4 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 7 | 4 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 4 | 7 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 11 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 7 | 4 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 7 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 7 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 5 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 5 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 11 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 2 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 2 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 2 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 2 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 2 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 2 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 2 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 1 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 7 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 2 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 2 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 15 |
| [`VITEST-005`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270) | 0 | 0 | 0 | 55 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-007`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2581-L2595) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.3 (rules cover 7.x), `vitest` 4.1.12 (rules cover 5.x).
- **No rule pack.** 37 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@codspeed/vitest-plugin`, `@formatjs/bigdecimal`, `@playwright/test`, `@rollup/plugin-node-resolve`, `@screeny05/ts-money`, `@stryker-mutator/core`, `@stryker-mutator/vitest-runner`, `@types/better-sqlite3`, `@types/big.js`, `@types/node`, `@types/pg`, `ajv`, `better-sqlite3`, `big.js`, `bigdecimal.js`, `bigint-money`, `bignumber.js`, `currency.js`, `decimal.js`, `decimal.js-light`, `dinero-v1`, `dinero.js`, `dnum`, `esbuild`, `ethers`, `fast-check`, `js-big-decimal`, `js-money`, `monetra`, `money-math`, `oxfmt`, `oxlint`, `pg-cursor`, `prisma`, `rollup`, `ts-money`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/public/ducat.git
cd ducat
git checkout d68194d9ecc6b9946753b5b469c180d28df0925c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
