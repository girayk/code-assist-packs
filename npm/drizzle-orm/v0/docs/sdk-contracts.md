# Drizzle ORM 0.45.4 SDK & runtime contracts (30 contracts)

An **engine-independent** inventory of the runtime contracts `drizzle-orm`
0.45.4 enforces, independent of what the deterministic engine can express
today. Every row carries a code pattern, the failure it produces and a
permalink pinned to `drizzle-team/drizzle-orm` commit
`eab8bedbb65d5429c54e612ddbd88aa23091d398` (the GitHub tag `0.45.4`).

**Failure vocabulary**

| Term | Meaning |
| --- | --- |
| `throws` | synchronous exception while building the query |
| `rejects` | the returned promise rejects when the query is consumed |
| `silent` | no error; the statement never runs or sends the wrong SQL |
| `breaking` | API removed or changed |

**Total: 30 contracts** — 6 schema builders, 8 query builders, 6 drivers and
transactions, 3 relational queries, 5 raw SQL and SQL safety, 2 packaging.

## A. Schema and table builders (6)

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-01 | `pgTable()` enumerates the columns argument immediately | `pgTable('users')` | throws `TypeError` from `Object.entries(parsedColumns)` | [pg-core/table.ts#L96-L106](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) |
| C-02 | `mysqlTable()` has the same column enumeration | `mysqlTable('users')` | throws while building the table | [mysql-core/table.ts#L88-L98](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) |
| C-03 | `sqliteTable()` has the same column enumeration | `sqliteTable('users')` | throws while building the table | [sqlite-core/table.ts#L189-L199](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) |
| C-04 | `relations()` requires a callback | `relations(users)` | works alone; `drizzle(client, { schema })` throws `relations2 is not a function` | [relations.ts#L508-L518](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) |
| C-05 | `mysqlEnum()` rejects empty values | `mysqlEnum('status', [])`, `mysqlEnum({})` | throws `You have an empty array for "..." enum values` | [mysql-core/columns/enum.ts#L110-L135](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) |
| C-06 | `singlestoreEnum()` rejects an empty values array | `singlestoreEnum('status', [])` | throws `You have an empty array for "..." enum values` | [singlestore-core/columns/enum.ts#L73-L84](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/singlestore-core/columns/enum.ts#L73-L84) |

## B. Query builders (8)

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-07 | `sql.join()` requires an array of chunks | `sql.join('a')` | throws while building the fragment | [sql/sql.ts#L528-L537](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) |
| C-08 | `insert().values()` requires at least one row | `.values([])` | throws `values() must be called with at least one value` | [pg-core/query-builders/insert.ts#L84-L90](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) |
| C-09 | `update().set()` requires at least one column value | `.set({})` | throws `No values to set` | [utils.ts#L115-L132](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) |
| C-10 | `onConflictDoUpdate()` needs `target` and `set` | `.onConflictDoUpdate({ set: { id: 1 } })` | throws while building the upsert | [pg-core/query-builders/insert.ts#L369-L389](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) |
| C-11 | `where` cannot be combined with `targetWhere`/`setWhere` (PostgreSQL) | `.onConflictDoUpdate({ target, set, where: sql\`...\`, targetWhere: sql\`...\` })` | throws `You cannot use both "where" and "targetWhere"/"setWhere" at the same time - "where" is deprecated, use "targetWhere" or "setWhere" instead.` | [pg-core/query-builders/insert.ts#L369-L378](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L378) |
| C-12 | The same exclusion applies to SQLite upserts | `.onConflictDoUpdate({ target, set, where, setWhere })` | throws the same message | [sqlite-core/query-builders/insert.ts#L348-L353](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/query-builders/insert.ts#L348-L353) |
| C-13 | MySQL upserts require a non-empty `set` | `.onDuplicateKeyUpdate({ set: {} })` | throws `No values to set` | [mysql-core/query-builders/insert.ts#L273-L279](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/query-builders/insert.ts#L273-L279) |
| C-14 | Builders are lazy thenables | `db.insert(users).values({ id: 1 });` with no await | silent: the statement never reaches the driver (`db.execute()` on the MySQL drivers does run) | [query-promise.ts#L27-L34](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) |

## C. Drivers and transactions (6)

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-15 | `transaction()` requires a callback | `db.transaction(5)` | rejects with `transaction is not a function` after `begin`, then rolls back | [pg-core/db.ts#L636-L641](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) |
| C-16 | The sqlite and mysql cores share the callback contract | `db.transaction(5)` on better-sqlite3 / mysql2 | better-sqlite3 throws `Expected first argument to be a function`; mysql2 rejects the same way | [sqlite-core/db.ts#L589-L594](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/db.ts#L589-L594), [mysql-core/db.ts#L480-L488](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/db.ts#L480-L488) |
| C-17 | Proxy drivers cannot open transactions | `db.transaction(...)` on pg-proxy / mysql-proxy / singlestore-proxy | rejects with `Transactions are not supported by the Postgres Proxy driver` (and the MySql/SingleStore equivalents) | [pg-proxy/session.ts#L74](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-proxy/session.ts#L74), [mysql-proxy/session.ts#L89](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-proxy/session.ts#L89), [singlestore-proxy/session.ts#L76](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/singlestore-proxy/session.ts#L76) |
| C-18 | mysql2 `drizzle()` needs `mode` when `schema` is given | `drizzle(client, { schema: {} })` | throws `You need to specify "mode"` | [mysql2/driver.ts#L80-L86](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) |
| C-19 | `drizzle()` needs a client, connection string or config | `drizzle()` | silent: the `TypeError` surfaces on the first query | [node-postgres/driver.ts#L91-L140](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) |
| C-20 | Sync drivers execute through `.all()`/`.get()`/`.run()`/`.sync()` | `const rows = db.select().from(users)` never `.all()`ed | silent: nothing executes | [sqlite-core/db.ts](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/db.ts#L589-L594) |

## D. Relational queries (3)

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-21 | Relational queries are `QueryPromise`s | `db.query.users.findMany({});` with no await | silent: never executes | [pg-core/query-builders/query.ts#L65-L67](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67), [L152-L156](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L152-L156) |
| C-22 | The relational builder exposes exactly `findMany()` and `findFirst()` | `db.query.users.findAll()` | breaking: no such method | [pg-core/query-builders/query.ts#L33-L63](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L33-L63) |
| C-23 | Sync sqlite relational queries run through `.sync()` | `db.query.users.findMany({}).sync()` | silent if neither awaited nor `.sync()`ed | [sqlite-core/query-builders/query.ts#L198-L206](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/query-builders/query.ts#L198-L206) |

## E. Raw SQL and SQL safety (5)

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-24 | `sql.raw()` embeds its argument verbatim | ``sql.raw(`... id = ${req.query.id}`)`` | silent: no escaping, no parameter binding | [sql/sql.ts#L508-L513](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) |
| C-25 | A table alias may be joined only once per query | joining the same aliased table twice | throws ``Alias "<name>" is already used in this query`` | [pg-core/query-builders/select.ts#L249](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/select.ts#L249) |
| C-26 | Set operators require identical selected fields | `union` of selects with different keys | throws `Set operator error (union / intersect / except): selected fields are not the same or are in a different order` | [pg-core/query-builders/select.ts#L523-L527](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/select.ts#L523-L527) |
| C-27 | `insert().select()` requires the same keys as the table | `insert(users).select(db.select().from(other))` | throws `Insert select error: selected fields are not the same or are in a different order compared to the table definition` | [pg-core/query-builders/insert.ts#L128-L133](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L128-L133) |
| C-28 | A materialized view cannot be refreshed concurrently and with no data | `db.refreshMaterializedView(view).concurrently().withNoData()` | throws `Cannot use concurrently and withNoData together` | [pg-core/query-builders/refresh-materialized-view.ts#L49-L63](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/refresh-materialized-view.ts#L49-L63) |

## F. Packaging (2)

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-29 | Driver packages are optional peer dependencies | using `drizzle-orm/node-postgres` without `pg` installed | breaking at install/resolve time | [drizzle-orm/package.json#L47-L70](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/package.json#L47-L70) |
| C-30 | A query builder cannot execute a query by itself | `db.select().from(users).execute()` on a builder without a session | throws `Cannot execute a query on a query builder. Please use a database instance instead.` | [pg-core/query-builders/select.ts#L1081](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/select.ts#L1081) |
