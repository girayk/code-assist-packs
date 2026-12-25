# ayesh156/senari-chinese-hotel-backend

The scan reported no problems. 27 of the 277 checks stayed open.

| | |
|---|---|
| Project | [ayesh156/senari-chinese-hotel-backend](https://github.com/ayesh156/senari-chinese-hotel-backend), "Backend API for Senari Restaurant" |
| Commit | [`56685cd`](https://github.com/ayesh156/senari-chinese-hotel-backend/tree/56685cd3f8a9f74b0aaf793786fbf915a9a21211) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 60 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 277 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 146 | The code follows the rule |
| Open | 27 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 104 | The rule does not concern this place or the installed version |
| **Total** | **277** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ayesh156__senari-chinese-hotel-backend.csv](ayesh156__senari-chinese-hotel-backend.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 19 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| **Total** | **27** | |

<details>
<summary>All 27 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [src/main.ts:245](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/main.ts#L245) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [src/main.ts:521](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/main.ts#L521) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [src/main.ts:522](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/main.ts#L522) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [src/main.ts:525](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/main.ts#L525) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-022` | [src/routes/user.routes.ts:23](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/routes/user.routes.ts#L23) | Unresolved argument of express#Router |
| 6 | `EXPRESS-022` | [src/routes/user.routes.ts:24](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/routes/user.routes.ts#L24) | Unresolved argument of express#Router |
| 7 | `EXPRESS-022` | [src/routes/user.routes.ts:25](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/routes/user.routes.ts#L25) | Unresolved argument of express#Router |
| 8 | `EXPRESS-022` | [src/routes/user.routes.ts:26](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/routes/user.routes.ts#L26) | Unresolved argument of express#Router |
| 9 | `EXPRESS-022` | [src/routes/user.routes.ts:27](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/routes/user.routes.ts#L27) | Unresolved argument of express#Router |
| 10 | `EXPRESS-022` | [src/routes/user.routes.ts:28](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/routes/user.routes.ts#L28) | Unresolved argument of express#Router |
| 11 | `EXPRESS-022` | [src/routes/user.routes.ts:29](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/routes/user.routes.ts#L29) | Unresolved argument of express#Router |
| 12 | `JWT-002` | [src/services/auth.service.ts:44](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/services/auth.service.ts#L44) | Unresolved argument of jsonwebtoken#default.sign |
| 13 | `JWT-002` | [src/services/auth.service.ts:50](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/services/auth.service.ts#L50) | Unresolved argument of jsonwebtoken#default.sign |
| 14 | `JWT-003` | [src/gateways/orderLiveSync.gateway.ts:25](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/gateways/orderLiveSync.gateway.ts#L25) | A condition decides whether jsonwebtoken#default.verify runs |
| 15 | `JWT-003` | [src/middlewares/auth.middleware.ts:71](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/middlewares/auth.middleware.ts#L71) | Unresolved argument of jsonwebtoken#default.verify |
| 16 | `JWT-003` | [src/services/auth.service.ts:135](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/services/auth.service.ts#L135) | Unresolved argument of jsonwebtoken#default.verify |
| 17 | `JWT-004` | [src/gateways/orderLiveSync.gateway.ts:25](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/gateways/orderLiveSync.gateway.ts#L25) | A condition decides whether jsonwebtoken#default.verify runs |
| 18 | `JWT-004` | [src/middlewares/auth.middleware.ts:71](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/middlewares/auth.middleware.ts#L71) | Unresolved argument of jsonwebtoken#default.verify |
| 19 | `JWT-004` | [src/services/auth.service.ts:135](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/services/auth.service.ts#L135) | Unresolved argument of jsonwebtoken#default.verify |
| 20 | `JWT-009` | [src/gateways/orderLiveSync.gateway.ts:25](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/gateways/orderLiveSync.gateway.ts#L25) | A condition decides whether jsonwebtoken#default.verify runs |
| 21 | `JWT-010` | [src/gateways/orderLiveSync.gateway.ts:25](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/gateways/orderLiveSync.gateway.ts#L25) | A condition decides whether jsonwebtoken#default.verify runs |
| 22 | `JWT-013` | [src/gateways/orderLiveSync.gateway.ts:25](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/gateways/orderLiveSync.gateway.ts#L25) | A condition decides whether jsonwebtoken#default.verify runs |
| 23 | `JWT-014` | [src/gateways/orderLiveSync.gateway.ts:25](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/gateways/orderLiveSync.gateway.ts#L25) | A condition decides whether jsonwebtoken#default.verify runs |
| 24 | `JWT-016` | [src/gateways/orderLiveSync.gateway.ts:25](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/gateways/orderLiveSync.gateway.ts#L25) | A condition decides whether jsonwebtoken#default.verify runs |
| 25 | `JWT-017` | [src/gateways/orderLiveSync.gateway.ts:25](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/gateways/orderLiveSync.gateway.ts#L25) | A condition decides whether jsonwebtoken#default.verify runs |
| 26 | `MULTER-004` | [src/middlewares/upload.middleware.ts:36](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/middlewares/upload.middleware.ts#L36) | Cannot verify multer#default limits.fileSize |
| 27 | `MULTER-004` | [src/middlewares/uploadCustomer.middleware.ts:25](https://github.com/ayesh156/senari-chinese-hotel-backend/blob/56685cd3f8a9f74b0aaf793786fbf915a9a21211/src/middlewares/uploadCustomer.middleware.ts#L25) | Cannot verify multer#default limits.fileSize |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 114 | 11 | 3 |
| `@prisma/client` | 6.19.3 | 0 | 0 | 0 | 77 |
| `jsonwebtoken` | 9.0.3 | 0 | 16 | 14 | 10 |
| `multer` | 2.1.1 | 0 | 14 | 2 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `cors` | 2.8.6 | 0 | 2 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **146** | **27** | **104** |

<details>
<summary>Results by rule (62 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 2 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 11 | 4 | 1 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 3 | 0 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 2 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 93 | 7 | 0 |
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
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 3 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 3 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 2 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 2 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 2 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 2 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 2 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 2 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 0 | 13 |
| [`PRISMA-004`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766) | 0 | 0 | 0 | 11 |
| [`PRISMA-005`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658) | 0 | 0 | 0 | 1 |
| [`PRISMA-009`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766) | 0 | 0 | 0 | 11 |
| [`PRISMA-010`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L654-L658) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 4 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 4 |
| [`PRISMA-014`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/core/request/createPrismaPromise.ts#L24-L74) | 0 | 0 | 0 | 12 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 4 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 4 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 4 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 4 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.3 (rules cover 7.x), `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `cookie-parser` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@prisma/adapter-mariadb`, `@types/bcryptjs`, `@types/compression`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/helmet`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/socket.io`, `bcryptjs`, `compression`, `dotenv`, `mariadb`, `prisma`, `ts-node`, `ts-node-dev`, `tsup`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ayesh156/senari-chinese-hotel-backend.git
cd senari-chinese-hotel-backend
git checkout 56685cd3f8a9f74b0aaf793786fbf915a9a21211
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
