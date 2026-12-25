# nebulajs-com/nebulajs-cloud

The scan reported no problems. 19 of the 71 checks stayed open.

| | |
|---|---|
| Project | [nebulajs-com/nebulajs-cloud](https://github.com/nebulajs-com/nebulajs-cloud) |
| Commit | [`1463d6d`](https://github.com/nebulajs-com/nebulajs-cloud/tree/1463d6d5d2ceead4a2560a94b3be9a2b83ede009) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 234 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 71 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 11 | The code follows the rule |
| Open | 19 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 41 | The rule does not concern this place or the installed version |
| **Total** | **71** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nebulajs-com__nebulajs-cloud.csv](nebulajs-com__nebulajs-cloud.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 12 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **19** | |

<details>
<summary>All 19 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SEQUELIZE-002` | [src/services/common/DatabaseService.ts:63](https://github.com/nebulajs-com/nebulajs-cloud/blob/1463d6d5d2ceead4a2560a94b3be9a2b83ede009/src/services/common/DatabaseService.ts#L63) | Unresolved argument of sequelize#Sequelize |
| 2 | `SEQUELIZE-002` | [src/services/common/DatabaseService.ts:87](https://github.com/nebulajs-com/nebulajs-cloud/blob/1463d6d5d2ceead4a2560a94b3be9a2b83ede009/src/services/common/DatabaseService.ts#L87) | A condition decides whether sequelize#Sequelize runs |
| 3 | `SEQUELIZE-002` | [src/services/common/DatabaseService.ts:139](https://github.com/nebulajs-com/nebulajs-cloud/blob/1463d6d5d2ceead4a2560a94b3be9a2b83ede009/src/services/common/DatabaseService.ts#L139) | Unresolved argument of sequelize#Sequelize |
| 4 | `SEQUELIZE-005` | [src/services/common/DatabaseService.ts:18](https://github.com/nebulajs-com/nebulajs-cloud/blob/1463d6d5d2ceead4a2560a94b3be9a2b83ede009/src/services/common/DatabaseService.ts#L18) | A condition decides whether sequelize#Sequelize runs |
| 5 | `SEQUELIZE-005` | [src/services/common/DatabaseService.ts:27](https://github.com/nebulajs-com/nebulajs-cloud/blob/1463d6d5d2ceead4a2560a94b3be9a2b83ede009/src/services/common/DatabaseService.ts#L27) | A condition decides whether sequelize#Sequelize runs |
| 6 | `SEQUELIZE-005` | [src/services/common/DatabaseService.ts:81](https://github.com/nebulajs-com/nebulajs-cloud/blob/1463d6d5d2ceead4a2560a94b3be9a2b83ede009/src/services/common/DatabaseService.ts#L81) | A condition decides whether sequelize#Sequelize runs |
| 7 | `SEQUELIZE-007` | [src/services/common/DatabaseService.ts:63](https://github.com/nebulajs-com/nebulajs-cloud/blob/1463d6d5d2ceead4a2560a94b3be9a2b83ede009/src/services/common/DatabaseService.ts#L63) | Cannot verify sequelize#Sequelize bind |
| 8 | `SEQUELIZE-007` | [src/services/common/DatabaseService.ts:87](https://github.com/nebulajs-com/nebulajs-cloud/blob/1463d6d5d2ceead4a2560a94b3be9a2b83ede009/src/services/common/DatabaseService.ts#L87) | A condition decides whether sequelize#Sequelize runs |
| 9 | `SEQUELIZE-007` | [src/services/common/DatabaseService.ts:139](https://github.com/nebulajs-com/nebulajs-cloud/blob/1463d6d5d2ceead4a2560a94b3be9a2b83ede009/src/services/common/DatabaseService.ts#L139) | Cannot verify sequelize#Sequelize bind |
| 10 | `SEQUELIZE-008` | [src/services/common/DatabaseService.ts:63](https://github.com/nebulajs-com/nebulajs-cloud/blob/1463d6d5d2ceead4a2560a94b3be9a2b83ede009/src/services/common/DatabaseService.ts#L63) | Cannot verify sequelize#Sequelize replacements |
| 11 | `SEQUELIZE-008` | [src/services/common/DatabaseService.ts:87](https://github.com/nebulajs-com/nebulajs-cloud/blob/1463d6d5d2ceead4a2560a94b3be9a2b83ede009/src/services/common/DatabaseService.ts#L87) | A condition decides whether sequelize#Sequelize runs |
| 12 | `SEQUELIZE-008` | [src/services/common/DatabaseService.ts:139](https://github.com/nebulajs-com/nebulajs-cloud/blob/1463d6d5d2ceead4a2560a94b3be9a2b83ede009/src/services/common/DatabaseService.ts#L139) | Cannot verify sequelize#Sequelize replacements |
| 13 | `SEQUELIZE-009` | [src/services/common/DatabaseService.ts:18](https://github.com/nebulajs-com/nebulajs-cloud/blob/1463d6d5d2ceead4a2560a94b3be9a2b83ede009/src/services/common/DatabaseService.ts#L18) | A condition decides whether sequelize#Sequelize runs |
| 14 | `SEQUELIZE-009` | [src/services/common/DatabaseService.ts:27](https://github.com/nebulajs-com/nebulajs-cloud/blob/1463d6d5d2ceead4a2560a94b3be9a2b83ede009/src/services/common/DatabaseService.ts#L27) | A condition decides whether sequelize#Sequelize runs |
| 15 | `SEQUELIZE-009` | [src/services/common/DatabaseService.ts:81](https://github.com/nebulajs-com/nebulajs-cloud/blob/1463d6d5d2ceead4a2560a94b3be9a2b83ede009/src/services/common/DatabaseService.ts#L81) | A condition decides whether sequelize#Sequelize runs |
| 16 | `SEQUELIZE-010` | [src/services/common/DatabaseService.ts:18](https://github.com/nebulajs-com/nebulajs-cloud/blob/1463d6d5d2ceead4a2560a94b3be9a2b83ede009/src/services/common/DatabaseService.ts#L18) | A condition decides whether sequelize#Sequelize runs |
| 17 | `SEQUELIZE-010` | [src/services/common/DatabaseService.ts:27](https://github.com/nebulajs-com/nebulajs-cloud/blob/1463d6d5d2ceead4a2560a94b3be9a2b83ede009/src/services/common/DatabaseService.ts#L27) | A condition decides whether sequelize#Sequelize runs |
| 18 | `SEQUELIZE-010` | [src/services/common/DatabaseService.ts:81](https://github.com/nebulajs-com/nebulajs-cloud/blob/1463d6d5d2ceead4a2560a94b3be9a2b83ede009/src/services/common/DatabaseService.ts#L81) | A condition decides whether sequelize#Sequelize runs |
| 19 | `SOCKETIO-004` | [bin/www.js:25](https://github.com/nebulajs-com/nebulajs-cloud/blob/1463d6d5d2ceead4a2560a94b3be9a2b83ede009/bin/www.js#L25) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `jsonwebtoken` | 8.5.1 | 0 | 0 | 0 | 33 |
| `sequelize` | 6.37.7 | 0 | 2 | 18 | 2 |
| `axios` | 1.7.3 | 0 | 8 | 0 | 3 |
| `socket.io` | 4.7.5 | 0 | 1 | 1 | 0 |
| `ioredis` | 5.4.1 | 0 | 0 | 0 | 1 |
| `mongoose` | 6.13.0 | 0 | 0 | 0 | 1 |
| `mysql2` | 2.3.3 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **11** | **19** | **41** |

<details>
<summary>Results by rule (34 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 2 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 0 | 0 | 2 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 0 | 2 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 0 | 2 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 2 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 0 | 0 | 1 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 0 | 2 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 0 | 2 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 0 | 2 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 0 | 2 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 0 | 2 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 0 | 2 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 0 | 2 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 0 | 0 | 1 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-001`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/package.json#L41-L43) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-002`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L605-L619) | 0 | 0 | 3 | 0 |
| [`SEQUELIZE-003`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L535-L540) | 0 | 1 | 0 | 2 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 3 | 0 |
| [`SEQUELIZE-007`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L607-L609) | 0 | 0 | 3 | 0 |
| [`SEQUELIZE-008`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L585-L591) | 0 | 0 | 3 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 3 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 3 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ioredis` 5.4.1 (rules cover 6.x), `jsonwebtoken` 8.5.1 (rules cover 9.x), `mongoose` 6.13.0 (rules cover 9.x), `mysql2` 2.3.3 (rules cover 3.x).
- **Compiled files.** 25 bundled or binary files were left out.
- **No rule pack.** 57 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@babel/preset-env`, `@babel/register`, `@hokify/agenda`, `@logdna/tail-file`, `@types/koa`, `@types/minio`, `@types/node`, `archiver`, `bcryptjs`, `bpmn-auto-layout`, `bpmn-moddle`, `c-promise2`, `camelcase`, `camunda-bpmn-moddle`, `camunda-external-task-client-js`, `casdoor-nodejs-sdk`, `continuation-local-storage`, `cross-env`, `decamelize`, `dockerode`, `dockerode-compose`, `docsify-cli`, `dotenv`, `ejs`, `exceljs`, `form-data`, `ioredis-mock`, `isomorphic-git`, `koa`, `minio`, `moment`, `mrmime`, `nebulajs-camunda-sdk`, `nebulajs-core`, `nebulajs-metalize`, `nebulajs-oauth2-server`, `nodemon`, `numeral`, `piscina`, `pm2`, `prettier`, `randomstring`, `sass`, `socket.io-client`, `sqlite3`, `string-format`, `strip-ansi`, `swagger-jsdoc`, `terser`, `typescript`, `uuid`, `xmlbuilder`, `yaml`, `zipkin`, `zipkin-context-cls`, `zipkin-instrumentation-axiosjs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nebulajs-com/nebulajs-cloud.git
cd nebulajs-cloud
git checkout 1463d6d5d2ceead4a2560a94b3be9a2b83ede009
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
