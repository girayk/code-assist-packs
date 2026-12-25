# aydenspringer/ndo-server

The scan reported no problems. 17 of the 194 checks stayed open.

| | |
|---|---|
| Project | [aydenspringer/ndo-server](https://github.com/aydenspringer/ndo-server) |
| Commit | [`fda1106`](https://github.com/aydenspringer/ndo-server/tree/fda110605fbbadaa8b7a965e7eef27d203a74d70) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 9 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 194 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 7 | The code follows the rule |
| Open | 17 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 170 | The rule does not concern this place or the installed version |
| **Total** | **194** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aydenspringer__ndo-server.csv](aydenspringer__ndo-server.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| **Total** | **17** | |

<details>
<summary>All 17 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-001` | [src/index.ts:133](https://github.com/aydenspringer/ndo-server/blob/fda110605fbbadaa8b7a965e7eef27d203a74d70/src/index.ts#L133) | A condition decides whether jsonwebtoken#default.sign runs |
| 2 | `JWT-002` | [src/index.ts:133](https://github.com/aydenspringer/ndo-server/blob/fda110605fbbadaa8b7a965e7eef27d203a74d70/src/index.ts#L133) | A condition decides whether jsonwebtoken#default.sign runs |
| 3 | `JWT-002` | [src/utils.ts:11](https://github.com/aydenspringer/ndo-server/blob/fda110605fbbadaa8b7a965e7eef27d203a74d70/src/utils.ts#L11) | Unresolved argument of jsonwebtoken#default.sign |
| 4 | `JWT-003` | [src/utils.ts:35](https://github.com/aydenspringer/ndo-server/blob/fda110605fbbadaa8b7a965e7eef27d203a74d70/src/utils.ts#L35) | Unresolved argument of jsonwebtoken#default.verify |
| 5 | `JWT-004` | [src/utils.ts:35](https://github.com/aydenspringer/ndo-server/blob/fda110605fbbadaa8b7a965e7eef27d203a74d70/src/utils.ts#L35) | Unresolved argument of jsonwebtoken#default.verify |
| 6 | `JWT-006` | [src/index.ts:133](https://github.com/aydenspringer/ndo-server/blob/fda110605fbbadaa8b7a965e7eef27d203a74d70/src/index.ts#L133) | A condition decides whether jsonwebtoken#default.sign runs |
| 7 | `JWT-007` | [src/index.ts:133](https://github.com/aydenspringer/ndo-server/blob/fda110605fbbadaa8b7a965e7eef27d203a74d70/src/index.ts#L133) | A condition decides whether jsonwebtoken#default.sign runs |
| 8 | `JWT-008` | [src/index.ts:133](https://github.com/aydenspringer/ndo-server/blob/fda110605fbbadaa8b7a965e7eef27d203a74d70/src/index.ts#L133) | A condition decides whether jsonwebtoken#default.sign runs |
| 9 | `JWT-009` | [src/utils.ts:35](https://github.com/aydenspringer/ndo-server/blob/fda110605fbbadaa8b7a965e7eef27d203a74d70/src/utils.ts#L35) | Cannot verify jsonwebtoken#default.verify algorithms |
| 10 | `JWT-010` | [src/utils.ts:35](https://github.com/aydenspringer/ndo-server/blob/fda110605fbbadaa8b7a965e7eef27d203a74d70/src/utils.ts#L35) | Cannot verify jsonwebtoken#default.verify nonce |
| 11 | `JWT-011` | [src/index.ts:133](https://github.com/aydenspringer/ndo-server/blob/fda110605fbbadaa8b7a965e7eef27d203a74d70/src/index.ts#L133) | A condition decides whether jsonwebtoken#default.sign runs |
| 12 | `JWT-012` | [src/index.ts:133](https://github.com/aydenspringer/ndo-server/blob/fda110605fbbadaa8b7a965e7eef27d203a74d70/src/index.ts#L133) | A condition decides whether jsonwebtoken#default.sign runs |
| 13 | `JWT-013` | [src/utils.ts:35](https://github.com/aydenspringer/ndo-server/blob/fda110605fbbadaa8b7a965e7eef27d203a74d70/src/utils.ts#L35) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 14 | `JWT-014` | [src/utils.ts:35](https://github.com/aydenspringer/ndo-server/blob/fda110605fbbadaa8b7a965e7eef27d203a74d70/src/utils.ts#L35) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 15 | `JWT-015` | [src/index.ts:133](https://github.com/aydenspringer/ndo-server/blob/fda110605fbbadaa8b7a965e7eef27d203a74d70/src/index.ts#L133) | A condition decides whether jsonwebtoken#default.sign runs |
| 16 | `JWT-016` | [src/utils.ts:35](https://github.com/aydenspringer/ndo-server/blob/fda110605fbbadaa8b7a965e7eef27d203a74d70/src/utils.ts#L35) | Cannot verify jsonwebtoken#default.verify algorithms |
| 17 | `JWT-017` | [src/utils.ts:35](https://github.com/aydenspringer/ndo-server/blob/fda110605fbbadaa8b7a965e7eef27d203a74d70/src/utils.ts#L35) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.18.2 | 0 | 0 | 0 | 168 |
| `jsonwebtoken` | 9.0.1 | 0 | 7 | 17 | 0 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 2 |
| `@prisma/client` | 5.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **7** | **17** | **170** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 3 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 120 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 45 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 1 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 1 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 1 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 1 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 1 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 1 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 1 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 5.1.0 (rules cover 7.x), `express` 4.18.2 (rules cover 5.x).
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/cors`, `@types/express`, `@types/node`, `@types/uuid`, `bs58`, `concurrently`, `dotenv`, `firebase-admin`, `nodemon`, `path`, `ts-node-dev`, `tweetnacl`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aydenspringer/ndo-server.git
cd ndo-server
git checkout fda110605fbbadaa8b7a965e7eef27d203a74d70
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
