# alexisb31/APITP

The scan reported no problems.

| | |
|---|---|
| Project | [alexisb31/APITP](https://github.com/alexisb31/APITP) |
| Commit | [`1d3a5be`](https://github.com/alexisb31/APITP/tree/1d3a5beecf7e674205c9a419c6e75d296f5140a9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **7** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [alexisb31__APITP.csv](alexisb31__APITP.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.18.2 | 0 | 0 | 0 | 7 |
| `yup` | 1.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **7** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 1 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 4 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.18.2 (rules cover 5.x).
- **No matching code.** The rules for `yup` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/express`, `@types/lowdb`, `@types/yup`, `body-parser`, `lowdb`, `nodemon`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/alexisb31/APITP.git
cd APITP
git checkout 1d3a5beecf7e674205c9a419c6e75d296f5140a9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
