# apitally/apitally-js

The scan reported no problems. 38 of the 411 checks stayed open.

| | |
|---|---|
| Project | [apitally/apitally-js](https://github.com/apitally/apitally-js), "Simple API monitoring, analytics and request logging for REST APIs built with AdonisJS, Elysia, Express, Fastify, H3, Hapi, Hono, Koa and NestJS." |
| Commit | [`a81e38c`](https://github.com/apitally/apitally-js/tree/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 115 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 411 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 316 | The code follows the rule |
| Open | 38 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 57 | The rule does not concern this place or the installed version |
| **Total** | **411** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [apitally__apitally-js.csv](apitally__apitally-js.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 38 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **38** | |

<details>
<summary>All 38 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [tests/express/app.ts:56](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/express/app.ts#L56) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [tests/express/express.test.ts:166](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/express/express.test.ts#L166) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [tests/express/register.test.ts:28](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/express/register.test.ts#L28) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [tests/express/routes.test.ts:43](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/express/routes.test.ts#L43) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-022` | [tests/express/app.ts:16](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/express/app.ts#L16) | Unresolved argument of express#default |
| 6 | `FASTIFY-014` | [tests/fastify/app.ts:13](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/app.ts#L13) | Cannot verify fastify#fastify handlerTimeout |
| 7 | `FASTIFY-014` | [tests/fastify/app.ts:17](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/app.ts#L17) | Cannot verify fastify#fastify handlerTimeout |
| 8 | `FASTIFY-014` | [tests/fastify/app.ts:21](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/app.ts#L21) | Cannot verify fastify#fastify handlerTimeout |
| 9 | `FASTIFY-014` | [tests/fastify/app.ts:22](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/app.ts#L22) | Cannot verify fastify#fastify handlerTimeout |
| 10 | `FASTIFY-014` | [tests/fastify/app.ts:34](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/app.ts#L34) | Cannot verify fastify#fastify handlerTimeout |
| 11 | `FASTIFY-014` | [tests/fastify/app.ts:38](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/app.ts#L38) | Cannot verify fastify#fastify handlerTimeout |
| 12 | `FASTIFY-014` | [tests/fastify/fastify.test.ts:92](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/fastify.test.ts#L92) | Cannot verify fastify#fastify handlerTimeout |
| 13 | `FASTIFY-014` | [tests/fastify/fastify.test.ts:223](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/fastify.test.ts#L223) | Cannot verify fastify#fastify handlerTimeout |
| 14 | `FASTIFY-014` | [tests/fastify/fastify.test.ts:345](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/fastify.test.ts#L345) | Cannot verify fastify#fastify handlerTimeout |
| 15 | `FASTIFY-014` | [tests/fastify/fastify.test.ts:361](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/fastify.test.ts#L361) | Cannot verify fastify#fastify handlerTimeout |
| 16 | `FASTIFY-014` | [tests/index.test.ts:64](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/index.test.ts#L64) | Cannot verify fastify#fastify handlerTimeout |
| 17 | `FASTIFY-016` | [tests/fastify/app.ts:13](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/app.ts#L13) | Cannot verify fastify#fastify bodyLimit |
| 18 | `FASTIFY-016` | [tests/fastify/app.ts:17](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/app.ts#L17) | Cannot verify fastify#fastify bodyLimit |
| 19 | `FASTIFY-016` | [tests/fastify/app.ts:21](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/app.ts#L21) | Cannot verify fastify#fastify bodyLimit |
| 20 | `FASTIFY-016` | [tests/fastify/app.ts:22](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/app.ts#L22) | Cannot verify fastify#fastify bodyLimit |
| 21 | `FASTIFY-016` | [tests/fastify/app.ts:34](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/app.ts#L34) | Cannot verify fastify#fastify bodyLimit |
| 22 | `FASTIFY-016` | [tests/fastify/app.ts:38](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/app.ts#L38) | Cannot verify fastify#fastify bodyLimit |
| 23 | `FASTIFY-016` | [tests/fastify/fastify.test.ts:92](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/fastify.test.ts#L92) | Cannot verify fastify#fastify bodyLimit |
| 24 | `FASTIFY-016` | [tests/fastify/fastify.test.ts:223](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/fastify.test.ts#L223) | Cannot verify fastify#fastify bodyLimit |
| 25 | `FASTIFY-016` | [tests/fastify/fastify.test.ts:345](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/fastify.test.ts#L345) | Cannot verify fastify#fastify bodyLimit |
| 26 | `FASTIFY-016` | [tests/fastify/fastify.test.ts:361](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/fastify.test.ts#L361) | Cannot verify fastify#fastify bodyLimit |
| 27 | `FASTIFY-016` | [tests/index.test.ts:64](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/index.test.ts#L64) | Cannot verify fastify#fastify bodyLimit |
| 28 | `FASTIFY-021` | [tests/fastify/app.ts:13](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/app.ts#L13) | Cannot verify fastify#fastify schema.body |
| 29 | `FASTIFY-021` | [tests/fastify/app.ts:21](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/app.ts#L21) | Cannot verify fastify#fastify schema.body |
| 30 | `FASTIFY-021` | [tests/fastify/app.ts:22](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/app.ts#L22) | Cannot verify fastify#fastify schema.body |
| 31 | `FASTIFY-021` | [tests/fastify/app.ts:34](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/app.ts#L34) | Cannot verify fastify#fastify schema.body |
| 32 | `FASTIFY-021` | [tests/fastify/app.ts:38](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/app.ts#L38) | Cannot verify fastify#fastify schema.body |
| 33 | `FASTIFY-021` | [tests/fastify/fastify.test.ts:92](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/fastify.test.ts#L92) | Cannot verify fastify#fastify schema.body |
| 34 | `FASTIFY-021` | [tests/fastify/fastify.test.ts:223](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/fastify.test.ts#L223) | Cannot verify fastify#fastify schema.body |
| 35 | `FASTIFY-021` | [tests/fastify/fastify.test.ts:345](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/fastify.test.ts#L345) | Cannot verify fastify#fastify schema.body |
| 36 | `FASTIFY-021` | [tests/fastify/fastify.test.ts:361](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/fastify/fastify.test.ts#L361) | Cannot verify fastify#fastify schema.body |
| 37 | `FASTIFY-021` | [tests/index.test.ts:64](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/index.test.ts#L64) | Cannot verify fastify#fastify schema.body |
| 38 | `SENTRY-NODE-007` | [tests/sentry.test.ts:15](https://github.com/apitally/apitally-js/blob/a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398/tests/sentry.test.ts#L15) | Cannot verify @sentry/node#init sendDefaultPii, skipOpenTelemetrySetup, enableLogs, enableMetrics |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 170 | 0 | 0 |
| `fastify` | 5.12.10 | 0 | 26 | 32 | 29 |
| `vitest` | 5.1.2 | 0 | 56 | 0 | 0 |
| `express` | 5.3.0 | 0 | 39 | 5 | 5 |
| `pino` | 10.4.0 | 0 | 21 | 0 | 15 |
| `elysia` | 1.4.32 | 0 | 0 | 0 | 8 |
| `@sentry/node` | 11.28.0 | 0 | 2 | 1 | 0 |
| `@nestjs/core` | 12.7.3 | 0 | 1 | 0 | 0 |
| `hono` | 5.0.3 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.7.3 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **316** | **38** | **57** |

<details>
<summary>Results by rule (42 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 8 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 8 | 4 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 3 | 0 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 27 | 1 | 0 |
| [`FASTIFY-004`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L224-L226) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 3 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 3 | 0 | 0 |
| [`FASTIFY-009`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L228-L230) | 0 | 0 | 0 | 1 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 10 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 1 | 0 | 13 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 2 | 11 | 1 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 1 | 0 | 13 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 2 | 11 | 1 |
| [`FASTIFY-020`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L667-L670) | 0 | 1 | 0 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 1 | 10 | 0 |
| [`FASTIFY-023`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L285-L294) | 0 | 1 | 0 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 5 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 5 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 5 | 0 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 5 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 1 | 0 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 5 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 5 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 5 | 0 | 0 |
| [`SENTRY-NODE-001`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/node/package.json#L9-L11) | 0 | 1 | 0 | 0 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 0 | 1 | 0 |
| [`SENTRY-NODE-008`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/core/src/exports.ts#L190-L221) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 32 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 74 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 32 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 31 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 37 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 18 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/platform-fastify`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 38 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@adonisjs/assembler`, `@adonisjs/core`, `@arethetypeswrong/cli`, `@biomejs/biome`, `@hapi/hapi`, `@koa/bodyparser`, `@koa/router`, `@nestjs/common`, `@nestjs/platform-express`, `@opentelemetry/api`, `@opentelemetry/api-logs`, `@opentelemetry/context-async-hooks`, `@opentelemetry/core`, `@opentelemetry/instrumentation-undici`, `@opentelemetry/otlp-transformer`, `@opentelemetry/resources`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/sdk-trace-node`, `@poppinss/cliui`, `@types/compression`, `@types/express`, `@types/koa`, `@types/koa-route`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `compression`, `h3`, `knip`, `koa`, `koa-route`, `reflect-metadata`, `tsdown`, `typescript`, `undici`, `winston`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/apitally/apitally-js.git
cd apitally-js
git checkout a81e38cd1a8afb4d2b080e9d2bd93ffc83d7a398
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
