# mc-911/MChatRESTApiServer

The scan reported no problems. 40 of the 95 checks stayed open.

| | |
|---|---|
| Project | [mc-911/MChatRESTApiServer](https://github.com/mc-911/MChatRESTApiServer), "Social Media API" |
| Commit | [`15a2159`](https://github.com/mc-911/MChatRESTApiServer/tree/15a2159265b51bf5347d45e52995c9dad79a9b02) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 21 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 95 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 11 | The code follows the rule |
| Open | 40 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 44 | The rule does not concern this place or the installed version |
| **Total** | **95** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mc-911__MChatRESTApiServer.csv](mc-911__MChatRESTApiServer.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 25 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 15 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **40** | |

<details>
<summary>All 40 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [controllers/user.controllers.ts:154](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L154) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 2 | `AWS-S3-005` | [controllers/user.controllers.ts:154](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L154) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 3 | `CORS-002` | [dist/index.js:76](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/dist/index.js#L76) | Cannot verify cors#default origin |
| 4 | `CORS-002` | [index.ts:95](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/index.ts#L95) | Cannot verify cors#default origin |
| 5 | `JWT-001` | [controllers/user.controllers.ts:35](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L35) | A condition decides whether jsonwebtoken#sign runs |
| 6 | `JWT-001` | [controllers/user.controllers.ts:94](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L94) | A condition decides whether jsonwebtoken#sign runs |
| 7 | `JWT-002` | [controllers/user.controllers.ts:35](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L35) | A condition decides whether jsonwebtoken#sign runs |
| 8 | `JWT-002` | [controllers/user.controllers.ts:94](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L94) | A condition decides whether jsonwebtoken#sign runs |
| 9 | `JWT-003` | [controllers/user.controllers.ts:115](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L115) | Unresolved argument of jsonwebtoken#verify |
| 10 | `JWT-003` | [index.ts:25](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/index.ts#L25) | Unresolved argument of jsonwebtoken#verify |
| 11 | `JWT-003` | [index.ts:43](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/index.ts#L43) | Unresolved argument of jsonwebtoken#verify |
| 12 | `JWT-003` | [index.ts:61](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/index.ts#L61) | Unresolved argument of jsonwebtoken#verify |
| 13 | `JWT-003` | [index.ts:74](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/index.ts#L74) | Unresolved argument of jsonwebtoken#verify |
| 14 | `JWT-003` | [middleware/auth.middleware.ts:10](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/middleware/auth.middleware.ts#L10) | A condition decides whether jsonwebtoken#verify runs |
| 15 | `JWT-004` | [controllers/user.controllers.ts:115](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L115) | Unresolved argument of jsonwebtoken#verify |
| 16 | `JWT-004` | [index.ts:25](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/index.ts#L25) | Unresolved argument of jsonwebtoken#verify |
| 17 | `JWT-004` | [index.ts:43](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/index.ts#L43) | Unresolved argument of jsonwebtoken#verify |
| 18 | `JWT-004` | [index.ts:61](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/index.ts#L61) | Unresolved argument of jsonwebtoken#verify |
| 19 | `JWT-004` | [index.ts:74](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/index.ts#L74) | Unresolved argument of jsonwebtoken#verify |
| 20 | `JWT-004` | [middleware/auth.middleware.ts:10](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/middleware/auth.middleware.ts#L10) | A condition decides whether jsonwebtoken#verify runs |
| 21 | `JWT-006` | [controllers/user.controllers.ts:35](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L35) | A condition decides whether jsonwebtoken#sign runs |
| 22 | `JWT-006` | [controllers/user.controllers.ts:94](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L94) | A condition decides whether jsonwebtoken#sign runs |
| 23 | `JWT-007` | [controllers/user.controllers.ts:35](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L35) | A condition decides whether jsonwebtoken#sign runs |
| 24 | `JWT-007` | [controllers/user.controllers.ts:94](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L94) | A condition decides whether jsonwebtoken#sign runs |
| 25 | `JWT-008` | [controllers/user.controllers.ts:35](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L35) | A condition decides whether jsonwebtoken#sign runs |
| 26 | `JWT-008` | [controllers/user.controllers.ts:94](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L94) | A condition decides whether jsonwebtoken#sign runs |
| 27 | `JWT-009` | [middleware/auth.middleware.ts:10](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/middleware/auth.middleware.ts#L10) | A condition decides whether jsonwebtoken#verify runs |
| 28 | `JWT-010` | [middleware/auth.middleware.ts:10](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/middleware/auth.middleware.ts#L10) | A condition decides whether jsonwebtoken#verify runs |
| 29 | `JWT-011` | [controllers/user.controllers.ts:35](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L35) | A condition decides whether jsonwebtoken#sign runs |
| 30 | `JWT-011` | [controllers/user.controllers.ts:94](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L94) | A condition decides whether jsonwebtoken#sign runs |
| 31 | `JWT-012` | [controllers/user.controllers.ts:35](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L35) | A condition decides whether jsonwebtoken#sign runs |
| 32 | `JWT-012` | [controllers/user.controllers.ts:94](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L94) | A condition decides whether jsonwebtoken#sign runs |
| 33 | `JWT-013` | [middleware/auth.middleware.ts:10](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/middleware/auth.middleware.ts#L10) | A condition decides whether jsonwebtoken#verify runs |
| 34 | `JWT-014` | [middleware/auth.middleware.ts:10](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/middleware/auth.middleware.ts#L10) | A condition decides whether jsonwebtoken#verify runs |
| 35 | `JWT-015` | [controllers/user.controllers.ts:35](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L35) | A condition decides whether jsonwebtoken#sign runs |
| 36 | `JWT-015` | [controllers/user.controllers.ts:94](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/controllers/user.controllers.ts#L94) | A condition decides whether jsonwebtoken#sign runs |
| 37 | `JWT-016` | [middleware/auth.middleware.ts:10](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/middleware/auth.middleware.ts#L10) | A condition decides whether jsonwebtoken#verify runs |
| 38 | `JWT-017` | [middleware/auth.middleware.ts:10](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/middleware/auth.middleware.ts#L10) | A condition decides whether jsonwebtoken#verify runs |
| 39 | `SOCKETIO-001` | [index.ts:51](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/index.ts#L51) | A condition decides whether socket.io#Server runs |
| 40 | `SOCKETIO-004` | [index.ts:12](https://github.com/mc-911/MChatRESTApiServer/blob/15a2159265b51bf5347d45e52995c9dad79a9b02/index.ts#L12) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `jsonwebtoken` | 9.0.2 | 0 | 5 | 34 | 25 |
| `express` | 4.18.2 | 0 | 0 | 0 | 8 |
| `multer` | 1.4.5-lts.1 | 0 | 0 | 0 | 8 |
| `cors` | 2.8.5 | 0 | 2 | 2 | 2 |
| `socket.io` | 4.8.1 | 0 | 3 | 2 | 0 |
| `@aws-sdk/client-s3` | 3.461.0 | 0 | 1 | 2 | 1 |
| `cookie-parser` | 1.4.6 | 0 | 0 | 0 | 0 |
| `nodemailer` | 6.9.7 | 0 | 0 | 0 | 0 |
| `pg` | 8.11.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **11** | **40** | **44** |

<details>
<summary>Results by rule (36 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 1 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 1 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 2 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 2 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 4 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 0 | 2 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 6 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 6 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 2 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 2 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 2 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 5 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 5 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 2 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 2 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 5 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 5 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 2 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 5 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 5 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 0 | 0 | 1 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 0 | 0 | 1 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 1 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 0 | 0 | 1 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 0 | 1 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 3 | 1 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.18.2 (rules cover 5.x), `multer` 1.4.5-lts.1 (rules cover 2.x), `nodemailer` 6.9.7 (rules cover 10.x).
- **No matching code.** The rules for `cookie-parser`, `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@types/bcrypt`, `@types/cookie`, `@types/express`, `@types/formidable`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/node-mailjet`, `@types/nodemailer`, `@types/pg`, `@types/validator`, `aws-sdk`, `bcrypt`, `body-parser`, `cookie`, `dotenv`, `form-data`, `googleapis`, `joi`, `joi-to-typescript`, `mailgun.js`, `node-mailjet`, `nodemon`, `typescript`, `validator`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mc-911/MChatRESTApiServer.git
cd MChatRESTApiServer
git checkout 15a2159265b51bf5347d45e52995c9dad79a9b02
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
