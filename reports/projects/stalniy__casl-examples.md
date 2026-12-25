# stalniy/casl-examples

The scan reported no problems. 27 of the 192 checks stayed open.

| | |
|---|---|
| Project | [stalniy/casl-examples](https://github.com/stalniy/casl-examples), "CASL examples, integration with different frameworks" |
| Commit | [`8f3a5a0`](https://github.com/stalniy/casl-examples/tree/8f3a5a036fe066b1c40266dde3f41c55a34f519d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 170 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 192 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 105 | The code follows the rule |
| Open | 27 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 60 | The rule does not concern this place or the installed version |
| **Total** | **192** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [stalniy__casl-examples.csv](stalniy__casl-examples.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 26 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **27** | |

<details>
<summary>All 27 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [packages/express-blog/src/app.ts:21](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/express-blog/src/app.ts#L21) | Unresolved condition argument of express#default |
| 2 | `FASTIFY-006` | [packages/fastify-ucast-sql-blog/src/createApp.ts:26](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/fastify-ucast-sql-blog/src/createApp.ts#L26) | Unresolved argument of fastify#default |
| 3 | `JWT-001` | [packages/fastify-prisma-blog/src/modules/auth/services.ts:14](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/fastify-prisma-blog/src/modules/auth/services.ts#L14) | Unresolved argument of jsonwebtoken#default.sign |
| 4 | `JWT-002` | [packages/fastify-prisma-blog/src/modules/auth/services.ts:14](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/fastify-prisma-blog/src/modules/auth/services.ts#L14) | Unresolved argument of jsonwebtoken#default.sign |
| 5 | `JWT-002` | [packages/fastify-prisma-blog/src/modules/auth/services.ts:21](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/fastify-prisma-blog/src/modules/auth/services.ts#L21) | Unresolved argument of jsonwebtoken#default.sign |
| 6 | `JWT-002` | [packages/fastify-ucast-sql-blog/src/modules/auth/services.ts:7](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/fastify-ucast-sql-blog/src/modules/auth/services.ts#L7) | Unresolved argument of jsonwebtoken#default.sign |
| 7 | `JWT-002` | [packages/feathersjs-blog/src/services/session.ts:24](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/feathersjs-blog/src/services/session.ts#L24) | Unresolved argument of jsonwebtoken#default.sign |
| 8 | `JWT-003` | [packages/fastify-prisma-blog/src/modules/auth/services.ts:36](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/fastify-prisma-blog/src/modules/auth/services.ts#L36) | Unresolved argument of jsonwebtoken#default.verify |
| 9 | `JWT-003` | [packages/fastify-ucast-sql-blog/src/modules/auth/services.ts:14](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/fastify-ucast-sql-blog/src/modules/auth/services.ts#L14) | Unresolved argument of jsonwebtoken#default.verify |
| 10 | `JWT-003` | [packages/feathersjs-blog/src/hooks/authenticate.ts:13](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/feathersjs-blog/src/hooks/authenticate.ts#L13) | Unresolved argument of jsonwebtoken#default.verify |
| 11 | `JWT-004` | [packages/fastify-prisma-blog/src/modules/auth/services.ts:36](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/fastify-prisma-blog/src/modules/auth/services.ts#L36) | Unresolved argument of jsonwebtoken#default.verify |
| 12 | `JWT-004` | [packages/fastify-ucast-sql-blog/src/modules/auth/services.ts:14](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/fastify-ucast-sql-blog/src/modules/auth/services.ts#L14) | Unresolved argument of jsonwebtoken#default.verify |
| 13 | `JWT-006` | [packages/fastify-prisma-blog/src/modules/auth/services.ts:14](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/fastify-prisma-blog/src/modules/auth/services.ts#L14) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 14 | `JWT-007` | [packages/fastify-prisma-blog/src/modules/auth/services.ts:14](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/fastify-prisma-blog/src/modules/auth/services.ts#L14) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 15 | `JWT-008` | [packages/fastify-prisma-blog/src/modules/auth/services.ts:14](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/fastify-prisma-blog/src/modules/auth/services.ts#L14) | Cannot verify jsonwebtoken#default.sign algorithm |
| 16 | `JWT-011` | [packages/fastify-prisma-blog/src/modules/auth/services.ts:14](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/fastify-prisma-blog/src/modules/auth/services.ts#L14) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 17 | `JWT-012` | [packages/fastify-prisma-blog/src/modules/auth/services.ts:14](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/fastify-prisma-blog/src/modules/auth/services.ts#L14) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 18 | `JWT-015` | [packages/fastify-prisma-blog/src/modules/auth/services.ts:14](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/fastify-prisma-blog/src/modules/auth/services.ts#L14) | Cannot verify jsonwebtoken#default.sign header |
| 19 | `MONGOOSE-007` | [packages/express-blog/src/seed.ts:23](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/express-blog/src/seed.ts#L23) | Unresolved argument of mongoose#model |
| 20 | `MONGOOSE-007` | [packages/express-blog/src/seed.ts:28](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/express-blog/src/seed.ts#L28) | Unresolved argument of mongoose#model |
| 21 | `SEQUELIZE-006` | [packages/fastify-ucast-sql-blog/src/repositories/sequelize.ts:120](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/fastify-ucast-sql-blog/src/repositories/sequelize.ts#L120) | A condition decides whether sequelize#literal runs |
| 22 | `VUE-005` | [packages/vue-blog/src/main.ts:25](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/vue-blog/src/main.ts#L25) | Unresolved argument of vue#createApp |
| 23 | `VUE-005` | [packages/vue-todo/src/main.ts:7](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/vue-todo/src/main.ts#L7) | Unresolved argument of vue#createApp |
| 24 | `VUE-007` | [packages/vue-blog/src/main.ts:27](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/vue-blog/src/main.ts#L27) | Unresolved argument of vue#createApp |
| 25 | `VUE-007` | [packages/vue-blog/src/main.ts:28](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/vue-blog/src/main.ts#L28) | Unresolved argument of vue#createApp |
| 26 | `VUE-007` | [packages/vue-blog/src/main.ts:30](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/vue-blog/src/main.ts#L30) | Unresolved argument of vue#createApp |
| 27 | `VUE-007` | [packages/vue-todo/src/main.ts:14](https://github.com/stalniy/casl-examples/blob/8f3a5a036fe066b1c40266dde3f41c55a34f519d/packages/vue-todo/src/main.ts#L14) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `jsonwebtoken` | 8.5.1, 9.0.3 | 0 | 36 | 16 | 20 |
| `mongoose` | 9.11.4, 9.12.1 | 0 | 32 | 2 | 0 |
| `react` | 18.3.1, 19.2.5 | 0 | 8 | 0 | 11 |
| `fastify` | 4.29.1, 5.12.5 | 0 | 7 | 1 | 6 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 12 |
| `vue` | 3.5.33 | 0 | 5 | 6 | 0 |
| `axios` | 1.20.0 | 0 | 7 | 0 | 0 |
| `express` | 5.2.1 | 0 | 3 | 1 | 1 |
| `cors` | 2.8.6 | 0 | 2 | 0 | 2 |
| `passport` | 0.4.1 | 0 | 0 | 0 | 4 |
| `sequelize` | 6.37.8 | 0 | 3 | 1 | 0 |
| `drizzle-orm` | 1.0.0-rc.5 | 0 | 0 | 0 | 2 |
| `react-dom` | 18.3.1, 19.2.5 | 0 | 1 | 0 | 1 |
| `@sveltejs/kit` | 2.70.4 | 0 | 0 | 0 | 1 |
| `typeorm` | 1.1.2 | 0 | 1 | 0 | 0 |
| `@mikro-orm/core` | 7.2.5 | 0 | 0 | 0 | 0 |
| `@prisma/client` | 6.19.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `svelte` | 5.59.2 | 0 | 0 | 0 | 0 |
| `vite` | 5.4.21, 7.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **105** | **27** | **60** |

<details>
<summary>Results by rule (62 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 1 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 2 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 2 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 2 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 3 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 1 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 2 | 0 | 1 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 1 | 1 |
| [`FASTIFY-010`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/decorate.js#L115-L129) | 0 | 2 | 0 | 2 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 3 | 1 | 2 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 4 | 2 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 3 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 1 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 3 | 1 | 2 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 3 | 1 | 2 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 3 | 1 | 2 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 3 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 3 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 3 | 1 | 2 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 3 | 1 | 2 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 3 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 3 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 3 | 1 | 2 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 3 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 3 | 0 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-006`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2135-L2139) | 0 | 3 | 0 | 0 |
| [`MONGOOSE-007`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330) | 0 | 11 | 2 | 0 |
| [`MONGOOSE-008`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983) | 0 | 16 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`PASSPORT-002`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L180-L183) | 0 | 0 | 0 | 1 |
| [`PASSPORT-004`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L32-L35) | 0 | 0 | 0 | 1 |
| [`PASSPORT-005`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L147-L149) | 0 | 0 | 0 | 1 |
| [`PASSPORT-006`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/initialize.js#L48-L63) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 1 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 2 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 4 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 3 | 0 | 4 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 1 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-006`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1050-L1061) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-008`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/environment/index.js#L1-L7) | 0 | 0 | 0 | 1 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 2 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 2 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 2 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 1 | 4 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.0 (rules cover 7.x), `@sveltejs/kit` 2.70.4 (rules cover 3.x), `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `drizzle-orm` 1.0.0-rc.5 (rules cover 0.x), `fastify` 4.29.1 (rules cover 5.x), `jsonwebtoken` 8.5.1 (rules cover 9.x), `passport` 0.4.1 (rules cover 0.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `vite` 5.4.21, 7.3.2 (rules cover 8.x).
- **No matching code.** The rules for `@mikro-orm/core`, `rxjs`, `svelte` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 6 bundled or binary files were left out.
- **No rule pack.** 72 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular-devkit/build-angular`, `@angular/animations`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/language-service`, `@angular/localize`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/router`, `@casl/ability`, `@casl/angular`, `@casl/mongoose`, `@casl/prisma`, `@casl/react`, `@casl/svelte`, `@casl/vue`, `@emotion/react`, `@emotion/styled`, `@feathersjs/errors`, `@feathersjs/express`, `@feathersjs/feathers`, `@mikro-orm/sqlite`, `@mui/icons-material`, `@mui/material`, `@playwright/test`, `@sveltejs/adapter-static`, `@sveltejs/vite-plugin-svelte`, `@types/better-sqlite3`, `@types/cors`, `@types/express`, `@types/http-errors`, `@types/jasminewd2`, `@types/jest`, `@types/jsonwebtoken`, `@types/node`, `@types/passport`, `@types/passport-jwt`, `@types/react`, `@types/react-dom`, `@ucast/mongo2js`, `@ucast/sql`, `@vitejs/plugin-vue`, `bdd-lazy-var`, `better-sqlite3`, `chai`, `http-errors`, `jotenv`, `json-schema-to-ts`, `knex`, `ky`, `mobx`, `mobx-react`, `mocha`, `objection`, `passport-jwt`, `prisma`, `react-router-dom`, `reflect-metadata`, `sqlite3`, `svelte-check`, `ts-node`, `tslib`, `tsx`, `typescript`, `vue-router`, `vue-tsc`, `vuex`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/stalniy/casl-examples.git
cd casl-examples
git checkout 8f3a5a036fe066b1c40266dde3f41c55a34f519d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
