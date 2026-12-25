# DishIs/fce-backend

The scan reported no problems. 40 of the 446 checks stayed open.

| | |
|---|---|
| Project | [DishIs/fce-backend](https://github.com/DishIs/fce-backend) |
| Commit | [`05e3fda`](https://github.com/DishIs/fce-backend/tree/05e3fda394aa99c47b455af782fe69f0e9ef3fb2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 72 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 446 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 58 | The code follows the rule |
| Open | 40 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 348 | The rule does not concern this place or the installed version |
| **Total** | **446** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DishIs__fce-backend.csv](DishIs__fce-backend.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 33 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **40** | |

<details>
<summary>All 40 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [api-gateway/index.js:271](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api-gateway/index.js#L271) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-007` | [api-gateway/index.js:250](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api-gateway/index.js#L250) | A condition decides whether express#default runs |
| 3 | `EXPRESS-007` | [mcp-server/src/index.ts:491](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/mcp-server/src/index.ts#L491) | A condition decides whether express#default runs |
| 4 | `EXPRESS-007` | [mcp-server/src/index.ts:494](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/mcp-server/src/index.ts#L494) | A condition decides whether express#default runs |
| 5 | `EXPRESS-007` | [mcp-server/src/index.ts:517](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/mcp-server/src/index.ts#L517) | A condition decides whether express#default runs |
| 6 | `EXPRESS-007` | [mcp-server/src/index.ts:568](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/mcp-server/src/index.ts#L568) | A condition decides whether express#default runs |
| 7 | `EXPRESS-007` | [mcp-server/src/index.ts:583](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/mcp-server/src/index.ts#L583) | A condition decides whether express#default runs |
| 8 | `EXPRESS-007` | [mcp-server/src/index.ts:596](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/mcp-server/src/index.ts#L596) | A condition decides whether express#default runs |
| 9 | `EXPRESS-007` | [mcp-server/src/index.ts:629](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/mcp-server/src/index.ts#L629) | A condition decides whether express#default runs |
| 10 | `EXPRESS-013` | [api-gateway/index.js:219](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api-gateway/index.js#L219) | A condition decides whether express#default runs |
| 11 | `JWT-002` | [api/src/v1/routes/ext.ts:46](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/v1/routes/ext.ts#L46) | Unresolved argument of jsonwebtoken#default.sign |
| 12 | `JWT-003` | [api-gateway/index.js:83](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api-gateway/index.js#L83) | A condition decides whether jsonwebtoken#default.verify runs |
| 13 | `JWT-003` | [api/src/server.ts:331](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/server.ts#L331) | Unresolved argument of jsonwebtoken#default.verify |
| 14 | `JWT-003` | [api/src/services/domains.ts:42](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/services/domains.ts#L42) | Unresolved argument of jsonwebtoken#default.verify |
| 15 | `JWT-003` | [api/src/services/mailbox.ts:28](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/services/mailbox.ts#L28) | A condition decides whether jsonwebtoken#verify runs |
| 16 | `JWT-003` | [api/src/v1/api-auth.ts:75](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/v1/api-auth.ts#L75) | A condition decides whether jsonwebtoken#default.verify runs |
| 17 | `JWT-004` | [api-gateway/index.js:83](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api-gateway/index.js#L83) | A condition decides whether jsonwebtoken#default.verify runs |
| 18 | `JWT-004` | [api/src/server.ts:331](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/server.ts#L331) | Unresolved argument of jsonwebtoken#default.verify |
| 19 | `JWT-004` | [api/src/services/domains.ts:42](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/services/domains.ts#L42) | Unresolved argument of jsonwebtoken#default.verify |
| 20 | `JWT-004` | [api/src/services/mailbox.ts:28](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/services/mailbox.ts#L28) | A condition decides whether jsonwebtoken#verify runs |
| 21 | `JWT-004` | [api/src/v1/api-auth.ts:75](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/v1/api-auth.ts#L75) | A condition decides whether jsonwebtoken#default.verify runs |
| 22 | `JWT-009` | [api-gateway/index.js:83](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api-gateway/index.js#L83) | A condition decides whether jsonwebtoken#default.verify runs |
| 23 | `JWT-009` | [api/src/services/mailbox.ts:28](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/services/mailbox.ts#L28) | A condition decides whether jsonwebtoken#verify runs |
| 24 | `JWT-009` | [api/src/v1/api-auth.ts:75](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/v1/api-auth.ts#L75) | A condition decides whether jsonwebtoken#default.verify runs |
| 25 | `JWT-010` | [api-gateway/index.js:83](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api-gateway/index.js#L83) | A condition decides whether jsonwebtoken#default.verify runs |
| 26 | `JWT-010` | [api/src/services/mailbox.ts:28](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/services/mailbox.ts#L28) | A condition decides whether jsonwebtoken#verify runs |
| 27 | `JWT-010` | [api/src/v1/api-auth.ts:75](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/v1/api-auth.ts#L75) | A condition decides whether jsonwebtoken#default.verify runs |
| 28 | `JWT-013` | [api-gateway/index.js:83](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api-gateway/index.js#L83) | A condition decides whether jsonwebtoken#default.verify runs |
| 29 | `JWT-013` | [api/src/services/mailbox.ts:28](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/services/mailbox.ts#L28) | A condition decides whether jsonwebtoken#verify runs |
| 30 | `JWT-013` | [api/src/v1/api-auth.ts:75](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/v1/api-auth.ts#L75) | A condition decides whether jsonwebtoken#default.verify runs |
| 31 | `JWT-014` | [api-gateway/index.js:83](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api-gateway/index.js#L83) | A condition decides whether jsonwebtoken#default.verify runs |
| 32 | `JWT-014` | [api/src/services/mailbox.ts:28](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/services/mailbox.ts#L28) | A condition decides whether jsonwebtoken#verify runs |
| 33 | `JWT-014` | [api/src/v1/api-auth.ts:75](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/v1/api-auth.ts#L75) | A condition decides whether jsonwebtoken#default.verify runs |
| 34 | `JWT-016` | [api-gateway/index.js:83](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api-gateway/index.js#L83) | A condition decides whether jsonwebtoken#default.verify runs |
| 35 | `JWT-016` | [api/src/services/mailbox.ts:28](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/services/mailbox.ts#L28) | A condition decides whether jsonwebtoken#verify runs |
| 36 | `JWT-016` | [api/src/v1/api-auth.ts:75](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/v1/api-auth.ts#L75) | A condition decides whether jsonwebtoken#default.verify runs |
| 37 | `JWT-017` | [api-gateway/index.js:83](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api-gateway/index.js#L83) | A condition decides whether jsonwebtoken#default.verify runs |
| 38 | `JWT-017` | [api/src/services/mailbox.ts:28](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/services/mailbox.ts#L28) | A condition decides whether jsonwebtoken#verify runs |
| 39 | `JWT-017` | [api/src/v1/api-auth.ts:75](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/v1/api-auth.ts#L75) | A condition decides whether jsonwebtoken#default.verify runs |
| 40 | `RESEND-004` | [api/src/email/resend.ts:18](https://github.com/DishIs/fce-backend/blob/05e3fda394aa99c47b455af782fe69f0e9ef3fb2/api/src/email/resend.ts#L18) | Unresolved argument of resend#Resend |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.21.0, 4.21.2, 5.2.1 | 0 | 26 | 10 | 184 |
| `redis` | 4.7.0, 5.11.0 | 0 | 0 | 0 | 132 |
| `jsonwebtoken` | 9.0.2, 9.0.3 | 0 | 9 | 29 | 10 |
| `axios` | 1.14.0 | 0 | 20 | 0 | 3 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 16 |
| `cors` | 2.8.6 | 0 | 1 | 0 | 3 |
| `resend` | 6.9.3 | 0 | 2 | 1 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **58** | **40** | **348** |

<details>
<summary>Results by rule (45 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 13 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 2 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 6 | 1 | 5 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 9 | 8 | 77 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 9 | 0 | 98 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 5 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 5 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 3 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 3 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 3 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 3 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 3 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 3 | 2 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 0 | 6 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 6 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 6 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 6 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 6 |
| [`REDIS-009`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/multi-command.ts#L232-L242) | 0 | 0 | 0 | 7 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 0 | 0 | 95 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 16 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.21.0, 4.21.2 (rules cover 5.x), `redis` 4.7.0, 5.11.0 (rules cover 6.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `date-fns` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@modelcontextprotocol/sdk`, `@swc/jest`, `@types/cors`, `@types/express`, `@types/jest`, `@types/jsonwebtoken`, `@types/node`, `@types/ws`, `Haraka`, `big-integer`, `concurrently`, `dateformat`, `dotenv`, `firebase-admin`, `haraka-plugin-greylist`, `http-proxy-middleware`, `ip-range-check`, `jest`, `mailparser`, `mongodb`, `nodemon`, `shortid`, `ts-node`, `ts-node-dev`, `typescript`, `uuid`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DishIs/fce-backend.git
cd fce-backend
git checkout 05e3fda394aa99c47b455af782fe69f0e9ef3fb2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
