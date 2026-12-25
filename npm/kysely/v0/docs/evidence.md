# Release evidence for 0.29.10

The npm release [0.29.10](https://registry.npmjs.org/kysely/0.29.10) publishes no `gitHead`, so the pin is the annotated tag `v0.29.10`, which resolves to commit [`8ac6765dd59d7d962c7e62bb7aefbc670df3ded4`](https://github.com/kysely-org/kysely/commit/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4). `package.json` at that commit declares version 0.29.10 and `engines.node: ">=22.0.0"`.

| Rule | Status | Detail |
| --- | --- | --- |
| KYSELY-001 | Hold | [`package.json`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) declares `"node": ">=22.0.0"`. The manifest check compares the consumer's `engines`/`devEngines` declaration against that range. |
| KYSELY-002 | Reproduced (blocking) | [`Kysely` constructor](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) reads `args.dialect` and calls `dialect.createDriver()` synchronously, so `new Kysely({})` throws a `TypeError` before any query. A bare `new Kysely()` is not flagged (no argument object to inspect) and an opaque config stays unresolved. No upstream test asserts the throw; it was reproduced with the release: `Cannot read properties of undefined (reading 'createDriver')`. |
| KYSELY-003 | Hold (advisory) | [`sql.raw` / `sql.lit`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/raw-builder/sql.ts#L429-L441) write into the SQL text instead of binding a parameter: `sql.raw` as is, `sql.lit` as a quoted literal. `noInterpolatedString` flags template interpolation or `+` concatenation that involves a runtime value; static strings, tagged templates and object arguments stay clean. SQL injection is not a crash, and no upstream rejection exists, so the rule is advisory. Only an open part at the place of a value counts (`sqlValues`), because a table name, a column or a statement without parameters cannot be bound. |
| KYSELY-004 | Hold (advisory) | Kysely builders are inert until an execution method is called: the query is only sent from `execute()`/`executeTakeFirst()` and friends. `requireAwait` reports a builder chain that ends a statement. Without an execution method it never executes anything; with one it runs, but its error is an unhandled rejection. An assigned (`const q = db.selectFrom(...)`), returned, awaited or forwarded builder is clean, although awaiting a builder does not execute it. Advisory: a dropped builder is a silent no-op, not a throw. |
| KYSELY-005 | Reproduced (blocking) | [`Transaction` overrides](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L746-L780) `transaction()`, `startTransaction()`, `connection()` and `destroy()` as `never`-returning stubs that throw. The selector matches calls on the `execute()` callback parameter of `db.transaction()`, also after `setIsolationLevel()` and `setAccessMode()`. The handle from `await db.startTransaction().execute()` has the same stubs and is not covered. |
| KYSELY-006 | Reproduced (blocking) | [`TransactionBuilder.execute`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L1056-L1081) takes the transaction callback as its first argument and invokes it after `beginTransaction`. A missing or non-callable first argument fails when the callback is called. No upstream test asserts the failure; it was reproduced with the release: `callback is not a function`, followed by a rollback. |

The `rawSql` entry declares `sql`, `sql.raw` and `sql.lit` calls plus `sql` tagged templates for the raw SQL policy check. It does not mark the query builder.

## Synthetic examples

| API | Violation | Valid neighbor | Unresolved |
| --- | --- | --- | --- |
| `new Kysely` | `new Kysely({})` | `new Kysely({ dialect })` | `new Kysely(config)` with an opaque `config` |
| `sql.raw` | `sql.raw(\`LIMIT ${n}\`)` | `sql.raw('SELECT 1')` | `sql.raw(text)` with an opaque `text` |
| lazy builder | `db.selectFrom('t').selectAll();` | `await db.selectFrom('t').selectAll().execute()` | `db.selectFrom('t')` assigned to a const (not a finding) |
| `Transaction` stub | `db.transaction().execute(async (trx) => { trx.transaction() })` | `db.transaction().execute(async (trx) => { await trx.selectFrom('t').selectAll().execute() })` | `trx` passed to a helper (no receiver evidence) |
| `transaction().execute` | `db.transaction().execute()` | `db.transaction().execute(async (trx) => {})` | `db.transaction().execute(handler)` with an opaque `handler` |

## Deliberate zero-FP omissions

| Candidate | Why it is not a deterministic rule |
| --- | --- |
| Root-package migration imports | `src/index.ts` only declares the types of the root migration exports, as `KyselyTypeError`. There is no value, so an ES module import fails at startup (`does not provide an export named 'Migrator'`). A `prohibit` selector only matches imported *values*; an unresolvable re-export shape cannot be attributed to a specific imported name with the current selector set. Documented as `KYSELY-BP-026`. |
| `sql.join(nonArray)` | The implementation reads `array.length`, so a string silently produces a malformed node list and only a number raises `RangeError`. Too value-dependent to flag without false positives. |
| `db.schema.*` DDL misuse | Schema builders validate at the database, not in JavaScript; there is no static contract to enforce. |
| Bare builder on the `trx` callback parameter | The transaction callback parameter is registered as an instance-callback receiver, so KYSELY-004 (a plain instance selector) does not see `trx.selectFrom(...).selectAll()` as a statement. The outer `db.transaction().execute(...)` call is still checked, so an un-awaited transaction is flagged. |
| Dropped `db.destroy()` at shutdown | Process-lifecycle behaviour, not a syntactic contract. Documented as `KYSELY-BP-001`. |
