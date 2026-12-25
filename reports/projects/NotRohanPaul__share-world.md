# NotRohanPaul/share-world

The scan reported no problems. 52 of the 507 checks stayed open.

| | |
|---|---|
| Project | [NotRohanPaul/share-world](https://github.com/NotRohanPaul/share-world) |
| Commit | [`b4ba098`](https://github.com/NotRohanPaul/share-world/tree/b4ba0985f999903739beff1840ab86b38e441fbf) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 228 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 507 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 254 | The code follows the rule |
| Open | 52 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 201 | The rule does not concern this place or the installed version |
| **Total** | **507** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [NotRohanPaul__share-world.csv](NotRohanPaul__share-world.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 52 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **52** | |

<details>
<summary>All 52 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [backend/src/configs/express-app.ts:35](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/configs/express-app.ts#L35) | Cannot verify cors#default origin |
| 2 | `EXPRESS-005` | [backend/src/configs/express-app.ts:46](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/configs/express-app.ts#L46) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-014` | [backend/src/configs/express-app.ts:49](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/configs/express-app.ts#L49) | Unresolved argument of express#default |
| 4 | `EXPRESS-021` | [backend/src/configs/express-app.ts:49](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/configs/express-app.ts#L49) | Unresolved argument of express#default |
| 5 | `EXPRESS-022` | [backend/src/routes/auth.router.ts:14](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/routes/auth.router.ts#L14) | Unresolved argument of express#Router |
| 6 | `EXPRESS-022` | [backend/src/routes/auth.router.ts:15](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/routes/auth.router.ts#L15) | Unresolved argument of express#Router |
| 7 | `EXPRESS-022` | [backend/src/routes/auth.router.ts:16](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/routes/auth.router.ts#L16) | Unresolved argument of express#Router |
| 8 | `EXPRESS-022` | [backend/src/routes/auth.router.ts:17](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/routes/auth.router.ts#L17) | Unresolved argument of express#Router |
| 9 | `EXPRESS-022` | [backend/src/routes/friend.router.ts:24](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/routes/friend.router.ts#L24) | Unresolved argument of express#Router |
| 10 | `EXPRESS-022` | [backend/src/routes/friend.router.ts:25](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/routes/friend.router.ts#L25) | Unresolved argument of express#Router |
| 11 | `EXPRESS-022` | [backend/src/routes/friend.router.ts:26](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/routes/friend.router.ts#L26) | Unresolved argument of express#Router |
| 12 | `EXPRESS-022` | [backend/src/routes/friend.router.ts:27](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/routes/friend.router.ts#L27) | Unresolved argument of express#Router |
| 13 | `EXPRESS-022` | [backend/src/routes/friend.router.ts:28](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/routes/friend.router.ts#L28) | Unresolved argument of express#Router |
| 14 | `EXPRESS-022` | [backend/src/routes/friend.router.ts:31](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/routes/friend.router.ts#L31) | Unresolved argument of express#Router |
| 15 | `EXPRESS-022` | [backend/src/routes/friend.router.ts:32](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/routes/friend.router.ts#L32) | Unresolved argument of express#Router |
| 16 | `EXPRESS-022` | [backend/src/routes/friend.router.ts:33](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/routes/friend.router.ts#L33) | Unresolved argument of express#Router |
| 17 | `EXPRESS-022` | [backend/src/routes/friend.router.ts:34](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/routes/friend.router.ts#L34) | Unresolved argument of express#Router |
| 18 | `EXPRESS-022` | [backend/src/routes/friend.router.ts:37](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/routes/friend.router.ts#L37) | Unresolved argument of express#Router |
| 19 | `EXPRESS-022` | [backend/src/routes/friend.router.ts:38](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/routes/friend.router.ts#L38) | Unresolved argument of express#Router |
| 20 | `EXPRESS-022` | [backend/src/routes/friend.router.ts:39](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/routes/friend.router.ts#L39) | Unresolved argument of express#Router |
| 21 | `JWT-002` | [backend/src/utils/jwt-utils.ts:7](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/utils/jwt-utils.ts#L7) | Unresolved argument of jsonwebtoken#default.sign |
| 22 | `JWT-002` | [backend/src/utils/jwt-utils.ts:8](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/utils/jwt-utils.ts#L8) | Unresolved argument of jsonwebtoken#default.sign |
| 23 | `JWT-002` | [backend/src/utils/jwt-utils.ts:24](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/utils/jwt-utils.ts#L24) | Unresolved argument of jsonwebtoken#default.sign |
| 24 | `JWT-002` | [backend/tests/units/controllers/auth-controllers/logout.controller.test.ts:35](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/tests/units/controllers/auth-controllers/logout.controller.test.ts#L35) | Unresolved argument of jsonwebtoken#default.sign |
| 25 | `JWT-002` | [backend/tests/units/controllers/auth-controllers/refresh.controller.test.ts:14](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/tests/units/controllers/auth-controllers/refresh.controller.test.ts#L14) | Unresolved argument of jsonwebtoken#default.sign |
| 26 | `JWT-002` | [backend/tests/units/controllers/auth-controllers/refresh.controller.test.ts:49](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/tests/units/controllers/auth-controllers/refresh.controller.test.ts#L49) | Unresolved argument of jsonwebtoken#default.sign |
| 27 | `JWT-002` | [backend/tests/units/controllers/auth-controllers/refresh.controller.test.ts:101](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/tests/units/controllers/auth-controllers/refresh.controller.test.ts#L101) | Unresolved argument of jsonwebtoken#default.sign |
| 28 | `JWT-002` | [backend/tests/units/middlewares/auth.middleware.test.ts:29](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/tests/units/middlewares/auth.middleware.test.ts#L29) | Unresolved argument of jsonwebtoken#default.sign |
| 29 | `JWT-002` | [backend/tests/units/middlewares/auth.middleware.test.ts:61](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/tests/units/middlewares/auth.middleware.test.ts#L61) | Unresolved argument of jsonwebtoken#default.sign |
| 30 | `JWT-002` | [backend/tests/units/middlewares/auth.middleware.test.ts:85](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/tests/units/middlewares/auth.middleware.test.ts#L85) | Unresolved argument of jsonwebtoken#default.sign |
| 31 | `JWT-003` | [backend/src/controllers/auth-controllers/logout.controller.ts:22](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/controllers/auth-controllers/logout.controller.ts#L22) | Unresolved argument of jsonwebtoken#default.verify |
| 32 | `JWT-003` | [backend/src/controllers/auth-controllers/refresh.controller.ts:21](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/controllers/auth-controllers/refresh.controller.ts#L21) | Unresolved argument of jsonwebtoken#default.verify |
| 33 | `JWT-003` | [backend/src/middlewares/auth/auth.middleware.ts:23](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/middlewares/auth/auth.middleware.ts#L23) | Unresolved argument of jsonwebtoken#default.verify |
| 34 | `JWT-003` | [backend/src/sockets/middlewares/socket-middlewares/auth-socket.middleware.ts:30](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/sockets/middlewares/socket-middlewares/auth-socket.middleware.ts#L30) | Unresolved argument of jsonwebtoken#default.verify |
| 35 | `JWT-004` | [backend/src/controllers/auth-controllers/logout.controller.ts:22](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/controllers/auth-controllers/logout.controller.ts#L22) | Unresolved argument of jsonwebtoken#default.verify |
| 36 | `JWT-004` | [backend/src/controllers/auth-controllers/refresh.controller.ts:21](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/controllers/auth-controllers/refresh.controller.ts#L21) | Unresolved argument of jsonwebtoken#default.verify |
| 37 | `JWT-004` | [backend/src/middlewares/auth/auth.middleware.ts:23](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/middlewares/auth/auth.middleware.ts#L23) | Unresolved argument of jsonwebtoken#default.verify |
| 38 | `JWT-004` | [backend/src/sockets/middlewares/socket-middlewares/auth-socket.middleware.ts:30](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/sockets/middlewares/socket-middlewares/auth-socket.middleware.ts#L30) | Unresolved argument of jsonwebtoken#default.verify |
| 39 | `RTK-001` | [frontend/src/redux/utils/setupStore.ts:14](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/frontend/src/redux/utils/setupStore.ts#L14) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 40 | `RTK-009` | [frontend/src/redux/slices/auth/login-slice.ts:17](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/frontend/src/redux/slices/auth/login-slice.ts#L17) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 41 | `RTK-009` | [frontend/src/redux/slices/auth/signup-slice.ts:33](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/frontend/src/redux/slices/auth/signup-slice.ts#L33) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 42 | `RTK-009` | [frontend/src/redux/slices/auth/user-slice.ts:18](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/frontend/src/redux/slices/auth/user-slice.ts#L18) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 43 | `RTK-009` | [frontend/src/redux/slices/settings/appearance-slice.ts:14](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/frontend/src/redux/slices/settings/appearance-slice.ts#L14) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 44 | `RTK-009` | [frontend/src/redux/slices/share/share-to-friend-slice.ts:36](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/frontend/src/redux/slices/share/share-to-friend-slice.ts#L36) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 45 | `RTK-015` | [frontend/src/redux/utils/setupStore.ts:14](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/frontend/src/redux/utils/setupStore.ts#L14) | Cannot verify @reduxjs/toolkit#configureStore devTools |
| 46 | `SOCKETIO-004` | [backend/src/sockets/socket-app.ts:13](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/backend/src/sockets/socket-app.ts#L13) | Unresolved argument of socket.io#Server |
| 47 | `TLR-005` | [frontend/tests/config/utils/render-with-redux-provider.tsx:32](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/frontend/tests/config/utils/render-with-redux-provider.tsx#L32) | Cannot verify @testing-library/react#render onUncaughtError |
| 48 | `TLR-014` | [frontend/tests/config/utils/render-with-redux-provider.tsx:32](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/frontend/tests/config/utils/render-with-redux-provider.tsx#L32) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 49 | `TQ-QUERY-012` | [frontend/src/components/friends/hooks/useFriendsQueries.ts:41](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/frontend/src/components/friends/hooks/useFriendsQueries.ts#L41) | Cannot verify @tanstack/react-query#useQuery enabled |
| 50 | `TQ-QUERY-012` | [frontend/src/components/friends/hooks/useFriendsQueries.ts:48](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/frontend/src/components/friends/hooks/useFriendsQueries.ts#L48) | Cannot verify @tanstack/react-query#useQuery enabled |
| 51 | `TQ-QUERY-012` | [frontend/src/components/friends/hooks/useFriendsQueries.ts:55](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/frontend/src/components/friends/hooks/useFriendsQueries.ts#L55) | Cannot verify @tanstack/react-query#useQuery enabled |
| 52 | `TQ-QUERY-012` | [frontend/src/components/friends/hooks/useFriendsQueries.ts:62](https://github.com/NotRohanPaul/share-world/blob/b4ba0985f999903739beff1840ab86b38e441fbf/frontend/src/components/friends/hooks/useFriendsQueries.ts#L62) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `jsonwebtoken` | 9.0.2 | 0 | 75 | 18 | 20 |
| `react` | 18.2.0 | 0 | 0 | 0 | 46 |
| `@testing-library/user-event` | 14.6.1 | 0 | 45 | 0 | 0 |
| `@tanstack/react-query` | 5.75.1 | 0 | 39 | 4 | 0 |
| `express` | 5.1.0 | 0 | 15 | 19 | 3 |
| `vitest` | 3.1.3, 3.1.4 | 0 | 0 | 0 | 36 |
| `supertest` | 7.1.1 | 0 | 35 | 0 | 0 |
| `@reduxjs/toolkit` | 2.8.2 | 0 | 22 | 7 | 0 |
| `pino` | 9.7.0 | 0 | 0 | 0 | 21 |
| `@testing-library/react` | 16.3.0 | 0 | 12 | 2 | 1 |
| `helmet` | 8.1.0 | 0 | 0 | 0 | 15 |
| `zod` | 3.24.2, 3.24.4 | 0 | 0 | 0 | 15 |
| `ioredis` | 5.7.0 | 0 | 0 | 0 | 13 |
| `mongoose` | 8.13.2 | 0 | 0 | 0 | 11 |
| `axios` | 1.9.0 | 0 | 7 | 0 | 2 |
| `@vitejs/plugin-react` | 4.3.4 | 0 | 0 | 0 | 7 |
| `react-router` | 7.5.3 | 0 | 0 | 0 | 5 |
| `cors` | 2.8.5 | 0 | 2 | 1 | 0 |
| `react-dom` | 18.2.0 | 0 | 0 | 0 | 3 |
| `vite` | 6.3.5 | 0 | 0 | 0 | 3 |
| `socket.io` | 4.8.1 | 0 | 1 | 1 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.1.6 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **254** | **52** | **201** |

<details>
<summary>Results by rule (134 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 2 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 1 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 1 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 9 | 1 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 0 | 0 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 1 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 3 | 16 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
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
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 2 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 2 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 2 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 2 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 10 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 10 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 4 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 4 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 10 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 10 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 10 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 4 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 4 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 10 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 10 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 4 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 4 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 10 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 4 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 4 |
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 4 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 0 | 0 | 2 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 4 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 0 | 3 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 3 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 3 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 3 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 3 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 0 | 3 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 0 | 3 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 2 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 3 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 20 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 21 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 0 | 2 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 0 | 0 | 1 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 0 | 0 | 1 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 0 | 1 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 0 | 0 | 1 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 0 | 0 | 1 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 0 | 1 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 6 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 6 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 1 | 5 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 6 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 8 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 14 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 8 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 4 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 1 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 1 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 11 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 1 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 16 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 12 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 4 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 12 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 4 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 34 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 2 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 3 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 12 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.3.4 (rules cover 6.x), `helmet` 8.1.0 (rules cover 9.x), `ioredis` 5.7.0 (rules cover 6.x), `mongoose` 8.13.2 (rules cover 9.x), `pino` 9.7.0 (rules cover 10.x), `react` 18.2.0 (rules cover 19.x), `react-dom` 18.2.0 (rules cover 19.x), `react-router` 7.5.3 (rules cover 8.x), `vite` 6.3.5 (rules cover 8.x), `vitest` 3.1.3, 3.1.4 (rules cover 5.x), `zod` 3.24.2, 3.24.4 (rules cover 4.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 44 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@rollup/plugin-commonjs`, `@rollup/plugin-json`, `@rollup/plugin-node-resolve`, `@rollup/plugin-strip`, `@rollup/plugin-terser`, `@rollup/plugin-typescript`, `@socket.io/redis-adapter`, `@tailwindcss/vite`, `@testing-library/jest-dom`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/jsonwebtoken`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@vitest/coverage-v8`, `bcryptjs`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `jsdom`, `lucide-react`, `mongodb-memory-server`, `motion`, `msw`, `nodemon`, `pino-pretty`, `react-helmet-async`, `react-redux`, `rollup`, `rollup-plugin-gzip`, `socket.io-client`, `tsc-alias`, `tsx`, `typescript`, `typescript-eslint`, `vite-plugin-compression`, `vite-plugin-html-minifier`, `vite-plugin-svgr`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/NotRohanPaul/share-world.git
cd share-world
git checkout b4ba0985f999903739beff1840ab86b38e441fbf
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
