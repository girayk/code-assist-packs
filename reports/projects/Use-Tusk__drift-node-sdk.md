# Use-Tusk/drift-node-sdk

The scan reported no problems. 29 of the 760 checks stayed open.

| | |
|---|---|
| Project | [Use-Tusk/drift-node-sdk](https://github.com/Use-Tusk/drift-node-sdk), "Node.js SDK for Tusk Drift instrumentation and replay" |
| Commit | [`6b2016d`](https://github.com/Use-Tusk/drift-node-sdk/tree/6b2016d97b94f85b4fac5fa3768bea4cf6895015) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 295 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 760 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 154 | The code follows the rule |
| Open | 29 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 577 | The rule does not concern this place or the installed version |
| **Total** | **760** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Use-Tusk__drift-node-sdk.csv](Use-Tusk__drift-node-sdk.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 26 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **29** | |

<details>
<summary>All 29 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [integration-test-runner/test-runner.ts:288](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/integration-test-runner/test-runner.ts#L288) | A condition decides whether axios#default runs |
| 2 | `AXIOS-008` | [integration-test-runner/test-runner.ts:288](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/integration-test-runner/test-runner.ts#L288) | A condition decides whether axios#default runs |
| 3 | `AXIOS-011` | [integration-test-runner/test-runner.ts:288](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/integration-test-runner/test-runner.ts#L288) | A condition decides whether axios#default runs |
| 4 | `JWT-002` | [src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts:139](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts#L139) | Unresolved condition argument of jsonwebtoken#sign |
| 5 | `JWT-003` | [src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts:158](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts#L158) | Unresolved argument of jsonwebtoken#verify |
| 6 | `JWT-003` | [src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts:180](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts#L180) | Unresolved argument of jsonwebtoken#verify |
| 7 | `JWT-003` | [src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts:210](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts#L210) | Unresolved argument of jsonwebtoken#verify |
| 8 | `JWT-003` | [src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts:230](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts#L230) | Unresolved argument of jsonwebtoken#verify |
| 9 | `JWT-003` | [src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts:339](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts#L339) | Unresolved argument of jsonwebtoken#verify |
| 10 | `JWT-004` | [src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts:210](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts#L210) | Unresolved condition argument of jsonwebtoken#verify |
| 11 | `JWT-006` | [src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts:139](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts#L139) | Cannot verify jsonwebtoken#sign expiresInSeconds |
| 12 | `JWT-007` | [src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts:139](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts#L139) | Cannot verify jsonwebtoken#sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 13 | `JWT-008` | [src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts:139](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts#L139) | Cannot verify jsonwebtoken#sign algorithm |
| 14 | `JWT-009` | [src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts:210](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts#L210) | Cannot verify jsonwebtoken#verify algorithms |
| 15 | `JWT-010` | [src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts:210](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts#L210) | Cannot verify jsonwebtoken#verify nonce |
| 16 | `JWT-011` | [src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts:139](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts#L139) | Cannot verify jsonwebtoken#sign noTimestamp |
| 17 | `JWT-012` | [src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts:139](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts#L139) | Cannot verify jsonwebtoken#sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 18 | `JWT-013` | [src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts:210](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts#L210) | Cannot verify jsonwebtoken#verify clockTimestamp |
| 19 | `JWT-014` | [src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts:210](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts#L210) | Cannot verify jsonwebtoken#verify allowInvalidAsymmetricKeyTypes |
| 20 | `JWT-015` | [src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts:139](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts#L139) | Cannot verify jsonwebtoken#sign header |
| 21 | `JWT-016` | [src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts:210](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts#L210) | Cannot verify jsonwebtoken#verify algorithms |
| 22 | `JWT-017` | [src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts:210](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/jsonwebtoken/integration-tests/jsonwebtoken.test.ts#L210) | Cannot verify jsonwebtoken#verify ignoreExpiration, ignoreNotBefore |
| 23 | `MYSQL2-002` | [src/instrumentation/libraries/mysql2/integration-tests/mysql2.test.ts:71](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/mysql2/integration-tests/mysql2.test.ts#L71) | Cannot verify mysql2#createConnection ssl |
| 24 | `MYSQL2-002` | [src/instrumentation/libraries/mysql2/integration-tests/mysql2.test.ts:79](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/mysql2/integration-tests/mysql2.test.ts#L79) | Cannot verify mysql2#createPool ssl |
| 25 | `MYSQL2-002` | [src/instrumentation/libraries/mysql2/integration-tests/mysql2.test.ts:680](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/mysql2/integration-tests/mysql2.test.ts#L680) | Cannot verify mysql2#createConnection ssl |
| 26 | `MYSQL2-003` | [src/instrumentation/libraries/mysql2/integration-tests/mysql2.test.ts:71](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/mysql2/integration-tests/mysql2.test.ts#L71) | Cannot verify mysql2#createConnection maxPreparedStatements |
| 27 | `MYSQL2-003` | [src/instrumentation/libraries/mysql2/integration-tests/mysql2.test.ts:79](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/mysql2/integration-tests/mysql2.test.ts#L79) | Cannot verify mysql2#createPool maxPreparedStatements |
| 28 | `MYSQL2-003` | [src/instrumentation/libraries/mysql2/integration-tests/mysql2.test.ts:680](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/mysql2/integration-tests/mysql2.test.ts#L680) | Cannot verify mysql2#createConnection maxPreparedStatements |
| 29 | `PG-011` | [src/instrumentation/libraries/pg/integration-tests/pg.test.ts:64](https://github.com/Use-Tusk/drift-node-sdk/blob/6b2016d97b94f85b4fac5fa3768bea4cf6895015/src/instrumentation/libraries/pg/integration-tests/pg.test.ts#L64) | Cannot verify pg#Client sslnegotiation |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.12 | 0 | 0 | 0 | 526 |
| `jsonwebtoken` | 9.0.3 | 0 | 45 | 19 | 25 |
| `supertest` | 7.2.2 | 0 | 74 | 0 | 0 |
| `express` | 5.2.1 | 0 | 29 | 0 | 8 |
| `ioredis` | 5.9.3 | 0 | 0 | 0 | 13 |
| `axios` | 1.13.5 | 0 | 4 | 3 | 3 |
| `mysql2` | 3.17.3 | 0 | 1 | 6 | 0 |
| `pg` | 8.18.0 | 0 | 1 | 1 | 1 |
| `graphql` | 16.12.0 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **154** | **29** | **577** |

<details>
<summary>Results by rule (50 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 1 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 1 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 1 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 6 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 6 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 8 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 16 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 2 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 2 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 2 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 2 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 5 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 4 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 1 | 5 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 5 | 1 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 4 | 1 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 4 | 1 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 1 | 2 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 5 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 5 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 1 | 2 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 1 | 2 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 2 | 1 | 3 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 2 | 1 | 3 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 1 | 2 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 2 | 1 | 3 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 2 | 1 | 3 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 0 | 3 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 3 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 263 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 263 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 14 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 33 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 13 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 13 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `graphql` 16.12.0 (rules cover 17.x), `ioredis` 5.9.3 (rules cover 6.x).
- **Version not found.** The lock file does not show a usable version of `@prisma/client`, `axios`, `drizzle-orm`, `express`, `ioredis`, `mongoose`, `mysql2`, `next`, `pg`, `react`, `react-dom`, `redis`, `sequelize`, so their rules did not run.
- **No rule pack.** 49 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/parser`, `@bufbuild/buf`, `@google-cloud/firestore`, `@grpc/grpc-js`, `@grpc/proto-loader`, `@opentelemetry/api`, `@opentelemetry/resources`, `@opentelemetry/sdk-trace-node`, `@opentelemetry/semantic-conventions`, `@protobuf-ts/twirp-transport`, `@types/express`, `@types/google-protobuf`, `@types/js-yaml`, `@types/jsonpath`, `@types/jsonwebtoken`, `@types/mysql`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@upstash/redis`, `@use-tusk/drift-core-node`, `@use-tusk/drift-schemas`, `ast-v8-to-istanbul`, `ava`, `eslint`, `graphql-http`, `graphql-request`, `import-in-the-middle`, `js-yaml`, `jsonpath`, `knex`, `mongodb`, `mysql`, `patch-package`, `postgres`, `prettier`, `prisma`, `require-in-the-middle`, `semver`, `tinybench`, `ts-node`, `tsc-alias`, `tsdown`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Use-Tusk/drift-node-sdk.git
cd drift-node-sdk
git checkout 6b2016d97b94f85b4fac5fa3768bea4cf6895015
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
