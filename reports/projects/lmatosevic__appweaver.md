# lmatosevic/appweaver

The scan reported no problems.

| | |
|---|---|
| Project | [lmatosevic/appweaver](https://github.com/lmatosevic/appweaver), "Appweaver - the backend framework for AI-first development" |
| Commit | [`d0ce3b0`](https://github.com/lmatosevic/appweaver/tree/d0ce3b081248de311d2ba78d43d13b3328ebc79e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,984 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 5 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **6** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [lmatosevic__appweaver.csv](lmatosevic__appweaver.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@prisma/client` | 7.10.1 | 0 | 1 | 0 | 0 |
| `bullmq` | 6.9.0 | 0 | 1 | 0 | 0 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 1 |
| `nodemailer` | 10.4.1 | 0 | 1 | 0 | 0 |
| `openai` | 7.47.0 | 0 | 1 | 0 | 0 |
| `stripe` | 23.2.0 | 0 | 1 | 0 | 0 |
| `@tanstack/react-query` | 5.108.7 | 0 | 0 | 0 | 0 |
| `fastify` | 5.12.10 | 0 | 0 | 0 | 0 |
| `pino` | 10.3.1 | 0 | 0 | 0 | 0 |
| `react` | 19.3.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **5** | **0** | **1** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ioredis` 5.11.1 (rules cover 6.x).
- **No matching code.** The rules for `@tanstack/react-query`, `fastify`, `pino`, `react`, `react-dom`, `rxjs` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@prisma/client`, `@tanstack/react-query`, `bullmq`, `fastify`, `ioredis`, `nodemailer`, `openai`, `pino`, `react`, `rxjs`, `stripe`, so their rules did not run.
- **No rule pack.** 98 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@fastify/ajv-compiler`, `@fastify/auth`, `@fastify/basic-auth`, `@fastify/compress`, `@fastify/cors`, `@fastify/fast-json-stringify-compiler`, `@fastify/helmet`, `@fastify/jwt`, `@fastify/multipart`, `@fastify/oauth2`, `@fastify/rate-limit`, `@fastify/request-context`, `@fastify/static`, `@fastify/swagger`, `@fastify/swagger-ui`, `@fastify/type-provider-typebox`, `@fastify/websocket`, `@hapi/wreck`, `@opentelemetry/api`, `@opentelemetry/context-async-hooks`, `@opentelemetry/core`, `@opentelemetry/exporter-logs-otlp-http`, `@opentelemetry/exporter-logs-otlp-proto`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/exporter-metrics-otlp-proto`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/exporter-trace-otlp-proto`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-undici`, `@opentelemetry/resources`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-trace`, `@prisma/adapter-better-sqlite3`, `@prisma/adapter-libsql`, `@prisma/adapter-mariadb`, `@prisma/adapter-mssql`, `@prisma/adapter-pg`, `@semantic-release/changelog`, `@semantic-release/exec`, `@semantic-release/git`, `@semantic-release/github`, `@semantic-release/npm`, `@swc/core`, `@swc/jest`, `@types/bun`, `@types/ioredis-mock`, `@types/jest`, `@types/node`, `@types/pluralize`, `@types/react`, `@types/react-dom`, `@types/ws`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `acme-gcs`, `autocannon`, `commander`, `conventional-changelog-conventionalcommits`, `cron`, `csv-stringify`, `dotenv`, `dotenv-expand`, `eslint`, `eslint-config-prettier`, `eslint-plugin-jest`, `eslint-plugin-prettier`, `fastify-plugin`, `fkill`, `glob`, `globals`, `handlebars`, `ioredis-mock`, `jest`, `jest-junit`, `js-yaml`, `knip`, `pino-pretty`, `plain-lib`, `pluralize`, `prettier`, `prisma`, `rimraf`, `rotating-file-stream`, `semantic-release`, `sharp`, `tsc-alias`, `tsc-watch`, `tsx`, `typebox`, `typescript`, `typescript-eslint`, `typescript-native`, `undici`, `viem`, `ws`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/lmatosevic/appweaver.git
cd appweaver
git checkout d0ce3b081248de311d2ba78d43d13b3328ebc79e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
