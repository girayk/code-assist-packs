# LeonelMadrid13/mern-crud-auth

The scan reported no problems. 9 of the 67 checks stayed open.

| | |
|---|---|
| Project | [LeonelMadrid13/mern-crud-auth](https://github.com/LeonelMadrid13/mern-crud-auth), "A MERN CRUD with Authentication" |
| Commit | [`bfa8f76`](https://github.com/LeonelMadrid13/mern-crud-auth/tree/bfa8f762569b78a1241810f62aaf793645a4046d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 48 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 67 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 7 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 51 | The rule does not concern this place or the installed version |
| **Total** | **67** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [LeonelMadrid13__mern-crud-auth.csv](LeonelMadrid13__mern-crud-auth.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [src/libs/jwt.js:6](https://github.com/LeonelMadrid13/mern-crud-auth/blob/bfa8f762569b78a1241810f62aaf793645a4046d/src/libs/jwt.js#L6) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-003` | [src/middlewares/validateToken.js:8](https://github.com/LeonelMadrid13/mern-crud-auth/blob/bfa8f762569b78a1241810f62aaf793645a4046d/src/middlewares/validateToken.js#L8) | Unresolved argument of jsonwebtoken#default.verify |
| 3 | `JWT-004` | [src/middlewares/validateToken.js:8](https://github.com/LeonelMadrid13/mern-crud-auth/blob/bfa8f762569b78a1241810f62aaf793645a4046d/src/middlewares/validateToken.js#L8) | Unresolved argument of jsonwebtoken#default.verify |
| 4 | `JWT-009` | [src/middlewares/validateToken.js:8](https://github.com/LeonelMadrid13/mern-crud-auth/blob/bfa8f762569b78a1241810f62aaf793645a4046d/src/middlewares/validateToken.js#L8) | Cannot verify jsonwebtoken#default.verify algorithms |
| 5 | `JWT-010` | [src/middlewares/validateToken.js:8](https://github.com/LeonelMadrid13/mern-crud-auth/blob/bfa8f762569b78a1241810f62aaf793645a4046d/src/middlewares/validateToken.js#L8) | Cannot verify jsonwebtoken#default.verify nonce |
| 6 | `JWT-013` | [src/middlewares/validateToken.js:8](https://github.com/LeonelMadrid13/mern-crud-auth/blob/bfa8f762569b78a1241810f62aaf793645a4046d/src/middlewares/validateToken.js#L8) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 7 | `JWT-014` | [src/middlewares/validateToken.js:8](https://github.com/LeonelMadrid13/mern-crud-auth/blob/bfa8f762569b78a1241810f62aaf793645a4046d/src/middlewares/validateToken.js#L8) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 8 | `JWT-016` | [src/middlewares/validateToken.js:8](https://github.com/LeonelMadrid13/mern-crud-auth/blob/bfa8f762569b78a1241810f62aaf793645a4046d/src/middlewares/validateToken.js#L8) | Cannot verify jsonwebtoken#default.verify algorithms |
| 9 | `JWT-017` | [src/middlewares/validateToken.js:8](https://github.com/LeonelMadrid13/mern-crud-auth/blob/bfa8f762569b78a1241810f62aaf793645a4046d/src/middlewares/validateToken.js#L8) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.18.2 | 0 | 0 | 0 | 22 |
| `mongoose` | 7.2.2 | 0 | 0 | 0 | 18 |
| `jsonwebtoken` | 9.0.0 | 0 | 7 | 9 | 0 |
| `zod` | 3.21.4 | 0 | 0 | 0 | 11 |
| `cookie-parser` | 1.4.6 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **7** | **9** | **51** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 7 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 10 |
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
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-006`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2135-L2139) | 0 | 0 | 0 | 2 |
| [`MONGOOSE-007`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330) | 0 | 0 | 0 | 5 |
| [`MONGOOSE-008`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983) | 0 | 0 | 0 | 7 |
| [`MONGOOSE-009`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L95-L114) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-011`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L3605-L3612) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 3 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 8 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.18.2 (rules cover 5.x), `mongoose` 7.2.2 (rules cover 9.x), `zod` 3.21.4 (rules cover 4.x).
- **No matching code.** The rules for `cookie-parser` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@vitejs/plugin-react`, `axios`, `cors`, `react`, `react-dom`, `react-hook-form`, `tailwindcss`, `vite`, `zod`, so their rules did not run.
- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@types/react`, `@types/react-dom`, `autoprefixer`, `bcryptjs`, `cross-env`, `dayjs`, `dayjs-plugin-utc`, `dotenv`, `js-cookie`, `morgan`, `nodemon`, `postcss`, `react-icons`, `react-router-dom`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/LeonelMadrid13/mern-crud-auth.git
cd mern-crud-auth
git checkout bfa8f762569b78a1241810f62aaf793645a4046d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
