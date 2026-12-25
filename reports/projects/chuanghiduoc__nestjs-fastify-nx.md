# chuanghiduoc/nestjs-fastify-nx

The scan reported no problems. 2 of the 155 checks stayed open.

| | |
|---|---|
| Project | [chuanghiduoc/nestjs-fastify-nx](https://github.com/chuanghiduoc/nestjs-fastify-nx) |
| Commit | [`fc61013`](https://github.com/chuanghiduoc/nestjs-fastify-nx/tree/fc6101337df24a90e34f1621c3081bc84918a4a1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 909 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 155 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 145 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 8 | The rule does not concern this place or the installed version |
| **Total** | **155** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [chuanghiduoc__nestjs-fastify-nx.csv](chuanghiduoc__nestjs-fastify-nx.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-LOG-001` | [vitest.setup.ts:9](https://github.com/chuanghiduoc/nestjs-fastify-nx/blob/fc6101337df24a90e34f1621c3081bc84918a4a1/vitest.setup.ts#L9) | A condition decides whether @nestjs/common#Logger.overrideLogger runs |
| 2 | `PG-011` | [prisma/seed.mjs:31](https://github.com/chuanghiduoc/nestjs-fastify-nx/blob/fc6101337df24a90e34f1621c3081bc84918a4a1/prisma/seed.mjs#L31) | Cannot verify pg#Client sslnegotiation |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 94 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 39 | 1 | 7 |
| `@nestjs/core` | 12.7.4 | 0 | 1 | 1 | 0 |
| `@aws-sdk/client-s3` | 3.1195.0 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 1 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 1 | 0 | 0 |
| `bullmq` | 6.9.0 | 0 | 1 | 0 | 0 |
| `graphql` | 16.15.0 | 0 | 0 | 0 | 1 |
| `ioredis` | 6.2.0 | 0 | 1 | 0 | 0 |
| `nodemailer` | 10.6.10 | 0 | 1 | 0 | 0 |
| `socket.io` | 4.8.4 | 0 | 1 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 1 | 0 | 0 |
| `vitest` | 5.0.5 | 0 | 1 | 0 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 0 | 0 | 0 |
| `@nestjs/cqrs` | 12.1.3 | 0 | 0 | 0 | 0 |
| `@nestjs/event-emitter` | 12.0.3 | 0 | 0 | 0 | 0 |
| `@nestjs/graphql` | 14.2.2 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.7.4 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 12.7.4 | 0 | 0 | 0 | 0 |
| `@nestjs/websockets` | 12.7.4 | 0 | 0 | 0 | 0 |
| `axios` | 1.22.0 | 0 | 0 | 0 | 0 |
| `better-auth` | 1.7.30 | 0 | 0 | 0 | 0 |
| `fastify` | 5.12.10 | 0 | 0 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **145** | **2** | **8** |

<details>
<summary>Results by rule (30 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`NEST-LOG-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 6 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 0 | 6 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 6 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 6 | 0 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 6 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 24 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 7 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 62 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `graphql` 16.15.0 (rules cover 17.x).
- **No matching code.** The rules for `@nestjs/bullmq`, `@nestjs/config`, `@nestjs/cqrs`, `@nestjs/event-emitter`, `@nestjs/graphql`, `@nestjs/platform-fastify`, `@nestjs/schedule`, `@nestjs/terminus`, `@nestjs/testing`, `@nestjs/websockets`, `axios`, `better-auth`, `fastify`, `pino`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 82 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apiture/openapi-down-convert`, `@aws-sdk/s3-presigned-post`, `@aws-sdk/s3-request-presigner`, `@bull-board/api`, `@bull-board/fastify`, `@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/js`, `@fastify/compress`, `@fastify/cookie`, `@fastify/helmet`, `@fastify/multipart`, `@fastify/rate-limit`, `@fastify/under-pressure`, `@nestjs/common`, `@nestjs/mercurius`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@nx/devkit`, `@nx/eslint`, `@nx/eslint-plugin`, `@nx/js`, `@nx/nest`, `@nx/node`, `@nx/vite`, `@nx/vitest`, `@nx/web`, `@nx/webpack`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/core`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/resources`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace`, `@opentelemetry/semantic-conventions`, `@prisma/adapter-pg`, `@prometheus-io/client`, `@scalar/fastify-api-reference`, `@sentry/nestjs`, `@sentry/profiling-node`, `@socket.io/redis-adapter`, `@swc-node/register`, `@swc/core`, `@swc/helpers`, `@testcontainers/postgresql`, `@testcontainers/redis`, `@types/node`, `@types/nodemailer`, `@types/pg`, `@types/proxy-addr`, `@types/supertest`, `@typescript/native`, `@vitest/coverage-v8`, `class-transformer`, `class-validator`, `eslint`, `eslint-plugin-boundaries`, `eventemitter2`, `lefthook`, `lint-staged`, `mercurius`, `nestjs-cls`, `nestjs-i18n`, `nestjs-pino`, `nx`, `orval`, `pino-http`, `pino-pretty`, `prettier`, `prisma`, `proxy-addr`, `reflect-metadata`, `swc-loader`, `testcontainers`, `tslib`, `typescript`, `typescript-eslint`, `uuid`, `webpack-cli`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/chuanghiduoc/nestjs-fastify-nx.git
cd nestjs-fastify-nx
git checkout fc6101337df24a90e34f1621c3081bc84918a4a1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
