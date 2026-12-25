# crazeddd/leaderboard

The scan reported no problems. 8 of the 31 checks stayed open.

| | |
|---|---|
| Project | [crazeddd/leaderboard](https://github.com/crazeddd/leaderboard) |
| Commit | [`9c493e3`](https://github.com/crazeddd/leaderboard/tree/9c493e38f2ef6a1dd2ff19351850aba4c48b67bf) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 8 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 31 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 17 | The code follows the rule |
| Open | 8 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **31** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [crazeddd__leaderboard.csv](crazeddd__leaderboard.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **8** | |

<details>
<summary>All 8 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [src/app.ts:20](https://github.com/crazeddd/leaderboard/blob/9c493e38f2ef6a1dd2ff19351850aba4c48b67bf/src/app.ts#L20) | Cannot verify cors#default origin |
| 2 | `CORS-002` | [src/app.ts:21](https://github.com/crazeddd/leaderboard/blob/9c493e38f2ef6a1dd2ff19351850aba4c48b67bf/src/app.ts#L21) | Cannot verify cors#default origin |
| 3 | `CORS-003` | [src/app.ts:20](https://github.com/crazeddd/leaderboard/blob/9c493e38f2ef6a1dd2ff19351850aba4c48b67bf/src/app.ts#L20) | Cannot verify cors#default origin, methods, allowedHeaders, exposedHeaders, credentials, maxAge, preflightContinue, optionsSuccessStatus, headers |
| 4 | `CORS-003` | [src/app.ts:21](https://github.com/crazeddd/leaderboard/blob/9c493e38f2ef6a1dd2ff19351850aba4c48b67bf/src/app.ts#L21) | Cannot verify cors#default origin, methods, allowedHeaders, exposedHeaders, credentials, maxAge, preflightContinue, optionsSuccessStatus, headers |
| 5 | `JWT-002` | [src/controllers/users.ts:20](https://github.com/crazeddd/leaderboard/blob/9c493e38f2ef6a1dd2ff19351850aba4c48b67bf/src/controllers/users.ts#L20) | Unresolved argument of jsonwebtoken#default.sign |
| 6 | `JWT-002` | [src/controllers/users.ts:43](https://github.com/crazeddd/leaderboard/blob/9c493e38f2ef6a1dd2ff19351850aba4c48b67bf/src/controllers/users.ts#L43) | Unresolved argument of jsonwebtoken#default.sign |
| 7 | `JWT-003` | [auth.ts:16](https://github.com/crazeddd/leaderboard/blob/9c493e38f2ef6a1dd2ff19351850aba4c48b67bf/auth.ts#L16) | Unresolved argument of jsonwebtoken#verify |
| 8 | `JWT-004` | [auth.ts:16](https://github.com/crazeddd/leaderboard/blob/9c493e38f2ef6a1dd2ff19351850aba4c48b67bf/auth.ts#L16) | Unresolved argument of jsonwebtoken#verify |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `jsonwebtoken` | 9.0.3 | 0 | 15 | 4 | 5 |
| `cors` | 2.8.5 | 0 | 0 | 4 | 0 |
| `express` | 5.2.1 | 0 | 2 | 0 | 1 |
| **Total** | | **0** | **17** | **8** | **6** |

<details>
<summary>Results by rule (20 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 2 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 2 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 1 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/bcrypt`, `@types/better-sqlite3`, `@types/cors`, `@types/express`, `@types/jsonwebtoken`, `@types/morgan`, `bcrypt`, `better-sqlite3`, `dotenv`, `morgan`, `tsx`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/crazeddd/leaderboard.git
cd leaderboard
git checkout 9c493e38f2ef6a1dd2ff19351850aba4c48b67bf
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
