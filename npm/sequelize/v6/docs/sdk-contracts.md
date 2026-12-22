# sequelize 6.37.8 SDK & runtime contracts (46 contracts)

An **engine-independent** inventory of the runtime contracts the `sequelize`
6.37.8 package enforces, independent of what the deterministic engine can
express today. Every row carries a code pattern, the failure it produces and a
permalink pinned to `sequelize/sequelize` commit
`cb7f99ad05de56137672ab95586359ff6ceba004`.

**Failure vocabulary**

| Term | Meaning |
| --- | --- |
| `throws` | synchronous exception raised by the call itself |
| `rejects` | the call returns a promise that rejects |
| `silent` | no error; the call does something other than what the code assumes |
| `breaking` | API removed or behaviour changed in 6.x |

**Total: 46 contracts** — 18 construction, options and lifecycle, 14 `query()`
and raw SQL, 9 transactions, 5 models, hooks and helpers.

## Contracts

| ID | Contract | Code pattern | Failure | Pinned source |
| --- | --- | --- | --- | --- |
| C-01 | `new Sequelize(options)` reads every option from one object | `new Sequelize({ dialect: 'postgres', host })` | silent: database/username/password are picked from the object too | [src/sequelize.js#L188-L191](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L188-L191) |
| C-02 | `new Sequelize(uri)` derives dialect/host/port/auth from the URL | `new Sequelize('postgres://u:p@host:5432/db')` | silent: dialect comes from the scheme | [src/sequelize.js#L192-L201](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L192-L201) |
| C-03 | `new Sequelize(uri, options)` is the two-argument URI form | `new Sequelize(url, { logging: false })` | silent: options merge over the parsed URL | [src/sequelize.js#L192-L196](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L192-L196) |
| C-04 | `new Sequelize(db, user, pass, options)` is the four-argument form | `new Sequelize('db', 'u', 'p', { dialect: 'mysql' })` | silent: `options` is the fourth argument | [src/sequelize.js#L254-L258](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L254-L258) |
| C-05 | No dialect throws | `new Sequelize({ host: 'localhost' })` | throws `Dialect needs to be explicitly supplied as of v4.0.0` | [src/sequelize.js#L299-L301](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L299-L301) |
| C-06 | `postgresql` is normalised to `postgres` | `{ dialect: 'postgresql' }` | silent: both spellings are valid | [src/sequelize.js#L303-L305](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L303-L305) |
| C-07 | sqlite rejects any timezone other than `+00:00` | `{ dialect: 'sqlite', timezone: '+07:00' }` | throws `Setting a custom timezone is not supported by SQLite, dates are always returned as UTC. Please remove the custom timezone parameter.` | [src/sequelize.js#L307-L309](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) |
| C-08 | `logging: true` takes the deprecated branch | `{ logging: true }` | silent: deprecation `SEQUELIZE0002` and `logging` reset to `console.log` | [src/sequelize.js#L311-L315](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L311-L315) |
| C-09 | Unknown dialect throws with the supported list | `{ dialect: 'some-fancy-dialect' }` | throws `The dialect some-fancy-dialect is not supported. Supported dialects: mssql, mariadb, mysql, oracle, postgres, db2 and sqlite.` | [src/sequelize.js#L339-L366](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) |
| C-10 | `operatorsAliases` object is deprecated | `{ operatorsAliases: { $gt: Op.gt } }` | silent: deprecation `SEQUELIZE0003`, aliases installed on the query generator | [src/sequelize.js#L371-L373](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L373) |
| C-11 | `operatorsAliases` boolean is a no-op | `{ operatorsAliases: false }` | silent: deprecation `SEQUELIZE0004` | [src/sequelize.js#L374-L376](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L374-L376) |
| C-12 | Constructor option defaults | `new Sequelize({ dialect: 'postgres' })` | silent: timezone `+00:00`, quoteIdentifiers `true`, omitNull `false`, replication `false`, typeValidation `false` | [src/sequelize.js#L262-L297](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L262-L297) |
| C-13 | Default retry policy | failing query with no `retry` option | silent: `retry.max` 5, `retry.match` `['SQLITE_BUSY: database is locked']` | [src/sequelize.js#L282-L287](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L282-L287) |
| C-14 | Pool option defaults documented on the constructor | `{ pool: {} }` | silent: max 5, min 0, idle 10000, acquire 60000, maxUses Infinity | [src/sequelize.js#L165-L172](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L165-L172) |
| C-15 | URL query parameters become `dialectOptions` | `new Sequelize('postgres://host/db?ssl=true')` | silent: `dialectOptions` receives the parsed query; for PostgreSQL also user, password, host, port and database | [src/sequelize.js#L225-L247](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L225-L247) |
| C-16 | Postgres URLs are parsed for certificates | `new Sequelize('postgres://…?sslcert=…')` | silent: `pg-connection-string` is merged into `dialectOptions` | [src/sequelize.js#L249-L253](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L249-L253) |
| C-17 | `sequelize.close()` closes the pool | `await sequelize.close()` | rejects if the connection manager cannot close | [src/sequelize.js#L1285-L1295](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1285-L1295) |
| C-18 | `Sequelize.useCLS` validates the namespace | `Sequelize.useCLS(null)` | throws `Must provide CLS namespace` | [src/sequelize.js#L1223-L1232](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1223-L1232) |
| C-19 | `query()` always returns a promise (no callback overload in v6) | `sequelize.query('SELECT 1')` | rejects; there is no callback parameter | [src/sequelize.d.ts#L1259-L1278](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.d.ts#L1259-L1278) |
| C-20 | `replacements` and `bind` are mutually exclusive | `query(sql, { replacements: [1], bind: [1] })` | rejects `Both \`replacements\` and \`bind\` cannot be set at the same time` | [src/sequelize.js#L607-L609](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L607-L609) |
| C-21 | `sql.values` and `options.replacements` are mutually exclusive | `query({ query, values: [1] }, { replacements: [1] })` | rejects `Both \`sql.values\` and \`options.replacements\` cannot be set at the same time` | [src/sequelize.js#L585-L591](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L585-L591) |
| C-22 | `sql.bind` and `options.bind` are mutually exclusive | `query({ query, bind: [1] }, { bind: [1] })` | rejects `Both \`sql.bind\` and \`options.bind\` cannot be set at the same time` | [src/sequelize.js#L593-L598](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L593-L598) |
| C-23 | The first argument may be a sql object | `query({ query, values, bind })` | silent: `values`/`bind` are hoisted into the options | [src/sequelize.js#L585-L603](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L585-L603) |
| C-24 | `replacements` must be an array or a plain object | `query(sql, { replacements: 2 })` | rejects TypeError `"replacements" must be an array or a plain object, but received 2 instead.` | [src/utils/sql.ts#L25-L27](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/utils/sql.ts#L25-L27) |
| C-25 | A named replacement must exist in the map | `query('select :one', { replacements: {} })` | rejects `Named replacement ":one" has no entry in the replacement map.` | [src/utils/sql.ts#L174-L177](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/utils/sql.ts#L174-L177) |
| C-26 | A named bind parameter must have a value | `query('select $one', { bind: {} })` | rejects `Named bind parameter "$one" has no value in the given object.` | [src/dialects/abstract/query.js#L111-L113](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/dialects/abstract/query.js#L111-L113) |
| C-27 | `raw` is forced on without a model or instance | `query('SELECT 1')` | silent: plain objects instead of model instances | [src/sequelize.js#L547-L549](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L547-L549) |
| C-28 | Default query type | `query('SELECT 1')` without `type` | silent: `QueryTypes.RAW`; `SELECT` when `model`/`nest`/`plain` is set | [src/sequelize.js#L562-L568](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L562-L568) |
| C-29 | Replacements are escaped and injected before sending | `query('… WHERE id = ?', { replacements: [id] })` | silent: the value becomes part of the SQL text | [src/sequelize.js#L611-L613](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L611-L613) |
| C-30 | Bind parameters are formatted by the dialect | `query('… WHERE id = $1', { bind: [id] })` | silent: placeholder rewritten to the dialect syntax and sent out of band | [src/sequelize.js#L617-L619](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L617-L619) |
| C-31 | A finished transaction cannot run more queries | `query(sql, { transaction: t })` after `t.commit()` | rejects `<state> has been called on this transaction(<id>), you can no longer use it.` | [src/sequelize.js#L621-L627](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L621-L627) |
| C-32 | Every query is wrapped in `retry-as-promised` | `query(sql, { retry: { max: 0 } })` | silent: options.retry merges over the instance default | [src/sequelize.js#L629-L631](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L629-L631) |
| C-33 | `transaction()` without a callback resolves to the handle | `const t = await sequelize.transaction()` | rejects; the caller must commit or roll back | [src/sequelize.js#L1186-L1189](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1186-L1189) |
| C-34 | A callback makes the transaction managed | `await sequelize.transaction(async t => …)` | rejects with the callback error after an automatic rollback | [src/sequelize.js#L1192-L1210](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1192-L1210) |
| C-35 | `transaction(options, callback)` takes options first | `sequelize.transaction({ isolationLevel }, async t => …)` | silent: a function first argument is treated as the callback | [src/sequelize.js#L1178-L1184](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1178-L1184) |
| C-36 | Three `transaction()` overloads are typed | `sequelize.transaction()` | rejects | [src/sequelize.d.ts#L1426-L1428](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.d.ts#L1426-L1428) |
| C-37 | A second `commit()` rejects | `await t.commit(); await t.commit();` | rejects `Transaction cannot be committed because it has been finished with state: commit` | [src/transaction.js#L55-L58](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/transaction.js#L55-L58) |
| C-38 | A second `rollback()` rejects | `await t.rollback(); await t.rollback();` | rejects `Transaction cannot be rolled back because it has been finished with state: rollback` | [src/transaction.js#L81-L84](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/transaction.js#L81-L84) |
| C-39 | Rollback of an unstarted transaction rejects | `new Transaction(sequelize, {}).rollback()` | rejects `Transaction cannot be rolled back because it never started`; `sequelize.transaction()` without `await` is a promise, so `t.rollback()` throws `TypeError: t.rollback is not a function` | [src/transaction.js#L86-L89](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/transaction.js#L86-L89) |
| C-40 | Isolation levels are string constants | `Transaction.ISOLATION_LEVELS.SERIALIZABLE` | silent: `'SERIALIZABLE'` | [src/transaction.js#L275-L282](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/transaction.js#L275-L282) |
| C-41 | `afterCommit` callbacks run only on commit and are awaited | `t.afterCommit(async () => …)` | silent: never invoked on rollback | [src/transaction.js#L69-L78](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/transaction.js#L69-L78) |
| C-42 | `Model.init` requires a Sequelize instance | `User.init(attrs, {})` | throws `No Sequelize instance passed` | [src/model.js#L958-L961](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/model.js#L958-L961) |
| C-43 | `Model.init` option defaults | `User.init(attrs, { sequelize })` | silent: `timestamps: true`, `freezeTableName: false`, `underscored: false`, `paranoid: false`, `whereMergeStrategy: 'overwrite'` | [src/model.js#L990-L1005](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/model.js#L990-L1005) |
| C-44 | Table name is derived from the model name | `class User extends Model {}` | silent: pluralised model name, or verbatim with `freezeTableName` | [src/model.js#L1016-L1021](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/model.js#L1016-L1021) |
| C-45 | `Model.destroy()` requires `where` or `truncate` | `await User.destroy()` | rejects `Missing where or truncate attribute in the options parameter of model.destroy.` | [src/model.js#L3033-L3035](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/model.js#L3033-L3035) |
| C-46 | `Model.update()`/`increment()` require `where` | `await User.update({ active: false })` | rejects `Missing where attribute in the options parameter` | [src/model.js#L3568-L3572](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/model.js#L3568-L3572) |

## Notes

- C-20, C-21, C-22 and C-45 are asserted by upstream rejection tests:
  [query.test.js#L461-L464](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/test/integration/sequelize/query.test.js#L461-L464),
  [query.test.js#L451-L454](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/test/integration/sequelize/query.test.js#L451-L454),
  [query.test.js#L456-L459](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/test/integration/sequelize/query.test.js#L456-L459)
  and [model.test.js#L1401-L1406](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/test/integration/model.test.js#L1401-L1406).
- C-37/C-38 are asserted by
  [transaction.test.js#L251-L256](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/test/integration/transaction.test.js#L251-L256).
- The `Sequelize.literal()` contract (un-escaped fragment) lives in
  [src/sequelize.js#L1050-L1061](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1050-L1061)
  and is enforced by rule `SEQUELIZE-006`.
