# Hung1510/Eco-Faker

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [Hung1510/Eco-Faker](https://github.com/Hung1510/Eco-Faker), "Stateful, relationally-consistent fake data generator for e-commerce apps: carts, abandoned checkouts, orders, shipments, returns, anomaly injection, and schema-aware SQL/CSV output." |
| Commit | [`fd213f3`](https://github.com/Hung1510/Eco-Faker/tree/fd213f3f242685528af9c483f5a705d1be0bb592) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 195 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 352 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 141 | The code follows the rule |
| Open | 44 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 166 | The rule does not concern this place or the installed version |
| **Total** | **352** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Hung1510__Eco-Faker.csv](Hung1510__Eco-Faker.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `GRAPHQL-027`, 1 place

| | |
|---|---|
| Rule | `GRAPHQL-027` ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/type/definition.ts#L2315-L2332)) |
| Severity | Warning |
| Library | `graphql` 17.0.2 |
| Review | Confirmed by reading the code |

**Problem.** The GraphQLScalarType config hooks `serialize`, `parseValue` and `parseLiteral` are deprecated in graphql 17 (removed in v18) in favour of the coercion-model names.

**Fix.** Configure `coerceOutputValue`, `coerceInputValue` and `coerceInputLiteral` (plus `valueToLiteral`) on the scalar config instead.

<details>
<summary>The place</summary>

- [src/graphql.ts:54](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/graphql.ts#L54)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 23 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 13 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| An export or result cannot be read | 2 | Another function builds it. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **44** | |

<details>
<summary>All 44 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [src/openapi-mock.ts:206](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/openapi-mock.ts#L206) | A condition decides whether express#default runs |
| 2 | `EXPRESS-005` | [src/openapi-mock.ts:209](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/openapi-mock.ts#L209) | A condition decides whether express#default runs |
| 3 | `EXPRESS-005` | [src/serve.ts:394](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/serve.ts#L394) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-007` | [examples/express-shopify-backend/src/server.mjs:45](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/examples/express-shopify-backend/src/server.mjs#L45) | A condition decides whether express#default runs |
| 5 | `EXPRESS-007` | [examples/express-shopify-backend/src/server.mjs:60](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/examples/express-shopify-backend/src/server.mjs#L60) | A condition decides whether express#default runs |
| 6 | `EXPRESS-007` | [examples/express-shopify-backend/src/server.mjs:77](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/examples/express-shopify-backend/src/server.mjs#L77) | A condition decides whether express#default runs |
| 7 | `EXPRESS-007` | [examples/express-shopify-backend/src/server.mjs:103](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/examples/express-shopify-backend/src/server.mjs#L103) | A condition decides whether express#default runs |
| 8 | `EXPRESS-007` | [examples/express-shopify-backend/src/server.mjs:118](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/examples/express-shopify-backend/src/server.mjs#L118) | A condition decides whether express#default runs |
| 9 | `EXPRESS-007` | [src/serve.ts:387](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/serve.ts#L387) | A condition decides whether express#default.Router runs |
| 10 | `EXPRESS-022` | [src/serve.ts:299](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/serve.ts#L299) | A condition decides whether express#default runs |
| 11 | `EXPRESS-022` | [src/serve.ts:305](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/serve.ts#L305) | A condition decides whether express#default runs |
| 12 | `EXPRESS-022` | [src/serve.ts:328](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/serve.ts#L328) | Unresolved argument of express#default |
| 13 | `GRAPHQL-023` | [tests/graphql.test.ts:22](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/tests/graphql.test.ts#L22) | Cannot verify graphql#graphql schema, source |
| 14 | `GRAPHQL-023` | [tests/graphql.test.ts:30](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/tests/graphql.test.ts#L30) | Cannot verify graphql#graphql schema, source |
| 15 | `GRAPHQL-023` | [tests/graphql.test.ts:51](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/tests/graphql.test.ts#L51) | Cannot verify graphql#graphql schema, source |
| 16 | `GRAPHQL-023` | [tests/graphql.test.ts:61](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/tests/graphql.test.ts#L61) | Cannot verify graphql#graphql schema, source |
| 17 | `GRAPHQL-023` | [tests/graphql.test.ts:71](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/tests/graphql.test.ts#L71) | Cannot verify graphql#graphql schema, source |
| 18 | `GRAPHQL-023` | [tests/graphql.test.ts:82](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/tests/graphql.test.ts#L82) | Cannot verify graphql#graphql schema, source |
| 19 | `NEXT-FETCH-001` | [examples/nextjs-app-router/app/orders/page.tsx:1](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/examples/nextjs-app-router/app/orders/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-FETCH-001` | [examples/nextjs-app-router/app/products/page.tsx:1](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/examples/nextjs-app-router/app/products/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-HANDLER-001` | [examples/nextjs-app-router/app/api/orders/route.ts:5](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/examples/nextjs-app-router/app/api/orders/route.ts#L5) | Unresolved result flow for GET |
| 22 | `NEXT-HANDLER-001` | [examples/nextjs-app-router/app/api/products/route.ts:10](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/examples/nextjs-app-router/app/api/products/route.ts#L10) | Unresolved result flow for GET |
| 23 | `NEXT-ISR-001` | [examples/nextjs-app-router/app/api/orders/route.ts:5](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/examples/nextjs-app-router/app/api/orders/route.ts#L5) | Unresolved invocation target |
| 24 | `NEXT-ISR-001` | [examples/nextjs-app-router/app/api/products/route.ts:10](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/examples/nextjs-app-router/app/api/products/route.ts#L10) | Unresolved invocation target |
| 25 | `NEXT-RSC-001` | [examples/nextjs-app-router/app/orders/page.tsx:1](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/examples/nextjs-app-router/app/orders/page.tsx#L1) | Unresolved nested view calls |
| 26 | `NEXT-RSC-001` | [examples/nextjs-app-router/app/products/page.tsx:1](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/examples/nextjs-app-router/app/products/page.tsx#L1) | Unresolved nested view calls |
| 27 | `TQ-QUERY-006` | [src/react-query.ts:59](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/react-query.ts#L59) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 28 | `TQ-QUERY-006` | [src/react-query.ts:66](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/react-query.ts#L66) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 29 | `TQ-QUERY-012` | [src/react-query.ts:59](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/react-query.ts#L59) | Cannot verify @tanstack/react-query#useQuery enabled |
| 30 | `TQ-QUERY-012` | [src/react-query.ts:66](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/react-query.ts#L66) | Cannot verify @tanstack/react-query#useQuery enabled |
| 31 | `TQ-QUERY-014` | [src/react-query.ts:59](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/react-query.ts#L59) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 32 | `TQ-QUERY-014` | [src/react-query.ts:66](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/react-query.ts#L66) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 33 | `TQ-QUERY-015` | [src/react-query.ts:59](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/react-query.ts#L59) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 34 | `TQ-QUERY-015` | [src/react-query.ts:66](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/react-query.ts#L66) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 35 | `TQ-QUERY-016` | [src/react-query.ts:59](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/react-query.ts#L59) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 36 | `TQ-QUERY-016` | [src/react-query.ts:66](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/react-query.ts#L66) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 37 | `TQ-QUERY-017` | [src/react-query.ts:59](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/react-query.ts#L59) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 38 | `TQ-QUERY-017` | [src/react-query.ts:66](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/react-query.ts#L66) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 39 | `TQ-QUERY-019` | [src/react-query.ts:59](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/react-query.ts#L59) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 40 | `TQ-QUERY-019` | [src/react-query.ts:66](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/react-query.ts#L66) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 41 | `TRPC-003` | [src/trpc.ts:83](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/trpc.ts#L83) | Unresolved argument of @trpc/server#initTRPC.create |
| 42 | `TRPC-010` | [src/trpc.ts:52](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/trpc.ts#L52) | A condition decides whether @trpc/server#TRPCError runs |
| 43 | `TRPC-011` | [src/trpc.ts:52](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/trpc.ts#L52) | A condition decides whether @trpc/server#TRPCError runs |
| 44 | `TRPC-012` | [src/trpc.ts:52](https://github.com/Hung1510/Eco-Faker/blob/fd213f3f242685528af9c483f5a705d1be0bb592/src/trpc.ts#L52) | A condition decides whether @trpc/server#TRPCError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.12 | 0 | 23 | 8 | 47 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 63 |
| `express` | 5.2.1 | 0 | 42 | 12 | 6 |
| `@testing-library/react` | 16.3.2 | 0 | 29 | 0 | 5 |
| `@tanstack/react-query` | 5.101.4 | 0 | 14 | 14 | 0 |
| `vitest` | 2.1.9, 4.1.10 | 0 | 0 | 0 | 27 |
| `@vitejs/plugin-react` | 6.0.5 | 0 | 12 | 0 | 6 |
| `graphql` | 17.0.2 | 1 | 7 | 6 | 0 |
| `@trpc/server` | 11.18.0 | 0 | 7 | 4 | 2 |
| `nodemailer` | 9.0.3 | 0 | 0 | 0 | 10 |
| `react` | 19.2.4, 19.2.8 | 0 | 4 | 0 | 0 |
| `react-dom` | 19.2.4, 19.2.8 | 0 | 3 | 0 | 0 |
| `pg` | 8.22.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.2.0 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **141** | **44** | **166** |

<details>
<summary>Results by rule (88 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 2 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 6 | 3 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 6 | 6 | 0 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 3 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 27 | 3 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-023`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L232-L248) | 0 | 0 | 6 | 0 |
| [`GRAPHQL-027`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/type/definition.ts#L2315-L2332) | 1 | 0 | 0 | 0 |
| [`GRAPHQL-028`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L164-L167) | 0 | 6 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 10 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 5 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 10 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 8 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 2 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 3 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 2 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 2 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 2 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 4 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 5 | 2 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 6 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 3 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 3 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 5 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 5 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 5 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 13 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 2 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TRPC-003`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 1 | 1 | 0 |
| [`TRPC-004`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L35-L55) | 0 | 2 | 0 | 0 |
| [`TRPC-006`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 2 | 0 | 0 |
| [`TRPC-008`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 0 | 2 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 0 | 1 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 0 | 1 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 0 | 1 | 0 |
| [`TRPC-014`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 3 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 24 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 3 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 4 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 10 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 4 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 42 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `nodemailer` 9.0.3 (rules cover 10.x), `vitest` 2.1.9, 4.1.10 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `pg`, `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/client`, `@faker-js/faker`, `@modelcontextprotocol/sdk`, `@playwright/test`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/express`, `@types/js-yaml`, `@types/jsdom`, `@types/maildev`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `@types/vscode`, `@types/ws`, `@vscode/vsce`, `ajv`, `ajv-formats`, `commander`, `d3`, `esbuild`, `eslint`, `eslint-config-next`, `js-yaml`, `jsdom`, `maildev`, `msw`, `tsx`, `typescript`, `vitepress`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Hung1510/Eco-Faker.git
cd Eco-Faker
git checkout fd213f3f242685528af9c483f5a705d1be0bb592
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
