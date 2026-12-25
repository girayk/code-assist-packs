# ethanlane1234/Device-Application-Management-System

The scan reported no problems.

| | |
|---|---|
| Project | [ethanlane1234/Device-Application-Management-System](https://github.com/ethanlane1234/Device-Application-Management-System) |
| Commit | [`d16fbf2`](https://github.com/ethanlane1234/Device-Application-Management-System/tree/d16fbf2962e09e6cb7f1afe2f3dca138453b5864) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **3** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ethanlane1234__Device-Application-Management-System.csv](ethanlane1234__Device-Application-Management-System.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 2 | 0 | 1 |
| **Total** | | **0** | **2** | **0** | **1** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 1 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 6 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@inquirer/prompts`, `@types/express`, `@types/ws`, `inquirer`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ethanlane1234/Device-Application-Management-System.git
cd Device-Application-Management-System
git checkout d16fbf2962e09e6cb7f1afe2f3dca138453b5864
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
