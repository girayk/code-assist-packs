# stalniy/ucast

The scan reported no problems. 1 of the 11 checks stayed open.

| | |
|---|---|
| Project | [stalniy/ucast](https://github.com/stalniy/ucast), "git@github.com:stalniy/ucast.git" |
| Commit | [`78bdd82`](https://github.com/stalniy/ucast/tree/78bdd821f67db12abf8634b9f699936d5c9dbcbb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 67 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 11 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 10 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **11** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [stalniy__ucast.csv](stalniy__ucast.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SEQUELIZE-006` | [packages/sql/src/lib/sequelize.ts:50](https://github.com/stalniy/ucast/blob/78bdd821f67db12abf8634b9f699936d5c9dbcbb/packages/sql/src/lib/sequelize.ts#L50) | Unresolved argument of sequelize#literal |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `sequelize` | 6.37.8 | 0 | 9 | 1 | 0 |
| `typeorm` | 1.1.3 | 0 | 1 | 0 | 0 |
| `@mikro-orm/core` | 7.1.4 | 0 | 0 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **10** | **1** | **0** |

<details>
<summary>Results by rule (5 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 3 | 0 | 0 |
| [`SEQUELIZE-006`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1050-L1061) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 3 | 0 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 3 | 0 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@mikro-orm/core`, `drizzle-orm` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@mikro-orm/sqlite`, `@stylistic/eslint-plugin-js`, `@stylistic/eslint-plugin-ts`, `@types/bluebird`, `@types/chai`, `@types/chai-spies`, `@types/node`, `@types/validator`, `better-sqlite3`, `chai`, `chai-spies`, `drizzle-orm-v0`, `drizzle-orm-v1`, `eslint`, `eslint-plugin-import-x`, `globals`, `husky`, `knex`, `lint-staged`, `objection`, `reflect-metadata`, `sqlite3`, `ts-node`, `tsdown`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/stalniy/ucast.git
cd ucast
git checkout 78bdd821f67db12abf8634b9f699936d5c9dbcbb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
