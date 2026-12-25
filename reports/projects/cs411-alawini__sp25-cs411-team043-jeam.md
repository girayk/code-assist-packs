# cs411-alawini/sp25-cs411-team043-jeam

The scan reported no problems.

| | |
|---|---|
| Project | [cs411-alawini/sp25-cs411-team043-jeam](https://github.com/cs411-alawini/sp25-cs411-team043-jeam) |
| Commit | [`22791b9`](https://github.com/cs411-alawini/sp25-cs411-team043-jeam/tree/22791b91e1a2442ec5508641f92782f0c6355264) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 37 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 19 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 15 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **19** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cs411-alawini__sp25-cs411-team043-jeam.csv](cs411-alawini__sp25-cs411-team043-jeam.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `axios` | 1.8.4 | 0 | 5 | 0 | 1 |
| `react` | 19.1.0 | 0 | 6 | 0 | 0 |
| `@testing-library/react` | 16.3.0 | 0 | 3 | 0 | 1 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 2 |
| `react-dom` | 19.1.0 | 0 | 1 | 0 | 0 |
| `@testing-library/user-event` | 13.5.0 | 0 | 0 | 0 | 0 |
| `mysql2` | 3.14.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.17 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **15** | **0** | **4** |

<details>
<summary>Results by rule (13 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 3 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 1 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@testing-library/user-event` 13.5.0 (rules cover 14.x), `tailwindcss` 3.4.17 (rules cover 4.x).
- **No matching code.** The rules for `mysql2` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `express`, `mysql2`, so their rules did not run.
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@emotion/react`, `@emotion/styled`, `@mui/icons-material`, `@mui/material`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/cors`, `@types/express`, `@types/jest`, `@types/node`, `@types/react`, `@types/react-dom`, `buffer`, `csv-parse`, `dotenv`, `fs`, `path`, `react-router-dom`, `react-scripts`, `stream`, `ts-node`, `typescript`, `url`, `web-vitals`, `wind-ui`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cs411-alawini/sp25-cs411-team043-jeam.git
cd sp25-cs411-team043-jeam
git checkout 22791b91e1a2442ec5508641f92782f0c6355264
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
