# Sohaib-Abid/query-analyzer

The scan reported no problems. 1 of the 2 checks stayed open.

| | |
|---|---|
| Project | [Sohaib-Abid/query-analyzer](https://github.com/Sohaib-Abid/query-analyzer), "A utility for enhancing Sequelize queries with EXPLAIN options and logging detailed query plans." |
| Commit | [`00a797c`](https://github.com/Sohaib-Abid/query-analyzer/tree/00a797cb4ccae23d8c16edb580df47779e65205c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 9 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **2** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Sohaib-Abid__query-analyzer.csv](Sohaib-Abid__query-analyzer.csv).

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
| 1 | `DATEFNS-008` | [src/analyzer.ts:99](https://github.com/Sohaib-Abid/query-analyzer/blob/00a797cb4ccae23d8c16edb580df47779e65205c/src/analyzer.ts#L99) | Unresolved argument of date-fns#format |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `date-fns` | 4.1.0 | 0 | 0 | 1 | 0 |
| `sequelize` | 6.37.7 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **1** | **1** | **0** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-001`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/package.json#L41-L43) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 6 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@jest/globals`, `@types/jest`, `@types/node`, `jest`, `ts-jest`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Sohaib-Abid/query-analyzer.git
cd query-analyzer
git checkout 00a797cb4ccae23d8c16edb580df47779e65205c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
