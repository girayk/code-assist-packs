# DigitalGuards/myqrlwallet-backend

The scan reported no problems. 10 of the 46 checks stayed open.

| | |
|---|---|
| Project | [DigitalGuards/myqrlwallet-backend](https://github.com/DigitalGuards/myqrlwallet-backend), "Backend service for QRL Web Wallet" |
| Commit | [`c65f5fe`](https://github.com/DigitalGuards/myqrlwallet-backend/tree/c65f5fec11cb84adbb9fb4661b9da3e4e0726ded) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 53 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 46 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 28 | The code follows the rule |
| Open | 10 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 8 | The rule does not concern this place or the installed version |
| **Total** | **46** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DigitalGuards__myqrlwallet-backend.csv](DigitalGuards__myqrlwallet-backend.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **10** | |

<details>
<summary>All 10 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [src/app.ts:17](https://github.com/DigitalGuards/myqrlwallet-backend/blob/c65f5fec11cb84adbb9fb4661b9da3e4e0726ded/src/app.ts#L17) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-007` | [src/routes/health.routes.ts:39](https://github.com/DigitalGuards/myqrlwallet-backend/blob/c65f5fec11cb84adbb9fb4661b9da3e4e0726ded/src/routes/health.routes.ts#L39) | Unresolved argument of express#Router |
| 3 | `EXPRESS-013` | [src/server.ts:67](https://github.com/DigitalGuards/myqrlwallet-backend/blob/c65f5fec11cb84adbb9fb4661b9da3e4e0726ded/src/server.ts#L67) | Unresolved argument of express#default |
| 4 | `EXPRESS-022` | [src/app.ts:22](https://github.com/DigitalGuards/myqrlwallet-backend/blob/c65f5fec11cb84adbb9fb4661b9da3e4e0726ded/src/app.ts#L22) | Unresolved argument of express#default |
| 5 | `EXPRESS-022` | [src/routes/app.routes.ts:32](https://github.com/DigitalGuards/myqrlwallet-backend/blob/c65f5fec11cb84adbb9fb4661b9da3e4e0726ded/src/routes/app.routes.ts#L32) | Unresolved argument of express#default.Router |
| 6 | `PINO-007` | [src/utils/logger.ts:8](https://github.com/DigitalGuards/myqrlwallet-backend/blob/c65f5fec11cb84adbb9fb4661b9da3e4e0726ded/src/utils/logger.ts#L8) | Cannot verify pino#pino transport.targets |
| 7 | `SOCKETIO-002` | [src/relay/relayServer.ts:500](https://github.com/DigitalGuards/myqrlwallet-backend/blob/c65f5fec11cb84adbb9fb4661b9da3e4e0726ded/src/relay/relayServer.ts#L500) | A condition decides whether socket.io#Server runs |
| 8 | `SOCKETIO-002` | [src/relay/relayServer.ts:723](https://github.com/DigitalGuards/myqrlwallet-backend/blob/c65f5fec11cb84adbb9fb4661b9da3e4e0726ded/src/relay/relayServer.ts#L723) | A condition decides whether socket.io#Server runs |
| 9 | `SOCKETIO-002` | [src/relay/relayServer.ts:819](https://github.com/DigitalGuards/myqrlwallet-backend/blob/c65f5fec11cb84adbb9fb4661b9da3e4e0726ded/src/relay/relayServer.ts#L819) | A condition decides whether socket.io#Server runs |
| 10 | `SOCKETIO-004` | [src/relay/relayServer.ts:119](https://github.com/DigitalGuards/myqrlwallet-backend/blob/c65f5fec11cb84adbb9fb4661b9da3e4e0726ded/src/relay/relayServer.ts#L119) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.3.0 | 0 | 16 | 5 | 3 |
| `pino` | 10.4.0 | 0 | 6 | 1 | 3 |
| `socket.io` | 4.8.4 | 0 | 2 | 4 | 0 |
| `axios` | 1.21.1 | 0 | 3 | 0 | 1 |
| `cors` | 2.8.6 | 0 | 1 | 0 | 1 |
| `supertest` | 7.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **28** | **10** | **8** |

<details>
<summary>Results by rule (23 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 4 | 1 | 1 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 2 | 1 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 8 | 2 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 1 | 0 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 3 | 0 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-002`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket.ts#L235-L245) | 0 | 2 | 3 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `supertest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/cors`, `@types/express`, `@types/node`, `@types/proxy-addr`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `chai`, `chai-http`, `dotenv`, `eslint`, `eslint-config-prettier`, `express-rate-limit`, `mocha`, `node-cache`, `pino-pretty`, `prettier`, `prom-client`, `proxy-addr`, `sinon`, `socket.io-client`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DigitalGuards/myqrlwallet-backend.git
cd myqrlwallet-backend
git checkout c65f5fec11cb84adbb9fb4661b9da3e4e0726ded
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
