# nestjs/store-kit

The scan reported no problems. 41 of the 259 checks stayed open.

| | |
|---|---|
| Project | [nestjs/store-kit](https://github.com/nestjs/store-kit), "Building blocks for the SQL stores that Nest packages ship: executors for pg, mysql2, Drizzle, TypeORM, Prisma, Kysely and MikroORM. Apps don't install it directly." |
| Commit | [`eb3ceab`](https://github.com/nestjs/store-kit/tree/eb3ceabdab1753d02e2877c47c9b714407e6133f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 114 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 259 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 195 | The code follows the rule |
| Open | 41 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 23 | The rule does not concern this place or the installed version |
| **Total** | **259** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nestjs__store-kit.csv](nestjs__store-kit.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 36 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| **Total** | **41** | |

<details>
<summary>All 41 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-007` | [tests/postgres/support.ts:109](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/postgres/support.ts#L109) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 2 | `DRIZZLE-007` | [tests/postgres/support.ts:212](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/postgres/support.ts#L212) | Unresolved argument of drizzle-orm/pglite#drizzle |
| 3 | `DRIZZLE-017` | [tests/mysql/support.ts:113](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/support.ts#L113) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 4 | `KYSELY-006` | [tests/mysql/support.ts:174](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/support.ts#L174) | Unresolved argument of kysely#Kysely.transaction |
| 5 | `KYSELY-006` | [tests/postgres/support.ts:170](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/postgres/support.ts#L170) | Unresolved argument of kysely#Kysely.transaction |
| 6 | `MYSQL2-002` | [tests/mysql/migrations.spec.ts:31](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/migrations.spec.ts#L31) | Cannot verify mysql2/promise#default.createPool ssl |
| 7 | `MYSQL2-002` | [tests/mysql/readiness.spec.ts:27](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/readiness.spec.ts#L27) | Cannot verify mysql2/promise#default.createPool ssl |
| 8 | `MYSQL2-002` | [tests/mysql/sql.spec.ts:179](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/sql.spec.ts#L179) | A condition decides whether mysql2/promise#default.createPool runs |
| 9 | `MYSQL2-002` | [tests/mysql/traps.spec.ts:33](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/traps.spec.ts#L33) | A condition decides whether mysql2/promise#default.createPool runs |
| 10 | `MYSQL2-003` | [tests/mysql/executors.spec.ts:134](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/executors.spec.ts#L134) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 11 | `MYSQL2-003` | [tests/mysql/executors.spec.ts:135](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/executors.spec.ts#L135) | Cannot verify mysql2#default.createPool maxPreparedStatements |
| 12 | `MYSQL2-003` | [tests/mysql/executors.spec.ts:164](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/executors.spec.ts#L164) | Cannot verify mysql2#default.createConnection maxPreparedStatements |
| 13 | `MYSQL2-003` | [tests/mysql/executors.spec.ts:187](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/executors.spec.ts#L187) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 14 | `MYSQL2-003` | [tests/mysql/executors.spec.ts:207](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/executors.spec.ts#L207) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 15 | `MYSQL2-003` | [tests/mysql/executors.spec.ts:283](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/executors.spec.ts#L283) | Cannot verify mysql2#default.createPool maxPreparedStatements |
| 16 | `MYSQL2-003` | [tests/mysql/migrations.spec.ts:31](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/migrations.spec.ts#L31) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 17 | `MYSQL2-003` | [tests/mysql/readiness.spec.ts:27](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/readiness.spec.ts#L27) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 18 | `MYSQL2-003` | [tests/mysql/readiness.spec.ts:205](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/readiness.spec.ts#L205) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 19 | `MYSQL2-003` | [tests/mysql/sql.spec.ts:179](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/sql.spec.ts#L179) | A condition decides whether mysql2/promise#default.createPool runs |
| 20 | `MYSQL2-003` | [tests/mysql/support.ts:73](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/support.ts#L73) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 21 | `MYSQL2-003` | [tests/mysql/support.ts:107](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/support.ts#L107) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 22 | `MYSQL2-003` | [tests/mysql/support.ts:169](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/support.ts#L169) | Cannot verify mysql2#default.createPool maxPreparedStatements |
| 23 | `MYSQL2-003` | [tests/mysql/support.ts:188](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/support.ts#L188) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 24 | `MYSQL2-003` | [tests/mysql/support.ts:276](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/support.ts#L276) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 25 | `MYSQL2-003` | [tests/mysql/traps.spec.ts:33](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/traps.spec.ts#L33) | A condition decides whether mysql2/promise#default.createPool runs |
| 26 | `MYSQL2-003` | [tests/support/mysql.ts:121](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/support/mysql.ts#L121) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 27 | `MYSQL2-004` | [tests/mysql/migrations.spec.ts:309](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/migrations.spec.ts#L309) | Unresolved argument of mysql2/promise#default.createPool |
| 28 | `MYSQL2-004` | [tests/mysql/migrations.spec.ts:315](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/migrations.spec.ts#L315) | Unresolved argument of mysql2/promise#default.createPool |
| 29 | `MYSQL2-004` | [tests/mysql/support.ts:195](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/mysql/support.ts#L195) | A condition decides whether mysql2/promise#default.createConnection runs |
| 30 | `PG-002` | [tests/postgres/support.ts:239](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/postgres/support.ts#L239) | Unresolved argument of pg#default.Pool |
| 31 | `PG-004` | [tests/testing/sql-executor-contract.spec.ts:121](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/testing/sql-executor-contract.spec.ts#L121) | Unresolved condition argument of pg#default.Client |
| 32 | `PG-005` | [tests/postgres/support.ts:239](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/postgres/support.ts#L239) | Unresolved argument of pg#default.Pool |
| 33 | `PG-006` | [tests/postgres/support.ts:239](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/postgres/support.ts#L239) | Unresolved argument of pg#default.Pool |
| 34 | `PG-006` | [tests/testing/sql-executor-contract.spec.ts:121](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/testing/sql-executor-contract.spec.ts#L121) | Unresolved argument of pg#default.Client |
| 35 | `PG-008` | [tests/postgres/support.ts:239](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/postgres/support.ts#L239) | Cannot verify pg#default.Pool text |
| 36 | `PG-008` | [tests/testing/sql-executor-contract.spec.ts:121](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/testing/sql-executor-contract.spec.ts#L121) | Cannot verify pg#default.Client text |
| 37 | `PG-010` | [tests/postgres/support.ts:239](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/postgres/support.ts#L239) | Unresolved argument of pg#default.Pool |
| 38 | `PG-010` | [tests/testing/sql-executor-contract.spec.ts:121](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/testing/sql-executor-contract.spec.ts#L121) | Unresolved condition argument of pg#default.Client |
| 39 | `PG-011` | [tests/postgres/executors.spec.ts:28](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/postgres/executors.spec.ts#L28) | Cannot verify pg#default.Client sslnegotiation |
| 40 | `PG-011` | [tests/testing/sql-executor-contract.spec.ts:118](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/testing/sql-executor-contract.spec.ts#L118) | Cannot verify pg#default.Client sslnegotiation |
| 41 | `PG-019` | [tests/postgres/support.ts:239](https://github.com/nestjs/store-kit/blob/eb3ceabdab1753d02e2877c47c9b714407e6133f/tests/postgres/support.ts#L239) | Unresolved argument of pg#default.Pool |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 0 | 66 | 12 | 18 |
| `mysql2` | 3.27.0 | 0 | 48 | 24 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 33 | 0 | 0 |
| `kysely` | 0.29.10 | 0 | 28 | 2 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 8 | 3 | 5 |
| `typeorm` | 1.1.4 | 0 | 4 | 0 | 0 |
| `@mikro-orm/core` | 7.2.16 | 0 | 3 | 0 | 0 |
| `@mikro-orm/postgresql` | 7.2.16 | 0 | 3 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **195** | **41** | **23** |

<details>
<summary>Results by rule (54 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 2 | 2 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 0 | 5 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-017`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/db.ts#L480-L488) | 0 | 1 | 1 | 0 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 15 | 0 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 10 | 0 | 0 |
| [`KYSELY-006`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L1056-L1081) | 0 | 2 | 2 | 0 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-006`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/metadata/EntitySchema.ts#L97-L116) | 0 | 2 | 0 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 3 | 0 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 17 | 4 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 4 | 17 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 3 | 3 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 20 | 0 | 0 |
| [`MYSQL2-007`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/pool.js#L21) | 0 | 3 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 7 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 1 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 2 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 6 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 8 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 6 | 2 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 2 | 2 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 5 | 0 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 4 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 2 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 5 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 3 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 1 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 7 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 6 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 3 | 0 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 5 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 4 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 4 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 4 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 4 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 4 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 4 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 4 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 4 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 3 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-angular`, `@electric-sql/pglite`, `@mikro-orm/mysql`, `@prisma/adapter-mariadb`, `@prisma/adapter-pg`, `@types/node`, `@types/pg`, `husky`, `lint-staged`, `oxlint`, `prettier`, `prisma`, `reflect-metadata`, `release-it`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nestjs/store-kit.git
cd store-kit
git checkout eb3ceabdab1753d02e2877c47c9b714407e6133f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
