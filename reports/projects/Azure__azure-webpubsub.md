# Azure/azure-webpubsub

The scan reported no problems. 44 of the 145 checks stayed open.

| | |
|---|---|
| Project | [Azure/azure-webpubsub](https://github.com/Azure/azure-webpubsub) |
| Commit | [`b4a8c27`](https://github.com/Azure/azure-webpubsub/tree/b4a8c272ab285b859d0a796d9afb946d484df938) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 527 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 145 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 29 | The code follows the rule |
| Open | 44 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 72 | The rule does not concern this place or the installed version |
| **Total** | **145** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Azure__azure-webpubsub.csv](Azure__azure-webpubsub.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 24 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 20 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **44** | |

<details>
<summary>All 44 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-001` | [sdk/server-proxies/src/HttpServerProxy.ts:59](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/server-proxies/src/HttpServerProxy.ts#L59) | A condition decides whether jsonwebtoken#default.sign runs |
| 2 | `JWT-001` | [sdk/server-proxies/src/HttpServerProxy.ts:71](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/server-proxies/src/HttpServerProxy.ts#L71) | A condition decides whether jsonwebtoken#default.sign runs |
| 3 | `JWT-001` | [sdk/webpubsub-socketio-extension/src/common/rest-service-client.ts:101](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/webpubsub-socketio-extension/src/common/rest-service-client.ts#L101) | A condition decides whether jsonwebtoken#default.sign runs |
| 4 | `JWT-002` | [sdk/server-proxies/src/HttpServerProxy.ts:59](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/server-proxies/src/HttpServerProxy.ts#L59) | A condition decides whether jsonwebtoken#default.sign runs |
| 5 | `JWT-002` | [sdk/server-proxies/src/HttpServerProxy.ts:71](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/server-proxies/src/HttpServerProxy.ts#L71) | A condition decides whether jsonwebtoken#default.sign runs |
| 6 | `JWT-002` | [sdk/server-proxies/src/tunnels/WebPubSubTunnelClient.ts:169](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/server-proxies/src/tunnels/WebPubSubTunnelClient.ts#L169) | Unresolved argument of jsonwebtoken#default.sign |
| 7 | `JWT-002` | [sdk/webpubsub-socketio-extension/src/common/rest-service-client.ts:101](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/webpubsub-socketio-extension/src/common/rest-service-client.ts#L101) | A condition decides whether jsonwebtoken#default.sign runs |
| 8 | `JWT-006` | [sdk/server-proxies/src/HttpServerProxy.ts:59](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/server-proxies/src/HttpServerProxy.ts#L59) | A condition decides whether jsonwebtoken#default.sign runs |
| 9 | `JWT-006` | [sdk/server-proxies/src/HttpServerProxy.ts:71](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/server-proxies/src/HttpServerProxy.ts#L71) | A condition decides whether jsonwebtoken#default.sign runs |
| 10 | `JWT-006` | [sdk/webpubsub-socketio-extension/src/common/rest-service-client.ts:101](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/webpubsub-socketio-extension/src/common/rest-service-client.ts#L101) | A condition decides whether jsonwebtoken#default.sign runs |
| 11 | `JWT-007` | [sdk/server-proxies/src/HttpServerProxy.ts:59](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/server-proxies/src/HttpServerProxy.ts#L59) | A condition decides whether jsonwebtoken#default.sign runs |
| 12 | `JWT-007` | [sdk/server-proxies/src/HttpServerProxy.ts:71](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/server-proxies/src/HttpServerProxy.ts#L71) | A condition decides whether jsonwebtoken#default.sign runs |
| 13 | `JWT-007` | [sdk/webpubsub-socketio-extension/src/common/rest-service-client.ts:101](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/webpubsub-socketio-extension/src/common/rest-service-client.ts#L101) | A condition decides whether jsonwebtoken#default.sign runs |
| 14 | `JWT-008` | [sdk/server-proxies/src/HttpServerProxy.ts:59](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/server-proxies/src/HttpServerProxy.ts#L59) | A condition decides whether jsonwebtoken#default.sign runs |
| 15 | `JWT-008` | [sdk/server-proxies/src/HttpServerProxy.ts:71](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/server-proxies/src/HttpServerProxy.ts#L71) | A condition decides whether jsonwebtoken#default.sign runs |
| 16 | `JWT-008` | [sdk/webpubsub-socketio-extension/src/common/rest-service-client.ts:101](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/webpubsub-socketio-extension/src/common/rest-service-client.ts#L101) | A condition decides whether jsonwebtoken#default.sign runs |
| 17 | `JWT-011` | [sdk/server-proxies/src/HttpServerProxy.ts:59](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/server-proxies/src/HttpServerProxy.ts#L59) | A condition decides whether jsonwebtoken#default.sign runs |
| 18 | `JWT-011` | [sdk/server-proxies/src/HttpServerProxy.ts:71](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/server-proxies/src/HttpServerProxy.ts#L71) | A condition decides whether jsonwebtoken#default.sign runs |
| 19 | `JWT-011` | [sdk/webpubsub-socketio-extension/src/common/rest-service-client.ts:101](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/webpubsub-socketio-extension/src/common/rest-service-client.ts#L101) | A condition decides whether jsonwebtoken#default.sign runs |
| 20 | `JWT-012` | [sdk/server-proxies/src/HttpServerProxy.ts:59](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/server-proxies/src/HttpServerProxy.ts#L59) | A condition decides whether jsonwebtoken#default.sign runs |
| 21 | `JWT-012` | [sdk/server-proxies/src/HttpServerProxy.ts:71](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/server-proxies/src/HttpServerProxy.ts#L71) | A condition decides whether jsonwebtoken#default.sign runs |
| 22 | `JWT-012` | [sdk/webpubsub-socketio-extension/src/common/rest-service-client.ts:101](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/webpubsub-socketio-extension/src/common/rest-service-client.ts#L101) | A condition decides whether jsonwebtoken#default.sign runs |
| 23 | `JWT-015` | [sdk/server-proxies/src/HttpServerProxy.ts:59](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/server-proxies/src/HttpServerProxy.ts#L59) | A condition decides whether jsonwebtoken#default.sign runs |
| 24 | `JWT-015` | [sdk/server-proxies/src/HttpServerProxy.ts:71](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/server-proxies/src/HttpServerProxy.ts#L71) | A condition decides whether jsonwebtoken#default.sign runs |
| 25 | `JWT-015` | [sdk/webpubsub-socketio-extension/src/common/rest-service-client.ts:101](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/webpubsub-socketio-extension/src/common/rest-service-client.ts#L101) | A condition decides whether jsonwebtoken#default.sign runs |
| 26 | `SOCKETIO-001` | [sdk/webpubsub-socketio-extension/test/SIO/support/util.ts:220](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/webpubsub-socketio-extension/test/SIO/support/util.ts#L220) | Unresolved argument of socket.io#Server |
| 27 | `SOCKETIO-004` | [sdk/webpubsub-socketio-extension/test/ack-lifecycle.ts:27](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/webpubsub-socketio-extension/test/ack-lifecycle.ts#L27) | Unresolved argument of socket.io#Server |
| 28 | `SOCKETIO-004` | [sdk/webpubsub-socketio-extension/test/ack-lifecycle.ts:57](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/webpubsub-socketio-extension/test/ack-lifecycle.ts#L57) | Unresolved argument of socket.io#Server |
| 29 | `SOCKETIO-005` | [sdk/webpubsub-socketio-extension/test/SIO/server-attachment.ts:139](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/webpubsub-socketio-extension/test/SIO/server-attachment.ts#L139) | Unresolved argument of socket.io#Server |
| 30 | `SOCKETIO-005` | [sdk/webpubsub-socketio-extension/test/SIO/server-attachment.ts:164](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/webpubsub-socketio-extension/test/SIO/server-attachment.ts#L164) | Unresolved argument of socket.io#Server |
| 31 | `SOCKETIO-005` | [sdk/webpubsub-socketio-extension/test/SIO/server-attachment.ts:196](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/webpubsub-socketio-extension/test/SIO/server-attachment.ts#L196) | Unresolved argument of socket.io#Server |
| 32 | `SOCKETIO-005` | [sdk/webpubsub-socketio-extension/test/shutdown.ts:72](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/webpubsub-socketio-extension/test/shutdown.ts#L72) | Unresolved argument of socket.io#Server |
| 33 | `SOCKETIO-008` | [sdk/webpubsub-socketio-extension/test/SIO/server-attachment.ts:139](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/webpubsub-socketio-extension/test/SIO/server-attachment.ts#L139) | Unresolved argument of socket.io#Server |
| 34 | `SOCKETIO-008` | [sdk/webpubsub-socketio-extension/test/SIO/server-attachment.ts:164](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/webpubsub-socketio-extension/test/SIO/server-attachment.ts#L164) | Unresolved argument of socket.io#Server |
| 35 | `SOCKETIO-008` | [sdk/webpubsub-socketio-extension/test/shutdown.ts:72](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/webpubsub-socketio-extension/test/shutdown.ts#L72) | Unresolved argument of socket.io#Server |
| 36 | `SOCKETIO-009` | [sdk/webpubsub-socketio-extension/src/SIO/index.ts:76](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/sdk/webpubsub-socketio-extension/src/SIO/index.ts#L76) | Unresolved argument of socket.io#Server |
| 37 | `VUE-005` | [samples/javascript/scoreboard/src/client/main.ts:7](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/samples/javascript/scoreboard/src/client/main.ts#L7) | Unresolved argument of vue#createApp |
| 38 | `VUE-005` | [tools/azure-socketio-admin-ui/src/main.js:9](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/tools/azure-socketio-admin-ui/src/main.js#L9) | Unresolved argument of vue#createApp |
| 39 | `VUE-007` | [samples/javascript/scoreboard/src/client/main.ts:7](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/samples/javascript/scoreboard/src/client/main.ts#L7) | Unresolved argument of vue#createApp |
| 40 | `VUE-007` | [samples/javascript/scoreboard/src/client/main.ts:7](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/samples/javascript/scoreboard/src/client/main.ts#L7) | Unresolved argument of vue#createApp |
| 41 | `VUE-007` | [tools/azure-socketio-admin-ui/src/main.js:24](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/tools/azure-socketio-admin-ui/src/main.js#L24) | Unresolved argument of vue#createApp |
| 42 | `VUE-007` | [tools/azure-socketio-admin-ui/src/main.js:25](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/tools/azure-socketio-admin-ui/src/main.js#L25) | Unresolved argument of vue#createApp |
| 43 | `VUE-007` | [tools/azure-socketio-admin-ui/src/main.js:26](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/tools/azure-socketio-admin-ui/src/main.js#L26) | Unresolved argument of vue#createApp |
| 44 | `VUE-007` | [tools/azure-socketio-admin-ui/src/main.js:27](https://github.com/Azure/azure-webpubsub/blob/b4a8c272ab285b859d0a796d9afb946d484df938/tools/azure-socketio-admin-ui/src/main.js#L27) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 6.3.4 | 0 | 0 | 0 | 61 |
| `jsonwebtoken` | 9.0.3 | 0 | 8 | 25 | 0 |
| `socket.io` | 4.8.3 | 0 | 6 | 11 | 0 |
| `express` | 4.22.2, 5.2.1 | 0 | 7 | 0 | 7 |
| `vue` | 3.5.25, 3.5.41 | 0 | 4 | 8 | 0 |
| `axios` | 1.19.0 | 0 | 4 | 0 | 2 |
| `react` | 18.3.1 | 0 | 0 | 0 | 2 |
| `date-fns` | 3.6.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.6 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.6 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **29** | **44** | **72** |

<details>
<summary>Results by rule (37 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 1 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 0 | 1 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 2 | 0 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 2 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 3 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 4 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 3 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 3 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 3 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 3 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 3 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 3 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 1 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 1 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 4 | 2 | 0 |
| [`SOCKETIO-005`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 4 | 0 |
| [`SOCKETIO-008`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/engine.io/lib/server.ts#L971-L981) | 0 | 1 | 3 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 0 | 0 | 13 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 0 | 0 | 28 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 0 | 0 | 13 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 0 | 0 | 6 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 2 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 2 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 2 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 6 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `date-fns` 3.6.0 (rules cover 4.x), `express` 4.22.2 (rules cover 5.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `supertest` 6.3.4 (rules cover 7.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 7.3.6 (rules cover 8.x).
- **No matching code.** The rules for `zod` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@testing-library/react`, `@testing-library/user-event`, `@vitejs/plugin-react`, `axios`, `cookie-parser`, `cors`, `express`, `graphql`, `jsonwebtoken`, `openai`, `passport`, `react`, `react-dom`, `socket.io`, `supertest`, `tailwindcss`, `vite`, `vitest`, so their rules did not run.
- **Compiled files.** 2 bundled or binary files were left out.
- **No rule pack.** 264 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ag-ui/core`, `@azure/abort-controller`, `@azure/arm-monitor`, `@azure/arm-resources`, `@azure/arm-webpubsub`, `@azure/core-auth`, `@azure/core-client`, `@azure/core-lro`, `@azure/core-paging`, `@azure/core-rest-pipeline`, `@azure/core-tracing`, `@azure/core-util`, `@azure/functions`, `@azure/identity`, `@azure/logger`, `@azure/ms-rest-azure-env`, `@azure/msal-node`, `@azure/storage-blob`, `@azure/web-pubsub`, `@azure/web-pubsub-client`, `@azure/web-pubsub-express`, `@docusaurus/core`, `@docusaurus/module-type-aliases`, `@docusaurus/plugin-content-docs`, `@docusaurus/plugin-content-pages`, `@docusaurus/preset-classic`, `@docusaurus/types`, `@docusaurus/utils`, `@eslint/js`, `@fluentui/react`, `@fluentui/react-components`, `@fluentui/react-nav-preview`, `@graphql-tools/schema`, `@maybecode/vue-next-animejs`, `@mdx-js/react`, `@microsoft/api-extractor`, `@microsoft/applicationinsights-common`, `@microsoft/eslint-config-azuretools`, `@microsoft/eslint-plugin-power-apps`, `@microsoft/signalr`, `@microsoft/vscode-azext-azureutils`, `@microsoft/vscode-azext-dev`, `@microsoft/vscode-azext-utils`, `@microsoft/vscode-azureresources-api`, `@modelcontextprotocol/sdk`, `@monaco-editor/react`, `@msgpack/msgpack`, `@octokit/rest`, `@popperjs/core`, `@tailwindcss/vite`, `@testing-library/dom`, `@testing-library/jest-dom`, `@tsconfig/docusaurus`, `@tsconfig/node12`, `@types/chai`, `@types/chai-as-promised`, `@types/compression`, `@types/cors`, `@types/debug`, `@types/deep-eql`, `@types/dompurify`, `@types/engine.io`, `@types/events`, `@types/expect.js`, `@types/express`, `@types/express-serve-static-core`, `@types/express-session`, `@types/fs-extra`, `@types/gulp`, `@types/jest`, `@types/jsonwebtoken`, `@types/markdown-it`, `@types/mocha`, `@types/node`, `@types/node-fetch`, `@types/powerapps-component-framework`, `@types/react`, `@types/react-dom`, `@types/react-highlight`, `@types/request`, `@types/semver`, `@types/simple-mock`, `@types/sqlite3`, `@types/uuid`, `@types/vscode`, `@types/webpack-env`, `@types/ws`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@typescript-eslint/typescript-estree`, `@typespec/compiler`, `@typespec/http`, `@typespec/openapi3`, `@typespec/rest`, `@vitejs/plugin-vue`, `@vscode/test-electron`, `@vscode/vsce`, `@vue/compiler-sfc`, `@vue/eslint-config-prettier`, `@vue/eslint-config-typescript`, `@vue/runtime-dom`, `ajv`, `ansi-regex`, `apollo-server-express`, `appdirsjs`, `assert`, `async-mutex`, `autoprefixer`, `azure-functions-core-tools`, `babel-plugin-react-compiler`, `base64url`, `body-parser`, `bootstrap`, `browser-cookies`, `buffer`, `chai`, `chai-as-promised`, `chalk`, `chart.js`, `chartjs-adapter-date-fns`, `clean-webpack-plugin`, `clsx`, `commander`, `compression`, `concurrently`, `copy-webpack-plugin`, `copyfiles`, `core-js`, `cpy`, `cpy-cli`, `craco`, `cross-env`, `css-loader`, `dayjs`, `debug`, `deep-eql`, `dompurify`, `dotenv`, `dotenv-cli`, `echarts`, `element-plus`, `engine.io`, `esbuild`, `esbuild-plugin-polyfill-node`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-markdown`, `eslint-plugin-no-only-tests`, `eslint-plugin-node`, `eslint-plugin-prettier`, `eslint-plugin-promise`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint-plugin-tsdoc`, `eslint-plugin-vue`, `events`, `expect.js`, `express-fileupload`, `express-rate-limit`, `express-session`, `fs-extra`, `glob`, `globals`, `graphql-subscriptions`, `gulp`, `html-webpack-plugin`, `http-shutdown`, `husky`, `immer`, `jest`, `jquery`, `js-guid`, `jsdom`, `lib0`, `lodash-es`, `markdown-it`, `marked`, `merge`, `mini-css-extract-plugin`, `mocha`, `mocha-junit-reporter`, `mocha-multi-reporters`, `moment`, `monaco-editor`, `node-fetch`, `nodemon`, `npm-build-zip`, `oidc-client`, `openapi-typescript`, `passport-github2`, `passport-local`, `pcf-scripts`, `pcf-start`, `postcss`, `postcss-loader`, `prettier`, `prettier-plugin-tailwindcss`, `prism-react-renderer`, `protobufjs`, `protobufjs-cli`, `react-bootstrap`, `react-code-blocks`, `react-highlight`, `react-markdown`, `react-responsive`, `react-router-dom`, `react-scripts`, `react-syntax-highlighter`, `reactstrap`, `request`, `rimraf`, `rollup`, `rollup-plugin-babel-minify`, `rollup-plugin-commonjs`, `rollup-plugin-node-resolve`, `sass`, `sass-loader`, `scheduler`, `semver`, `simple-mock`, `socket.io-client`, `socket.io-msgpack-parser`, `sqlite3`, `style-loader`, `subscriptions-transport-ws`, `swiper`, `ts-jest`, `ts-loader`, `ts-node`, `ts-node-dev`, `tsd`, `tslint`, `tslint-config-prettier`, `tsx`, `typescript`, `typescript-eslint`, `use-immer`, `uuid`, `vite-plugin-vue-devtools`, `vite-plugin-vuetify`, `vscode-extension-telemetry-wrapper`, `vscode-nls`, `vscode-uri`, `vue-axios`, `vue-chartjs`, `vue-echarts`, `vue-eslint-parser`, `vue-i18n`, `vue-loader`, `vue-router`, `vuetify`, `vuex`, `web-vitals`, `webpack`, `webpack-cli`, `webpack-dev-server`, `webpack-merge`, `ws`, `y-monaco`, `y-protocols`, `yjs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Azure/azure-webpubsub.git
cd azure-webpubsub
git checkout b4a8c272ab285b859d0a796d9afb946d484df938
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
