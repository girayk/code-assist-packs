# OffchainLabs/retryables_tracker

The scan reported no problems. 3 of the 17 checks stayed open.

| | |
|---|---|
| Project | [OffchainLabs/retryables_tracker](https://github.com/OffchainLabs/retryables_tracker) |
| Commit | [`20adec2`](https://github.com/OffchainLabs/retryables_tracker/tree/20adec23148bca0a2571653399c048678cc850b0) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 14 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 17 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 13 | The rule does not concern this place or the installed version |
| **Total** | **17** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [OffchainLabs__retryables_tracker.csv](OffchainLabs__retryables_tracker.csv).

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
| 1 | `SEQUELIZE-005` | [db/config.ts:10](https://github.com/OffchainLabs/retryables_tracker/blob/20adec23148bca0a2571653399c048678cc850b0/db/config.ts#L10) | Cannot verify sequelize#Sequelize operatorsAliases |
| 2 | `SEQUELIZE-009` | [db/config.ts:10](https://github.com/OffchainLabs/retryables_tracker/blob/20adec23148bca0a2571653399c048678cc850b0/db/config.ts#L10) | Cannot verify sequelize#Sequelize dialect |
| 3 | `SEQUELIZE-010` | [db/config.ts:10](https://github.com/OffchainLabs/retryables_tracker/blob/20adec23148bca0a2571653399c048678cc850b0/db/config.ts#L10) | Cannot verify sequelize#Sequelize timezone |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.18.1 | 0 | 0 | 0 | 12 |
| `sequelize` | 6.21.3 | 0 | 0 | 3 | 0 |
| `cors` | 2.8.5 | 0 | 1 | 0 | 1 |
| `pg` | 8.7.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1** | **3** | **13** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 3 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 3 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 3 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.18.1 (rules cover 5.x).
- **No matching code.** The rules for `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arbitrum/sdk`, `@slack/web-api`, `@types/cors`, `@types/express`, `@types/node`, `@types/yargs`, `dotenv`, `ethers`, `lint`, `pg-hstore`, `ts-node`, `typescript`, `yargs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/OffchainLabs/retryables_tracker.git
cd retryables_tracker
git checkout 20adec23148bca0a2571653399c048678cc850b0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
