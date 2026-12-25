# app381/al-jwharah

The scan reported no problems. 35 of the 252 checks stayed open.

| | |
|---|---|
| Project | [app381/al-jwharah](https://github.com/app381/al-jwharah) |
| Commit | [`3e1d925`](https://github.com/app381/al-jwharah/tree/3e1d9259cd70e25b9e5f30113a54458d80148e95) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 36 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 252 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 78 | The code follows the rule |
| Open | 35 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 139 | The rule does not concern this place or the installed version |
| **Total** | **252** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [app381__al-jwharah.csv](app381__al-jwharah.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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
| 1 | `JWT-002` | [server.ts:147](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L147) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-002` | [server.ts:181](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L181) | Unresolved argument of jsonwebtoken#default.sign |
| 3 | `JWT-003` | [server.ts:121](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L121) | Unresolved argument of jsonwebtoken#default.verify |
| 4 | `JWT-003` | [server.ts:359](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L359) | A condition decides whether jsonwebtoken#default.verify runs |
| 5 | `JWT-003` | [server.ts:486](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L486) | A condition decides whether jsonwebtoken#default.verify runs |
| 6 | `JWT-003` | [server.ts:618](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L618) | A condition decides whether jsonwebtoken#default.verify runs |
| 7 | `JWT-004` | [server.ts:121](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L121) | Unresolved argument of jsonwebtoken#default.verify |
| 8 | `JWT-004` | [server.ts:359](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L359) | A condition decides whether jsonwebtoken#default.verify runs |
| 9 | `JWT-004` | [server.ts:486](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L486) | A condition decides whether jsonwebtoken#default.verify runs |
| 10 | `JWT-004` | [server.ts:618](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L618) | A condition decides whether jsonwebtoken#default.verify runs |
| 11 | `JWT-009` | [server.ts:121](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L121) | Cannot verify jsonwebtoken#default.verify algorithms |
| 12 | `JWT-009` | [server.ts:359](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L359) | A condition decides whether jsonwebtoken#default.verify runs |
| 13 | `JWT-009` | [server.ts:486](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L486) | A condition decides whether jsonwebtoken#default.verify runs |
| 14 | `JWT-009` | [server.ts:618](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L618) | A condition decides whether jsonwebtoken#default.verify runs |
| 15 | `JWT-010` | [server.ts:121](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L121) | Cannot verify jsonwebtoken#default.verify nonce |
| 16 | `JWT-010` | [server.ts:359](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L359) | A condition decides whether jsonwebtoken#default.verify runs |
| 17 | `JWT-010` | [server.ts:486](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L486) | A condition decides whether jsonwebtoken#default.verify runs |
| 18 | `JWT-010` | [server.ts:618](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L618) | A condition decides whether jsonwebtoken#default.verify runs |
| 19 | `JWT-013` | [server.ts:121](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L121) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 20 | `JWT-013` | [server.ts:359](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L359) | A condition decides whether jsonwebtoken#default.verify runs |
| 21 | `JWT-013` | [server.ts:486](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L486) | A condition decides whether jsonwebtoken#default.verify runs |
| 22 | `JWT-013` | [server.ts:618](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L618) | A condition decides whether jsonwebtoken#default.verify runs |
| 23 | `JWT-014` | [server.ts:121](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L121) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 24 | `JWT-014` | [server.ts:359](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L359) | A condition decides whether jsonwebtoken#default.verify runs |
| 25 | `JWT-014` | [server.ts:486](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L486) | A condition decides whether jsonwebtoken#default.verify runs |
| 26 | `JWT-014` | [server.ts:618](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L618) | A condition decides whether jsonwebtoken#default.verify runs |
| 27 | `JWT-016` | [server.ts:121](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L121) | Cannot verify jsonwebtoken#default.verify algorithms |
| 28 | `JWT-016` | [server.ts:359](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L359) | A condition decides whether jsonwebtoken#default.verify runs |
| 29 | `JWT-016` | [server.ts:486](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L486) | A condition decides whether jsonwebtoken#default.verify runs |
| 30 | `JWT-016` | [server.ts:618](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L618) | A condition decides whether jsonwebtoken#default.verify runs |
| 31 | `JWT-017` | [server.ts:121](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L121) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |
| 32 | `JWT-017` | [server.ts:359](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L359) | A condition decides whether jsonwebtoken#default.verify runs |
| 33 | `JWT-017` | [server.ts:486](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L486) | A condition decides whether jsonwebtoken#default.verify runs |
| 34 | `JWT-017` | [server.ts:618](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L618) | A condition decides whether jsonwebtoken#default.verify runs |
| 35 | `RESEND-004` | [server.ts:18](https://github.com/app381/al-jwharah/blob/3e1d9259cd70e25b9e5f30113a54458d80148e95/server.ts#L18) | A condition decides whether resend#Resend runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 4.22.1 | 0 | 0 | 0 | 103 |
| `jsonwebtoken` | 9.0.3 | 0 | 14 | 34 | 0 |
| `react` | 19.2.5 | 0 | 39 | 0 | 0 |
| `@prisma/client` | 5.22.0 | 0 | 0 | 0 | 21 |
| `zod` | 4.3.6 | 0 | 20 | 0 | 0 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 6 |
| `stripe` | 22.1.0 | 0 | 0 | 0 | 5 |
| `zustand` | 5.0.12 | 0 | 4 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 0 | 0 | 2 |
| `vite` | 6.4.2 | 0 | 0 | 0 | 2 |
| `react-dom` | 19.2.5 | 0 | 1 | 0 | 0 |
| `resend` | 6.12.2 | 0 | 0 | 1 | 0 |
| `@sentry/node` | 10.50.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **78** | **35** | **139** |

<details>
<summary>Results by rule (57 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 6 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 60 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 32 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 4 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 4 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 4 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 4 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 4 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 4 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 4 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 4 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 3 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 3 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 3 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 3 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 3 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 3 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 3 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 18 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 19 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 0 | 1 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 6 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 13 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 5.22.0 (rules cover 7.x), `@sentry/node` 10.50.0 (rules cover 11.x), `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `express` 4.22.1 (rules cover 5.x), `stripe` 22.1.0 (rules cover 23.x), `vite` 6.4.2 (rules cover 8.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/vite-plugin`, `@google/genai`, `@sentry/profiling-node`, `@sentry/react`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@types/bcryptjs`, `@types/cors`, `@types/express`, `@types/jsonwebtoken`, `@types/node`, `@webcontainer/api`, `autoprefixer`, `bcryptjs`, `clsx`, `dotenv`, `express-rate-limit`, `jszip`, `lucide-react`, `motion`, `posthog-js`, `prisma`, `react-helmet-async`, `react-hot-toast`, `react-markdown`, `react-router-dom`, `sonner`, `tailwind-merge`, `tsx`, `typescript`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/app381/al-jwharah.git
cd al-jwharah
git checkout 3e1d9259cd70e25b9e5f30113a54458d80148e95
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
