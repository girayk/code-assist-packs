# Blyphq/blyp

The scan reported no problems. 35 of the 134 checks stayed open.

| | |
|---|---|
| Project | [Blyphq/blyp](https://github.com/Blyphq/blyp), "A high-performance, modular logger with Bun-first runtime detection and TypeScript support. Built on Pino and supports Elysia, Hono, Express, Fastify, NestJS, Next.js App Router, Farm.js, React Router" |
| Commit | [`7306eaa`](https://github.com/Blyphq/blyp/tree/7306eaa5f3cce44212e0338a7846af5b6a067235) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 325 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 134 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 56 | The code follows the rule |
| Open | 35 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 43 | The rule does not concern this place or the installed version |
| **Total** | **134** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Blyphq__blyp.csv](Blyphq__blyp.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 33 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **35** | |

<details>
<summary>All 35 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [scripts/validate-s3-storage.ts:47](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/scripts/validate-s3-storage.ts#L47) | A condition decides whether @aws-sdk/client-s3#CreateBucketCommand runs |
| 2 | `AWS-S3-004` | [scripts/validate-s3-storage.ts:74](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/scripts/validate-s3-storage.ts#L74) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 3 | `AWS-S3-004` | [scripts/validate-s3-storage.ts:83](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/scripts/validate-s3-storage.ts#L83) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-004` | [scripts/validate-s3-storage.ts:89](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/scripts/validate-s3-storage.ts#L89) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 5 | `AWS-S3-004` | [scripts/validate-s3-storage.ts:148](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/scripts/validate-s3-storage.ts#L148) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 6 | `AWS-S3-004` | [scripts/validate-s3-storage.ts:152](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/scripts/validate-s3-storage.ts#L152) | A condition decides whether @aws-sdk/client-s3#DeleteObjectsCommand runs |
| 7 | `AWS-S3-004` | [src/s3/sink.ts:31](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/src/s3/sink.ts#L31) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 8 | `AWS-S3-005` | [scripts/validate-s3-storage.ts:83](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/scripts/validate-s3-storage.ts#L83) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 9 | `AWS-S3-005` | [scripts/validate-s3-storage.ts:89](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/scripts/validate-s3-storage.ts#L89) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 10 | `AWS-S3-005` | [src/s3/sink.ts:31](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/src/s3/sink.ts#L31) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 11 | `AWS-S3-007` | [scripts/validate-s3-storage.ts:40](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/scripts/validate-s3-storage.ts#L40) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 12 | `AWS-S3-008` | [scripts/validate-s3-storage.ts:40](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/scripts/validate-s3-storage.ts#L40) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 13 | `FASTIFY-014` | [tests/frameworks/fastify.test.ts:34](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L34) | Cannot verify fastify#default handlerTimeout |
| 14 | `FASTIFY-014` | [tests/frameworks/fastify.test.ts:72](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L72) | Cannot verify fastify#default handlerTimeout |
| 15 | `FASTIFY-014` | [tests/frameworks/fastify.test.ts:73](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L73) | Cannot verify fastify#default handlerTimeout |
| 16 | `FASTIFY-014` | [tests/frameworks/fastify.test.ts:100](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L100) | Cannot verify fastify#default handlerTimeout |
| 17 | `FASTIFY-014` | [tests/frameworks/fastify.test.ts:155](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L155) | Cannot verify fastify#default handlerTimeout |
| 18 | `FASTIFY-014` | [tests/frameworks/fastify.test.ts:275](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L275) | Cannot verify fastify#default handlerTimeout |
| 19 | `FASTIFY-014` | [tests/frameworks/fastify.test.ts:306](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L306) | Cannot verify fastify#default handlerTimeout |
| 20 | `FASTIFY-014` | [tests/newrelic-framework-telemetry.test.ts:39](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/newrelic-framework-telemetry.test.ts#L39) | Cannot verify fastify#default handlerTimeout |
| 21 | `FASTIFY-016` | [tests/frameworks/fastify.test.ts:34](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L34) | Cannot verify fastify#default bodyLimit |
| 22 | `FASTIFY-016` | [tests/frameworks/fastify.test.ts:72](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L72) | Cannot verify fastify#default bodyLimit |
| 23 | `FASTIFY-016` | [tests/frameworks/fastify.test.ts:73](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L73) | Cannot verify fastify#default bodyLimit |
| 24 | `FASTIFY-016` | [tests/frameworks/fastify.test.ts:100](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L100) | Cannot verify fastify#default bodyLimit |
| 25 | `FASTIFY-016` | [tests/frameworks/fastify.test.ts:155](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L155) | Cannot verify fastify#default bodyLimit |
| 26 | `FASTIFY-016` | [tests/frameworks/fastify.test.ts:275](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L275) | Cannot verify fastify#default bodyLimit |
| 27 | `FASTIFY-016` | [tests/frameworks/fastify.test.ts:306](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L306) | Cannot verify fastify#default bodyLimit |
| 28 | `FASTIFY-016` | [tests/newrelic-framework-telemetry.test.ts:39](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/newrelic-framework-telemetry.test.ts#L39) | Cannot verify fastify#default bodyLimit |
| 29 | `FASTIFY-021` | [tests/frameworks/fastify.test.ts:34](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L34) | Cannot verify fastify#default schema.body |
| 30 | `FASTIFY-021` | [tests/frameworks/fastify.test.ts:72](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L72) | Cannot verify fastify#default schema.body |
| 31 | `FASTIFY-021` | [tests/frameworks/fastify.test.ts:73](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L73) | Cannot verify fastify#default schema.body |
| 32 | `FASTIFY-021` | [tests/frameworks/fastify.test.ts:100](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L100) | Cannot verify fastify#default schema.body |
| 33 | `FASTIFY-021` | [tests/frameworks/fastify.test.ts:155](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L155) | Cannot verify fastify#default schema.body |
| 34 | `FASTIFY-021` | [tests/frameworks/fastify.test.ts:275](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/frameworks/fastify.test.ts#L275) | Cannot verify fastify#default schema.body |
| 35 | `FASTIFY-021` | [tests/newrelic-framework-telemetry.test.ts:39](https://github.com/Blyphq/blyp/blob/7306eaa5f3cce44212e0338a7846af5b6a067235/tests/newrelic-framework-telemetry.test.ts#L39) | Cannot verify fastify#default schema.body |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.8.4 | 0 | 11 | 23 | 16 |
| `express` | 5.2.1 | 0 | 30 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1155.0 | 0 | 8 | 12 | 1 |
| `pino` | 9.14.0 | 0 | 0 | 0 | 14 |
| `ai` | 6.0.137 | 0 | 0 | 0 | 7 |
| `zod` | 4.6.7 | 0 | 7 | 0 | 0 |
| `@nestjs/core` | 11.1.16 | 0 | 0 | 0 | 3 |
| `elysia` | 1.4.27 | 0 | 0 | 0 | 2 |
| `@nestjs/platform-fastify` | 11.1.16 | 0 | 0 | 0 | 0 |
| `@prisma/client` | 6.19.3 | 0 | 0 | 0 | 0 |
| `@sentry/node` | 10.43.0 | 0 | 0 | 0 | 0 |
| `better-auth` | 1.6.5 | 0 | 0 | 0 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 0 | 0 | 0 |
| `hono` | 4.12.9 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **56** | **35** | **43** |

<details>
<summary>Results by rule (30 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 3 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 4 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 7 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 3 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 7 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 1 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 1 | 1 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 2 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 12 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 7 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 11 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 9 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 8 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 8 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 8 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 8 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 7 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 0 | 3 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 0 | 2 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 2 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 2 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 2 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 2 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 0 | 2 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 0 | 2 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/core` 11.1.16 (rules cover 12.x), `@nestjs/platform-fastify` 11.1.16 (rules cover 12.x), `@prisma/client` 6.19.3 (rules cover 7.x), `@sentry/node` 10.43.0 (rules cover 11.x), `ai` 6.0.137 (rules cover 7.x), `hono` 4.12.9 (rules cover 5.x), `pino` 9.14.0 (rules cover 10.x).
- **No matching code.** The rules for `better-auth`, `drizzle-orm`, `rxjs` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@sveltejs/kit`, `astro`, `next`, `nuxt`, `react-router`, so their rules did not run.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@better-agent/core`, `@databuddy/sdk`, `@farm.js/core`, `@logtail/node`, `@nestjs/common`, `@nestjs/platform-express`, `@newrelic/browser-agent`, `@opentelemetry/api`, `@opentelemetry/api-logs`, `@opentelemetry/context-async-hooks`, `@opentelemetry/core`, `@opentelemetry/exporter-logs-otlp-http`, `@opentelemetry/exporter-logs-otlp-proto`, `@opentelemetry/exporter-metrics-otlp-proto`, `@opentelemetry/exporter-trace-otlp-proto`, `@opentelemetry/otlp-transformer`, `@opentelemetry/resources`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/sdk-trace-node`, `@types/bun`, `@types/express`, `agents`, `convex`, `eve`, `expo-network`, `fastify-plugin`, `fflate`, `jiti`, `pino-pretty`, `posthog-node`, `reflect-metadata`, `tsup`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Blyphq/blyp.git
cd blyp
git checkout 7306eaa5f3cce44212e0338a7846af5b6a067235
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
