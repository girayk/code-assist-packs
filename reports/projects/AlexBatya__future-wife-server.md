# AlexBatya/future-wife-server

The scan reported no problems. 3 of the 37 checks stayed open.

| | |
|---|---|
| Project | [AlexBatya/future-wife-server](https://github.com/AlexBatya/future-wife-server) |
| Commit | [`4f86dd1`](https://github.com/AlexBatya/future-wife-server/tree/4f86dd1ebe9786b948308753cfa1a1ff7d847a1f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 15 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 37 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 18 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 16 | The rule does not concern this place or the installed version |
| **Total** | **37** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AlexBatya__future-wife-server.csv](AlexBatya__future-wife-server.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **3** | |

<details>
<summary>All 3 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SEQUELIZE-005` | [src/db.ts:6](https://github.com/AlexBatya/future-wife-server/blob/4f86dd1ebe9786b948308753cfa1a1ff7d847a1f/src/db.ts#L6) | Cannot verify sequelize#Sequelize operatorsAliases |
| 2 | `SEQUELIZE-009` | [src/db.ts:6](https://github.com/AlexBatya/future-wife-server/blob/4f86dd1ebe9786b948308753cfa1a1ff7d847a1f/src/db.ts#L6) | Cannot verify sequelize#Sequelize dialect |
| 3 | `SEQUELIZE-010` | [src/db.ts:6](https://github.com/AlexBatya/future-wife-server/blob/4f86dd1ebe9786b948308753cfa1a1ff7d847a1f/src/db.ts#L6) | Cannot verify sequelize#Sequelize timezone |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.0.0 | 0 | 18 | 0 | 0 |
| `express` | 4.19.2 | 0 | 0 | 0 | 14 |
| `sequelize` | 6.37.3 | 0 | 0 | 3 | 0 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 2 |
| `axios` | 1.7.4 | 0 | 0 | 0 | 0 |
| `jsonwebtoken` | 9.0.2 | 0 | 0 | 0 | 0 |
| `mysql2` | 3.11.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **18** | **3** | **16** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 3 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 11 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 4 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 10 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.19.2 (rules cover 5.x).
- **No matching code.** The rules for `axios`, `jsonwebtoken`, `mysql2` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/body-parser`, `@types/colors`, `@types/cors`, `@types/express`, `@types/jest`, `@types/node`, `body-parser`, `colors`, `jest`, `ts-jest`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AlexBatya/future-wife-server.git
cd future-wife-server
git checkout 4f86dd1ebe9786b948308753cfa1a1ff7d847a1f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
