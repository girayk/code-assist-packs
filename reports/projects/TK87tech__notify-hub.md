# TK87tech/notify-hub

The scan reported no problems. 53 of the 1,174 checks stayed open.

| | |
|---|---|
| Project | [TK87tech/notify-hub](https://github.com/TK87tech/notify-hub) |
| Commit | [`7c23f97`](https://github.com/TK87tech/notify-hub/tree/7c23f976b69b221f96a6ce253ab1e759c65dc823) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 146 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,174 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,045 | The code follows the rule |
| Open | 53 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 76 | The rule does not concern this place or the installed version |
| **Total** | **1,174** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [TK87tech__notify-hub.csv](TK87tech__notify-hub.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 50 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **53** | |

<details>
<summary>All 53 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [backend/src/lib/queue.ts:131](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/queue.ts#L131) | Unresolved argument of bullmq#Queue |
| 2 | `BULLMQ-003` | [backend/src/worker.ts:41](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/worker.ts#L41) | Unresolved argument of bullmq#Worker |
| 3 | `BULLMQ-004` | [backend/src/lib/queue.ts:280](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/queue.ts#L280) | Unresolved argument of bullmq#QueueEvents |
| 4 | `CORS-002` | [backend/src/app.ts:47](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/app.ts#L47) | Cannot verify cors#default origin |
| 5 | `EXPRESS-005` | [backend/src/app.ts:99](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/app.ts#L99) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [backend/src/app.ts:112](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/app.ts#L112) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-007` | [backend/src/api/health.ts:57](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/api/health.ts#L57) | Unresolved argument of express#Router |
| 8 | `EXPRESS-007` | [backend/src/api/notifications.ts:340](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/api/notifications.ts#L340) | A condition decides whether express#Router runs |
| 9 | `EXPRESS-007` | [backend/src/api/notifications.ts:356](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/api/notifications.ts#L356) | A condition decides whether express#Router runs |
| 10 | `EXPRESS-007` | [backend/src/api/operations.ts:330](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/api/operations.ts#L330) | A condition decides whether express#Router runs |
| 11 | `IOREDIS-009` | [backend/src/lib/queue.ts:118](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/queue.ts#L118) | Cannot verify ioredis#Redis protocol |
| 12 | `IOREDIS-009` | [backend/src/lib/redis.ts:28](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/redis.ts#L28) | Cannot verify ioredis#Redis protocol |
| 13 | `IOREDIS-009` | [backend/src/lib/redis.ts:57](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/redis.ts#L57) | Cannot verify ioredis#Redis protocol |
| 14 | `IOREDIS-009` | [backend/src/lib/redis.ts:115](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/redis.ts#L115) | Cannot verify ioredis#Redis protocol |
| 15 | `IOREDIS-010` | [backend/src/lib/queue.ts:118](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/queue.ts#L118) | Cannot verify ioredis#Redis sentinels |
| 16 | `IOREDIS-010` | [backend/src/lib/redis.ts:28](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/redis.ts#L28) | Cannot verify ioredis#Redis sentinels |
| 17 | `IOREDIS-010` | [backend/src/lib/redis.ts:57](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/redis.ts#L57) | Cannot verify ioredis#Redis sentinels |
| 18 | `IOREDIS-010` | [backend/src/lib/redis.ts:115](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/redis.ts#L115) | Cannot verify ioredis#Redis sentinels |
| 19 | `IOREDIS-016` | [backend/src/lib/queue.ts:118](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/queue.ts#L118) | Cannot verify ioredis#Redis retryStrategy |
| 20 | `IOREDIS-016` | [backend/src/lib/redis.ts:28](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/redis.ts#L28) | Cannot verify ioredis#Redis retryStrategy |
| 21 | `IOREDIS-016` | [backend/src/lib/redis.ts:57](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/redis.ts#L57) | Cannot verify ioredis#Redis retryStrategy |
| 22 | `IOREDIS-016` | [backend/src/lib/redis.ts:115](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/redis.ts#L115) | Cannot verify ioredis#Redis retryStrategy |
| 23 | `IOREDIS-017` | [backend/src/lib/queue.ts:118](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/queue.ts#L118) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 24 | `IOREDIS-017` | [backend/src/lib/redis.ts:28](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/redis.ts#L28) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 25 | `IOREDIS-017` | [backend/src/lib/redis.ts:57](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/redis.ts#L57) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 26 | `IOREDIS-017` | [backend/src/lib/redis.ts:115](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/redis.ts#L115) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 27 | `IOREDIS-019` | [backend/src/lib/queue.ts:118](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/queue.ts#L118) | Cannot verify ioredis#Redis himportFieldsets |
| 28 | `IOREDIS-019` | [backend/src/lib/redis.ts:28](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/redis.ts#L28) | Cannot verify ioredis#Redis himportFieldsets |
| 29 | `IOREDIS-019` | [backend/src/lib/redis.ts:57](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/redis.ts#L57) | Cannot verify ioredis#Redis himportFieldsets |
| 30 | `IOREDIS-019` | [backend/src/lib/redis.ts:115](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/lib/redis.ts#L115) | Cannot verify ioredis#Redis himportFieldsets |
| 31 | `JWT-002` | [backend/src/middleware/auth.ts:38](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/middleware/auth.ts#L38) | Unresolved argument of jsonwebtoken#default.sign |
| 32 | `JWT-002` | [backend/tests/realtime.test.ts:33](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/tests/realtime.test.ts#L33) | Unresolved argument of jsonwebtoken#default.sign |
| 33 | `JWT-002` | [backend/tests/realtime.test.ts:146](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/tests/realtime.test.ts#L146) | Unresolved argument of jsonwebtoken#default.sign |
| 34 | `JWT-002` | [backend/tests/realtime.test.ts:154](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/tests/realtime.test.ts#L154) | Unresolved argument of jsonwebtoken#default.sign |
| 35 | `JWT-003` | [backend/src/middleware/auth.ts:63](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/middleware/auth.ts#L63) | Unresolved argument of jsonwebtoken#default.verify |
| 36 | `JWT-003` | [backend/src/realtime/gateway.ts:73](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/realtime/gateway.ts#L73) | Unresolved argument of jsonwebtoken#default.verify |
| 37 | `JWT-004` | [backend/src/middleware/auth.ts:63](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/middleware/auth.ts#L63) | Unresolved argument of jsonwebtoken#default.verify |
| 38 | `JWT-004` | [backend/src/realtime/gateway.ts:73](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/realtime/gateway.ts#L73) | Unresolved argument of jsonwebtoken#default.verify |
| 39 | `REACT-013` | [frontend/src/hooks/use-mobile.ts:17](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/frontend/src/hooks/use-mobile.ts#L17) | Unresolved argument of react#useSyncExternalStore |
| 40 | `RHF-001` | [frontend/src/components/ui/form.tsx:39](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/frontend/src/components/ui/form.tsx#L39) | Cannot verify react-hook-form#Controller render |
| 41 | `RHF-010` | [frontend/src/components/ui/form.tsx:39](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/frontend/src/components/ui/form.tsx#L39) | Cannot verify react-hook-form#Controller name |
| 42 | `SOCKETIO-001` | [backend/src/realtime/gateway.ts:137](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/realtime/gateway.ts#L137) | Unresolved argument of socket.io#Server |
| 43 | `SOCKETIO-004` | [backend/src/realtime/gateway.ts:85](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/backend/src/realtime/gateway.ts#L85) | Unresolved argument of socket.io#Server |
| 44 | `TLR-005` | [frontend/src/test/render.tsx:163](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/frontend/src/test/render.tsx#L163) | Cannot verify @testing-library/react#render onUncaughtError |
| 45 | `TLR-007` | [frontend/src/test/render.tsx:163](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/frontend/src/test/render.tsx#L163) | Cannot verify @testing-library/react#render legacyRoot |
| 46 | `TLR-014` | [frontend/src/test/render.tsx:163](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/frontend/src/test/render.tsx#L163) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 47 | `TQ-QUERY-002` | [frontend/src/App.tsx:56](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/frontend/src/App.tsx#L56) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 48 | `TQ-QUERY-006` | [frontend/src/api/hooks.ts:44](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/frontend/src/api/hooks.ts#L44) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 49 | `TQ-QUERY-006` | [frontend/src/api/hooks.ts:58](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/frontend/src/api/hooks.ts#L58) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 50 | `TQ-QUERY-006` | [frontend/src/api/hooks.ts:67](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/frontend/src/api/hooks.ts#L67) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 51 | `TQ-QUERY-006` | [frontend/src/api/hooks.ts:145](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/frontend/src/api/hooks.ts#L145) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 52 | `TQ-QUERY-006` | [frontend/src/api/hooks.ts:178](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/frontend/src/api/hooks.ts#L178) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 53 | `TQ-QUERY-012` | [frontend/src/api/hooks.ts:44](https://github.com/TK87tech/notify-hub/blob/7c23f976b69b221f96a6ce253ab1e759c65dc823/frontend/src/api/hooks.ts#L44) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.0 | 0 | 404 | 0 | 0 |
| `@testing-library/user-event` | 14.6.7 | 0 | 199 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 92 | 3 | 6 |
| `vitest` | 5.0.1, 5.0.3 | 0 | 100 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 51 | 8 | 14 |
| `zod` | 3.25.76, 4.6.5 | 0 | 50 | 0 | 8 |
| `@tanstack/react-query` | 5.104.1 | 0 | 48 | 7 | 0 |
| `express` | 5.2.1 | 0 | 32 | 6 | 2 |
| `react` | 19.3.0 | 0 | 37 | 1 | 0 |
| `ioredis` | 6.0.0 | 0 | 1 | 20 | 4 |
| `@prisma/client` | 5.22.0 | 0 | 0 | 0 | 15 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 15 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 9 | 0 | 4 |
| `react-hook-form` | 7.89.0 | 0 | 11 | 2 | 0 |
| `pino` | 9.14.0 | 0 | 0 | 0 | 7 |
| `axios` | 1.20.0 | 0 | 3 | 0 | 1 |
| `bullmq` | 6.3.10 | 0 | 1 | 3 | 0 |
| `socket.io` | 4.8.4 | 0 | 2 | 2 | 0 |
| `cors` | 2.8.6 | 0 | 2 | 1 | 0 |
| `@sentry/node` | 11.4.0 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.0 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,045** | **53** | **76** |

<details>
<summary>Results by rule (146 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`BULLMQ-004`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 7 | 2 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 4 | 4 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 19 | 0 | 0 |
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
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 4 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 4 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 4 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 4 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 4 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 4 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 7 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 3 | 4 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 7 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 7 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 6 | 0 | 1 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 6 | 0 | 1 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 6 | 0 | 1 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 6 | 0 | 1 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 0 | 1 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 0 | 1 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 0 | 1 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 2 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 2 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 2 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 2 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 2 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 2 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 2 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 5 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 5 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 5 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 14 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 2 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 2 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 2 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 2 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 2 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`SENTRY-NODE-001`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/node/package.json#L9-L11) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 94 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 185 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 94 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 30 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 5 | 0 | 1 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 5 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 5 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 37 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 39 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 5 | 1 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 43 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 40 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 2 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 35 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 35 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 42 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 9 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 5 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 4 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 9 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 3 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 39 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 15 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 38 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 2 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 3 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 9 | 0 | 2 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 6 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 32 | 0 | 6 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 5.22.0 (rules cover 7.x), `helmet` 8.3.0 (rules cover 9.x), `pino` 9.14.0 (rules cover 10.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@eslint/js`, `@fontsource-variable/geist`, `@hookform/resolvers`, `@radix-ui/react-label`, `@radix-ui/react-slot`, `@tailwindcss/vite`, `@testing-library/jest-dom`, `@types/cors`, `@types/express`, `@types/jsonwebtoken`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/supertest`, `class-variance-authority`, `cn`, `dotenv`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `firebase`, `firebase-admin`, `globals`, `jsdom`, `lucide-react`, `next-themes`, `openapi-typescript`, `pino-http`, `pino-pretty`, `prisma`, `react-router-dom`, `shadcn`, `socket.io-client`, `sonner`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/TK87tech/notify-hub.git
cd notify-hub
git checkout 7c23f976b69b221f96a6ce253ab1e759c65dc823
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
