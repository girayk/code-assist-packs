# Gbadebanjo/TopiT

The scan reported no problems. 9 of the 61 checks stayed open.

| | |
|---|---|
| Project | [Gbadebanjo/TopiT](https://github.com/Gbadebanjo/TopiT) |
| Commit | [`c85b86a`](https://github.com/Gbadebanjo/TopiT/tree/c85b86adbbba27727da629f14d8072d78b7e1b32) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 13 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 61 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 7 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 45 | The rule does not concern this place or the installed version |
| **Total** | **61** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Gbadebanjo__TopiT.csv](Gbadebanjo__TopiT.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [src/controllers/user.ts:88](https://github.com/Gbadebanjo/TopiT/blob/c85b86adbbba27727da629f14d8072d78b7e1b32/src/controllers/user.ts#L88) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-003` | [src/middlewares/auth.ts:24](https://github.com/Gbadebanjo/TopiT/blob/c85b86adbbba27727da629f14d8072d78b7e1b32/src/middlewares/auth.ts#L24) | A condition decides whether jsonwebtoken#default.verify runs |
| 3 | `JWT-004` | [src/middlewares/auth.ts:24](https://github.com/Gbadebanjo/TopiT/blob/c85b86adbbba27727da629f14d8072d78b7e1b32/src/middlewares/auth.ts#L24) | A condition decides whether jsonwebtoken#default.verify runs |
| 4 | `JWT-009` | [src/middlewares/auth.ts:24](https://github.com/Gbadebanjo/TopiT/blob/c85b86adbbba27727da629f14d8072d78b7e1b32/src/middlewares/auth.ts#L24) | A condition decides whether jsonwebtoken#default.verify runs |
| 5 | `JWT-010` | [src/middlewares/auth.ts:24](https://github.com/Gbadebanjo/TopiT/blob/c85b86adbbba27727da629f14d8072d78b7e1b32/src/middlewares/auth.ts#L24) | A condition decides whether jsonwebtoken#default.verify runs |
| 6 | `JWT-013` | [src/middlewares/auth.ts:24](https://github.com/Gbadebanjo/TopiT/blob/c85b86adbbba27727da629f14d8072d78b7e1b32/src/middlewares/auth.ts#L24) | A condition decides whether jsonwebtoken#default.verify runs |
| 7 | `JWT-014` | [src/middlewares/auth.ts:24](https://github.com/Gbadebanjo/TopiT/blob/c85b86adbbba27727da629f14d8072d78b7e1b32/src/middlewares/auth.ts#L24) | A condition decides whether jsonwebtoken#default.verify runs |
| 8 | `JWT-016` | [src/middlewares/auth.ts:24](https://github.com/Gbadebanjo/TopiT/blob/c85b86adbbba27727da629f14d8072d78b7e1b32/src/middlewares/auth.ts#L24) | A condition decides whether jsonwebtoken#default.verify runs |
| 9 | `JWT-017` | [src/middlewares/auth.ts:24](https://github.com/Gbadebanjo/TopiT/blob/c85b86adbbba27727da629f14d8072d78b7e1b32/src/middlewares/auth.ts#L24) | A condition decides whether jsonwebtoken#default.verify runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.16.4 | 0 | 0 | 0 | 42 |
| `jsonwebtoken` | 9.0.1 | 0 | 7 | 9 | 0 |
| `sequelize` | 6.32.1 | 0 | 0 | 0 | 3 |
| `cookie-parser` | 1.4.6 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **7** | **9** | **45** |

<details>
<summary>Results by rule (27 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 9 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 2 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 2 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 24 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.16.4 (rules cover 5.x).
- **No matching code.** The rules for `cookie-parser` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@babel/preset-env`, `@babel/preset-typescript`, `@types/bcrypt`, `@types/cookie-parser`, `@types/express`, `@types/http-errors`, `@types/jest`, `@types/jsonwebtoken`, `@types/morgan`, `@types/sequelize`, `@types/uuid`, `bcrypt`, `debug`, `dotenv`, `ejs`, `http-errors`, `jest`, `joi`, `morgan`, `nodemon`, `sqlite3`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Gbadebanjo/TopiT.git
cd TopiT
git checkout c85b86adbbba27727da629f14d8072d78b7e1b32
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
