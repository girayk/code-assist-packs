# Banshraj1/techedu

The scan reported no problems. 30 of the 260 checks stayed open.

| | |
|---|---|
| Project | [Banshraj1/techedu](https://github.com/Banshraj1/techedu) |
| Commit | [`ef25c9f`](https://github.com/Banshraj1/techedu/tree/ef25c9f45621ce88012fdf4399d392ec965ca545) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 38 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 260 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 164 | The code follows the rule |
| Open | 30 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 66 | The rule does not concern this place or the installed version |
| **Total** | **260** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Banshraj1__techedu.csv](Banshraj1__techedu.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 17 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **30** | |

<details>
<summary>All 30 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/utils/uploadToS3.js:6](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/utils/uploadToS3.js#L6) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-005` | [src/utils/uploadToS3.js:6](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/utils/uploadToS3.js#L6) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 3 | `JWT-002` | [src/model/admin.model.js:68](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/model/admin.model.js#L68) | Unresolved argument of jsonwebtoken#default.sign |
| 4 | `JWT-002` | [src/model/user.model.js:80](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/model/user.model.js#L80) | Unresolved argument of jsonwebtoken#default.sign |
| 5 | `JWT-003` | [src/controllers/admin.controller.js:127](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/admin.controller.js#L127) | Unresolved argument of jsonwebtoken#default.verify |
| 6 | `JWT-003` | [src/controllers/admin.controller.js:166](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/admin.controller.js#L166) | A condition decides whether jsonwebtoken#default.verify runs |
| 7 | `JWT-003` | [src/controllers/user.controller.js:230](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/user.controller.js#L230) | Unresolved argument of jsonwebtoken#default.verify |
| 8 | `JWT-003` | [src/controllers/user.controller.js:265](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/user.controller.js#L265) | A condition decides whether jsonwebtoken#default.verify runs |
| 9 | `JWT-003` | [src/middleware/auth.middleware.js:25](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/middleware/auth.middleware.js#L25) | Unresolved argument of jsonwebtoken#default.verify |
| 10 | `JWT-003` | [src/middleware/auth.middleware.js:58](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/middleware/auth.middleware.js#L58) | Unresolved argument of jsonwebtoken#default.verify |
| 11 | `JWT-004` | [src/controllers/admin.controller.js:127](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/admin.controller.js#L127) | Unresolved argument of jsonwebtoken#default.verify |
| 12 | `JWT-004` | [src/controllers/admin.controller.js:166](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/admin.controller.js#L166) | A condition decides whether jsonwebtoken#default.verify runs |
| 13 | `JWT-004` | [src/controllers/user.controller.js:230](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/user.controller.js#L230) | Unresolved argument of jsonwebtoken#default.verify |
| 14 | `JWT-004` | [src/controllers/user.controller.js:265](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/user.controller.js#L265) | A condition decides whether jsonwebtoken#default.verify runs |
| 15 | `JWT-004` | [src/middleware/auth.middleware.js:25](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/middleware/auth.middleware.js#L25) | Unresolved argument of jsonwebtoken#default.verify |
| 16 | `JWT-004` | [src/middleware/auth.middleware.js:58](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/middleware/auth.middleware.js#L58) | Unresolved argument of jsonwebtoken#default.verify |
| 17 | `JWT-009` | [src/controllers/admin.controller.js:166](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/admin.controller.js#L166) | A condition decides whether jsonwebtoken#default.verify runs |
| 18 | `JWT-009` | [src/controllers/user.controller.js:265](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/user.controller.js#L265) | A condition decides whether jsonwebtoken#default.verify runs |
| 19 | `JWT-010` | [src/controllers/admin.controller.js:166](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/admin.controller.js#L166) | A condition decides whether jsonwebtoken#default.verify runs |
| 20 | `JWT-010` | [src/controllers/user.controller.js:265](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/user.controller.js#L265) | A condition decides whether jsonwebtoken#default.verify runs |
| 21 | `JWT-013` | [src/controllers/admin.controller.js:166](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/admin.controller.js#L166) | A condition decides whether jsonwebtoken#default.verify runs |
| 22 | `JWT-013` | [src/controllers/user.controller.js:265](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/user.controller.js#L265) | A condition decides whether jsonwebtoken#default.verify runs |
| 23 | `JWT-014` | [src/controllers/admin.controller.js:166](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/admin.controller.js#L166) | A condition decides whether jsonwebtoken#default.verify runs |
| 24 | `JWT-014` | [src/controllers/user.controller.js:265](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/user.controller.js#L265) | A condition decides whether jsonwebtoken#default.verify runs |
| 25 | `JWT-016` | [src/controllers/admin.controller.js:166](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/admin.controller.js#L166) | A condition decides whether jsonwebtoken#default.verify runs |
| 26 | `JWT-016` | [src/controllers/user.controller.js:265](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/user.controller.js#L265) | A condition decides whether jsonwebtoken#default.verify runs |
| 27 | `JWT-017` | [src/controllers/admin.controller.js:166](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/admin.controller.js#L166) | A condition decides whether jsonwebtoken#default.verify runs |
| 28 | `JWT-017` | [src/controllers/user.controller.js:265](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/user.controller.js#L265) | A condition decides whether jsonwebtoken#default.verify runs |
| 29 | `MONGOOSE-007` | [src/controllers/playlist.controller.js:82](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/controllers/playlist.controller.js#L82) | A condition decides whether mongoose#default.model runs |
| 30 | `MONGOOSE-010` | [src/model/otp.model.js:18](https://github.com/Banshraj1/techedu/blob/ef25c9f45621ce88012fdf4399d392ec965ca545/src/model/otp.model.js#L18) | Cannot verify mongoose#default.Schema background |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `mongoose` | 9.9.2 | 0 | 115 | 2 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 18 | 26 | 20 |
| `express` | 4.21.2 | 0 | 0 | 0 | 38 |
| `multer` | 2.2.0 | 0 | 16 | 0 | 0 |
| `nodemailer` | 10.0.10 | 0 | 9 | 0 | 7 |
| `@aws-sdk/client-s3` | 3.1119.0 | 0 | 2 | 2 | 1 |
| `cors` | 2.8.6 | 0 | 4 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **164** | **30** | **66** |

<details>
<summary>Results by rule (52 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 1 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 1 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 1 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 2 | 0 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 2 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 3 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 16 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 4 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 5 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 2 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 3 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 5 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 6 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 6 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 4 | 2 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 2 | 4 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 2 | 4 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 2 | 4 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 2 | 4 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 2 | 4 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-007`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330) | 0 | 56 | 1 | 0 |
| [`MONGOOSE-008`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983) | 0 | 57 | 0 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 0 | 1 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 2 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 2 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 2 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.21.2 (rules cover 5.x).
- **No matching code.** The rules for `cookie-parser` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 18 bundled or binary files were left out.
- **No rule pack.** 9 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`bcrypt`, `cloudinary`, `crypto`, `dotenv`, `express-rate-limit`, `fluent-ffmpeg`, `nodemon`, `razorpay`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Banshraj1/techedu.git
cd techedu
git checkout ef25c9f45621ce88012fdf4399d392ec965ca545
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
