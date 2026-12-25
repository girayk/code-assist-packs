# vaibhav03soni/autobidder.com

The scan reported no problems. 35 of the 728 checks stayed open.

| | |
|---|---|
| Project | [vaibhav03soni/autobidder.com](https://github.com/vaibhav03soni/autobidder.com) |
| Commit | [`ff197b2`](https://github.com/vaibhav03soni/autobidder.com/tree/ff197b2fb9f8266e84cb84b5579b6518f931918a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 135 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 728 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 206 | The code follows the rule |
| Open | 35 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 487 | The rule does not concern this place or the installed version |
| **Total** | **728** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [vaibhav03soni__autobidder.com.csv](vaibhav03soni__autobidder.com.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 25 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **35** | |

<details>
<summary>All 35 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-001` | [services/api/src/routes/index.ts:462](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L462) | A condition decides whether jsonwebtoken#default.sign runs |
| 2 | `JWT-001` | [services/api/src/routes/index.ts:519](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L519) | A condition decides whether jsonwebtoken#default.sign runs |
| 3 | `JWT-001` | [services/api/src/routes/index.ts:574](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L574) | A condition decides whether jsonwebtoken#default.sign runs |
| 4 | `JWT-002` | [services/api/src/routes/index.ts:310](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L310) | Unresolved argument of jsonwebtoken#default.sign |
| 5 | `JWT-002` | [services/api/src/routes/index.ts:462](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L462) | A condition decides whether jsonwebtoken#default.sign runs |
| 6 | `JWT-002` | [services/api/src/routes/index.ts:488](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L488) | Unresolved argument of jsonwebtoken#default.sign |
| 7 | `JWT-002` | [services/api/src/routes/index.ts:519](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L519) | A condition decides whether jsonwebtoken#default.sign runs |
| 8 | `JWT-002` | [services/api/src/routes/index.ts:544](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L544) | Unresolved argument of jsonwebtoken#default.sign |
| 9 | `JWT-002` | [services/api/src/routes/index.ts:574](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L574) | A condition decides whether jsonwebtoken#default.sign runs |
| 10 | `JWT-002` | [services/api/src/routes/index.ts:603](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L603) | Unresolved argument of jsonwebtoken#default.sign |
| 11 | `JWT-003` | [services/api/src/routes/index.ts:246](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L246) | Unresolved argument of jsonwebtoken#default.verify |
| 12 | `JWT-003` | [services/api/src/socket.ts:69](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/socket.ts#L69) | Unresolved argument of jsonwebtoken#default.verify |
| 13 | `JWT-004` | [services/api/src/routes/index.ts:246](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L246) | Unresolved argument of jsonwebtoken#default.verify |
| 14 | `JWT-004` | [services/api/src/socket.ts:69](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/socket.ts#L69) | Unresolved argument of jsonwebtoken#default.verify |
| 15 | `JWT-006` | [services/api/src/routes/index.ts:462](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L462) | A condition decides whether jsonwebtoken#default.sign runs |
| 16 | `JWT-006` | [services/api/src/routes/index.ts:519](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L519) | A condition decides whether jsonwebtoken#default.sign runs |
| 17 | `JWT-006` | [services/api/src/routes/index.ts:574](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L574) | A condition decides whether jsonwebtoken#default.sign runs |
| 18 | `JWT-007` | [services/api/src/routes/index.ts:462](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L462) | A condition decides whether jsonwebtoken#default.sign runs |
| 19 | `JWT-007` | [services/api/src/routes/index.ts:519](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L519) | A condition decides whether jsonwebtoken#default.sign runs |
| 20 | `JWT-007` | [services/api/src/routes/index.ts:574](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L574) | A condition decides whether jsonwebtoken#default.sign runs |
| 21 | `JWT-008` | [services/api/src/routes/index.ts:462](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L462) | A condition decides whether jsonwebtoken#default.sign runs |
| 22 | `JWT-008` | [services/api/src/routes/index.ts:519](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L519) | A condition decides whether jsonwebtoken#default.sign runs |
| 23 | `JWT-008` | [services/api/src/routes/index.ts:574](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L574) | A condition decides whether jsonwebtoken#default.sign runs |
| 24 | `JWT-011` | [services/api/src/routes/index.ts:462](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L462) | A condition decides whether jsonwebtoken#default.sign runs |
| 25 | `JWT-011` | [services/api/src/routes/index.ts:519](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L519) | A condition decides whether jsonwebtoken#default.sign runs |
| 26 | `JWT-011` | [services/api/src/routes/index.ts:574](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L574) | A condition decides whether jsonwebtoken#default.sign runs |
| 27 | `JWT-012` | [services/api/src/routes/index.ts:462](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L462) | A condition decides whether jsonwebtoken#default.sign runs |
| 28 | `JWT-012` | [services/api/src/routes/index.ts:519](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L519) | A condition decides whether jsonwebtoken#default.sign runs |
| 29 | `JWT-012` | [services/api/src/routes/index.ts:574](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L574) | A condition decides whether jsonwebtoken#default.sign runs |
| 30 | `JWT-015` | [services/api/src/routes/index.ts:462](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L462) | A condition decides whether jsonwebtoken#default.sign runs |
| 31 | `JWT-015` | [services/api/src/routes/index.ts:519](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L519) | A condition decides whether jsonwebtoken#default.sign runs |
| 32 | `JWT-015` | [services/api/src/routes/index.ts:574](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L574) | A condition decides whether jsonwebtoken#default.sign runs |
| 33 | `MULTER-004` | [services/api/src/routes/index.ts:42](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/routes/index.ts#L42) | Cannot verify multer#default limits.fileSize |
| 34 | `RESEND-004` | [services/api/src/services/emailService.ts:6](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/services/emailService.ts#L6) | A condition decides whether resend#Resend runs |
| 35 | `SOCKETIO-004` | [services/api/src/socket.ts:30](https://github.com/vaibhav03soni/autobidder.com/blob/ff197b2fb9f8266e84cb84b5579b6518f931918a/services/api/src/socket.ts#L30) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.76 | 0 | 0 | 0 | 366 |
| `react` | 19.2.3 | 0 | 163 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 30 | 32 | 10 |
| `express` | 4.22.2 | 0 | 0 | 0 | 69 |
| `@prisma/client` | 6.19.3 | 0 | 0 | 0 | 21 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `multer` | 2.2.0 | 0 | 7 | 1 | 0 |
| `stripe` | 17.7.0 | 0 | 0 | 0 | 7 |
| `zustand` | 5.0.14 | 0 | 4 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 2 | 0 | 0 |
| `resend` | 6.18.1 | 0 | 0 | 1 | 0 |
| `socket.io` | 4.8.3 | 0 | 0 | 1 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `react-hook-form` | 7.85.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **206** | **35** | **487** |

<details>
<summary>Results by rule (75 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 8 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 18 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 38 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 4 | 3 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 7 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 4 | 3 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 4 | 3 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 4 | 3 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 4 | 3 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 4 | 3 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 4 | 3 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 0 | 7 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 2 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 2 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 2 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 2 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 2 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 2 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 2 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 61 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 15 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 86 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 1 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 56 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 18 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 6 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 286 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.3 (rules cover 7.x), `express` 4.22.2 (rules cover 5.x), `helmet` 8.3.0 (rules cover 9.x), `stripe` 17.7.0 (rules cover 23.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `react-dom`, `react-hook-form` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 74 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@babel/plugin-transform-private-methods`, `@expo-google-fonts/open-sans`, `@expo-google-fonts/poppins`, `@expo/cli`, `@expo/metro-runtime`, `@expo/vector-icons`, `@hookform/resolvers`, `@react-native-async-storage/async-storage`, `@react-native-community/cli`, `@react-navigation/bottom-tabs`, `@react-navigation/drawer`, `@react-navigation/native`, `@react-navigation/native-stack`, `@stripe/stripe-react-native`, `@types/bcrypt`, `@types/cors`, `@types/express`, `@types/express-rate-limit`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/react`, `babel-preset-expo`, `bcrypt`, `concurrently`, `cross-env`, `dayjs`, `dotenv`, `expo`, `expo-asset`, `expo-auth-session`, `expo-build-properties`, `expo-camera`, `expo-constants`, `expo-crypto`, `expo-dev-client`, `expo-device`, `expo-document-picker`, `expo-file-system`, `expo-font`, `expo-haptics`, `expo-image-manipulator`, `expo-image-picker`, `expo-location`, `expo-notifications`, `expo-screen-orientation`, `expo-secure-store`, `expo-sensors`, `expo-sharing`, `expo-status-bar`, `expo-updates`, `expo-video`, `expo-web-browser`, `express-rate-limit`, `jiti`, `patch-package`, `prisma`, `react-native`, `react-native-chart-kit`, `react-native-drawer-layout`, `react-native-gesture-handler`, `react-native-keyboard-controller`, `react-native-maps`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-svg`, `react-native-svg-transformer`, `react-native-web`, `react-native-worklets`, `socket.io-client`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/vaibhav03soni/autobidder.com.git
cd autobidder.com
git checkout ff197b2fb9f8266e84cb84b5579b6518f931918a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
