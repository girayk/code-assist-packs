# EventoOrganization/evento-backend

The scan reported no problems. 43 of the 471 checks stayed open.

| | |
|---|---|
| Project | [EventoOrganization/evento-backend](https://github.com/EventoOrganization/evento-backend) |
| Commit | [`d25ac19`](https://github.com/EventoOrganization/evento-backend/tree/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 151 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 471 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 34 | The code follows the rule |
| Open | 43 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 394 | The rule does not concern this place or the installed version |
| **Total** | **471** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [EventoOrganization__evento-backend.csv](EventoOrganization__evento-backend.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 24 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 19 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **43** | |

<details>
<summary>All 43 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [helper/helper.js:343](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/helper/helper.js#L343) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [helper/helper.js:393](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/helper/helper.js#L393) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 3 | `AWS-S3-004` | [services/s3Service.js:24](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/services/s3Service.js#L24) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-004` | [services/uploadFileToS3.ts:46](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/services/uploadFileToS3.ts#L46) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 5 | `AWS-S3-005` | [helper/helper.js:393](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/helper/helper.js#L393) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 6 | `AWS-S3-005` | [services/s3Service.js:24](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/services/s3Service.js#L24) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 7 | `AWS-S3-005` | [services/uploadFileToS3.ts:46](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/services/uploadFileToS3.ts#L46) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 8 | `CORS-002` | [evento.ts:72](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/evento.ts#L72) | Cannot verify cors#default origin |
| 9 | `CORS-003` | [evento.ts:72](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/evento.ts#L72) | Cannot verify cors#default origin, methods, allowedHeaders, exposedHeaders, credentials, maxAge, preflightContinue, optionsSuccessStatus, headers |
| 10 | `JWT-001` | [controller/dashboardController.js:69](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/dashboardController.js#L69) | A condition decides whether jsonwebtoken#default.sign runs |
| 11 | `JWT-001` | [controller/userController.js:451](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/userController.js#L451) | A condition decides whether jsonwebtoken#default.sign runs |
| 12 | `JWT-001` | [controller/userController.js:476](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/userController.js#L476) | A condition decides whether jsonwebtoken#default.sign runs |
| 13 | `JWT-002` | [controller/auth/login.ts:25](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/auth/login.ts#L25) | Unresolved argument of jsonwebtoken#default.sign |
| 14 | `JWT-002` | [controller/dashboardController.js:69](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/dashboardController.js#L69) | A condition decides whether jsonwebtoken#default.sign runs |
| 15 | `JWT-002` | [controller/userController.js:125](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/userController.js#L125) | Unresolved argument of jsonwebtoken#default.sign |
| 16 | `JWT-002` | [controller/userController.js:451](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/userController.js#L451) | A condition decides whether jsonwebtoken#default.sign runs |
| 17 | `JWT-002` | [controller/userController.js:476](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/userController.js#L476) | A condition decides whether jsonwebtoken#default.sign runs |
| 18 | `JWT-003` | [controller/authController.js:586](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/authController.js#L586) | Unresolved argument of jsonwebtoken#default.verify |
| 19 | `JWT-003` | [middleware/authentication.js:27](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/middleware/authentication.js#L27) | Unresolved argument of jsonwebtoken#default.verify |
| 20 | `JWT-003` | [socket/socketHandlers.js:16](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/socket/socketHandlers.js#L16) | Unresolved argument of jsonwebtoken#default.verify |
| 21 | `JWT-004` | [controller/authController.js:586](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/authController.js#L586) | Unresolved argument of jsonwebtoken#default.verify |
| 22 | `JWT-004` | [middleware/authentication.js:27](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/middleware/authentication.js#L27) | Unresolved argument of jsonwebtoken#default.verify |
| 23 | `JWT-004` | [socket/socketHandlers.js:16](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/socket/socketHandlers.js#L16) | Unresolved argument of jsonwebtoken#default.verify |
| 24 | `JWT-006` | [controller/dashboardController.js:69](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/dashboardController.js#L69) | A condition decides whether jsonwebtoken#default.sign runs |
| 25 | `JWT-006` | [controller/userController.js:451](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/userController.js#L451) | A condition decides whether jsonwebtoken#default.sign runs |
| 26 | `JWT-006` | [controller/userController.js:476](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/userController.js#L476) | A condition decides whether jsonwebtoken#default.sign runs |
| 27 | `JWT-007` | [controller/dashboardController.js:69](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/dashboardController.js#L69) | A condition decides whether jsonwebtoken#default.sign runs |
| 28 | `JWT-007` | [controller/userController.js:451](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/userController.js#L451) | A condition decides whether jsonwebtoken#default.sign runs |
| 29 | `JWT-007` | [controller/userController.js:476](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/userController.js#L476) | A condition decides whether jsonwebtoken#default.sign runs |
| 30 | `JWT-008` | [controller/dashboardController.js:69](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/dashboardController.js#L69) | A condition decides whether jsonwebtoken#default.sign runs |
| 31 | `JWT-008` | [controller/userController.js:451](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/userController.js#L451) | A condition decides whether jsonwebtoken#default.sign runs |
| 32 | `JWT-008` | [controller/userController.js:476](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/userController.js#L476) | A condition decides whether jsonwebtoken#default.sign runs |
| 33 | `JWT-011` | [controller/dashboardController.js:69](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/dashboardController.js#L69) | A condition decides whether jsonwebtoken#default.sign runs |
| 34 | `JWT-011` | [controller/userController.js:451](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/userController.js#L451) | A condition decides whether jsonwebtoken#default.sign runs |
| 35 | `JWT-011` | [controller/userController.js:476](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/userController.js#L476) | A condition decides whether jsonwebtoken#default.sign runs |
| 36 | `JWT-012` | [controller/dashboardController.js:69](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/dashboardController.js#L69) | A condition decides whether jsonwebtoken#default.sign runs |
| 37 | `JWT-012` | [controller/userController.js:451](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/userController.js#L451) | A condition decides whether jsonwebtoken#default.sign runs |
| 38 | `JWT-012` | [controller/userController.js:476](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/userController.js#L476) | A condition decides whether jsonwebtoken#default.sign runs |
| 39 | `JWT-015` | [controller/dashboardController.js:69](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/dashboardController.js#L69) | A condition decides whether jsonwebtoken#default.sign runs |
| 40 | `JWT-015` | [controller/userController.js:451](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/userController.js#L451) | A condition decides whether jsonwebtoken#default.sign runs |
| 41 | `JWT-015` | [controller/userController.js:476](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/controller/userController.js#L476) | A condition decides whether jsonwebtoken#default.sign runs |
| 42 | `MULTER-004` | [middleware/uploadMediaFiles.js:3](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/middleware/uploadMediaFiles.js#L3) | Cannot verify multer#default limits.fileSize |
| 43 | `SOCKETIO-004` | [evento.ts:32](https://github.com/EventoOrganization/evento-backend/blob/d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb/evento.ts#L32) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `mongoose` | 8.5.3 | 0 | 0 | 0 | 200 |
| `express` | 4.19.2 | 0 | 0 | 0 | 125 |
| `jsonwebtoken` | 9.0.2 | 0 | 17 | 32 | 15 |
| `stripe` | 18.4.0 | 0 | 0 | 0 | 37 |
| `@aws-sdk/client-s3` | 3.635.0 | 0 | 8 | 7 | 3 |
| `nodemailer` | 6.9.14 | 0 | 0 | 0 | 14 |
| `multer` | 2.0.1 | 0 | 7 | 1 | 0 |
| `cors` | 2.8.5 | 0 | 2 | 2 | 0 |
| `socket.io` | 4.7.5 | 0 | 0 | 1 | 0 |
| `cookie-parser` | 1.4.6 | 0 | 0 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **34** | **43** | **394** |

<details>
<summary>Results by rule (66 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 4 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 1 | 3 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 4 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 3 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 3 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 1 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 20 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 2 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 4 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 4 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 4 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 88 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 3 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 5 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 3 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 3 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 3 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 3 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 3 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 3 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 3 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 3 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 3 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 3 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 3 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 3 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 3 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 3 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 3 |
| [`MONGOOSE-006`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2135-L2139) | 0 | 0 | 0 | 24 |
| [`MONGOOSE-007`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330) | 0 | 0 | 0 | 59 |
| [`MONGOOSE-008`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983) | 0 | 0 | 0 | 84 |
| [`MONGOOSE-009`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L95-L114) | 0 | 0 | 0 | 12 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 0 | 0 | 2 |
| [`MONGOOSE-011`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L3605-L3612) | 0 | 0 | 0 | 13 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 3 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 2 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 6 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 6 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 6 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 6 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 6 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 0 | 1 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 0 | 1 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 0 | 1 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 3 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.19.2 (rules cover 5.x), `mongoose` 8.5.3 (rules cover 9.x), `nodemailer` 6.9.14 (rules cover 10.x), `stripe` 18.4.0 (rules cover 23.x).
- **No matching code.** The rules for `cookie-parser`, `date-fns` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 44 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-ses`, `@aws-sdk/lib-storage`, `@types/bcrypt`, `@types/body-parser`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/express-ejs-layouts`, `@types/express-fileupload`, `@types/express-flash`, `@types/express-session`, `@types/http-errors`, `@types/jsonwebtoken`, `@types/morgan`, `@types/multer`, `@types/node`, `apn`, `aws-sdk`, `bcrypt`, `body-parser`, `cpx`, `depcheck`, `dotenv`, `ejs`, `express-ejs-layouts`, `express-fileupload`, `express-flash`, `express-session`, `fluent-ffmpeg`, `http-errors`, `micro`, `migrate-mongo`, `moment`, `mongodb`, `morgan`, `node-fetch`, `node-input-validator`, `node-mailjet`, `node-schedule`, `nodemon`, `ts-node`, `typescript`, `uuid`, `web-push`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/EventoOrganization/evento-backend.git
cd evento-backend
git checkout d25ac199e49f35210af9cb1b6b400cdbc4fdaeeb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
