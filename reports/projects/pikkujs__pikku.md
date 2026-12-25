# pikkujs/pikku

The scan reported 1 warning. The review found that it is wrong: the code is fine.

| | |
|---|---|
| Project | [pikkujs/pikku](https://github.com/pikkujs/pikku), "The pikku monorepo" |
| Commit | [`339bd8a`](https://github.com/pikkujs/pikku/tree/339bd8ac8cdcaa6c574b526a35554b54cf44c753) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 5,154 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5,097 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 4,236 | The code follows the rule |
| Open | 391 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 469 | The rule does not concern this place or the installed version |
| **Total** | **5,097** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [pikkujs__pikku.csv.gz](pikkujs__pikku.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `KYSELY-003`, 1 place

| | |
|---|---|
| Rule | `KYSELY-003` ([source](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/raw-builder/sql.ts#L429-L441)) |
| Severity | Warning |
| Library | `kysely` 0.29.10 |
| Review | Wrong finding |

**Problem.** sql.raw() inserts its text as is, and sql.lit() writes the value into the SQL text as a literal, so interpolated runtime values are not bound as parameters.

**Fix.** Use the sql template tag with ${value} substitutions for values, and keep sql.raw()/sql.lit() arguments static.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 152 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 148 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 50 | Another function builds it. |
| No separate reason recorded | 37 | Usually a project-wide gap, listed below, keeps these checks open. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| **Total** | **391** | |

The scan also recorded these project-wide gaps:

- Syntax error TS1005 ([packages/cli/examples/ai/ai-transcribe-flow.ts:33](https://github.com/pikkujs/pikku/blob/339bd8ac8cdcaa6c574b526a35554b54cf44c753/packages/cli/examples/ai/ai-transcribe-flow.ts#L33))
- Syntax error TS1005 ([packages/cli/examples/ai/ai-transcribe-flow.ts:37](https://github.com/pikkujs/pikku/blob/339bd8ac8cdcaa6c574b526a35554b54cf44c753/packages/cli/examples/ai/ai-transcribe-flow.ts#L37))
- Syntax error TS1434 ([packages/cli/examples/wires/transactional-email.ts:35](https://github.com/pikkujs/pikku/blob/339bd8ac8cdcaa6c574b526a35554b54cf44c753/packages/cli/examples/wires/transactional-email.ts#L35))
- Syntax error TS1434 ([packages/cli/examples/ai/ai-transcribe-flow.ts:26](https://github.com/pikkujs/pikku/blob/339bd8ac8cdcaa6c574b526a35554b54cf44c753/packages/cli/examples/ai/ai-transcribe-flow.ts#L26))
- Syntax error TS1005 ([packages/cli/examples/ai/ai-transcribe-flow.ts:29](https://github.com/pikkujs/pikku/blob/339bd8ac8cdcaa6c574b526a35554b54cf44c753/packages/cli/examples/ai/ai-transcribe-flow.ts#L29))
- Syntax error TS1005 ([packages/cli/examples/ai/ai-transcribe-flow.ts:30](https://github.com/pikkujs/pikku/blob/339bd8ac8cdcaa6c574b526a35554b54cf44c753/packages/cli/examples/ai/ai-transcribe-flow.ts#L30))
- Syntax error TS1005 ([packages/cli/examples/ai/ai-transcribe-flow.ts:31](https://github.com/pikkujs/pikku/blob/339bd8ac8cdcaa6c574b526a35554b54cf44c753/packages/cli/examples/ai/ai-transcribe-flow.ts#L31))
- Syntax error TS1005 ([packages/cli/examples/wires/transactional-email.ts:31](https://github.com/pikkujs/pikku/blob/339bd8ac8cdcaa6c574b526a35554b54cf44c753/packages/cli/examples/wires/transactional-email.ts#L31))
- Syntax error TS1005 ([packages/cli/examples/wires/transactional-email.ts:33](https://github.com/pikkujs/pikku/blob/339bd8ac8cdcaa6c574b526a35554b54cf44c753/packages/cli/examples/wires/transactional-email.ts#L33))
- Syntax error TS1005 ([packages/cli/examples/workflows/workflow.ts:35](https://github.com/pikkujs/pikku/blob/339bd8ac8cdcaa6c574b526a35554b54cf44c753/packages/cli/examples/workflows/workflow.ts#L35))
- and 73 more

To see all 391 open checks, filter [pikkujs__pikku.csv.gz](pikkujs__pikku.csv.gz) by the outcome `Open`.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 3,472 | 37 | 0 |
| `kysely` | 0.29.10 | 1 | 438 | 52 | 211 |
| `next` | 16.5.3 | 0 | 27 | 54 | 162 |
| `ioredis` | 6.2.0 | 0 | 19 | 159 | 28 |
| `react` | 19.3.1 | 0 | 98 | 1 | 0 |
| `better-auth` | 1.7.30 | 0 | 45 | 22 | 26 |
| `jose` | 6.3.1 | 0 | 38 | 4 | 0 |
| `fastify` | 5.12.10 | 0 | 11 | 14 | 14 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 25 | 0 | 5 |
| `@aws-sdk/client-s3` | 3.1192.0 | 0 | 2 | 15 | 9 |
| `express` | 5.3.0 | 0 | 21 | 0 | 3 |
| `bullmq` | 6.7.15 | 0 | 3 | 20 | 0 |
| `@tanstack/react-router` | 1.171.0 | 0 | 17 | 3 | 0 |
| `ai` | 7.1.10 | 0 | 7 | 3 | 1 |
| `pino` | 10.4.0 | 0 | 0 | 0 | 7 |
| `@tanstack/react-query` | 5.108.7 | 0 | 6 | 0 | 0 |
| `pg-boss` | 12.42.2 | 0 | 0 | 5 | 0 |
| `cors` | 2.8.6 | 0 | 1 | 2 | 0 |
| `react-dom` | 19.3.1 | 0 | 3 | 0 | 0 |
| `elysia` | 1.4.32 | 0 | 0 | 0 | 2 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 1 |
| `vite` | 8.4.4 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **4,236** | **391** | **469** |

<details>
<summary>Results by rule (136 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 0 | 0 | 1 |
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 5 | 0 | 0 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 0 | 3 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 2 | 0 | 0 |
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 9 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 6 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 8 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 30 | 1 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 15 | 16 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 5 | 26 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 2 | 2 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 1 | 1 | 0 |
| [`BULLMQ-004`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 2 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 2 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 2 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 2 | 0 |
| [`BULLMQ-012`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L137-L141) | 0 | 0 | 1 | 0 |
| [`BULLMQ-013`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L143-L147) | 0 | 0 | 1 | 0 |
| [`BULLMQ-014`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job-scheduler.ts#L149-L153) | 0 | 0 | 1 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 0 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 1 | 0 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 2 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 3 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 6 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 3 | 0 | 3 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 8 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 6 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 7 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 2 | 5 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 7 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 2 | 5 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 1 | 4 | 0 |
| [`IOREDIS-002`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L155) | 0 | 1 | 1 | 0 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 0 | 0 | 6 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 27 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 27 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 23 | 5 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 15 | 0 | 15 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 1 | 27 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 1 | 27 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 1 | 27 | 0 |
| [`JOSE-003`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jws/flattened/sign.ts#L43-L46) | 0 | 0 | 1 | 0 |
| [`JOSE-004`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwe/flattened/encrypt.ts#L41-L44) | 0 | 0 | 1 | 0 |
| [`JOSE-008`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwk/thumbprint.ts#L70-L74) | 0 | 1 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 5 | 2 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 25 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 7 | 0 | 0 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 2 | 0 | 2 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 93 | 10 | 0 |
| [`KYSELY-003`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/raw-builder/sql.ts#L429-L441) | 1 | 17 | 42 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 323 | 0 | 209 |
| [`KYSELY-006`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L1056-L1081) | 0 | 3 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 51 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 7 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 51 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 8 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 2 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 2 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 2 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 25 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 25 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 2 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 4 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 9 | 2 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 25 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 9 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 2 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 2 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 2 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 0 | 0 | 1 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 0 | 2 | 0 |
| [`PGBOSS-002`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/docs/api/jobs.md#L12-L18) | 0 | 0 | 1 | 0 |
| [`PGBOSS-007`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L149-L157) | 0 | 0 | 1 | 0 |
| [`PGBOSS-008`](https://github.com/timgit/pg-boss/blob/4e8931d6a43221e22f6436853fbd048dd66723a4/src/attorney.ts#L171-L179) | 0 | 0 | 1 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 0 | 1 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 0 | 1 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 16 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 22 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 14 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 38 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 3 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 3 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 5 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 55 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 3 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 15 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 2 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 828 | 16 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 110 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 329 | 1 | 0 |
| [`ZOD-033`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2713-L2719) | 0 | 1 | 0 | 0 |
| [`ZOD-035`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2044-L2054) | 0 | 1 | 0 | 0 |
| [`ZOD-037`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2044-L2054) | 0 | 1 | 0 | 0 |
| [`ZOD-039`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2079-L2088) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 2,122 | 20 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `zod`, so their rules did not run.
- **No rule pack.** 343 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`0x`, `@ag-ui/client`, `@ag-ui/core`, `@ai-sdk/anthropic`, `@ai-sdk/openai`, `@ai-sdk/openai-compatible`, `@ai-sdk/provider`, `@assistant-ui/react`, `@assistant-ui/react-ag-ui`, `@ast-grep/napi`, `@aws-sdk/client-apigatewaymanagementapi`, `@aws-sdk/client-lambda`, `@aws-sdk/client-secrets-manager`, `@aws-sdk/client-sqs`, `@aws-sdk/cloudfront-signer`, `@aws-sdk/s3-request-presigner`, `@azure/functions`, `@azure/storage-queue`, `@babel/core`, `@better-auth/api-key`, `@better-auth/core`, `@better-auth/utils`, `@better-fetch/fetch`, `@cfworker/json-schema`, `@changesets/cli`, `@cloudflare/vitest-pool-workers`, `@cloudflare/workers-types`, `@electric-sql/pglite`, `@electric-sql/pglite-pgvector`, `@elysia/opentelemetry`, `@faker-js/faker`, `@inlang/paraglide-js`, `@inquirer/prompts`, `@modelcontextprotocol/client`, `@modelcontextprotocol/sdk`, `@modelcontextprotocol/server`, `@nats-io/jetstream`, `@nats-io/nats-core`, `@nats-io/transport-node`, `@next/swc-darwin-arm64`, `@openapi-contrib/json-schema-to-openapi-schema`, `@opentelemetry/exporter-trace-otlp-proto`, `@opentelemetry/sdk-trace-node`, `@pikku/addon-agile-crm`, `@pikku/addon-ai-whisper-asr`, `@pikku/addon-airtable`, `@pikku/addon-airtop`, `@pikku/addon-amqp`, `@pikku/addon-asana`, `@pikku/addon-assemblyai`, `@pikku/addon-automizy`, `@pikku/addon-autopilot`, `@pikku/addon-aws-comprehend`, `@pikku/addon-aws-lambda`, `@pikku/addon-aws-s3`, `@pikku/addon-aws-ses`, `@pikku/addon-aws-sns`, `@pikku/addon-aws-sqs`, `@pikku/addon-aws-transcribe`, `@pikku/addon-bamboo-hr`, `@pikku/addon-bannerbear`, `@pikku/addon-baserow`, `@pikku/addon-bitly`, `@pikku/addon-bitwarden`, `@pikku/addon-clearbit`, `@pikku/addon-clickup`, `@pikku/addon-clockify`, `@pikku/addon-cloudflare`, `@pikku/addon-coingecko`, `@pikku/addon-convertkit`, `@pikku/addon-copper`, `@pikku/addon-cortex`, `@pikku/addon-cratedb`, `@pikku/addon-deepl`, `@pikku/addon-dhl`, `@pikku/addon-discord`, `@pikku/addon-discourse`, `@pikku/addon-docraptor`, `@pikku/addon-dropbox`, `@pikku/addon-dropcontact`, `@pikku/addon-egoi`, `@pikku/addon-elasticsearch`, `@pikku/addon-elevenlabs`, `@pikku/addon-email-send`, `@pikku/addon-emelia`, `@pikku/addon-erpnext`, `@pikku/addon-facebook-graph-api`, `@pikku/addon-filemaker`, `@pikku/addon-flyio`, `@pikku/addon-formstack`, `@pikku/addon-freshdesk`, `@pikku/addon-ftp`, `@pikku/addon-g-suite-admin`, `@pikku/addon-ghost`, `@pikku/addon-github`, `@pikku/addon-gitlab`, `@pikku/addon-gmail`, `@pikku/addon-google-analytics`, `@pikku/addon-google-big-query`, `@pikku/addon-google-books`, `@pikku/addon-google-calendar`, `@pikku/addon-google-cloud-natural-language`, `@pikku/addon-google-cloud-storage`, `@pikku/addon-google-contacts`, `@pikku/addon-google-docs`, `@pikku/addon-google-drive`, `@pikku/addon-google-firebase-cloud-firestore`, `@pikku/addon-google-firebase-realtime-database`, `@pikku/addon-google-sheets`, `@pikku/addon-google-slides`, `@pikku/addon-google-tasks`, `@pikku/addon-gotify`, `@pikku/addon-grafana`, `@pikku/addon-grist`, `@pikku/addon-hackernews`, `@pikku/addon-harvest`, `@pikku/addon-hubspot`, `@pikku/addon-humantic-ai`, `@pikku/addon-hunter`, `@pikku/addon-iterable`, `@pikku/addon-jenkins`, `@pikku/addon-jira`, `@pikku/addon-jotform`, `@pikku/addon-keap`, `@pikku/addon-lemlist`, `@pikku/addon-linear`, `@pikku/addon-lingvanex`, `@pikku/addon-linkedin`, `@pikku/addon-mailcheck`, `@pikku/addon-mailchimp`, `@pikku/addon-mailer-lite`, `@pikku/addon-mailgun`, `@pikku/addon-mailjet`, `@pikku/addon-mandrill`, `@pikku/addon-matrix`, `@pikku/addon-mattermost`, `@pikku/addon-mautic`, `@pikku/addon-meta-conversions`, `@pikku/addon-metabase`, `@pikku/addon-microsoft-excel`, `@pikku/addon-microsoft-one-drive`, `@pikku/addon-microsoft-outlook`, `@pikku/addon-microsoft-sql`, `@pikku/addon-microsoft-teams`, `@pikku/addon-microsoft-to-do`, `@pikku/addon-mindee`, `@pikku/addon-mocean`, `@pikku/addon-monday-com`, `@pikku/addon-mqtt`, `@pikku/addon-msg91`, `@pikku/addon-nasa`, `@pikku/addon-nextcloud`, `@pikku/addon-nocodb`, `@pikku/addon-notion`, `@pikku/addon-odoo`, `@pikku/addon-onfleet`, `@pikku/addon-open-thesaurus`, `@pikku/addon-open-weather-map`, `@pikku/addon-orbit`, `@pikku/addon-paddle`, `@pikku/addon-pagerduty`, `@pikku/addon-peekalink`, `@pikku/addon-phantombuster`, `@pikku/addon-philips-hue`, `@pikku/addon-pinecone`, `@pikku/addon-plentymarkets`, `@pikku/addon-postbin`, `@pikku/addon-posthog`, `@pikku/addon-pushbullet`, `@pikku/addon-pushover`, `@pikku/addon-qdrant`, `@pikku/addon-quest-db`, `@pikku/addon-quickbase`, `@pikku/addon-quickbooks`, `@pikku/addon-quickchart`, `@pikku/addon-rabbitmq`, `@pikku/addon-raindrop`, `@pikku/addon-reddit`, `@pikku/addon-resend`, `@pikku/addon-rocketchat`, `@pikku/addon-salesforce`, `@pikku/addon-security-scorecard`, `@pikku/addon-segment`, `@pikku/addon-sendgrid`, `@pikku/addon-sendy`, `@pikku/addon-sentry`, `@pikku/addon-servicenow`, `@pikku/addon-shopify`, `@pikku/addon-signl4`, `@pikku/addon-slack`, `@pikku/addon-snowflake`, `@pikku/addon-spotify`, `@pikku/addon-storyblok`, `@pikku/addon-strapi`, `@pikku/addon-strava`, `@pikku/addon-stripe`, `@pikku/addon-survey-monkey`, `@pikku/addon-taiga`, `@pikku/addon-tapfiliate`, `@pikku/addon-telegram`, `@pikku/addon-the-hive`, `@pikku/addon-timescale-db`, `@pikku/addon-todoist`, `@pikku/addon-totp`, `@pikku/addon-trello`, `@pikku/addon-twilio`, `@pikku/addon-twist`, `@pikku/addon-twitter`, `@pikku/addon-typeform`, `@pikku/addon-typesafe`, `@pikku/addon-uplead`, `@pikku/addon-uproc`, `@pikku/addon-uptimerobot`, `@pikku/addon-url-scan-io`, `@pikku/addon-venafi-tls-protect-cloud`, `@pikku/addon-vero`, `@pikku/addon-vonage`, `@pikku/addon-webflow`, `@pikku/addon-wekan`, `@pikku/addon-whatsapp`, `@pikku/addon-wikipedia`, `@pikku/addon-wise`, `@pikku/addon-woocommerce`, `@pikku/addon-wordpress`, `@pikku/addon-yourls`, `@pikku/addon-youtube`, `@pikku/addon-zammad`, `@pikku/addon-zapier`, `@pikku/addon-zendesk`, `@pikku/addon-zoom`, `@pikku/addon-zulip`, `@playwright/test`, `@react-email/render`, `@ricky0123/vad-web`, `@standard-schema/spec`, `@stryker-mutator/instrumenter`, `@tanstack/react-start`, `@tauri-apps/api`, `@tauri-apps/cli`, `@types/autocannon`, `@types/aws-lambda`, `@types/babel__core`, `@types/better-sqlite3`, `@types/bun`, `@types/cookie`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/express-serve-static-core`, `@types/html-to-text`, `@types/ioredis-mock`, `@types/istanbul-lib-instrument`, `@types/json-schema`, `@types/node`, `@types/pg`, `@types/pngjs`, `@types/qs`, `@types/react`, `@types/react-dom`, `@types/semver`, `@types/sinon`, `@types/to-json-schema`, `@types/ws`, `@typescript/native`, `@vitest/runner`, `@vitest/snapshot`, `ajv`, `ajv-formats`, `altcha-lib`, `autocannon`, `better-call`, `better-sqlite3`, `broker-shopify-020`, `c8`, `chalk`, `chokidar`, `commander`, `concurrently`, `content-type`, `cookie`, `cron`, `cron-schedule`, `dayjs`, `entities`, `esbuild`, `eventemitter3`, `eventsource`, `fastify-plugin`, `giget`, `html-to-text`, `husky`, `ioredis-mock`, `istanbul-lib-instrument`, `jpeg-js`, `json-schema-faker`, `knip`, `kysely-codegen`, `kysely-d1`, `kysely-postgres-js`, `lint-staged`, `magic-string`, `mongodb`, `mongodb-memory-server`, `nanospinner`, `nanostores`, `npm-check-updates`, `open`, `openapi-types`, `oxc-parser`, `oxlint`, `oxlint-tsgolint`, `parse5`, `path-to-regexp`, `picoquery`, `pino-pretty`, `pinst`, `pngjs`, `postcss`, `postgres`, `prettier`, `puppeteer-core`, `qs`, `raw-body`, `react-email`, `react-markdown`, `semver`, `serverless`, `serverless-esbuild`, `serverless-offline`, `serverless-offline-sqs`, `sinon`, `sqlite-vec`, `tinyglobby`, `to-json-schema`, `ts-json-schema-generator`, `tslib`, `tsrs`, `tsx`, `typescript`, `uWebSockets.js`, `wrangler`, `ws`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/pikkujs/pikku.git
cd pikku
git checkout 339bd8ac8cdcaa6c574b526a35554b54cf44c753
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
