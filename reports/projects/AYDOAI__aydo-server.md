# AYDOAI/aydo-server

The scan reported no problems. 15 of the 29 checks stayed open.

| | |
|---|---|
| Project | [AYDOAI/aydo-server](https://github.com/AYDOAI/aydo-server) |
| Commit | [`105af6b`](https://github.com/AYDOAI/aydo-server/tree/105af6bcb4473289e85a2d7d8c002f1c22e6cf00) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 67 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 29 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 7 | The code follows the rule |
| Open | 15 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **29** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AYDOAI__aydo-server.csv](AYDOAI__aydo-server.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 14 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **15** | |

<details>
<summary>All 15 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [src/mixins/config.ts:79](https://github.com/AYDOAI/aydo-server/blob/105af6bcb4473289e85a2d7d8c002f1c22e6cf00/src/mixins/config.ts#L79) | Unresolved argument of jsonwebtoken#sign |
| 2 | `JWT-003` | [src/routes/routes.ts:62](https://github.com/AYDOAI/aydo-server/blob/105af6bcb4473289e85a2d7d8c002f1c22e6cf00/src/routes/routes.ts#L62) | A condition decides whether jsonwebtoken#verify runs |
| 3 | `JWT-004` | [src/routes/routes.ts:62](https://github.com/AYDOAI/aydo-server/blob/105af6bcb4473289e85a2d7d8c002f1c22e6cf00/src/routes/routes.ts#L62) | A condition decides whether jsonwebtoken#verify runs |
| 4 | `JWT-009` | [src/routes/routes.ts:62](https://github.com/AYDOAI/aydo-server/blob/105af6bcb4473289e85a2d7d8c002f1c22e6cf00/src/routes/routes.ts#L62) | A condition decides whether jsonwebtoken#verify runs |
| 5 | `JWT-010` | [src/routes/routes.ts:62](https://github.com/AYDOAI/aydo-server/blob/105af6bcb4473289e85a2d7d8c002f1c22e6cf00/src/routes/routes.ts#L62) | A condition decides whether jsonwebtoken#verify runs |
| 6 | `JWT-013` | [src/routes/routes.ts:62](https://github.com/AYDOAI/aydo-server/blob/105af6bcb4473289e85a2d7d8c002f1c22e6cf00/src/routes/routes.ts#L62) | A condition decides whether jsonwebtoken#verify runs |
| 7 | `JWT-014` | [src/routes/routes.ts:62](https://github.com/AYDOAI/aydo-server/blob/105af6bcb4473289e85a2d7d8c002f1c22e6cf00/src/routes/routes.ts#L62) | A condition decides whether jsonwebtoken#verify runs |
| 8 | `JWT-016` | [src/routes/routes.ts:62](https://github.com/AYDOAI/aydo-server/blob/105af6bcb4473289e85a2d7d8c002f1c22e6cf00/src/routes/routes.ts#L62) | A condition decides whether jsonwebtoken#verify runs |
| 9 | `JWT-017` | [src/routes/routes.ts:62](https://github.com/AYDOAI/aydo-server/blob/105af6bcb4473289e85a2d7d8c002f1c22e6cf00/src/routes/routes.ts#L62) | A condition decides whether jsonwebtoken#verify runs |
| 10 | `SEQUELIZE-005` | [lib/sequelize.ts:5](https://github.com/AYDOAI/aydo-server/blob/105af6bcb4473289e85a2d7d8c002f1c22e6cf00/lib/sequelize.ts#L5) | A condition decides whether sequelize#Sequelize runs |
| 11 | `SEQUELIZE-005` | [lib/sequelize.ts:38](https://github.com/AYDOAI/aydo-server/blob/105af6bcb4473289e85a2d7d8c002f1c22e6cf00/lib/sequelize.ts#L38) | A condition decides whether sequelize#Sequelize runs |
| 12 | `SEQUELIZE-009` | [lib/sequelize.ts:5](https://github.com/AYDOAI/aydo-server/blob/105af6bcb4473289e85a2d7d8c002f1c22e6cf00/lib/sequelize.ts#L5) | A condition decides whether sequelize#Sequelize runs |
| 13 | `SEQUELIZE-009` | [lib/sequelize.ts:38](https://github.com/AYDOAI/aydo-server/blob/105af6bcb4473289e85a2d7d8c002f1c22e6cf00/lib/sequelize.ts#L38) | A condition decides whether sequelize#Sequelize runs |
| 14 | `SEQUELIZE-010` | [lib/sequelize.ts:5](https://github.com/AYDOAI/aydo-server/blob/105af6bcb4473289e85a2d7d8c002f1c22e6cf00/lib/sequelize.ts#L5) | A condition decides whether sequelize#Sequelize runs |
| 15 | `SEQUELIZE-010` | [lib/sequelize.ts:38](https://github.com/AYDOAI/aydo-server/blob/105af6bcb4473289e85a2d7d8c002f1c22e6cf00/lib/sequelize.ts#L38) | A condition decides whether sequelize#Sequelize runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `jsonwebtoken` | 9.0.2 | 0 | 7 | 9 | 0 |
| `express` | 4.18.2 | 0 | 0 | 0 | 7 |
| `sequelize` | 6.36.0 | 0 | 0 | 6 | 0 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **7** | **15** | **7** |

<details>
<summary>Results by rule (23 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 2 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 2 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 2 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 2 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.18.2 (rules cover 5.x).
- **No matching code.** The rules for `cors` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/archiver`, `@types/extract-zip`, `@types/fs-extra`, `@types/lodash`, `@types/node`, `archiver`, `bonjour`, `copy-webpack-plugin`, `ejs`, `extract-zip`, `fs-extra`, `lodash`, `mqtt`, `node-eta`, `node-ipc`, `nodemon`, `qrcode`, `sequelize-cli`, `serialport`, `socket.io-client`, `sqlite3`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `umzug`, `webpack`, `webpack-cli`, `winston`, `yaml`, `zigbee-herdsman`, `zigbee-herdsman-converters`, `zigbee2mqtt-frontend`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AYDOAI/aydo-server.git
cd aydo-server
git checkout 105af6bcb4473289e85a2d7d8c002f1c22e6cf00
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
