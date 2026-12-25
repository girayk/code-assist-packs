# HarshYadav152/git-commits-track-chart

The scan reported no problems. 7 of the 70 checks stayed open.

| | |
|---|---|
| Project | [HarshYadav152/git-commits-track-chart](https://github.com/HarshYadav152/git-commits-track-chart), "A dynamically generated Git contribution activity chart for your README." |
| Commit | [`dfbd61e`](https://github.com/HarshYadav152/git-commits-track-chart/tree/dfbd61ebaf562e23edb687d2057b9a8ff9cf4afa) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 25 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 70 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 58 | The code follows the rule |
| Open | 7 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **70** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [HarshYadav152__git-commits-track-chart.csv](HarshYadav152__git-commits-track-chart.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **7** | |

<details>
<summary>All 7 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-007` | [src/main.ts:65](https://github.com/HarshYadav152/git-commits-track-chart/blob/dfbd61ebaf562e23edb687d2057b9a8ff9cf4afa/src/main.ts#L65) | A condition decides whether express#default runs |
| 2 | `EXPRESS-022` | [src/main.ts:90](https://github.com/HarshYadav152/git-commits-track-chart/blob/dfbd61ebaf562e23edb687d2057b9a8ff9cf4afa/src/main.ts#L90) | Unresolved argument of express#default |
| 3 | `EXPRESS-022` | [src/main.ts:91](https://github.com/HarshYadav152/git-commits-track-chart/blob/dfbd61ebaf562e23edb687d2057b9a8ff9cf4afa/src/main.ts#L91) | Unresolved argument of express#default |
| 4 | `EXPRESS-022` | [src/main.ts:92](https://github.com/HarshYadav152/git-commits-track-chart/blob/dfbd61ebaf562e23edb687d2057b9a8ff9cf4afa/src/main.ts#L92) | Unresolved argument of express#default |
| 5 | `EXPRESS-022` | [src/main.ts:94](https://github.com/HarshYadav152/git-commits-track-chart/blob/dfbd61ebaf562e23edb687d2057b9a8ff9cf4afa/src/main.ts#L94) | Unresolved argument of express#default |
| 6 | `EXPRESS-022` | [src/main.ts:99](https://github.com/HarshYadav152/git-commits-track-chart/blob/dfbd61ebaf562e23edb687d2057b9a8ff9cf4afa/src/main.ts#L99) | Unresolved argument of express#default |
| 7 | `EXPRESS-022` | [src/main.ts:101](https://github.com/HarshYadav152/git-commits-track-chart/blob/dfbd61ebaf562e23edb687d2057b9a8ff9cf4afa/src/main.ts#L101) | Unresolved argument of express#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.1.4 | 0 | 44 | 0 | 0 |
| `express` | 5.1.0 | 0 | 8 | 7 | 2 |
| `axios` | 1.11.0 | 0 | 5 | 0 | 2 |
| `cors` | 2.8.5 | 0 | 1 | 0 | 1 |
| **Total** | | **0** | **58** | **7** | **5** |

<details>
<summary>Results by rule (19 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 5 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 1 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 6 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 12 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 20 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 12 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/cors`, `@types/express`, `@types/jest`, `@types/node`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@upstash/redis`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `jest`, `moment`, `node-chartist`, `nodemon`, `prettier`, `ts-jest`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HarshYadav152/git-commits-track-chart.git
cd git-commits-track-chart
git checkout dfbd61ebaf562e23edb687d2057b9a8ff9cf4afa
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
