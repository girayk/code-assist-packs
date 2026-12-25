# Fabr9193/users-api

The scan reported no problems. 3 of the 41 checks stayed open.

| | |
|---|---|
| Project | [Fabr9193/users-api](https://github.com/Fabr9193/users-api), "Express app with TypeScript" |
| Commit | [`02de70b`](https://github.com/Fabr9193/users-api/tree/02de70b3717231c9b73b0997fcd32c0cb541fa2a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 15 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 41 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 38 | The rule does not concern this place or the installed version |
| **Total** | **41** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Fabr9193__users-api.csv](Fabr9193__users-api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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
| 1 | `SEQUELIZE-005` | [sequelize.ts:4](https://github.com/Fabr9193/users-api/blob/02de70b3717231c9b73b0997fcd32c0cb541fa2a/sequelize.ts#L4) | Cannot verify sequelize#Sequelize operatorsAliases |
| 2 | `SEQUELIZE-009` | [sequelize.ts:4](https://github.com/Fabr9193/users-api/blob/02de70b3717231c9b73b0997fcd32c0cb541fa2a/sequelize.ts#L4) | Cannot verify sequelize#Sequelize dialect |
| 3 | `SEQUELIZE-010` | [sequelize.ts:4](https://github.com/Fabr9193/users-api/blob/02de70b3717231c9b73b0997fcd32c0cb541fa2a/sequelize.ts#L4) | Cannot verify sequelize#Sequelize timezone |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.18.3 | 0 | 0 | 0 | 20 |
| `supertest` | 6.3.4 | 0 | 0 | 0 | 18 |
| `sequelize` | 6.37.1 | 0 | 0 | 3 | 0 |
| `jsonwebtoken` | 9.0.2 | 0 | 0 | 0 | 0 |
| `mysql2` | 3.9.2 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **3** | **38** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 2 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 10 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 6 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 0 | 0 | 5 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 0 | 0 | 8 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 0 | 0 | 5 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.18.3 (rules cover 5.x), `supertest` 6.3.4 (rules cover 7.x).
- **No matching code.** The rules for `jsonwebtoken`, `mysql2`, `passport` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/bcrypt`, `@types/dotenv`, `@types/express`, `@types/jest`, `@types/jsonwebtoken`, `@types/passport`, `@types/passport-local`, `@types/sequelize`, `@types/supertest`, `@types/uuid`, `bcrypt`, `bcryptjs`, `dotenv`, `express-session`, `jest`, `nodemon`, `passport-local`, `sequelize-cli`, `ts-jest`, `ts-node`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Fabr9193/users-api.git
cd users-api
git checkout 02de70b3717231c9b73b0997fcd32c0cb541fa2a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
