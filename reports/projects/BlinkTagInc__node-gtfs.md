# BlinkTagInc/node-gtfs

The scan reported 2 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [BlinkTagInc/node-gtfs](https://github.com/BlinkTagInc/node-gtfs), "Import, validate, query, and export GTFS Schedule and Realtime data with SQLite, PostgreSQL, and MySQL." |
| Commit | [`ef6a5b1`](https://github.com/BlinkTagInc/node-gtfs/tree/ef6a5b1662e6a903c579e4653e898e82994bccd7) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 541 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 289 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 208 | The code follows the rule |
| Open | 54 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 25 | The rule does not concern this place or the installed version |
| **Total** | **289** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [BlinkTagInc__node-gtfs.csv](BlinkTagInc__node-gtfs.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `KYSELY-003`, 2 places

| | |
|---|---|
| Rule | `KYSELY-003` ([source](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/raw-builder/sql.ts#L429-L441)) |
| Severity | Warning |
| Library | `kysely` 0.29.10 |
| Review | Not reviewed |

**Problem.** sql.raw() inserts its text as is, and sql.lit() writes the value into the SQL text as a literal, so interpolated runtime values are not bound as parameters.

**Fix.** Use the sql template tag with ${value} substitutions for values, and keep sql.raw()/sql.lit() arguments static.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 54 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **54** | |

<details>
<summary>All 54 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `KYSELY-002` | [scripts/benchmark/concurrency.mjs:114](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/scripts/benchmark/concurrency.mjs#L114) | Cannot verify kysely#Kysely dialect |
| 2 | `KYSELY-002` | [test/integration/database-connection.test.ts:122](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/integration/database-connection.test.ts#L122) | Cannot verify kysely#Kysely dialect |
| 3 | `KYSELY-002` | [test/integration/schema-validation-lifetime.test.ts:21](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/integration/schema-validation-lifetime.test.ts#L21) | Cannot verify kysely#Kysely dialect |
| 4 | `KYSELY-002` | [test/integration/schema-validation-lifetime.test.ts:109](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/integration/schema-validation-lifetime.test.ts#L109) | Cannot verify kysely#Kysely dialect |
| 5 | `KYSELY-002` | [test/integration/source-revision.test.ts:40](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/integration/source-revision.test.ts#L40) | Cannot verify kysely#Kysely dialect |
| 6 | `KYSELY-003` | [src/database/kysely/money.ts:10](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/src/database/kysely/money.ts#L10) | Unresolved argument of kysely#sql.raw |
| 7 | `KYSELY-003` | [src/database/kysely/query/count.ts:18](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/src/database/kysely/query/count.ts#L18) | Unresolved argument of kysely#sql.raw |
| 8 | `KYSELY-003` | [src/database/kysely/query/execute.ts:141](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/src/database/kysely/query/execute.ts#L141) | Unresolved argument of kysely#sql.raw |
| 9 | `KYSELY-003` | [src/database/kysely/schema-inspector.ts:31](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/src/database/kysely/schema-inspector.ts#L31) | Unresolved argument of kysely#sql.raw |
| 10 | `KYSELY-003` | [src/database/kysely/schema-inspector.ts:159](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/src/database/kysely/schema-inspector.ts#L159) | Unresolved argument of kysely#sql.raw |
| 11 | `KYSELY-003` | [src/database/kysely/schema-writer.ts:72](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/src/database/kysely/schema-writer.ts#L72) | Unresolved argument of kysely#sql.raw |
| 12 | `KYSELY-003` | [src/database/kysely/schema-writer.ts:102](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/src/database/kysely/schema-writer.ts#L102) | Unresolved argument of kysely#sql.lit |
| 13 | `KYSELY-003` | [src/database/kysely/schema-writer.ts:107](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/src/database/kysely/schema-writer.ts#L107) | Unresolved argument of kysely#sql.lit |
| 14 | `KYSELY-003` | [src/database/kysely/schema-writer.ts:107](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/src/database/kysely/schema-writer.ts#L107) | Unresolved argument of kysely#sql.lit |
| 15 | `KYSELY-003` | [src/database/kysely/schema-writer.ts:110](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/src/database/kysely/schema-writer.ts#L110) | Unresolved argument of kysely#sql.lit |
| 16 | `KYSELY-003` | [src/database/kysely/schema-writer.ts:113](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/src/database/kysely/schema-writer.ts#L113) | Unresolved argument of kysely#sql.lit |
| 17 | `KYSELY-003` | [src/database/kysely/schema-writer.ts:118](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/src/database/kysely/schema-writer.ts#L118) | Unresolved argument of kysely#sql.lit |
| 18 | `KYSELY-003` | [src/database/kysely/schema-writer.ts:204](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/src/database/kysely/schema-writer.ts#L204) | Unresolved argument of kysely#sql.raw |
| 19 | `KYSELY-003` | [src/database/kysely/schema-writer.ts:259](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/src/database/kysely/schema-writer.ts#L259) | Unresolved argument of kysely#sql.raw |
| 20 | `KYSELY-003` | [src/database/kysely/schema-writer.ts:327](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/src/database/kysely/schema-writer.ts#L327) | Unresolved argument of kysely#sql.raw |
| 21 | `KYSELY-003` | [src/database/kysely/schema-writer.ts:333](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/src/database/kysely/schema-writer.ts#L333) | Unresolved argument of kysely#sql.raw |
| 22 | `KYSELY-003` | [src/database/kysely/trip-statistics.ts:23](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/src/database/kysely/trip-statistics.ts#L23) | Unresolved argument of kysely#sql.lit |
| 23 | `KYSELY-003` | [test/contracts/cases/advanced-summary.ts:352](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/cases/advanced-summary.ts#L352) | Unresolved argument of kysely#sql.raw |
| 24 | `KYSELY-003` | [test/contracts/cases/database-realtime.ts:525](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/cases/database-realtime.ts#L525) | Unresolved argument of kysely#sql.raw |
| 25 | `KYSELY-003` | [test/contracts/cases/database-realtime.ts:550](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/cases/database-realtime.ts#L550) | Unresolved argument of kysely#sql.raw |
| 26 | `KYSELY-003` | [test/contracts/cases/database-replacement.ts:168](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/cases/database-replacement.ts#L168) | Unresolved argument of kysely#sql.raw |
| 27 | `KYSELY-003` | [test/contracts/cases/database-schema.ts:186](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/cases/database-schema.ts#L186) | Unresolved argument of kysely#sql.raw |
| 28 | `KYSELY-003` | [test/contracts/cases/database-schema.ts:190](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/cases/database-schema.ts#L190) | Unresolved argument of kysely#sql.raw |
| 29 | `KYSELY-003` | [test/contracts/cases/database-schema.ts:234](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/cases/database-schema.ts#L234) | Unresolved argument of kysely#sql.raw |
| 30 | `KYSELY-003` | [test/contracts/cases/database-schema.ts:242](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/cases/database-schema.ts#L242) | Unresolved argument of kysely#sql.raw |
| 31 | `KYSELY-003` | [test/contracts/cases/database-schema.ts:257](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/cases/database-schema.ts#L257) | Unresolved argument of kysely#sql.raw |
| 32 | `KYSELY-003` | [test/contracts/cases/database-schema.ts:297](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/cases/database-schema.ts#L297) | Unresolved argument of kysely#sql.raw |
| 33 | `KYSELY-003` | [test/contracts/cases/database-schema.ts:362](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/cases/database-schema.ts#L362) | Unresolved argument of kysely#sql.raw |
| 34 | `KYSELY-003` | [test/contracts/cases/database-schema.ts:371](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/cases/database-schema.ts#L371) | Unresolved argument of kysely#sql.raw |
| 35 | `KYSELY-003` | [test/contracts/cases/database-values.ts:143](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/cases/database-values.ts#L143) | Unresolved argument of kysely#sql.raw |
| 36 | `KYSELY-003` | [test/contracts/transaction-failures.test.ts:630](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/transaction-failures.test.ts#L630) | Unresolved argument of kysely#sql.lit |
| 37 | `KYSELY-003` | [test/helpers/advanced-summary-recipes.ts:12](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/helpers/advanced-summary-recipes.ts#L12) | Unresolved argument of kysely#sql.raw |
| 38 | `KYSELY-006` | [test/contracts/borrowed-write-transactions.test.ts:303](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/borrowed-write-transactions.test.ts#L303) | Unresolved argument of kysely#Kysely.transaction |
| 39 | `KYSELY-006` | [test/contracts/operation-cancellation.test.ts:47](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/operation-cancellation.test.ts#L47) | Unresolved argument of kysely#Kysely.transaction |
| 40 | `KYSELY-006` | [test/contracts/schedule-writer-duplicates.test.ts:262](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/schedule-writer-duplicates.test.ts#L262) | Unresolved argument of kysely#Kysely.transaction |
| 41 | `KYSELY-006` | [test/integration/sqlite-optimize.test.ts:114](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/integration/sqlite-optimize.test.ts#L114) | Unresolved argument of kysely#Kysely.transaction |
| 42 | `MYSQL2-002` | [scripts/benchmark/concurrency.mjs:122](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/scripts/benchmark/concurrency.mjs#L122) | Cannot verify mysql2#default.createPool ssl |
| 43 | `MYSQL2-002` | [test/contracts/borrowed-write-transactions.test.ts:46](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/borrowed-write-transactions.test.ts#L46) | Cannot verify mysql2#default.createPool ssl |
| 44 | `MYSQL2-002` | [test/contracts/operation-cancellation.test.ts:133](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/operation-cancellation.test.ts#L133) | Cannot verify mysql2#default.createPool ssl |
| 45 | `MYSQL2-002` | [test/contracts/schedule-writer-duplicates.test.ts:86](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/schedule-writer-duplicates.test.ts#L86) | Cannot verify mysql2#default.createPool ssl |
| 46 | `MYSQL2-002` | [test/contracts/transaction-failures.test.ts:601](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/transaction-failures.test.ts#L601) | Cannot verify mysql2#default.createPool ssl |
| 47 | `MYSQL2-002` | [test/helpers/database-contract.ts:34](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/helpers/database-contract.ts#L34) | Cannot verify mysql2#default.createPool ssl |
| 48 | `MYSQL2-003` | [scripts/benchmark/concurrency.mjs:122](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/scripts/benchmark/concurrency.mjs#L122) | Cannot verify mysql2#default.createPool maxPreparedStatements |
| 49 | `MYSQL2-003` | [test/contracts/borrowed-write-transactions.test.ts:46](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/borrowed-write-transactions.test.ts#L46) | Cannot verify mysql2#default.createPool maxPreparedStatements |
| 50 | `MYSQL2-003` | [test/contracts/operation-cancellation.test.ts:133](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/operation-cancellation.test.ts#L133) | Cannot verify mysql2#default.createPool maxPreparedStatements |
| 51 | `MYSQL2-003` | [test/contracts/operation-concurrency.test.ts:36](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/operation-concurrency.test.ts#L36) | Cannot verify mysql2#default.createPool maxPreparedStatements |
| 52 | `MYSQL2-003` | [test/contracts/schedule-writer-duplicates.test.ts:86](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/schedule-writer-duplicates.test.ts#L86) | Cannot verify mysql2#default.createPool maxPreparedStatements |
| 53 | `MYSQL2-003` | [test/contracts/transaction-failures.test.ts:601](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/contracts/transaction-failures.test.ts#L601) | Cannot verify mysql2#default.createPool maxPreparedStatements |
| 54 | `MYSQL2-003` | [test/helpers/database-contract.ts:34](https://github.com/BlinkTagInc/node-gtfs/blob/ef6a5b1662e6a903c579e4653e898e82994bccd7/test/helpers/database-contract.ts#L34) | Cannot verify mysql2#default.createPool maxPreparedStatements |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `kysely` | 0.29.10 | 2 | 205 | 41 | 25 |
| `mysql2` | 3.27.0 | 0 | 2 | 13 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| **Total** | | **2** | **208** | **54** | **25** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 101 | 5 | 0 |
| [`KYSELY-003`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/raw-builder/sql.ts#L429-L441) | 2 | 5 | 32 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 93 | 0 | 25 |
| [`KYSELY-006`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L1056-L1081) | 0 | 5 | 4 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 1 | 6 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 7 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/core`, `@release-it/keep-a-changelog`, `@turf/helpers`, `@types/geojson`, `@types/lodash-es`, `@types/node`, `@types/pg`, `@types/pg-cursor`, `@types/yauzl`, `csv-parse`, `csv-stringify`, `fast-check`, `github-slugger`, `gtfs-realtime-bindings`, `husky`, `lint-staged`, `lodash-es`, `markdown-it`, `oxlint`, `pg-cursor`, `prettier`, `publint`, `release-it`, `sanitize-filename`, `tsdown`, `typescript`, `yauzl`, `yoctocolors`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/BlinkTagInc/node-gtfs.git
cd node-gtfs
git checkout ef6a5b1662e6a903c579e4653e898e82994bccd7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
