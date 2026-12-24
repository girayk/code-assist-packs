# Flowinity/Flowinity

The scan reported 3 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [Flowinity/Flowinity](https://github.com/Flowinity/Flowinity), "TPUv2 Server" |
| Commit | [`f75f446`](https://github.com/Flowinity/Flowinity/tree/f75f446adc7739761aeab3f2bcd0e92acf8d0602) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 551 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 543 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 3 | Code Assist found that the code breaks the rule |
| Passed | 125 | The code follows the rule |
| Open | 30 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 385 | The rule does not concern this place or the installed version |
| **Total** | **543** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Flowinity__Flowinity.csv](Flowinity__Flowinity.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `AXIOS-003`, 2 places

| | |
|---|---|
| Rule | `AXIOS-003` ([source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365)) |
| Severity | Warning |
| Library | `axios` 1.22.0 |
| Review | Not reviewed |

**Problem.** Every method alias of the default axios object (get, delete, head, options, post, put, patch, query, postForm, putForm, patchForm) and axios.request are async and return the promise from this.request(). Used as a bare statement the promise is discarded, so neither the response nor a rejection ever reaches the caller.

**Fix.** await the call, return it to the caller, or chain .then/.catch/.finally on it; use Promise.all([...]) with the returned promises for parallel requests.

<details>
<summary>All 2 places</summary>

- [app/controllers/v3/user.controller.ts:212](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/controllers/v3/user.controller.ts#L212)
- [app/services/gallery.service.ts:253](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/services/gallery.service.ts#L253)

</details>

### 2. Warning: `AXIOS-004`, 1 place

| | |
|---|---|
| Rule | `AXIOS-004` ([source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44)) |
| Severity | Warning |
| Library | `axios` 1.22.0 |
| Review | Not reviewed |

**Problem.** An instance returned by axios.create(config) exposes the same async request methods as the default object (each alias awaits/returns this.request()). Called as a bare statement the returned promise is discarded, so a failed request becomes an unhandled rejection and the data is never read.

**Fix.** await or return the instance call, or attach .then/.catch/.finally; keep the instance in a variable that the calling code can reach.

<details>
<summary>The place</summary>

- [frontend/src/store/chat.store.ts:794](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/frontend/src/store/chat.store.ts#L794)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 30 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **30** | |

<details>
<summary>All 30 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-006` | [app/services/mediaProxy.service.ts:14](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/services/mediaProxy.service.ts#L14) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 2 | `AXIOS-007` | [app/controllers/v3/user.controller.ts:212](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/controllers/v3/user.controller.ts#L212) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 3 | `AXIOS-007` | [app/services/aws.service.ts:286](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/services/aws.service.ts#L286) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 4 | `AXIOS-007` | [app/services/gallery.service.ts:253](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/services/gallery.service.ts#L253) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 5 | `AXIOS-009` | [app/services/mediaProxy.service.ts:14](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/services/mediaProxy.service.ts#L14) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 6 | `AXIOS-010` | [app/controllers/v3/user.controller.ts:212](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/controllers/v3/user.controller.ts#L212) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 7 | `AXIOS-010` | [app/services/aws.service.ts:286](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/services/aws.service.ts#L286) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 8 | `AXIOS-010` | [app/services/gallery.service.ts:253](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/services/gallery.service.ts#L253) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 9 | `AXIOS-012` | [app/services/mediaProxy.service.ts:14](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/services/mediaProxy.service.ts#L14) | Cannot verify axios#default.get validateStatus |
| 10 | `AXIOS-013` | [app/controllers/v3/user.controller.ts:212](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/controllers/v3/user.controller.ts#L212) | Cannot verify axios#default.post validateStatus |
| 11 | `AXIOS-013` | [app/services/aws.service.ts:286](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/services/aws.service.ts#L286) | Cannot verify axios#default.post validateStatus |
| 12 | `AXIOS-013` | [app/services/gallery.service.ts:253](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/services/gallery.service.ts#L253) | Cannot verify axios#default.post validateStatus |
| 13 | `JWT-002` | [app/lib/embedParser.ts:63](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/lib/embedParser.ts#L63) | Unresolved argument of jsonwebtoken#default.sign |
| 14 | `JWT-002` | [app/services/oauth.service.ts:155](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/services/oauth.service.ts#L155) | Unresolved argument of jsonwebtoken#default.sign |
| 15 | `JWT-003` | [app/services/mediaProxy.service.ts:11](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/services/mediaProxy.service.ts#L11) | Unresolved argument of jsonwebtoken#default.verify |
| 16 | `JWT-004` | [app/services/mediaProxy.service.ts:11](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/services/mediaProxy.service.ts#L11) | Unresolved argument of jsonwebtoken#default.verify |
| 17 | `NODEMAILER-009` | [app/services/admin.service.ts:366](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/services/admin.service.ts#L366) | Cannot verify nodemailer#default.createTransport secure |
| 18 | `SOCKETIO-002` | [app/lib/socket-mock.ts:84](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/lib/socket-mock.ts#L84) | Unresolved argument of socket.io#default |
| 19 | `SOCKETIO-002` | [app/lib/socket-mock.ts:118](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/lib/socket-mock.ts#L118) | Unresolved argument of socket.io#default |
| 20 | `SOCKETIO-002` | [app/lib/socket-mock.ts:133](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/lib/socket-mock.ts#L133) | Unresolved argument of socket.io#default |
| 21 | `SOCKETIO-002` | [app/lib/socket-mock.ts:186](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/lib/socket-mock.ts#L186) | Unresolved argument of socket.io#default |
| 22 | `SOCKETIO-002` | [app/lib/socket-mock.ts:190](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/lib/socket-mock.ts#L190) | Unresolved argument of socket.io#default |
| 23 | `SOCKETIO-002` | [app/lib/socket.ts:84](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/lib/socket.ts#L84) | Unresolved argument of socket.io#default |
| 24 | `SOCKETIO-002` | [app/lib/socket.ts:88](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/lib/socket.ts#L88) | Unresolved argument of socket.io#default |
| 25 | `SOCKETIO-004` | [app/lib/socket-next.ts:15](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/app/lib/socket-next.ts#L15) | Unresolved argument of socket.io#Server |
| 26 | `VUE-007` | [frontend/src/main.ts:70](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/frontend/src/main.ts#L70) | Unresolved argument of vue#createApp |
| 27 | `VUE-007` | [frontend/src/main.ts:73](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/frontend/src/main.ts#L73) | Unresolved argument of vue#createApp |
| 28 | `VUE-007` | [frontend/src/main.ts:128](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/frontend/src/main.ts#L128) | Unresolved argument of vue#createApp |
| 29 | `VUE-007` | [frontend/src/main.ts:132](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/frontend/src/main.ts#L132) | Unresolved argument of vue#createApp |
| 30 | `VUE-007` | [frontend/src/main.ts:133](https://github.com/Flowinity/Flowinity/blob/f75f446adc7739761aeab3f2bcd0e92acf8d0602/frontend/src/main.ts#L133) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.76 | 0 | 0 | 0 | 153 |
| `graphql` | 16.15.0 | 0 | 0 | 0 | 135 |
| `axios` | 1.22.0 | 3 | 60 | 12 | 19 |
| `vue` | 3.5.47 | 0 | 34 | 5 | 0 |
| `redis` | 4.7.1 | 0 | 0 | 0 | 31 |
| `jsonwebtoken` | 9.0.3 | 0 | 7 | 4 | 13 |
| `multer` | 2.5.0 | 0 | 16 | 0 | 0 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 12 |
| `socket.io` | 4.8.4 | 0 | 3 | 8 | 0 |
| `nodemailer` | 10.6.7 | 0 | 3 | 1 | 3 |
| `bullmq` | 4.15.4 | 0 | 0 | 0 | 6 |
| `express` | 4.22.3 | 0 | 0 | 0 | 5 |
| `supertest` | 6.3.4 | 0 | 0 | 0 | 4 |
| `sequelize` | 6.37.8 | 0 | 2 | 0 | 1 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 2 |
| `jose` | 4.15.9 | 0 | 0 | 0 | 1 |
| `@sentry/node` | 6.19.7 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.5 | 0 | 0 | 0 | 0 |
| `elysia` | 1.4.32 | 0 | 0 | 0 | 0 |
| `mysql2` | 3.27.0 | 0 | 0 | 0 | 0 |
| `react` | 18.3.1 | 0 | 0 | 0 | 0 |
| `stripe` | 18.1.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| **Total** | | **3** | **125** | **30** | **385** |

<details>
<summary>Results by rule (88 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 2 | 18 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 1 | 10 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 10 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 6 | 3 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 8 | 1 | 2 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 6 | 3 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 10 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 3 | 6 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 3 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 3 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 0 | 0 | 66 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 0 | 0 | 66 |
| [`GRAPHQL-023`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L232-L248) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-027`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/type/definition.ts#L2315-L2332) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-028`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L164-L167) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 2 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 2 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 2 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 2 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 0 | 2 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 0 | 2 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 0 | 2 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 0 | 2 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 1 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 2 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 2 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 2 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 0 | 1 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 0 | 0 | 26 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 0 | 1 |
| [`SOCKETIO-002`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket.ts#L235-L245) | 0 | 1 | 7 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 0 | 0 | 4 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 1 | 0 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 5 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 11 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 20 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 0 | 0 | 1 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 2 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 0 | 0 | 1 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 37 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 7 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 104 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sentry/node` 6.19.7 (rules cover 11.x), `bullmq` 4.15.4 (rules cover 6.x), `express` 4.22.3 (rules cover 5.x), `graphql` 16.15.0 (rules cover 17.x), `ioredis` 5.11.1 (rules cover 6.x), `jose` 4.15.9 (rules cover 6.x), `react` 18.3.1 (rules cover 19.x), `redis` 4.7.1 (rules cover 6.x), `stripe` 18.1.0 (rules cover 23.x), `supertest` 6.3.4 (rules cover 7.x), `tailwindcss` 3.4.19 (rules cover 4.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `cookie-parser`, `elysia`, `mysql2`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 302 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@alt3/sequelize-to-json-schemas`, `@apollo/client`, `@aws-sdk/cloudfront-signer`, `@aws-sdk/hash-node`, `@aws-sdk/protocol-http`, `@aws-sdk/s3-request-presigner`, `@aws-sdk/signature-v4`, `@babel/preset-env`, `@codemirror/autocomplete`, `@codemirror/basic-setup`, `@codemirror/lang-css`, `@codemirror/view`, `@editorjs/attaches`, `@editorjs/checklist`, `@editorjs/code`, `@editorjs/delimiter`, `@editorjs/editorjs`, `@editorjs/embed`, `@editorjs/header`, `@editorjs/image`, `@editorjs/inline-code`, `@editorjs/link`, `@editorjs/list`, `@editorjs/marker`, `@editorjs/paragraph`, `@editorjs/quote`, `@editorjs/raw`, `@editorjs/table`, `@editorjs/warning`, `@electron-toolkit/preload`, `@elysiajs/graphql-yoga`, `@envelop/core`, `@envelop/response-cache-redis`, `@envelop/sentry`, `@flowinity/editorjs`, `@flowinity/tpu-editorjs-nested-list`, `@flowinity/tpu-ogs`, `@flowinity/tpu-simple-image`, `@flowinity/vite-version`, `@graphql-codegen/cli`, `@graphql-codegen/client-preset`, `@graphql-codegen/introspection`, `@graphql-hive/client`, `@graphql-tools/federation`, `@graphql-tools/load`, `@graphql-tools/url-loader`, `@graphql-yoga/plugin-prometheus`, `@graphql-yoga/plugin-response-cache`, `@graphql-yoga/redis-event-target`, `@guolao/vue-monaco-editor`, `@highlightjs/vue-plugin`, `@iconify-json/ri`, `@jest/globals`, `@levminer/speakeasy`, `@mdi/font`, `@parcel/watcher`, `@redis/search`, `@remixicon/vue`, `@rollup/plugin-graphql`, `@sentry/profiling-node`, `@sentry/tracing`, `@socket.io/redis-adapter`, `@stripe/stripe-js`, `@svgmoji/noto`, `@tiptap/extension-blockquote`, `@tiptap/extension-bold`, `@tiptap/extension-bullet-list`, `@tiptap/extension-character-count`, `@tiptap/extension-code`, `@tiptap/extension-code-block`, `@tiptap/extension-color`, `@tiptap/extension-document`, `@tiptap/extension-dropcursor`, `@tiptap/extension-focus`, `@tiptap/extension-font-family`, `@tiptap/extension-gapcursor`, `@tiptap/extension-hard-break`, `@tiptap/extension-heading`, `@tiptap/extension-highlight`, `@tiptap/extension-horizontal-rule`, `@tiptap/extension-image`, `@tiptap/extension-italic`, `@tiptap/extension-link`, `@tiptap/extension-list-item`, `@tiptap/extension-ordered-list`, `@tiptap/extension-paragraph`, `@tiptap/extension-placeholder`, `@tiptap/extension-strike`, `@tiptap/extension-subscript`, `@tiptap/extension-superscript`, `@tiptap/extension-table`, `@tiptap/extension-table-cell`, `@tiptap/extension-table-header`, `@tiptap/extension-table-row`, `@tiptap/extension-task-item`, `@tiptap/extension-task-list`, `@tiptap/extension-text`, `@tiptap/extension-text-align`, `@tiptap/extension-text-style`, `@tiptap/extension-underline`, `@tiptap/pm`, `@tiptap/starter-kit`, `@tiptap/vue-3`, `@troplo/debug-overlay`, `@tsconfig/node18`, `@types/animejs`, `@types/body-parser`, `@types/chai`, `@types/codeflask`, `@types/cookie-parser`, `@types/cors`, `@types/dompurify`, `@types/express`, `@types/fs-extra`, `@types/imapflow`, `@types/jest`, `@types/jsonwebtoken`, `@types/mailparser`, `@types/markdown-it`, `@types/md5`, `@types/mime`, `@types/mocha`, `@types/multer`, `@types/multer-s3`, `@types/node`, `@types/node-cron`, `@types/node-uuid`, `@types/nodemailer`, `@types/probe-image-size`, `@types/sanitize-html`, `@types/sequelize`, `@types/shimmer`, `@types/sinon`, `@types/supertest`, `@types/swagger-jsdoc`, `@types/swagger-ui-express`, `@types/textarea-caret`, `@types/ua-parser-js`, `@types/uuid`, `@types/vue-cropperjs`, `@types/webfontloader`, `@types/webpack-env`, `@types/ws`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vite-pwa/assets-generator`, `@vitejs/plugin-vue`, `@vitest/coverage-c8`, `@vitest/ui`, `@vue/apollo-composable`, `@vue/apollo-option`, `@vue/eslint-config-typescript`, `@whatwg-node/fetch`, `@yeger/vue-masonry-wall`, `animejs`, `apexcharts`, `argon2`, `async`, `autoprefixer`, `aws-sdk`, `babel-jest`, `body-parser`, `cache-manager`, `chai`, `chart.js`, `class-transformer`, `class-validator`, `codeflask`, `codemirror`, `codex-notifier`, `codex-tooltip`, `core-js`, `cropperjs`, `cross-env`, `crypto-random-string`, `dataloader`, `dataloader-sequelize`, `dayjs`, `debug`, `dompurify`, `editorjs-header-with-anchor`, `editorjs-html`, `editorjs-parser`, `editorjs-text-alignment-blocktune`, `editorjs-text-color-plugin`, `editorjs-undo`, `ejs`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-deprecation`, `eslint-plugin-import`, `eslint-plugin-jsdoc`, `eslint-plugin-prefer-arrow`, `eslint-plugin-prettier`, `eslint-plugin-unicorn`, `eslint-plugin-vue`, `express-promise-router`, `express-rate-limit`, `floating-vue`, `fs-extra`, `google-auth-library`, `graphql-fields`, `graphql-redis-subscriptions`, `graphql-relay`, `graphql-scalars`, `graphql-sequelize`, `graphql-subscriptions`, `graphql-ws`, `graphql-yoga`, `html-to-docx`, `http-status-codes`, `husky`, `imapflow`, `jest`, `jest-extended`, `json-bigint-patch`, `jszip`, `jw-paginate`, `lodash`, `lru-cache`, `mailgen`, `mailparser`, `majestic`, `mariadb`, `markdown-it`, `markdown-it-emoji`, `markdown-it-unicode-emoji`, `maxmind`, `md5`, `mime`, `module-alias`, `monaco-editor`, `multer-s3`, `node-cron`, `node-tesseract-ocr`, `nyc`, `patch-package`, `pinia`, `postcss`, `prettier`, `probe-image-size`, `prom-client`, `qrcode.vue`, `rate-limit-redis`, `reflect-metadata`, `remixicon`, `rimraf`, `rollup-plugin-visualizer`, `routing-controllers`, `routing-controllers-openapi`, `sanitize-html`, `sass`, `sequelize-cli`, `sequelize-pool`, `sequelize-proxy`, `sequelize-typescript`, `serve-favicon`, `sharp`, `shimmer`, `sinon`, `socket-controllers`, `socket.io-client`, `source-map-support`, `sqlite3`, `string-width`, `strip-ansi`, `superwstest`, `svgmoji`, `swagger-autogen`, `swagger-jsdoc`, `swagger-ui-express`, `textarea-caret`, `ts-jest`, `ts-node`, `tsc-watch`, `tsconfig-paths`, `tsoa`, `type-graphql`, `typedi`, `typescript`, `ua-parser-js`, `uuid`, `v3-infinite-loading`, `vite-plugin-pwa`, `vite-plugin-vuetify`, `vue-chartjs`, `vue-codemirror`, `vue-cropperjs`, `vue-draggable-plus`, `vue-i18n`, `vue-matomo`, `vue-mention`, `vue-router`, `vue-toastification`, `vue-tsc`, `vue-virtual-scroll-grid`, `vue-virtual-scroller`, `vue3-apexcharts`, `vuetify`, `webfontloader`, `ws`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Flowinity/Flowinity.git
cd Flowinity
git checkout f75f446adc7739761aeab3f2bcd0e92acf8d0602
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
