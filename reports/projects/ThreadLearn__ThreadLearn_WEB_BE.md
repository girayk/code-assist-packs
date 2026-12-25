# ThreadLearn/ThreadLearn_WEB_BE

The scan reported no problems. 34 of the 2,425 checks stayed open.

| | |
|---|---|
| Project | [ThreadLearn/ThreadLearn_WEB_BE](https://github.com/ThreadLearn/ThreadLearn_WEB_BE), "Scalable modular backend architecture for ThreadLearn using NestJS, MongoDB, Mongoose, and Redis." |
| Commit | [`e7e08f5`](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/tree/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 617 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,425 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 79 | The code follows the rule |
| Open | 34 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,312 | The rule does not concern this place or the installed version |
| **Total** | **2,425** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ThreadLearn__ThreadLearn_WEB_BE.csv](ThreadLearn__ThreadLearn_WEB_BE.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 26 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| **Total** | **34** | |

<details>
<summary>All 34 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [src/modules/ai/application/services/request-recommendation.service.ts:73](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/modules/ai/application/services/request-recommendation.service.ts#L73) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-002` | [src/modules/ai/application/services/request-recommendation.service.ts:143](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/modules/ai/application/services/request-recommendation.service.ts#L143) | Unresolved argument of jsonwebtoken#default.sign |
| 3 | `JWT-002` | [src/modules/ai/application/services/stream-recommendation.service.ts:54](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/modules/ai/application/services/stream-recommendation.service.ts#L54) | Unresolved argument of jsonwebtoken#default.sign |
| 4 | `JWT-002` | [src/modules/auth/services/auth.service.ts:48](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/modules/auth/services/auth.service.ts#L48) | Unresolved argument of jsonwebtoken#default.sign |
| 5 | `JWT-002` | [src/modules/auth/services/auth.service.ts:52](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/modules/auth/services/auth.service.ts#L52) | Unresolved argument of jsonwebtoken#default.sign |
| 6 | `JWT-002` | [src/socket/socket-gateway.security.spec.ts:31](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/socket/socket-gateway.security.spec.ts#L31) | Unresolved argument of jsonwebtoken#default.sign |
| 7 | `JWT-002` | [src/socket/socket-gateway.security.spec.ts:33](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/socket/socket-gateway.security.spec.ts#L33) | Unresolved argument of jsonwebtoken#default.sign |
| 8 | `JWT-002` | [src/socket/socket-gateway.security.spec.ts:41](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/socket/socket-gateway.security.spec.ts#L41) | Unresolved argument of jsonwebtoken#default.sign |
| 9 | `JWT-002` | [src/socket/socket-gateway.security.spec.ts:49](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/socket/socket-gateway.security.spec.ts#L49) | Unresolved argument of jsonwebtoken#default.sign |
| 10 | `JWT-002` | [src/utils/index.ts:24](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/utils/index.ts#L24) | Unresolved argument of jsonwebtoken#default.sign |
| 11 | `JWT-002` | [src/utils/index.ts:31](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/utils/index.ts#L31) | Unresolved argument of jsonwebtoken#default.sign |
| 12 | `JWT-003` | [src/common/guards/jwt-auth.guard.ts:21](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/common/guards/jwt-auth.guard.ts#L21) | Unresolved argument of jsonwebtoken#default.verify |
| 13 | `JWT-003` | [src/common/guards/optional-jwt-auth.guard.ts:19](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/common/guards/optional-jwt-auth.guard.ts#L19) | Unresolved argument of jsonwebtoken#default.verify |
| 14 | `JWT-003` | [src/middlewares/rate-limit.middleware.ts:62](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/middlewares/rate-limit.middleware.ts#L62) | Unresolved argument of jsonwebtoken#default.verify |
| 15 | `JWT-003` | [src/modules/auth/services/auth.service.ts:247](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/modules/auth/services/auth.service.ts#L247) | A condition decides whether jsonwebtoken#default.verify runs |
| 16 | `JWT-003` | [src/modules/auth/services/auth.service.ts:267](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/modules/auth/services/auth.service.ts#L267) | Unresolved argument of jsonwebtoken#default.verify |
| 17 | `JWT-003` | [src/socket/index.ts:43](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/socket/index.ts#L43) | Unresolved argument of jsonwebtoken#default.verify |
| 18 | `JWT-003` | [src/utils/index.ts:38](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/utils/index.ts#L38) | Unresolved argument of jsonwebtoken#default.verify |
| 19 | `JWT-003` | [src/utils/index.ts:45](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/utils/index.ts#L45) | Unresolved argument of jsonwebtoken#default.verify |
| 20 | `JWT-004` | [src/common/guards/jwt-auth.guard.ts:21](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/common/guards/jwt-auth.guard.ts#L21) | Unresolved argument of jsonwebtoken#default.verify |
| 21 | `JWT-004` | [src/common/guards/optional-jwt-auth.guard.ts:19](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/common/guards/optional-jwt-auth.guard.ts#L19) | Unresolved argument of jsonwebtoken#default.verify |
| 22 | `JWT-004` | [src/middlewares/rate-limit.middleware.ts:62](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/middlewares/rate-limit.middleware.ts#L62) | Unresolved argument of jsonwebtoken#default.verify |
| 23 | `JWT-004` | [src/modules/auth/services/auth.service.ts:247](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/modules/auth/services/auth.service.ts#L247) | A condition decides whether jsonwebtoken#default.verify runs |
| 24 | `JWT-004` | [src/modules/auth/services/auth.service.ts:267](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/modules/auth/services/auth.service.ts#L267) | Unresolved argument of jsonwebtoken#default.verify |
| 25 | `JWT-004` | [src/socket/index.ts:43](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/socket/index.ts#L43) | Unresolved argument of jsonwebtoken#default.verify |
| 26 | `JWT-004` | [src/utils/index.ts:38](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/utils/index.ts#L38) | Unresolved argument of jsonwebtoken#default.verify |
| 27 | `JWT-004` | [src/utils/index.ts:45](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/utils/index.ts#L45) | Unresolved argument of jsonwebtoken#default.verify |
| 28 | `JWT-009` | [src/modules/auth/services/auth.service.ts:247](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/modules/auth/services/auth.service.ts#L247) | A condition decides whether jsonwebtoken#default.verify runs |
| 29 | `JWT-010` | [src/modules/auth/services/auth.service.ts:247](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/modules/auth/services/auth.service.ts#L247) | A condition decides whether jsonwebtoken#default.verify runs |
| 30 | `JWT-013` | [src/modules/auth/services/auth.service.ts:247](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/modules/auth/services/auth.service.ts#L247) | A condition decides whether jsonwebtoken#default.verify runs |
| 31 | `JWT-014` | [src/modules/auth/services/auth.service.ts:247](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/modules/auth/services/auth.service.ts#L247) | A condition decides whether jsonwebtoken#default.verify runs |
| 32 | `JWT-016` | [src/modules/auth/services/auth.service.ts:247](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/modules/auth/services/auth.service.ts#L247) | A condition decides whether jsonwebtoken#default.verify runs |
| 33 | `JWT-017` | [src/modules/auth/services/auth.service.ts:247](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/modules/auth/services/auth.service.ts#L247) | A condition decides whether jsonwebtoken#default.verify runs |
| 34 | `SOCKETIO-009` | [src/socket/index.ts:37](https://github.com/ThreadLearn/ThreadLearn_WEB_BE/blob/e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff/src/socket/index.ts#L37) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 11.1.28 | 0 | 0 | 0 | 1,686 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 467 |
| `jsonwebtoken` | 9.0.3 | 0 | 72 | 33 | 47 |
| `mongoose` | 8.24.1 | 0 | 0 | 0 | 70 |
| `helmet` | 7.2.0 | 0 | 0 | 0 | 14 |
| `nodemailer` | 9.0.3 | 0 | 0 | 0 | 9 |
| `@nestjs/websockets` | 11.1.28 | 0 | 0 | 0 | 6 |
| `redis` | 4.7.1 | 0 | 0 | 0 | 6 |
| `axios` | 1.18.1 | 0 | 3 | 0 | 1 |
| `@nestjs/config` | 4.0.4 | 0 | 0 | 0 | 3 |
| `rxjs` | 7.8.2 | 0 | 3 | 0 | 0 |
| `express` | 5.2.1 | 0 | 1 | 0 | 1 |
| `@nestjs/cli` | 11.0.24 | 0 | 0 | 0 | 1 |
| `@nestjs/swagger` | 11.4.6 | 0 | 0 | 0 | 1 |
| `socket.io` | 4.8.3 | 0 | 0 | 1 | 0 |
| `@nestjs/axios` | 4.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/event-emitter` | 3.1.0 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 6.1.3 | 0 | 0 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 0 | 0 | 0 |
| `supertest` | 6.3.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **79** | **34** | **2,312** |

<details>
<summary>Results by rule (98 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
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
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 11 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 11 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 8 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 8 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 11 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 11 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 8 | 0 | 3 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 7 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 7 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 8 | 0 | 3 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 8 | 0 | 3 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 7 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 7 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 8 | 0 | 3 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 7 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 7 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 5 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 0 | 0 | 60 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 5 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 0 | 1 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 39 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 0 | 4 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 428 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 428 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 1 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 69 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 0 | 6 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 67 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 67 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 67 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 67 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 67 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 243 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 39 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 41 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 0 | 1 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 0 | 0 | 2 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 43 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 0 | 1 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 1 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 0 | 2 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 0 | 0 | 1 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 0 | 0 | 1 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 0 | 1 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 0 | 0 | 1 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 2 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 0 | 1 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 4 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 9 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 9 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 96 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 41 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 31 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 277 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/axios` 4.0.1 (rules cover 12.x), `@nestjs/cli` 11.0.24 (rules cover 12.x), `@nestjs/config` 4.0.4 (rules cover 12.x), `@nestjs/core` 11.1.28 (rules cover 12.x), `@nestjs/event-emitter` 3.1.0 (rules cover 12.x), `@nestjs/schedule` 6.1.3 (rules cover 12.x), `@nestjs/swagger` 11.4.6 (rules cover 12.x), `@nestjs/websockets` 11.1.28 (rules cover 12.x), `helmet` 7.2.0 (rules cover 9.x), `mongoose` 8.24.1 (rules cover 9.x), `nodemailer` 9.0.3 (rules cover 10.x), `redis` 4.7.1 (rules cover 6.x), `supertest` 6.3.4 (rules cover 7.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `cors` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 42 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@asteasolutions/zod-to-openapi`, `@digabi/noto-sans`, `@google/genai`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@payos/node`, `@types/bcryptjs`, `@types/compression`, `@types/cors`, `@types/express`, `@types/jest`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/pdfkit`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `bcryptjs`, `class-transformer`, `class-validator`, `compression`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `jest`, `mammoth`, `mongodb-memory-server`, `pdfkit`, `prettier`, `reflect-metadata`, `socket.io-client`, `ts-jest`, `ts-node`, `ts-node-dev`, `typescript`, `winston`, `winston-daily-rotate-file`, `xlsx`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ThreadLearn/ThreadLearn_WEB_BE.git
cd ThreadLearn_WEB_BE
git checkout e7e08f558cc6d8b8a68153a35cf379b21fa9b0ff
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
