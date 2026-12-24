# arnesssr/Backendpms

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [arnesssr/Backendpms](https://github.com/arnesssr/Backendpms), "Backend PMS: Complete Product Management System with Real-time Features" |
| Commit | [`74d36ea`](https://github.com/arnesssr/Backendpms/tree/74d36ea63da2ef1961d3c4a11a5a336592f7e80a) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 194 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 496 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 111 | The code follows the rule |
| Open | 39 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 345 | The rule does not concern this place or the installed version |
| **Total** | **496** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [arnesssr__Backendpms.csv](arnesssr__Backendpms.csv).

## Findings

### 1. Warning: `PG-006`, 1 place

| | |
|---|---|
| Rule | `PG-006` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698)) |
| Severity | Warning |
| Library | `pg` 8.16.0 |
| Review | Not reviewed |

**Problem.** Query text is sent verbatim, so interpolating runtime values into it bypasses parameter binding.

**Fix.** Use parameters instead: client.query('SELECT * FROM t WHERE id = $1', [id]) or a { text, values } config object.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 38 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **39** | |

<details>
<summary>All 39 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [src/app.ts:79](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/app.ts#L79) | Cannot verify cors#default origin |
| 2 | `CORS-002` | [src/app.ts:80](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/app.ts#L80) | Cannot verify cors#default origin |
| 3 | `CORS-003` | [src/app.ts:79](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/app.ts#L79) | Cannot verify cors#default origin, methods, allowedHeaders, exposedHeaders, credentials, maxAge, preflightContinue, optionsSuccessStatus, headers |
| 4 | `CORS-003` | [src/app.ts:80](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/app.ts#L80) | Cannot verify cors#default origin, methods, allowedHeaders, exposedHeaders, credentials, maxAge, preflightContinue, optionsSuccessStatus, headers |
| 5 | `JWT-002` | [src/utils/auth.ts:11](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/utils/auth.ts#L11) | Unresolved argument of jsonwebtoken#sign |
| 6 | `JWT-003` | [src/utils/auth.ts:7](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/utils/auth.ts#L7) | Unresolved argument of jsonwebtoken#verify |
| 7 | `JWT-004` | [src/utils/auth.ts:7](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/utils/auth.ts#L7) | Unresolved argument of jsonwebtoken#verify |
| 8 | `PG-006` | [src/db/client.ts:11](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/db/client.ts#L11) | Unresolved argument of pg#Pool |
| 9 | `PG-008` | [src/config/database.ts:205](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/config/database.ts#L205) | Cannot verify pg#Pool text |
| 10 | `PG-008` | [src/db/client.ts:11](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/db/client.ts#L11) | Cannot verify pg#Pool text |
| 11 | `PG-010` | [src/config/database.ts:205](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/config/database.ts#L205) | Unresolved condition argument of pg#Pool |
| 12 | `PG-010` | [src/db/client.ts:11](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/db/client.ts#L11) | Unresolved condition argument of pg#Pool |
| 13 | `PG-012` | [src/db/client.ts:12](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/db/client.ts#L12) | Unresolved chain completion for pg#Pool.connect |
| 14 | `PG-019` | [src/db/client.ts:11](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/db/client.ts#L11) | Unresolved argument of pg#Pool |
| 15 | `SOCKETIO-001` | [src/routes/pms/products.ts:76](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/routes/pms/products.ts#L76) | Unresolved argument of socket.io#Server |
| 16 | `SOCKETIO-001` | [src/routes/pms/products.ts:85](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/routes/pms/products.ts#L85) | Unresolved argument of socket.io#Server |
| 17 | `SOCKETIO-001` | [src/services/healthcheckService.ts:27](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/services/healthcheckService.ts#L27) | Unresolved argument of socket.io#Server |
| 18 | `SOCKETIO-001` | [src/services/inventoryReservationService.ts:70](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/services/inventoryReservationService.ts#L70) | Unresolved argument of socket.io#Server |
| 19 | `SOCKETIO-001` | [src/services/inventoryReservationService.ts:121](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/services/inventoryReservationService.ts#L121) | Unresolved argument of socket.io#Server |
| 20 | `SOCKETIO-001` | [src/services/monitoringService.ts:76](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/services/monitoringService.ts#L76) | Unresolved argument of socket.io#Server |
| 21 | `SOCKETIO-001` | [src/services/notificationService.ts:63](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/services/notificationService.ts#L63) | Unresolved argument of socket.io#Server |
| 22 | `SOCKETIO-001` | [src/services/orderProcessingService.ts:57](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/services/orderProcessingService.ts#L57) | Unresolved argument of socket.io#Server |
| 23 | `SOCKETIO-001` | [src/services/orderProcessingService.ts:120](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/services/orderProcessingService.ts#L120) | Unresolved argument of socket.io#Server |
| 24 | `SOCKETIO-001` | [src/services/productPublishService.ts:51](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/services/productPublishService.ts#L51) | Unresolved argument of socket.io#Server |
| 25 | `SOCKETIO-001` | [src/services/realtimeService.ts:68](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/services/realtimeService.ts#L68) | Unresolved argument of socket.io#Server |
| 26 | `SOCKETIO-002` | [src/app.ts:49](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/app.ts#L49) | Unresolved argument of socket.io#Server |
| 27 | `SOCKETIO-002` | [src/app.ts:57](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/app.ts#L57) | Unresolved argument of socket.io#Server |
| 28 | `SOCKETIO-004` | [src/app.ts:34](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/app.ts#L34) | Unresolved argument of socket.io#Server |
| 29 | `SOCKETIO-005` | [src/server.ts:99](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/server.ts#L99) | Unresolved argument of socket.io#Server |
| 30 | `SUPABASE-002` | [src/config/database.ts:75](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/config/database.ts#L75) | Unresolved argument of @supabase/supabase-js#createClient |
| 31 | `SUPABASE-002` | [src/config/storage.ts:3](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/config/storage.ts#L3) | Unresolved argument of @supabase/supabase-js#createClient |
| 32 | `SUPABASE-002` | [src/config/supabaseClient.ts:6](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/config/supabaseClient.ts#L6) | Unresolved argument of @supabase/supabase-js#createClient |
| 33 | `SUPABASE-002` | [src/services/supabaseService.ts:10](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/services/supabaseService.ts#L10) | Unresolved argument of @supabase/supabase-js#createClient |
| 34 | `SUPABASE-002` | [tests/production/pms/products.test.ts:9](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/tests/production/pms/products.test.ts#L9) | Unresolved argument of @supabase/supabase-js#createClient |
| 35 | `SUPABASE-003` | [src/config/database.ts:75](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/config/database.ts#L75) | Unresolved argument of @supabase/supabase-js#createClient |
| 36 | `SUPABASE-003` | [src/config/storage.ts:3](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/config/storage.ts#L3) | Unresolved argument of @supabase/supabase-js#createClient |
| 37 | `SUPABASE-003` | [src/config/supabaseClient.ts:6](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/config/supabaseClient.ts#L6) | Unresolved argument of @supabase/supabase-js#createClient |
| 38 | `SUPABASE-003` | [src/services/supabaseService.ts:10](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/src/services/supabaseService.ts#L10) | Unresolved argument of @supabase/supabase-js#createClient |
| 39 | `SUPABASE-003` | [tests/production/pms/products.test.ts:9](https://github.com/arnesssr/Backendpms/blob/74d36ea63da2ef1961d3c4a11a5a336592f7e80a/tests/production/pms/products.test.ts#L9) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.21.2 | 0 | 0 | 0 | 140 |
| `zod` | 3.25.67 | 0 | 0 | 0 | 126 |
| `axios` | 1.10.0 | 0 | 82 | 0 | 18 |
| `redis` | 5.5.6 | 0 | 0 | 0 | 33 |
| `pg` | 8.16.0 | 1 | 15 | 7 | 0 |
| `jsonwebtoken` | 9.0.2 | 0 | 8 | 3 | 5 |
| `multer` | 1.4.5-lts.2 | 0 | 0 | 0 | 16 |
| `socket.io` | 4.8.1 | 0 | 1 | 15 | 0 |
| `@supabase/supabase-js` | 2.50.0 | 0 | 5 | 10 | 0 |
| `pino` | 8.21.0 | 0 | 0 | 0 | 7 |
| `cors` | 2.8.5 | 0 | 0 | 4 | 0 |
| `ioredis` | 5.6.1 | 0 | 0 | 0 | 0 |
| `supertest` | 6.3.4 | 0 | 0 | 0 | 0 |
| `vitest` | 1.6.1 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **111** | **39** | **345** |

<details>
<summary>Results by rule (80 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 13 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 30 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 6 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 9 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 4 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 6 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 6 | 0 | 3 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 4 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 4 | 0 | 2 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 9 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 4 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 2 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 2 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 25 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 55 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 4 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 54 |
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
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 0 | 0 | 2 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 0 | 0 | 2 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 2 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 2 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 2 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 0 | 2 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 0 | 0 | 2 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 0 | 0 | 2 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 2 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 2 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 1 | 0 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 2 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 0 | 1 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 1 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 1 | 1 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 3 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 0 | 1 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 0 | 1 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 0 | 1 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 0 | 1 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-009`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/multi-command.ts#L232-L242) | 0 | 0 | 0 | 1 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 0 | 0 | 27 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 11 | 0 |
| [`SOCKETIO-002`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket.ts#L235-L245) | 0 | 0 | 2 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-005`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-008`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/engine.io/lib/server.ts#L971-L981) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 5 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 5 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 5 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 21 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 12 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 8 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 85 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.21.2 (rules cover 5.x), `ioredis` 5.6.1 (rules cover 6.x), `multer` 1.4.5-lts.2 (rules cover 2.x), `pino` 8.21.0 (rules cover 10.x), `redis` 5.5.6 (rules cover 6.x), `supertest` 6.3.4 (rules cover 7.x), `vitest` 1.6.1 (rules cover 5.x), `zod` 3.25.67 (rules cover 4.x).
- **No rule pack.** 46 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@clerk/backend`, `@clerk/clerk-sdk-node`, `@jest/globals`, `@jest/types`, `@types/body-parser`, `@types/bull`, `@types/compression`, `@types/connect-timeout`, `@types/cors`, `@types/cron`, `@types/express`, `@types/express-fileupload`, `@types/ioredis`, `@types/jest`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/pg`, `@types/redis`, `@types/sharp`, `@types/socket.io`, `@types/socket.io-client`, `@types/supertest`, `@vitest/coverage-v8`, `body-parser`, `bull`, `cloudinary`, `compression`, `connect-timeout`, `cron`, `dotenv`, `envalid`, `express-fileupload`, `express-rate-limit`, `happy-dom`, `jest`, `pino-pretty`, `postgres`, `sharp`, `socket.io-client`, `ts-jest`, `ts-node`, `ts-node-dev`, `tsc-alias`, `typescript`, `xss`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/arnesssr/Backendpms.git
cd Backendpms
git checkout 74d36ea63da2ef1961d3c4a11a5a336592f7e80a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
