# adonisjs/lucid

The scan reported no problems.

| | |
|---|---|
| Project | [adonisjs/lucid](https://github.com/adonisjs/lucid), "SQL ORM built on top of Active Record pattern" |
| Commit | [`bef9112`](https://github.com/adonisjs/lucid/tree/bef91120e0d70ae550a88ddd6e78761489afb805) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 217 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **2** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [adonisjs__lucid.csv](adonisjs__lucid.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `mysql2` | 3.27.0 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **2** | **0** | **0** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 54 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@adonisjs/assembler`, `@adonisjs/core`, `@adonisjs/eslint-config`, `@adonisjs/presets`, `@adonisjs/prettier-config`, `@adonisjs/tsconfig`, `@faker-js/faker`, `@japa/assert`, `@japa/expect-type`, `@japa/file-system`, `@japa/runner`, `@japa/snapshot`, `@libsql/sqlite3`, `@poppinss/hooks`, `@poppinss/macroable`, `@poppinss/qs`, `@poppinss/ts-exec`, `@poppinss/utils`, `@release-it/conventional-changelog`, `@types/better-sqlite3`, `@types/chance`, `@types/luxon`, `@types/mysql`, `@types/node`, `@types/oracledb`, `@types/pg`, `@types/pretty-hrtime`, `@vinejs/vine`, `better-sqlite3`, `c8`, `chance`, `copyfiles`, `cross-env`, `deepmerge`, `del-cli`, `dotenv`, `eslint`, `fast-deep-equal`, `igniculus`, `kleur`, `knex`, `knex-dynamic-connection`, `luxon`, `mysql`, `oracledb`, `prettier`, `pretty-hrtime`, `reflect-metadata`, `release-it`, `slash`, `sqlite3`, `tarn`, `tedious`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/adonisjs/lucid.git
cd lucid
git checkout bef91120e0d70ae550a88ddd6e78761489afb805
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
