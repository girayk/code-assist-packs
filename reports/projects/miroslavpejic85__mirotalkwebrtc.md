# miroslavpejic85/mirotalkwebrtc

The scan reported no problems. 45 of the 217 checks stayed open.

| | |
|---|---|
| Project | [miroslavpejic85/mirotalkwebrtc](https://github.com/miroslavpejic85/mirotalkwebrtc), "MiroTalk WebRTC admin" |
| Commit | [`b8aae1a`](https://github.com/miroslavpejic85/mirotalkwebrtc/tree/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 135 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 217 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 153 | The code follows the rule |
| Open | 45 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 19 | The rule does not concern this place or the installed version |
| **Total** | **217** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [miroslavpejic85__mirotalkwebrtc.csv](miroslavpejic85__mirotalkwebrtc.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 41 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **45** | |

<details>
<summary>All 45 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [backend/lib/calendarSync.js:29](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/lib/calendarSync.js#L29) | Cannot verify axios#default baseUrl, withXsrfToken |
| 2 | `AXIOS-008` | [backend/lib/calendarSync.js:29](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/lib/calendarSync.js#L29) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 3 | `AXIOS-011` | [backend/lib/calendarSync.js:29](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/lib/calendarSync.js#L29) | Cannot verify axios#default validateStatus |
| 4 | `CORS-002` | [backend/server.js:111](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/server.js#L111) | Cannot verify cors#default origin |
| 5 | `CORS-003` | [backend/server.js:111](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/server.js#L111) | Cannot verify cors#default origin, methods, allowedHeaders, exposedHeaders, credentials, maxAge, preflightContinue, optionsSuccessStatus, headers |
| 6 | `EXPRESS-005` | [backend/server.js:132](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/server.js#L132) | A condition decides whether express#default runs |
| 7 | `EXPRESS-005` | [backend/server.js:156](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/server.js#L156) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [backend/server.js:157](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/server.js#L157) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [backend/server.js:158](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/server.js#L158) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-005` | [backend/server.js:159](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/server.js#L159) | Unresolved condition argument of express#default |
| 11 | `EXPRESS-005` | [backend/server.js:160](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/server.js#L160) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-005` | [backend/server.js:161](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/server.js#L161) | Unresolved condition argument of express#default |
| 13 | `EXPRESS-005` | [backend/server.js:162](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/server.js#L162) | Unresolved condition argument of express#default |
| 14 | `EXPRESS-005` | [backend/server.js:163](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/server.js#L163) | Unresolved condition argument of express#default |
| 15 | `EXPRESS-005` | [backend/server.js:164](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/server.js#L164) | Unresolved condition argument of express#default |
| 16 | `EXPRESS-005` | [backend/server.js:165](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/server.js#L165) | Unresolved condition argument of express#default |
| 17 | `EXPRESS-005` | [backend/server.js:166](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/server.js#L166) | Unresolved condition argument of express#default |
| 18 | `EXPRESS-007` | [backend/routes/password.js:95](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/password.js#L95) | A condition decides whether express#default.Router runs |
| 19 | `EXPRESS-007` | [backend/routes/password.js:130](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/password.js#L130) | A condition decides whether express#default.Router runs |
| 20 | `EXPRESS-007` | [backend/routes/password.js:185](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/password.js#L185) | A condition decides whether express#default.Router runs |
| 21 | `EXPRESS-022` | [backend/routes/api.js:12](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/api.js#L12) | Unresolved argument of express#default.Router |
| 22 | `EXPRESS-022` | [backend/routes/booking.js:20](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/booking.js#L20) | Unresolved argument of express#default.Router |
| 23 | `EXPRESS-022` | [backend/routes/booking.js:25](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/booking.js#L25) | Unresolved argument of express#default.Router |
| 24 | `EXPRESS-022` | [backend/routes/booking.js:26](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/booking.js#L26) | Unresolved argument of express#default.Router |
| 25 | `EXPRESS-022` | [backend/routes/booking.js:27](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/booking.js#L27) | Unresolved argument of express#default.Router |
| 26 | `EXPRESS-022` | [backend/routes/booking.js:28](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/booking.js#L28) | Unresolved argument of express#default.Router |
| 27 | `EXPRESS-022` | [backend/routes/booking.js:29](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/booking.js#L29) | Unresolved argument of express#default.Router |
| 28 | `EXPRESS-022` | [backend/routes/booking.js:30](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/booking.js#L30) | Unresolved argument of express#default.Router |
| 29 | `EXPRESS-022` | [backend/routes/booking.js:31](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/booking.js#L31) | Unresolved argument of express#default.Router |
| 30 | `EXPRESS-022` | [backend/routes/booking.js:32](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/booking.js#L32) | Unresolved argument of express#default.Router |
| 31 | `EXPRESS-022` | [backend/routes/booking.js:33](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/booking.js#L33) | Unresolved argument of express#default.Router |
| 32 | `EXPRESS-022` | [backend/routes/events.js:15](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/events.js#L15) | Unresolved argument of express#default.Router |
| 33 | `EXPRESS-022` | [backend/routes/password.js:22](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/password.js#L22) | Unresolved argument of express#default.Router |
| 34 | `EXPRESS-022` | [backend/routes/users.js:18](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/users.js#L18) | Unresolved argument of express#default.Router |
| 35 | `EXPRESS-022` | [backend/routes/users.js:23](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/users.js#L23) | Unresolved argument of express#default.Router |
| 36 | `EXPRESS-022` | [backend/routes/users.js:28](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/users.js#L28) | Unresolved argument of express#default.Router |
| 37 | `EXPRESS-022` | [backend/routes/users.js:53](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/users.js#L53) | Unresolved argument of express#default.Router |
| 38 | `EXPRESS-022` | [backend/routes/users.js:63](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/routes/users.js#L63) | Unresolved argument of express#default.Router |
| 39 | `EXPRESS-022` | [backend/server.js:117](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/server.js#L117) | Unresolved argument of express#default |
| 40 | `EXPRESS-022` | [backend/server.js:178](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/server.js#L178) | Unresolved argument of express#default |
| 41 | `EXPRESS-022` | [backend/server.js:236](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/server.js#L236) | Unresolved argument of express#default |
| 42 | `JWT-002` | [backend/common/utils.js:87](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/common/utils.js#L87) | Unresolved argument of jsonwebtoken#default.sign |
| 43 | `JWT-003` | [backend/common/utils.js:96](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/common/utils.js#L96) | Unresolved argument of jsonwebtoken#default.verify |
| 44 | `JWT-004` | [backend/common/utils.js:96](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/common/utils.js#L96) | Unresolved argument of jsonwebtoken#default.verify |
| 45 | `NODEMAILER-009` | [backend/lib/nodemailer.js:230](https://github.com/miroslavpejic85/mirotalkwebrtc/blob/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49/backend/lib/nodemailer.js#L230) | Cannot verify nodemailer#default.createTransport secure |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.3.0 | 0 | 118 | 36 | 2 |
| `nodemailer` | 10.6.10 | 0 | 11 | 1 | 11 |
| `jsonwebtoken` | 9.0.3 | 0 | 8 | 3 | 5 |
| `mongoose` | 9.13.6 | 0 | 13 | 0 | 0 |
| `axios` | 1.23.0 | 0 | 3 | 3 | 1 |
| `cors` | 2.8.6 | 0 | 0 | 2 | 0 |
| `@sentry/node` | 11.29.0 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `helmet` | 9.0.0 | 0 | 0 | 0 | 0 |
| `stripe` | 23.4.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **153** | **45** | **19** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 0 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 1 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 11 | 12 | 1 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 22 | 3 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 4 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 79 | 21 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 11 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 8 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 8 |

</details>

## Not covered

- **No matching code.** The rules for `@sentry/node`, `cookie-parser`, `helmet`, `stripe` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ngrok/ngrok`, `bcryptjs`, `colors`, `compression`, `dotenv`, `express-openid-connect`, `express-rate-limit`, `js-yaml`, `prettier`, `swagger-ui-express`, `twilio`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/miroslavpejic85/mirotalkwebrtc.git
cd mirotalkwebrtc
git checkout b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
