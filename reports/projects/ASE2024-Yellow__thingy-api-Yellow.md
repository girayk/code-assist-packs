# ASE2024-Yellow/thingy-api-Yellow

The scan reported no problems. 2 of the 84 checks stayed open.

| | |
|---|---|
| Project | [ASE2024-Yellow/thingy-api-Yellow](https://github.com/ASE2024-Yellow/thingy-api-Yellow), "Backend API of the Smart Mobility Project - ASE 2024 Course" |
| Commit | [`e87eb07`](https://github.com/ASE2024-Yellow/thingy-api-Yellow/tree/e87eb07d6d863e2ad91364e8bc245738d7dfb084) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 20 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 84 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 14 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 68 | The rule does not concern this place or the installed version |
| **Total** | **84** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ASE2024-Yellow__thingy-api-Yellow.csv](ASE2024-Yellow__thingy-api-Yellow.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [controllers/authController.ts:90](https://github.com/ASE2024-Yellow/thingy-api-Yellow/blob/e87eb07d6d863e2ad91364e8bc245738d7dfb084/controllers/authController.ts#L90) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-002` | [controllers/authController.ts:138](https://github.com/ASE2024-Yellow/thingy-api-Yellow/blob/e87eb07d6d863e2ad91364e8bc245738d7dfb084/controllers/authController.ts#L138) | Unresolved argument of jsonwebtoken#default.sign |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `mongoose` | 8.9.0 | 0 | 0 | 0 | 68 |
| `jsonwebtoken` | 9.0.2 | 0 | 14 | 2 | 0 |
| **Total** | | **0** | **14** | **2** | **68** |

<details>
<summary>Results by rule (15 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-006`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2135-L2139) | 0 | 0 | 0 | 4 |
| [`MONGOOSE-007`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330) | 0 | 0 | 0 | 27 |
| [`MONGOOSE-008`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983) | 0 | 0 | 0 | 31 |
| [`MONGOOSE-009`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L95-L114) | 0 | 0 | 0 | 2 |
| [`MONGOOSE-011`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L3605-L3612) | 0 | 0 | 0 | 2 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `mongoose` 8.9.0 (rules cover 9.x).
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@influxdata/influxdb-client`, `@jest/globals`, `@koa/cors`, `@types/bcrypt`, `@types/dotenv`, `@types/jest`, `@types/jsonwebtoken`, `@types/k6`, `@types/koa`, `@types/koa-bodyparser`, `@types/koa-helmet`, `@types/koa-jwt`, `@types/koa-router`, `@types/koa2-cors`, `@types/koa__cors`, `@types/mongoose`, `@types/winston`, `bcryptjs`, `commitizen`, `dotenv`, `google-auth-library`, `koa`, `koa-bodyparser`, `koa-helmet`, `koa-jwt`, `koa-router`, `koa-swagger-decorator`, `koa2-cors`, `mqtt`, `nodemon`, `ts-jest`, `ts-node`, `typescript`, `winston`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ASE2024-Yellow/thingy-api-Yellow.git
cd thingy-api-Yellow
git checkout e87eb07d6d863e2ad91364e8bc245738d7dfb084
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
