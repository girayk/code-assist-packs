# awilixify/awilixify

The scan reported no problems. 12 of the 154 checks stayed open.

| | |
|---|---|
| Project | [awilixify/awilixify](https://github.com/awilixify/awilixify), "Awilixify core and integrations with shared development tooling." |
| Commit | [`77ae4e4`](https://github.com/awilixify/awilixify/tree/77ae4e4a261e5defa04abb5e4e93e373fbc0bcb2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 439 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 154 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 96 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 46 | The rule does not concern this place or the installed version |
| **Total** | **154** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [awilixify__awilixify.csv](awilixify__awilixify.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-003` | [packages/fastify/test/fastify-module.test.ts:419](https://github.com/awilixify/awilixify/blob/77ae4e4a261e5defa04abb5e4e93e373fbc0bcb2/packages/fastify/test/fastify-module.test.ts#L419) | Unresolved argument of fastify#default |
| 2 | `FASTIFY-014` | [packages/fastify/test/fastify-module.test.ts:369](https://github.com/awilixify/awilixify/blob/77ae4e4a261e5defa04abb5e4e93e373fbc0bcb2/packages/fastify/test/fastify-module.test.ts#L369) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-016` | [packages/fastify/test/fastify-module.test.ts:369](https://github.com/awilixify/awilixify/blob/77ae4e4a261e5defa04abb5e4e93e373fbc0bcb2/packages/fastify/test/fastify-module.test.ts#L369) | Cannot verify fastify#default bodyLimit |
| 4 | `FASTIFY-021` | [packages/fastify/test/fastify-module.test.ts:369](https://github.com/awilixify/awilixify/blob/77ae4e4a261e5defa04abb5e4e93e373fbc0bcb2/packages/fastify/test/fastify-module.test.ts#L369) | Cannot verify fastify#default schema.body |
| 5 | `IOREDIS-009` | [packages/distributed-lock/test/stores/stores.integration.test.ts:14](https://github.com/awilixify/awilixify/blob/77ae4e4a261e5defa04abb5e4e93e373fbc0bcb2/packages/distributed-lock/test/stores/stores.integration.test.ts#L14) | Cannot verify ioredis#Redis protocol |
| 6 | `IOREDIS-010` | [packages/distributed-lock/test/stores/stores.integration.test.ts:14](https://github.com/awilixify/awilixify/blob/77ae4e4a261e5defa04abb5e4e93e373fbc0bcb2/packages/distributed-lock/test/stores/stores.integration.test.ts#L14) | Cannot verify ioredis#Redis sentinels |
| 7 | `IOREDIS-016` | [packages/distributed-lock/test/stores/stores.integration.test.ts:14](https://github.com/awilixify/awilixify/blob/77ae4e4a261e5defa04abb5e4e93e373fbc0bcb2/packages/distributed-lock/test/stores/stores.integration.test.ts#L14) | Cannot verify ioredis#Redis retryStrategy |
| 8 | `IOREDIS-017` | [packages/distributed-lock/test/stores/stores.integration.test.ts:14](https://github.com/awilixify/awilixify/blob/77ae4e4a261e5defa04abb5e4e93e373fbc0bcb2/packages/distributed-lock/test/stores/stores.integration.test.ts#L14) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 9 | `IOREDIS-019` | [packages/distributed-lock/test/stores/stores.integration.test.ts:14](https://github.com/awilixify/awilixify/blob/77ae4e4a261e5defa04abb5e4e93e373fbc0bcb2/packages/distributed-lock/test/stores/stores.integration.test.ts#L14) | Cannot verify ioredis#Redis himportFieldsets |
| 10 | `TQ-QUERY-002` | [packages/react/examples/react-tanstack/src/modules/app/App.tsx:22](https://github.com/awilixify/awilixify/blob/77ae4e4a261e5defa04abb5e4e93e373fbc0bcb2/packages/react/examples/react-tanstack/src/modules/app/App.tsx#L22) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 11 | `TQ-ROUTER-004` | [packages/react/examples/react-tanstack/src/modules/app/app-router.ts:41](https://github.com/awilixify/awilixify/blob/77ae4e4a261e5defa04abb5e4e93e373fbc0bcb2/packages/react/examples/react-tanstack/src/modules/app/app-router.ts#L41) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 12 | `TQ-ROUTER-005` | [packages/react/examples/react-tanstack/src/modules/app/App.tsx:23](https://github.com/awilixify/awilixify/blob/77ae4e4a261e5defa04abb5e4e93e373fbc0bcb2/packages/react/examples/react-tanstack/src/modules/app/App.tsx#L23) | Cannot verify @tanstack/react-router#RouterProvider router |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pino` | 10.4.0 | 0 | 13 | 0 | 22 |
| `@tanstack/react-query` | 5.101.4 | 0 | 26 | 1 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 19 | 0 | 6 |
| `@tanstack/react-router` | 1.170.23 | 0 | 20 | 2 | 0 |
| `fastify` | 5.12.8 | 0 | 11 | 4 | 4 |
| `ioredis` | 6.1.1 | 0 | 1 | 5 | 2 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 6 |
| `express` | 4.22.1 | 0 | 0 | 0 | 6 |
| `kysely` | 0.29.8 | 0 | 2 | 0 | 0 |
| `react` | 19.2.8 | 0 | 2 | 0 | 0 |
| `bullmq` | 6.7.8 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 1 | 0 | 0 |
| `vite` | 7.3.6, 8.3.8 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **96** | **12** | **46** |

<details>
<summary>Results by rule (64 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 3 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 1 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 7 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 2 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 1 | 1 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 2 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 1 | 1 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 1 | 1 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 4 | 0 | 1 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 1 | 0 | 4 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 5 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 5 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 5 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 4 | 0 | 1 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 4 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 6 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 6 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 6 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 4 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `express` 4.22.1 (rules cover 5.x), `vite` 7.3.6 (rules cover 8.x).
- **No matching code.** The rules for `vite`, `vitest` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `bullmq`, `fastify`, `kysely`, `pg`, `vitest`, so their rules did not run.
- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@asyncapi/modelina`, `@biomejs/biome`, `@fastify/cors`, `@fastify/rate-limit`, `@fastify/swagger`, `@fastify/swagger-ui`, `@fastify/type-provider-typebox`, `@shikijs/vitepress-twoslash`, `@sinclair/typebox`, `@swc/core`, `@testing-library/dom`, `@types/express`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/swagger-ui-express`, `@vitest/coverage-v8`, `ajv`, `amqp-connection-manager`, `amqplib`, `awilix`, `bentocache`, `cache-manager`, `cockatiel`, `concurrently`, `del-cli`, `dotenv`, `emittery`, `happy-dom`, `jscpd`, `keyv`, `knip`, `swagger-ui-express`, `toad-scheduler`, `ts-morph`, `tstyche`, `tsx`, `typescript`, `unplugin-swc`, `vitepress`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/awilixify/awilixify.git
cd awilixify
git checkout 77ae4e4a261e5defa04abb5e4e93e373fbc0bcb2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
