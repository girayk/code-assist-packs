# beincom/sequelize-transaction-manager

The scan reported no problems.

| | |
|---|---|
| Project | [beincom/sequelize-transaction-manager](https://github.com/beincom/sequelize-transaction-manager), "A Sequelize Transaction Manager inspired by Spring TX." |
| Commit | [`0a8f105`](https://github.com/beincom/sequelize-transaction-manager/tree/0a8f10577517da1ed18ebaaa842782e81400ed88) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 31 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **4** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [beincom__sequelize-transaction-manager.csv](beincom__sequelize-transaction-manager.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `sequelize` | 6.25.3 | 0 | 2 | 0 | 2 |
| `pg` | 8.8.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2** | **0** | **2** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SEQUELIZE-004`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1178-L1189) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@types/cls-hooked`, `@types/node`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `chalk`, `cls-hooked`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-prettier`, `eventemitter2`, `husky`, `lint-staged`, `pg-hstore`, `prettier`, `reflect-metadata`, `release-it`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/beincom/sequelize-transaction-manager.git
cd sequelize-transaction-manager
git checkout 0a8f10577517da1ed18ebaaa842782e81400ed88
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
