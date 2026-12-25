# ArtiGaund/studysprout-realtime-server

The scan reported no problems. 16 of the 124 checks stayed open.

| | |
|---|---|
| Project | [ArtiGaund/studysprout-realtime-server](https://github.com/ArtiGaund/studysprout-realtime-server) |
| Commit | [`f0dcd7e`](https://github.com/ArtiGaund/studysprout-realtime-server/tree/f0dcd7ed9ceedd09fa70d2a06e290a6b91fed2fe) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 4 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 124 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 87 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 21 | The rule does not concern this place or the installed version |
| **Total** | **124** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ArtiGaund__studysprout-realtime-server.csv](ArtiGaund__studysprout-realtime-server.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 14 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **16** | |

<details>
<summary>All 16 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [server.ts:34](https://github.com/ArtiGaund/studysprout-realtime-server/blob/f0dcd7ed9ceedd09fa70d2a06e290a6b91fed2fe/server.ts#L34) | Cannot verify cors#default origin |
| 2 | `EXPRESS-007` | [server.ts:1075](https://github.com/ArtiGaund/studysprout-realtime-server/blob/f0dcd7ed9ceedd09fa70d2a06e290a6b91fed2fe/server.ts#L1075) | A condition decides whether express#default runs |
| 3 | `EXPRESS-007` | [server.ts:1094](https://github.com/ArtiGaund/studysprout-realtime-server/blob/f0dcd7ed9ceedd09fa70d2a06e290a6b91fed2fe/server.ts#L1094) | A condition decides whether express#default runs |
| 4 | `EXPRESS-007` | [server.ts:1107](https://github.com/ArtiGaund/studysprout-realtime-server/blob/f0dcd7ed9ceedd09fa70d2a06e290a6b91fed2fe/server.ts#L1107) | A condition decides whether express#default runs |
| 5 | `SOCKETIO-001` | [server.ts:336](https://github.com/ArtiGaund/studysprout-realtime-server/blob/f0dcd7ed9ceedd09fa70d2a06e290a6b91fed2fe/server.ts#L336) | A condition decides whether socket.io#Server runs |
| 6 | `SOCKETIO-001` | [server.ts:599](https://github.com/ArtiGaund/studysprout-realtime-server/blob/f0dcd7ed9ceedd09fa70d2a06e290a6b91fed2fe/server.ts#L599) | A condition decides whether socket.io#Server runs |
| 7 | `SOCKETIO-001` | [server.ts:634](https://github.com/ArtiGaund/studysprout-realtime-server/blob/f0dcd7ed9ceedd09fa70d2a06e290a6b91fed2fe/server.ts#L634) | A condition decides whether socket.io#Server runs |
| 8 | `SOCKETIO-001` | [server.ts:668](https://github.com/ArtiGaund/studysprout-realtime-server/blob/f0dcd7ed9ceedd09fa70d2a06e290a6b91fed2fe/server.ts#L668) | A condition decides whether socket.io#Server runs |
| 9 | `SOCKETIO-001` | [server.ts:792](https://github.com/ArtiGaund/studysprout-realtime-server/blob/f0dcd7ed9ceedd09fa70d2a06e290a6b91fed2fe/server.ts#L792) | A condition decides whether socket.io#Server runs |
| 10 | `SOCKETIO-001` | [server.ts:1167](https://github.com/ArtiGaund/studysprout-realtime-server/blob/f0dcd7ed9ceedd09fa70d2a06e290a6b91fed2fe/server.ts#L1167) | A condition decides whether socket.io#Server runs |
| 11 | `SOCKETIO-002` | [server.ts:193](https://github.com/ArtiGaund/studysprout-realtime-server/blob/f0dcd7ed9ceedd09fa70d2a06e290a6b91fed2fe/server.ts#L193) | A condition decides whether socket.io#Server runs |
| 12 | `SOCKETIO-002` | [server.ts:258](https://github.com/ArtiGaund/studysprout-realtime-server/blob/f0dcd7ed9ceedd09fa70d2a06e290a6b91fed2fe/server.ts#L258) | A condition decides whether socket.io#Server runs |
| 13 | `SOCKETIO-002` | [server.ts:267](https://github.com/ArtiGaund/studysprout-realtime-server/blob/f0dcd7ed9ceedd09fa70d2a06e290a6b91fed2fe/server.ts#L267) | A condition decides whether socket.io#Server runs |
| 14 | `SOCKETIO-002` | [server.ts:276](https://github.com/ArtiGaund/studysprout-realtime-server/blob/f0dcd7ed9ceedd09fa70d2a06e290a6b91fed2fe/server.ts#L276) | A condition decides whether socket.io#Server runs |
| 15 | `SOCKETIO-002` | [server.ts:690](https://github.com/ArtiGaund/studysprout-realtime-server/blob/f0dcd7ed9ceedd09fa70d2a06e290a6b91fed2fe/server.ts#L690) | A condition decides whether socket.io#Server runs |
| 16 | `SOCKETIO-004` | [server.ts:93](https://github.com/ArtiGaund/studysprout-realtime-server/blob/f0dcd7ed9ceedd09fa70d2a06e290a6b91fed2fe/server.ts#L93) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 51 | 3 | 1 |
| `socket.io` | 4.8.3 | 0 | 34 | 12 | 0 |
| `bullmq` | 5.80.2 | 0 | 0 | 0 | 14 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 6 |
| `cors` | 2.8.6 | 0 | 1 | 1 | 0 |
| `next-auth` | 4.24.14 | 0 | 1 | 0 | 0 |
| `axios` | 1.18.1 | 0 | 0 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 0 | 0 | 0 |
| `mongoose` | 9.7.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **87** | **16** | **21** |

<details>
<summary>Results by rule (26 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 1 |
| [`BULLMQ-004`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 1 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 0 | 2 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 2 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 0 | 2 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 0 | 2 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 2 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 2 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 4 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 23 | 3 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 1 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 21 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-008`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L16-L39) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 25 | 6 | 0 |
| [`SOCKETIO-002`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket.ts#L235-L245) | 0 | 8 | 5 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `bullmq` 5.80.2 (rules cover 6.x), `ioredis` 5.11.1 (rules cover 6.x).
- **No matching code.** The rules for `axios`, `jsonwebtoken`, `mongoose` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 9 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/cors`, `@types/express`, `@types/jsonwebtoken`, `@types/node`, `dotenv`, `nodemon`, `ts-node`, `typescript`, `yjs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ArtiGaund/studysprout-realtime-server.git
cd studysprout-realtime-server
git checkout f0dcd7ed9ceedd09fa70d2a06e290a6b91fed2fe
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
