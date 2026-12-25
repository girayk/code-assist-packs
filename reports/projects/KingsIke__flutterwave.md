# KingsIke/flutterwave

The scan reported no problems.

| | |
|---|---|
| Project | [KingsIke/flutterwave](https://github.com/KingsIke/flutterwave) |
| Commit | [`332b30b`](https://github.com/KingsIke/flutterwave/tree/332b30b0eb422473380a547878b0277261b30750) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 42 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 28 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 9 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 19 | The rule does not concern this place or the installed version |
| **Total** | **28** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [KingsIke__flutterwave.csv](KingsIke__flutterwave.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.18.2 | 0 | 0 | 0 | 13 |
| `axios` | 1.4.0 | 0 | 9 | 0 | 3 |
| `sequelize` | 6.31.1 | 0 | 0 | 0 | 3 |
| `pg` | 8.11.0 | 0 | 0 | 0 | 0 |
| `redis` | 4.6.6 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **9** | **0** | **19** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 3 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 0 | 0 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 4 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 8 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.18.2 (rules cover 5.x), `redis` 4.6.6 (rules cover 6.x).
- **No matching code.** The rules for `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/express`, `@types/express-ejs-layouts`, `@types/express-serve-static-core`, `@types/express-session`, `@types/node`, `@types/node-forge`, `@types/uuid`, `body-parser`, `dotenv`, `ejs`, `express-ejs-layouts`, `express-session`, `flutterwave-node-v3`, `joi`, `memorystore`, `node-forge`, `nodemon`, `pg-hstore`, `ts-node-dev`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/KingsIke/flutterwave.git
cd flutterwave
git checkout 332b30b0eb422473380a547878b0277261b30750
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
