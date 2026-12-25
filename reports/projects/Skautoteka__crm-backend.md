# Skautoteka/crm-backend

The scan reported no problems. 6 of the 121 checks stayed open.

| | |
|---|---|
| Project | [Skautoteka/crm-backend](https://github.com/Skautoteka/crm-backend), "Backend project for crm-skautoteka-backend" |
| Commit | [`18a5641`](https://github.com/Skautoteka/crm-backend/tree/18a5641a077fe2cc1e5baded7da7e78af3bacebc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 95 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 121 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 12 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 103 | The rule does not concern this place or the installed version |
| **Total** | **121** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Skautoteka__crm-backend.csv](Skautoteka__crm-backend.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [controller/auth-controller.ts:41](https://github.com/Skautoteka/crm-backend/blob/18a5641a077fe2cc1e5baded7da7e78af3bacebc/controller/auth-controller.ts#L41) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-002` | [controller/auth-controller.ts:48](https://github.com/Skautoteka/crm-backend/blob/18a5641a077fe2cc1e5baded7da7e78af3bacebc/controller/auth-controller.ts#L48) | Unresolved argument of jsonwebtoken#default.sign |
| 3 | `JWT-003` | [controller/auth-controller.ts:196](https://github.com/Skautoteka/crm-backend/blob/18a5641a077fe2cc1e5baded7da7e78af3bacebc/controller/auth-controller.ts#L196) | Unresolved argument of jsonwebtoken#default.verify |
| 4 | `JWT-003` | [middleware/auth-middleware.ts:38](https://github.com/Skautoteka/crm-backend/blob/18a5641a077fe2cc1e5baded7da7e78af3bacebc/middleware/auth-middleware.ts#L38) | Unresolved argument of jsonwebtoken#default.verify |
| 5 | `JWT-004` | [controller/auth-controller.ts:196](https://github.com/Skautoteka/crm-backend/blob/18a5641a077fe2cc1e5baded7da7e78af3bacebc/controller/auth-controller.ts#L196) | Unresolved argument of jsonwebtoken#default.verify |
| 6 | `JWT-004` | [middleware/auth-middleware.ts:38](https://github.com/Skautoteka/crm-backend/blob/18a5641a077fe2cc1e5baded7da7e78af3bacebc/middleware/auth-middleware.ts#L38) | Unresolved argument of jsonwebtoken#default.verify |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.19.2 | 0 | 0 | 0 | 87 |
| `jsonwebtoken` | 9.0.2 | 0 | 12 | 6 | 14 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 2 |
| `cookie-parser` | 1.4.6 | 0 | 0 | 0 | 0 |
| `mysql2` | 3.10.1 | 0 | 0 | 0 | 0 |
| `sequelize` | 6.37.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **12** | **6** | **103** |

<details>
<summary>Results by rule (22 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 18 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 67 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 1 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 1 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 1 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 1 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.19.2 (rules cover 5.x).
- **No matching code.** The rules for `cookie-parser`, `mysql2`, `sequelize` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@types/bcrypt`, `@types/body-parser`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/express-fileupload`, `@types/jsonwebtoken`, `@types/node-fetch`, `@types/pdfkit`, `bcrypt`, `body-parser`, `dotenv`, `eslint`, `eslint-config-prettier`, `express-fileupload`, `globals`, `node-fetch`, `nodemon`, `pdfkit`, `prettier`, `sequelize-typescript`, `tsx`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Skautoteka/crm-backend.git
cd crm-backend
git checkout 18a5641a077fe2cc1e5baded7da7e78af3bacebc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
