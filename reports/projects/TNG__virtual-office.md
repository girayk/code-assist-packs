# TNG/virtual-office

The scan reported no problems. 19 of the 176 checks stayed open.

| | |
|---|---|
| Project | [TNG/virtual-office](https://github.com/TNG/virtual-office) |
| Commit | [`32f3d7c`](https://github.com/TNG/virtual-office/tree/32f3d7ceb5cab42250cb027df3c72154013ef010) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 104 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 176 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 82 | The code follows the rule |
| Open | 19 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 75 | The rule does not concern this place or the installed version |
| **Total** | **176** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [TNG__virtual-office.csv](TNG__virtual-office.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 13 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **19** | |

<details>
<summary>All 19 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-007` | [server/services/EventService.ts:30](https://github.com/TNG/virtual-office/blob/32f3d7ceb5cab42250cb027df3c72154013ef010/server/services/EventService.ts#L30) | A condition decides whether axios#default.post runs |
| 2 | `AXIOS-007` | [server/services/ZoomWebhookService.ts:49](https://github.com/TNG/virtual-office/blob/32f3d7ceb5cab42250cb027df3c72154013ef010/server/services/ZoomWebhookService.ts#L49) | A condition decides whether axios#default.post runs |
| 3 | `AXIOS-010` | [server/services/EventService.ts:30](https://github.com/TNG/virtual-office/blob/32f3d7ceb5cab42250cb027df3c72154013ef010/server/services/EventService.ts#L30) | A condition decides whether axios#default.post runs |
| 4 | `AXIOS-010` | [server/services/ZoomWebhookService.ts:49](https://github.com/TNG/virtual-office/blob/32f3d7ceb5cab42250cb027df3c72154013ef010/server/services/ZoomWebhookService.ts#L49) | A condition decides whether axios#default.post runs |
| 5 | `AXIOS-013` | [server/services/EventService.ts:30](https://github.com/TNG/virtual-office/blob/32f3d7ceb5cab42250cb027df3c72154013ef010/server/services/EventService.ts#L30) | A condition decides whether axios#default.post runs |
| 6 | `AXIOS-013` | [server/services/ZoomWebhookService.ts:49](https://github.com/TNG/virtual-office/blob/32f3d7ceb5cab42250cb027df3c72154013ef010/server/services/ZoomWebhookService.ts#L49) | A condition decides whether axios#default.post runs |
| 7 | `PASSPORT-002` | [server/express/middleware/ensureLoggedIn.ts:37](https://github.com/TNG/virtual-office/blob/32f3d7ceb5cab42250cb027df3c72154013ef010/server/express/middleware/ensureLoggedIn.ts#L37) | A condition decides whether passport#default.authenticate runs |
| 8 | `PASSPORT-003` | [server/express/routes/AuthRoute.ts:44](https://github.com/TNG/virtual-office/blob/32f3d7ceb5cab42250cb027df3c72154013ef010/server/express/routes/AuthRoute.ts#L44) | A condition decides whether passport#default.use runs |
| 9 | `PASSPORT-003` | [server/express/routes/AuthRoute.ts:60](https://github.com/TNG/virtual-office/blob/32f3d7ceb5cab42250cb027df3c72154013ef010/server/express/routes/AuthRoute.ts#L60) | A condition decides whether passport#default.use runs |
| 10 | `PASSPORT-004` | [server/express/middleware/ensureLoggedIn.ts:37](https://github.com/TNG/virtual-office/blob/32f3d7ceb5cab42250cb027df3c72154013ef010/server/express/middleware/ensureLoggedIn.ts#L37) | A condition decides whether passport#default.authenticate runs |
| 11 | `PASSPORT-004` | [server/express/routes/AuthRoute.ts:77](https://github.com/TNG/virtual-office/blob/32f3d7ceb5cab42250cb027df3c72154013ef010/server/express/routes/AuthRoute.ts#L77) | Cannot verify passport#default.authenticate session, keepSessionInfo, failWithError, authInfo |
| 12 | `PASSPORT-005` | [server/express/middleware/ensureLoggedIn.ts:37](https://github.com/TNG/virtual-office/blob/32f3d7ceb5cab42250cb027df3c72154013ef010/server/express/middleware/ensureLoggedIn.ts#L37) | A condition decides whether passport#default.authenticate runs |
| 13 | `PASSPORT-005` | [server/express/routes/AuthRoute.ts:77](https://github.com/TNG/virtual-office/blob/32f3d7ceb5cab42250cb027df3c72154013ef010/server/express/routes/AuthRoute.ts#L77) | Cannot verify passport#default.authenticate successRedirect, failureRedirect |
| 14 | `SOCKETIO-001` | [server/express/WebSocketController.ts:28](https://github.com/TNG/virtual-office/blob/32f3d7ceb5cab42250cb027df3c72154013ef010/server/express/WebSocketController.ts#L28) | Unresolved argument of socket.io#Server |
| 15 | `SOCKETIO-001` | [server/express/WebSocketController.ts:31](https://github.com/TNG/virtual-office/blob/32f3d7ceb5cab42250cb027df3c72154013ef010/server/express/WebSocketController.ts#L31) | Unresolved argument of socket.io#Server |
| 16 | `SOCKETIO-001` | [server/express/WebSocketController.ts:34](https://github.com/TNG/virtual-office/blob/32f3d7ceb5cab42250cb027df3c72154013ef010/server/express/WebSocketController.ts#L34) | Unresolved argument of socket.io#Server |
| 17 | `SOCKETIO-001` | [server/express/WebSocketController.ts:51](https://github.com/TNG/virtual-office/blob/32f3d7ceb5cab42250cb027df3c72154013ef010/server/express/WebSocketController.ts#L51) | A condition decides whether socket.io#Server runs |
| 18 | `SOCKETIO-001` | [server/express/WebSocketController.ts:61](https://github.com/TNG/virtual-office/blob/32f3d7ceb5cab42250cb027df3c72154013ef010/server/express/WebSocketController.ts#L61) | A condition decides whether socket.io#Server runs |
| 19 | `SOCKETIO-004` | [server/express/WebSocketController.ts:39](https://github.com/TNG/virtual-office/blob/32f3d7ceb5cab42250cb027df3c72154013ef010/server/express/WebSocketController.ts#L39) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 45 | 0 | 0 |
| `express` | 4.22.3 | 0 | 0 | 0 | 35 |
| `axios` | 1.20.0 | 0 | 12 | 6 | 10 |
| `pino` | 9.14.0 | 0 | 0 | 0 | 14 |
| `passport` | 0.7.0 | 0 | 6 | 7 | 0 |
| `react` | 18.3.1 | 0 | 0 | 0 | 11 |
| `@testing-library/react` | 16.3.3 | 0 | 9 | 0 | 0 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 5 | 0 | 2 |
| `socket.io` | 4.8.3 | 0 | 1 | 6 | 0 |
| `cors` | 2.8.6 | 0 | 1 | 0 | 2 |
| `@testing-library/user-event` | 14.6.15 | 0 | 1 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 1 |
| `vite` | 8.2.6 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **82** | **19** | **75** |

<details>
<summary>Results by rule (58 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 7 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 4 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 2 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 4 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 2 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 4 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 2 | 1 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 2 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 10 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 2 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 16 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PASSPORT-002`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L180-L183) | 0 | 2 | 1 | 0 |
| [`PASSPORT-003`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L66) | 0 | 0 | 2 | 0 |
| [`PASSPORT-004`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L32-L35) | 0 | 1 | 2 | 0 |
| [`PASSPORT-005`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L147-L149) | 0 | 1 | 2 | 0 |
| [`PASSPORT-006`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/initialize.js#L48-L63) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 0 | 2 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 2 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 2 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 2 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 2 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 0 | 2 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 0 | 2 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 5 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 5 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 5 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 11 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 19 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 11 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 3 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 2 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 2 | 0 | 0 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 2 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.22.3 (rules cover 5.x), `pino` 9.14.0 (rules cover 10.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 56 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@material-ui/core`, `@material-ui/icons`, `@material-ui/lab`, `@material-ui/styles`, `@sinonjs/fake-timers`, `@slack/types`, `@slack/web-api`, `@swc-node/register`, `@testing-library/cypress`, `@testing-library/jest-dom`, `@types/body-parser`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/jest`, `@types/lodash`, `@types/luxon`, `@types/node`, `@types/passport`, `@types/passport-http`, `@types/react`, `@types/react-dom`, `@types/sinonjs__fake-timers`, `@types/socket.io`, `@types/supertest`, `body-parser`, `chai`, `cypress`, `dotenv`, `express-async-handler`, `express-basic-auth`, `husky`, `jest`, `jest-environment-jsdom`, `jest-junit`, `jest-util`, `lodash`, `luxon`, `nodemon`, `passport-http`, `passport-oauth2`, `passport-slack-oauth2`, `pino-pretty`, `prettier`, `react-router-dom`, `reflect-metadata`, `socket.io-client`, `swagger-ui-express`, `ts-essentials`, `ts-jest`, `ts-mockito`, `tsx`, `typedi`, `typescript`, `use-deep-compare-effect`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/TNG/virtual-office.git
cd virtual-office
git checkout 32f3d7ceb5cab42250cb027df3c72154013ef010
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
