# jokull/db-result

The scan reported no problems. 8 of the 158 checks stayed open.

| | |
|---|---|
| Project | [jokull/db-result](https://github.com/jokull/db-result), "Database failures as better-result tagged errors — Result&lt;T, DbError>, retry-safe, driver-agnostic." |
| Commit | [`a4d8613`](https://github.com/jokull/db-result/tree/a4d86131bcc27de6bb7ce7953269683501c62a76) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 41 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 158 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 63 | The code follows the rule |
| Open | 8 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 87 | The rule does not concern this place or the installed version |
| **Total** | **158** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [jokull__db-result.csv](jokull__db-result.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **8** | |

<details>
<summary>All 8 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MYSQL2-002` | [src/integration.test.ts:272](https://github.com/jokull/db-result/blob/a4d86131bcc27de6bb7ce7953269683501c62a76/src/integration.test.ts#L272) | Cannot verify mysql2/promise#default.createConnection ssl |
| 2 | `MYSQL2-002` | [src/integration.test.ts:276](https://github.com/jokull/db-result/blob/a4d86131bcc27de6bb7ce7953269683501c62a76/src/integration.test.ts#L276) | Cannot verify mysql2/promise#default.createPool ssl |
| 3 | `MYSQL2-002` | [src/integration.test.ts:340](https://github.com/jokull/db-result/blob/a4d86131bcc27de6bb7ce7953269683501c62a76/src/integration.test.ts#L340) | Cannot verify mysql2/promise#default.createPool ssl |
| 4 | `MYSQL2-003` | [src/integration.test.ts:272](https://github.com/jokull/db-result/blob/a4d86131bcc27de6bb7ce7953269683501c62a76/src/integration.test.ts#L272) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 5 | `MYSQL2-003` | [src/integration.test.ts:276](https://github.com/jokull/db-result/blob/a4d86131bcc27de6bb7ce7953269683501c62a76/src/integration.test.ts#L276) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 6 | `MYSQL2-003` | [src/integration.test.ts:340](https://github.com/jokull/db-result/blob/a4d86131bcc27de6bb7ce7953269683501c62a76/src/integration.test.ts#L340) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 7 | `PG-012` | [src/integration.test.ts:139](https://github.com/jokull/db-result/blob/a4d86131bcc27de6bb7ce7953269683501c62a76/src/integration.test.ts#L139) | Unresolved chain completion for pg#default.Pool.connect |
| 8 | `PG-022` | [src/integration.test.ts:513](https://github.com/jokull/db-result/blob/a4d86131bcc27de6bb7ce7953269683501c62a76/src/integration.test.ts#L513) | pg#default.Pool.end may run after the instance was ended |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 1.0.0-rc.4 | 0 | 0 | 0 | 59 |
| `mysql2` | 3.23.2 | 0 | 30 | 6 | 0 |
| `pg` | 8.22.0 | 0 | 30 | 2 | 0 |
| `kysely` | 0.29.4 | 0 | 3 | 0 | 28 |
| **Total** | | **0** | **63** | **8** | **87** |

<details>
<summary>Results by rule (23 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 8 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 4 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 0 | 5 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 28 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 4 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 0 | 0 | 3 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 0 | 0 | 6 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 2 | 0 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 0 | 0 | 28 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 0 | 3 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 3 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 13 | 0 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 16 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 4 | 1 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 5 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 6 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 5 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 5 | 1 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.4 (rules cover 0.x).
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@arethetypeswrong/core`, `@libsql/client`, `@types/bun`, `@types/mssql`, `@types/pg`, `better-result`, `better-sqlite3`, `miniflare`, `mssql`, `oxfmt`, `oxlint`, `postgres`, `publint`, `tsdown`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/jokull/db-result.git
cd db-result
git checkout a4d86131bcc27de6bb7ce7953269683501c62a76
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
