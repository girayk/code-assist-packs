# ThallesP/typedhook

The scan reported no problems. 41 of the 143 checks stayed open.

| | |
|---|---|
| Project | [ThallesP/typedhook](https://github.com/ThallesP/typedhook) |
| Commit | [`6ea5a90`](https://github.com/ThallesP/typedhook/tree/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 82 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 143 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 68 | The code follows the rule |
| Open | 41 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 34 | The rule does not concern this place or the installed version |
| **Total** | **143** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ThallesP__typedhook.csv](ThallesP__typedhook.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 37 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **41** | |

<details>
<summary>All 41 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-007` | [packages/drizzle/test/postgres.test.ts:30](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/postgres.test.ts#L30) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 2 | `DRIZZLE-017` | [packages/drizzle/test/mysql.test.ts:30](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/mysql.test.ts#L30) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 3 | `JOSE-007` | [packages/registry/src/github-oidc.ts:18](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/registry/src/github-oidc.ts#L18) | Cannot verify jose#createRemoteJWKSet timeoutDuration |
| 4 | `JOSE-009` | [packages/registry/src/github-oidc.ts:18](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/registry/src/github-oidc.ts#L18) | Unresolved argument of jose#createRemoteJWKSet |
| 5 | `KYSELY-006` | [packages/kysely/test/kysely.test.ts:197](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/kysely/test/kysely.test.ts#L197) | Unresolved argument of kysely#Kysely.transaction |
| 6 | `KYSELY-006` | [packages/kysely/test/kysely.test.ts:209](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/kysely/test/kysely.test.ts#L209) | Unresolved argument of kysely#Kysely.transaction |
| 7 | `KYSELY-006` | [packages/kysely/test/kysely.test.ts:350](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/kysely/test/kysely.test.ts#L350) | Unresolved argument of kysely#Kysely.transaction |
| 8 | `MYSQL2-003` | [packages/drizzle/test/mysql.test.ts:14](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/mysql.test.ts#L14) | Cannot verify mysql2/promise#createPool maxPreparedStatements |
| 9 | `MYSQL2-003` | [packages/kysely/test/kysely.test.ts:75](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/kysely/test/kysely.test.ts#L75) | Cannot verify mysql2#createPool maxPreparedStatements |
| 10 | `MYSQL2-004` | [packages/drizzle/test/mysql.test.ts:24](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/mysql.test.ts#L24) | Unresolved argument of mysql2/promise#createPool |
| 11 | `PG-002` | [packages/drizzle/test/postgres.test.ts:18](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/postgres.test.ts#L18) | Unresolved argument of pg#Pool |
| 12 | `PG-002` | [packages/drizzle/test/postgres.test.ts:24](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/postgres.test.ts#L24) | Unresolved argument of pg#Pool |
| 13 | `PG-002` | [packages/drizzle/test/postgres.test.ts:42](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/postgres.test.ts#L42) | Unresolved argument of pg#Pool |
| 14 | `PG-005` | [packages/drizzle/test/postgres.test.ts:18](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/postgres.test.ts#L18) | Unresolved argument of pg#Pool |
| 15 | `PG-005` | [packages/drizzle/test/postgres.test.ts:24](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/postgres.test.ts#L24) | Unresolved argument of pg#Pool |
| 16 | `PG-005` | [packages/drizzle/test/postgres.test.ts:42](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/postgres.test.ts#L42) | Unresolved argument of pg#Pool |
| 17 | `PG-006` | [packages/drizzle/test/postgres.test.ts:18](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/postgres.test.ts#L18) | Unresolved argument of pg#Pool |
| 18 | `PG-006` | [packages/drizzle/test/postgres.test.ts:24](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/postgres.test.ts#L24) | Unresolved argument of pg#Pool |
| 19 | `PG-006` | [packages/drizzle/test/postgres.test.ts:42](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/postgres.test.ts#L42) | Unresolved argument of pg#Pool |
| 20 | `PG-008` | [packages/drizzle/test/postgres.test.ts:18](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/postgres.test.ts#L18) | Cannot verify pg#Pool text |
| 21 | `PG-008` | [packages/drizzle/test/postgres.test.ts:24](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/postgres.test.ts#L24) | Cannot verify pg#Pool text |
| 22 | `PG-008` | [packages/drizzle/test/postgres.test.ts:42](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/postgres.test.ts#L42) | Cannot verify pg#Pool text |
| 23 | `PG-010` | [packages/drizzle/test/postgres.test.ts:18](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/postgres.test.ts#L18) | Unresolved argument of pg#Pool |
| 24 | `PG-010` | [packages/drizzle/test/postgres.test.ts:24](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/postgres.test.ts#L24) | Unresolved argument of pg#Pool |
| 25 | `PG-010` | [packages/drizzle/test/postgres.test.ts:42](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/postgres.test.ts#L42) | Unresolved argument of pg#Pool |
| 26 | `PG-019` | [packages/drizzle/test/postgres.test.ts:18](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/postgres.test.ts#L18) | Unresolved argument of pg#Pool |
| 27 | `PG-019` | [packages/drizzle/test/postgres.test.ts:24](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/postgres.test.ts#L24) | Unresolved argument of pg#Pool |
| 28 | `PG-019` | [packages/drizzle/test/postgres.test.ts:42](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/drizzle/test/postgres.test.ts#L42) | Unresolved argument of pg#Pool |
| 29 | `SEQUELIZE-002` | [packages/sequelize/test/sequelize.test.ts:102](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/sequelize/test/sequelize.test.ts#L102) | Unresolved argument of sequelize#Sequelize |
| 30 | `SEQUELIZE-005` | [packages/sequelize/test/sequelize.test.ts:20](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/sequelize/test/sequelize.test.ts#L20) | A condition decides whether sequelize#Sequelize runs |
| 31 | `SEQUELIZE-005` | [packages/sequelize/test/sequelize.test.ts:21](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/sequelize/test/sequelize.test.ts#L21) | Cannot verify sequelize#Sequelize operatorsAliases |
| 32 | `SEQUELIZE-007` | [packages/sequelize/test/sequelize.test.ts:102](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/sequelize/test/sequelize.test.ts#L102) | Cannot verify sequelize#Sequelize bind |
| 33 | `SEQUELIZE-008` | [packages/sequelize/test/sequelize.test.ts:102](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/sequelize/test/sequelize.test.ts#L102) | Cannot verify sequelize#Sequelize replacements |
| 34 | `SEQUELIZE-009` | [packages/sequelize/test/sequelize.test.ts:20](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/sequelize/test/sequelize.test.ts#L20) | A condition decides whether sequelize#Sequelize runs |
| 35 | `SEQUELIZE-009` | [packages/sequelize/test/sequelize.test.ts:21](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/sequelize/test/sequelize.test.ts#L21) | Cannot verify sequelize#Sequelize dialect |
| 36 | `SEQUELIZE-010` | [packages/sequelize/test/sequelize.test.ts:20](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/sequelize/test/sequelize.test.ts#L20) | A condition decides whether sequelize#Sequelize runs |
| 37 | `SEQUELIZE-010` | [packages/sequelize/test/sequelize.test.ts:21](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/sequelize/test/sequelize.test.ts#L21) | Cannot verify sequelize#Sequelize timezone |
| 38 | `TYPEORM-011` | [packages/typeorm/test/typeorm.test.ts:98](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/typeorm/test/typeorm.test.ts#L98) | Unresolved argument of typeorm#DataSource |
| 39 | `TYPEORM-011` | [packages/typeorm/test/typeorm.test.ts:99](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/typeorm/test/typeorm.test.ts#L99) | Unresolved argument of typeorm#DataSource |
| 40 | `TYPEORM-011` | [packages/typeorm/test/typeorm.test.ts:104](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/typeorm/test/typeorm.test.ts#L104) | Unresolved argument of typeorm#DataSource |
| 41 | `TYPEORM-013` | [packages/typeorm/test/typeorm.test.ts:59](https://github.com/ThallesP/typedhook/blob/6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e/packages/typeorm/test/typeorm.test.ts#L59) | A condition decides whether typeorm#DataSource runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `kysely` | 0.29.6 | 0 | 10 | 3 | 22 |
| `pg` | 8.23.1 | 0 | 9 | 18 | 4 |
| `drizzle-orm` | 0.45.4 | 0 | 19 | 2 | 3 |
| `mysql2` | 3.24.5 | 0 | 15 | 3 | 0 |
| `sequelize` | 6.37.8 | 0 | 1 | 9 | 4 |
| `jose` | 6.2.12 | 0 | 7 | 2 | 0 |
| `typeorm` | 1.1.2 | 0 | 4 | 4 | 0 |
| `@mikro-orm/core` | 7.2.5 | 0 | 2 | 0 | 0 |
| `@mikro-orm/postgresql` | 7.2.5 | 0 | 1 | 0 | 0 |
| `elysia` | 1.4.30 | 0 | 0 | 0 | 1 |
| `zod` | 4.4.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **68** | **41** | **34** |

<details>
<summary>Results by rule (50 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 3 | 1 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 5 | 0 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 0 | 3 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 6 | 0 | 0 |
| [`DRIZZLE-017`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/db.ts#L480-L488) | 0 | 2 | 1 | 0 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 1 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 1 | 0 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 1 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 4 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 6 | 0 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 3 | 0 | 22 |
| [`KYSELY-006`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L1056-L1081) | 0 | 0 | 3 | 0 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-006`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/metadata/EntitySchema.ts#L97-L116) | 0 | 1 | 0 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 1 | 0 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 5 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 2 | 0 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 2 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 3 | 1 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 5 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 3 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 5 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 3 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 3 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 3 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 3 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 3 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 1 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 3 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 0 | 0 | 3 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-001`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/package.json#L41-L43) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-002`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L605-L619) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-003`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L535-L540) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-004`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1178-L1189) | 0 | 0 | 0 | 3 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 2 | 0 |
| [`SEQUELIZE-007`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L607-L609) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-008`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L585-L591) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 2 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 2 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 3 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 3 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@actions/core`, `@changesets/changelog-github`, `@changesets/cli`, `@cloudflare/workers-types`, `@mikro-orm/libsql`, `@mikro-orm/mysql`, `@types/bun`, `@types/pg`, `@types/semver`, `@vercel/ncc`, `jiti`, `knex`, `kysely-bun-sqlite`, `mongodb`, `semver`, `sqlite3`, `tsup`, `typescript`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ThallesP/typedhook.git
cd typedhook
git checkout 6ea5a905937a7404f3cac62fe32dc2a2d63e9b6e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
