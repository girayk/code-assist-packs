# nestjs/outbox

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [nestjs/outbox](https://github.com/nestjs/outbox), "Transactional outbox for NestJS: publish events reliably by saving them in the same database transaction as your data, then relaying them with retries." |
| Commit | [`360b9f3`](https://github.com/nestjs/outbox/tree/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 141 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 309 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 234 | The code follows the rule |
| Open | 65 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **309** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nestjs__outbox.csv](nestjs__outbox.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `MYSQL2-004`, 1 place

| | |
|---|---|
| Rule | `MYSQL2-004` ([source](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31)) |
| Severity | Warning |
| Library | `mysql2` 3.27.0 |
| Review | Not reviewed |

**Problem.** mysql2/promise query() and execute() send the SQL text verbatim, so interpolating runtime values bypasses placeholder binding.

**Fix.** Bind values with placeholders: await conn.execute('SELECT * FROM t WHERE id = ?', [id]), or escape identifiers with escapeId().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 65 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **65** | |

<details>
<summary>All 65 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-007` | [tests/postgres/support.ts:142](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/postgres/support.ts#L142) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 2 | `DRIZZLE-007` | [tests/postgres/support.ts:244](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/postgres/support.ts#L244) | Unresolved argument of drizzle-orm/pglite#drizzle |
| 3 | `DRIZZLE-017` | [tests/mysql/support.ts:113](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/mysql/support.ts#L113) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 4 | `KYSELY-006` | [tests/mysql/support.ts:172](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/mysql/support.ts#L172) | Unresolved argument of kysely#Kysely.transaction |
| 5 | `KYSELY-006` | [tests/postgres/support.ts:202](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/postgres/support.ts#L202) | Unresolved argument of kysely#Kysely.transaction |
| 6 | `MYSQL2-002` | [tests/mysql/migrations.spec.ts:32](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/mysql/migrations.spec.ts#L32) | Cannot verify mysql2/promise#default.createPool ssl |
| 7 | `MYSQL2-003` | [tests/integration.ts:526](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L526) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 8 | `MYSQL2-003` | [tests/mysql/migrations.spec.ts:32](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/mysql/migrations.spec.ts#L32) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 9 | `MYSQL2-003` | [tests/mysql/migrations.spec.ts:263](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/mysql/migrations.spec.ts#L263) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 10 | `MYSQL2-003` | [tests/mysql/races.spec.ts:82](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/mysql/races.spec.ts#L82) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 11 | `MYSQL2-003` | [tests/mysql/support.ts:74](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/mysql/support.ts#L74) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 12 | `MYSQL2-003` | [tests/mysql/support.ts:107](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/mysql/support.ts#L107) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 13 | `MYSQL2-003` | [tests/mysql/support.ts:167](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/mysql/support.ts#L167) | Cannot verify mysql2#default.createPool maxPreparedStatements |
| 14 | `MYSQL2-003` | [tests/mysql/support.ts:239](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/mysql/support.ts#L239) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 15 | `MYSQL2-003` | [tests/support/mysql.ts:125](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/support/mysql.ts#L125) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 16 | `MYSQL2-004` | [tests/integration.ts:532](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L532) | Unresolved argument of mysql2/promise#default.createPool |
| 17 | `MYSQL2-004` | [tests/integration.ts:535](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L535) | Unresolved argument of mysql2/promise#default.createPool |
| 18 | `NEST-LOG-001` | [tests/outbox.e2e.spec.ts:493](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/outbox.e2e.spec.ts#L493) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 19 | `PG-002` | [tests/integration.ts:412](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L412) | Unresolved argument of pg#default.Pool |
| 20 | `PG-002` | [tests/integration.ts:436](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L436) | Unresolved argument of pg#default.Pool |
| 21 | `PG-002` | [tests/integration.ts:461](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L461) | Unresolved argument of pg#default.Pool |
| 22 | `PG-002` | [tests/postgres/support.ts:270](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/postgres/support.ts#L270) | Unresolved argument of pg#default.Pool |
| 23 | `PG-005` | [tests/integration.ts:412](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L412) | Unresolved argument of pg#default.Pool |
| 24 | `PG-005` | [tests/integration.ts:436](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L436) | Unresolved argument of pg#default.Pool |
| 25 | `PG-005` | [tests/integration.ts:461](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L461) | Unresolved argument of pg#default.Pool |
| 26 | `PG-005` | [tests/postgres/support.ts:270](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/postgres/support.ts#L270) | Unresolved argument of pg#default.Pool |
| 27 | `PG-006` | [tests/integration.ts:200](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L200) | Unresolved argument of pg#default.Pool |
| 28 | `PG-006` | [tests/integration.ts:204](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L204) | Unresolved argument of pg#default.Pool |
| 29 | `PG-006` | [tests/integration.ts:346](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L346) | Unresolved argument of pg#default.Pool |
| 30 | `PG-006` | [tests/integration.ts:349](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L349) | Unresolved argument of pg#default.Pool |
| 31 | `PG-006` | [tests/integration.ts:354](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L354) | Unresolved argument of pg#default.Pool |
| 32 | `PG-006` | [tests/integration.ts:412](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L412) | Unresolved argument of pg#default.Pool |
| 33 | `PG-006` | [tests/integration.ts:436](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L436) | Unresolved argument of pg#default.Pool |
| 34 | `PG-006` | [tests/integration.ts:461](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L461) | Unresolved argument of pg#default.Pool |
| 35 | `PG-006` | [tests/postgres/support.ts:270](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/postgres/support.ts#L270) | Unresolved argument of pg#default.Pool |
| 36 | `PG-008` | [tests/integration.ts:200](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L200) | Cannot verify pg#default.Pool text |
| 37 | `PG-008` | [tests/integration.ts:204](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L204) | Cannot verify pg#default.Pool text |
| 38 | `PG-008` | [tests/integration.ts:346](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L346) | Cannot verify pg#default.Pool text |
| 39 | `PG-008` | [tests/integration.ts:349](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L349) | Cannot verify pg#default.Pool text |
| 40 | `PG-008` | [tests/integration.ts:354](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L354) | Cannot verify pg#default.Pool text |
| 41 | `PG-008` | [tests/integration.ts:412](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L412) | Cannot verify pg#default.Pool text |
| 42 | `PG-008` | [tests/integration.ts:436](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L436) | Cannot verify pg#default.Pool text |
| 43 | `PG-008` | [tests/integration.ts:461](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L461) | Cannot verify pg#default.Pool text |
| 44 | `PG-008` | [tests/postgres/support.ts:270](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/postgres/support.ts#L270) | Cannot verify pg#default.Pool text |
| 45 | `PG-010` | [tests/integration.ts:200](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L200) | Unresolved condition argument of pg#default.Pool |
| 46 | `PG-010` | [tests/integration.ts:204](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L204) | Unresolved condition argument of pg#default.Pool |
| 47 | `PG-010` | [tests/integration.ts:346](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L346) | Unresolved condition argument of pg#default.Pool |
| 48 | `PG-010` | [tests/integration.ts:349](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L349) | Unresolved condition argument of pg#default.Pool |
| 49 | `PG-010` | [tests/integration.ts:354](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L354) | Unresolved condition argument of pg#default.Pool |
| 50 | `PG-010` | [tests/integration.ts:412](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L412) | Unresolved argument of pg#default.Pool |
| 51 | `PG-010` | [tests/integration.ts:436](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L436) | Unresolved argument of pg#default.Pool |
| 52 | `PG-010` | [tests/integration.ts:461](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L461) | Unresolved argument of pg#default.Pool |
| 53 | `PG-010` | [tests/postgres/support.ts:270](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/postgres/support.ts#L270) | Unresolved argument of pg#default.Pool |
| 54 | `PG-019` | [tests/integration.ts:200](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L200) | Unresolved argument of pg#default.Pool |
| 55 | `PG-019` | [tests/integration.ts:204](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L204) | Unresolved argument of pg#default.Pool |
| 56 | `PG-019` | [tests/integration.ts:346](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L346) | Unresolved argument of pg#default.Pool |
| 57 | `PG-019` | [tests/integration.ts:349](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L349) | Unresolved argument of pg#default.Pool |
| 58 | `PG-019` | [tests/integration.ts:354](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L354) | Unresolved argument of pg#default.Pool |
| 59 | `PG-019` | [tests/integration.ts:412](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L412) | Unresolved argument of pg#default.Pool |
| 60 | `PG-019` | [tests/integration.ts:436](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L436) | Unresolved argument of pg#default.Pool |
| 61 | `PG-019` | [tests/integration.ts:461](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/integration.ts#L461) | Unresolved argument of pg#default.Pool |
| 62 | `PG-019` | [tests/postgres/support.ts:270](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/postgres/support.ts#L270) | Unresolved argument of pg#default.Pool |
| 63 | `TYPEORM-010` | [tests/fixtures/typeorm/typeorm-outbox.store.ts:121](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/fixtures/typeorm/typeorm-outbox.store.ts#L121) | Unresolved argument of typeorm#DataSource |
| 64 | `TYPEORM-010` | [tests/fixtures/typeorm/typeorm-outbox.store.ts:179](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/fixtures/typeorm/typeorm-outbox.store.ts#L179) | Unresolved argument of typeorm#DataSource |
| 65 | `TYPEORM-010` | [tests/fixtures/typeorm/typeorm-outbox.store.ts:278](https://github.com/nestjs/outbox/blob/360b9f3c3c5aeb37a581fda00ed7df02b2e2f107/tests/fixtures/typeorm/typeorm-outbox.store.ts#L278) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.23.1 | 0 | 39 | 44 | 6 |
| `supertest` | 7.3.2 | 0 | 74 | 0 | 0 |
| `mysql2` | 3.27.0 | 1 | 32 | 12 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 20 | 3 | 3 |
| `@nestjs/testing` | 12.7.3 | 0 | 23 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 17 | 0 | 0 |
| `kysely` | 0.29.10 | 0 | 9 | 2 | 0 |
| `typeorm` | 1.1.4 | 0 | 5 | 3 | 0 |
| `@nestjs/core` | 12.7.3 | 0 | 4 | 1 | 0 |
| `rxjs` | 7.8.2 | 0 | 4 | 0 | 0 |
| `@mikro-orm/core` | 7.2.16 | 0 | 3 | 0 | 0 |
| `@mikro-orm/postgresql` | 7.2.16 | 0 | 1 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 1 | 0 | 0 |
| `@nestjs/microservices` | 12.7.3 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.7.3 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **234** | **65** | **9** |

<details>
<summary>Results by rule (61 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 8 | 0 | 0 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 5 | 2 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 5 | 0 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 0 | 3 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-017`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/db.ts#L480-L488) | 0 | 0 | 1 | 0 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 2 | 0 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 6 | 0 | 0 |
| [`KYSELY-006`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L1056-L1081) | 0 | 0 | 2 | 0 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-006`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/metadata/EntitySchema.ts#L97-L116) | 0 | 2 | 0 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 1 | 0 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 11 | 1 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 3 | 9 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 1 | 2 | 2 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 12 | 0 | 0 |
| [`MYSQL2-007`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/pool.js#L21) | 0 | 3 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 2 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-LOG-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 23 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 5 | 4 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 5 | 4 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 9 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 9 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 9 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 9 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 2 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 2 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 4 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 9 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 5 | 0 | 6 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 4 | 0 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 2 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 2 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 2 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 2 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 2 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 2 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 2 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 2 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 2 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 1 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 40 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 23 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 9 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-010`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 3 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 4 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/microservices`, `@nestjs/platform-fastify` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-angular`, `@electric-sql/pglite`, `@mikro-orm/mysql`, `@nestjs/common`, `@nestjs/drizzle`, `@nestjs/platform-express`, `@nestjs/store-kit`, `@prisma/adapter-mariadb`, `@prisma/adapter-pg`, `@types/node`, `@types/pg`, `@types/supertest`, `husky`, `lint-staged`, `oxlint`, `prettier`, `prisma`, `reflect-metadata`, `release-it`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nestjs/outbox.git
cd outbox
git checkout 360b9f3c3c5aeb37a581fda00ed7df02b2e2f107
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
