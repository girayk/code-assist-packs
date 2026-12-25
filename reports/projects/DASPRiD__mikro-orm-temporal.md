# DASPRiD/mikro-orm-temporal

The scan reported no problems.

| | |
|---|---|
| Project | [DASPRiD/mikro-orm-temporal](https://github.com/DASPRiD/mikro-orm-temporal), "Temporal types for Mikro ORM" |
| Commit | [`7110b52`](https://github.com/DASPRiD/mikro-orm-temporal/tree/7110b5212e86ab68a07965a7254f41b1238f132e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 20 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 17 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 17 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **17** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DASPRiD__mikro-orm-temporal.csv](DASPRiD__mikro-orm-temporal.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@mikro-orm/core` | 7.1.11 | 0 | 16 | 0 | 0 |
| `@mikro-orm/postgresql` | 7.1.11 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **17** | **0** | **0** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MIKRO-003`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/entity/defineEntity.ts#L1561-L1574) | 0 | 16 | 0 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@commitlint/cli`, `@commitlint/config-conventional`, `@mikro-orm/mariadb`, `@mikro-orm/mssql`, `@mikro-orm/mysql`, `@mikro-orm/sqlite`, `@tsconfig/node24`, `@types/node`, `c8`, `lefthook`, `temporal-polyfill`, `temporal-spec`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DASPRiD/mikro-orm-temporal.git
cd mikro-orm-temporal
git checkout 7110b5212e86ab68a07965a7254f41b1238f132e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
