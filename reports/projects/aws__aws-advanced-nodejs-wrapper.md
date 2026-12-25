# aws/aws-advanced-nodejs-wrapper

The scan reported no problems. 6 of the 33 checks stayed open.

| | |
|---|---|
| Project | [aws/aws-advanced-nodejs-wrapper](https://github.com/aws/aws-advanced-nodejs-wrapper) |
| Commit | [`1639c73`](https://github.com/aws/aws-advanced-nodejs-wrapper/tree/1639c7352da892ad5def541fb2c4f685981c1a14) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 408 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 33 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 21 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **33** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aws__aws-advanced-nodejs-wrapper.csv](aws__aws-advanced-nodejs-wrapper.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MYSQL2-002` | [mysql/lib/dialect/mysql2\_driver\_dialect.ts:49](https://github.com/aws/aws-advanced-nodejs-wrapper/blob/1639c7352da892ad5def541fb2c4f685981c1a14/mysql/lib/dialect/mysql2_driver_dialect.ts#L49) | Cannot verify mysql2/promise#createConnection ssl |
| 2 | `MYSQL2-002` | [mysql/lib/icp/mysql\_internal\_pool\_client.ts:26](https://github.com/aws/aws-advanced-nodejs-wrapper/blob/1639c7352da892ad5def541fb2c4f685981c1a14/mysql/lib/icp/mysql_internal_pool_client.ts#L26) | Cannot verify mysql2/promise#createPool ssl |
| 3 | `MYSQL2-003` | [mysql/lib/dialect/mysql2\_driver\_dialect.ts:49](https://github.com/aws/aws-advanced-nodejs-wrapper/blob/1639c7352da892ad5def541fb2c4f685981c1a14/mysql/lib/dialect/mysql2_driver_dialect.ts#L49) | Cannot verify mysql2/promise#createConnection maxPreparedStatements |
| 4 | `MYSQL2-003` | [mysql/lib/icp/mysql\_internal\_pool\_client.ts:26](https://github.com/aws/aws-advanced-nodejs-wrapper/blob/1639c7352da892ad5def541fb2c4f685981c1a14/mysql/lib/icp/mysql_internal_pool_client.ts#L26) | Cannot verify mysql2/promise#createPool maxPreparedStatements |
| 5 | `PG-011` | [pg/lib/dialect/node\_postgres\_driver\_dialect.ts:44](https://github.com/aws/aws-advanced-nodejs-wrapper/blob/1639c7352da892ad5def541fb2c4f685981c1a14/pg/lib/dialect/node_postgres_driver_dialect.ts#L44) | Cannot verify pg#default.Client sslnegotiation |
| 6 | `PG-014` | [pg/lib/dialect/node\_postgres\_driver\_dialect.ts:44](https://github.com/aws/aws-advanced-nodejs-wrapper/blob/1639c7352da892ad5def541fb2c4f685981c1a14/pg/lib/dialect/node_postgres_driver_dialect.ts#L44) | Cannot verify pg#default.Client ssl |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `axios` | 1.23.0 | 0 | 15 | 0 | 5 |
| `mysql2` | 3.25.0 | 0 | 3 | 4 | 0 |
| `pg` | 8.21.0 | 0 | 3 | 2 | 1 |
| **Total** | | **0** | **21** | **6** | **6** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 5 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 4 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 4 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 4 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 1 | 2 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 1 | 2 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 1 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 1 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Version not found.** The lock file does not show a usable version of `@prisma/client`, `mysql2`, `pg`, so their rules did not run.
- **No rule pack.** 64 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-rds`, `@aws-sdk/client-secrets-manager`, `@aws-sdk/client-sts`, `@aws-sdk/client-xray`, `@aws-sdk/credential-providers`, `@aws-sdk/rds-signer`, `@babel/cli`, `@babel/core`, `@babel/node`, `@opentelemetry/api`, `@opentelemetry/context-async-hooks`, `@opentelemetry/exporter-metrics-otlp-grpc`, `@opentelemetry/exporter-trace-otlp-grpc`, `@opentelemetry/id-generator-aws-xray`, `@opentelemetry/instrumentation-aws-sdk`, `@opentelemetry/instrumentation-http`, `@opentelemetry/propagator-aws-xray`, `@opentelemetry/resources`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/semantic-conventions`, `@prisma/driver-adapter-utils`, `@types/jest`, `@types/lodash`, `@types/node`, `@types/node-fetch`, `@types/pg`, `@types/tough-cookie`, `@typescript-eslint/eslint-plugin`, `ascii-table`, `async-mutex`, `aws-xray-sdk`, `axios-cookiejar-support`, `babel-plugin-transform-rewrite-imports`, `benny`, `copyfiles`, `cross-env`, `dotenv`, `entities`, `eslint`, `eslint-config-prettier`, `eslint-plugin-header`, `eslint-plugin-prettier`, `generate-license-file`, `globals`, `http-cookie-agent`, `jest-html-reporter`, `libpg-query`, `lint-staged`, `node-fetch`, `prettier`, `prisma`, `querystring`, `rimraf`, `tough-cookie`, `toxiproxy-node-client`, `ts-jest`, `ts-mockito`, `ts-node`, `tsx`, `typescript`, `util`, `winston`, `xlsx`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aws/aws-advanced-nodejs-wrapper.git
cd aws-advanced-nodejs-wrapper
git checkout 1639c7352da892ad5def541fb2c4f685981c1a14
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
