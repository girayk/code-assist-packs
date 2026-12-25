# 12anupa-baral/Mern3_Project2

The scan reported no problems. 25 of the 70 checks stayed open.

| | |
|---|---|
| Project | [12anupa-baral/Mern3_Project2](https://github.com/12anupa-baral/Mern3_Project2) |
| Commit | [`1993268`](https://github.com/12anupa-baral/Mern3_Project2/tree/1993268c4fd8b969cdd01a41a649f80dd413ef64) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 33 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 70 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 13 | The code follows the rule |
| Open | 25 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 32 | The rule does not concern this place or the installed version |
| **Total** | **70** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [12anupa-baral__Mern3_Project2.csv](12anupa-baral__Mern3_Project2.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 15 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **25** | |

<details>
<summary>All 25 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-007` | [src/controllers/orderController.ts:109](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/src/controllers/orderController.ts#L109) | A condition decides whether axios#default.post runs |
| 2 | `AXIOS-010` | [src/controllers/orderController.ts:109](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/src/controllers/orderController.ts#L109) | A condition decides whether axios#default.post runs |
| 3 | `AXIOS-013` | [src/controllers/orderController.ts:109](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/src/controllers/orderController.ts#L109) | A condition decides whether axios#default.post runs |
| 4 | `JWT-002` | [src/services/generateToken.ts:7](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/src/services/generateToken.ts#L7) | Unresolved argument of jsonwebtoken#default.sign |
| 5 | `JWT-003` | [server.ts:171](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/server.ts#L171) | A condition decides whether jsonwebtoken#default.verify runs |
| 6 | `JWT-003` | [src/middleware/userMiddleware.ts:33](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/src/middleware/userMiddleware.ts#L33) | Unresolved argument of jsonwebtoken#default.verify |
| 7 | `JWT-004` | [server.ts:171](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/server.ts#L171) | A condition decides whether jsonwebtoken#default.verify runs |
| 8 | `JWT-004` | [src/middleware/userMiddleware.ts:33](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/src/middleware/userMiddleware.ts#L33) | Unresolved argument of jsonwebtoken#default.verify |
| 9 | `JWT-009` | [server.ts:171](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/server.ts#L171) | A condition decides whether jsonwebtoken#default.verify runs |
| 10 | `JWT-009` | [src/middleware/userMiddleware.ts:33](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/src/middleware/userMiddleware.ts#L33) | Cannot verify jsonwebtoken#default.verify algorithms |
| 11 | `JWT-010` | [server.ts:171](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/server.ts#L171) | A condition decides whether jsonwebtoken#default.verify runs |
| 12 | `JWT-010` | [src/middleware/userMiddleware.ts:33](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/src/middleware/userMiddleware.ts#L33) | Cannot verify jsonwebtoken#default.verify nonce |
| 13 | `JWT-013` | [server.ts:171](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/server.ts#L171) | A condition decides whether jsonwebtoken#default.verify runs |
| 14 | `JWT-013` | [src/middleware/userMiddleware.ts:33](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/src/middleware/userMiddleware.ts#L33) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 15 | `JWT-014` | [server.ts:171](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/server.ts#L171) | A condition decides whether jsonwebtoken#default.verify runs |
| 16 | `JWT-014` | [src/middleware/userMiddleware.ts:33](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/src/middleware/userMiddleware.ts#L33) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 17 | `JWT-016` | [server.ts:171](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/server.ts#L171) | A condition decides whether jsonwebtoken#default.verify runs |
| 18 | `JWT-016` | [src/middleware/userMiddleware.ts:33](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/src/middleware/userMiddleware.ts#L33) | Cannot verify jsonwebtoken#default.verify algorithms |
| 19 | `JWT-017` | [server.ts:171](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/server.ts#L171) | A condition decides whether jsonwebtoken#default.verify runs |
| 20 | `JWT-017` | [src/middleware/userMiddleware.ts:33](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/src/middleware/userMiddleware.ts#L33) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |
| 21 | `SOCKETIO-001` | [server.ts:195](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/server.ts#L195) | A condition decides whether socket.io#Server runs |
| 22 | `SOCKETIO-002` | [server.ts:176](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/server.ts#L176) | A condition decides whether socket.io#Server runs |
| 23 | `SOCKETIO-002` | [server.ts:180](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/server.ts#L180) | A condition decides whether socket.io#Server runs |
| 24 | `SOCKETIO-002` | [server.ts:189](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/server.ts#L189) | A condition decides whether socket.io#Server runs |
| 25 | `SOCKETIO-004` | [server.ts:156](https://github.com/12anupa-baral/Mern3_Project2/blob/1993268c4fd8b969cdd01a41a649f80dd413ef64/server.ts#L156) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `jsonwebtoken` | 9.0.2 | 0 | 7 | 17 | 0 |
| `express` | 4.21.0 | 0 | 0 | 0 | 15 |
| `axios` | 1.7.8 | 0 | 4 | 3 | 1 |
| `multer` | 1.4.5-lts.1 | 0 | 0 | 0 | 8 |
| `nodemailer` | 6.9.15 | 0 | 0 | 0 | 7 |
| `socket.io` | 4.8.1 | 0 | 1 | 5 | 0 |
| `cors` | 2.8.5 | 0 | 1 | 0 | 1 |
| `pg` | 8.13.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **13** | **25** | **32** |

<details>
<summary>Results by rule (45 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 2 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 1 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 1 | 0 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 2 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 9 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 2 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 2 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 2 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 2 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 2 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 2 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 0 | 0 | 1 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 0 | 0 | 1 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 0 | 0 | 1 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-002`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket.ts#L235-L245) | 0 | 1 | 3 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.21.0 (rules cover 5.x), `multer` 1.4.5-lts.1 (rules cover 2.x), `nodemailer` 6.9.15 (rules cover 10.x).
- **No matching code.** The rules for `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/axios`, `@types/bcrypt`, `@types/cors`, `@types/express`, `@types/jsonwebtoken`, `@types/multer`, `@types/nodemailer`, `bcrypt`, `dotenv`, `nodemon`, `sequelize-typescript`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/12anupa-baral/Mern3_Project2.git
cd Mern3_Project2
git checkout 1993268c4fd8b969cdd01a41a649f80dd413ef64
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
