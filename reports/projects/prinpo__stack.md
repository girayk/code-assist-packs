# prinpo/stack

The scan reported no problems. 22 of the 358 checks stayed open.

| | |
|---|---|
| Project | [prinpo/stack](https://github.com/prinpo/stack), "Composable Bun, Elysia, Eden, and TanStack Router integrations." |
| Commit | [`d432e93`](https://github.com/prinpo/stack/tree/d432e9319d3849a366d426b02d147a340baa3b89) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 279 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 358 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 306 | The code follows the rule |
| Open | 22 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 30 | The rule does not concern this place or the installed version |
| **Total** | **358** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [prinpo__stack.csv](prinpo__stack.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 21 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **22** | |

<details>
<summary>All 22 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-005` | [tests/auth-delivery.test.ts:103](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/tests/auth-delivery.test.ts#L103) | Cannot verify better-auth#betterAuth secrets |
| 2 | `BETTER-AUTH-005` | [tests/auth-example.test.tsx:18](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/tests/auth-example.test.tsx#L18) | Cannot verify better-auth#betterAuth secrets |
| 3 | `BETTER-AUTH-005` | [tests/auth-helpers.test.ts:102](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/tests/auth-helpers.test.ts#L102) | Cannot verify better-auth#betterAuth secrets |
| 4 | `BULLMQ-002` | [src/jobs/runtime.ts:330](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/src/jobs/runtime.ts#L330) | Unresolved argument of bullmq#Queue |
| 5 | `BULLMQ-004` | [src/jobs/runtime.ts:232](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/src/jobs/runtime.ts#L232) | A condition decides whether bullmq#QueueEvents runs |
| 6 | `TQ-QUERY-006` | [src/eden-query/options/queryOptions.ts:231](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/src/eden-query/options/queryOptions.ts#L231) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 7 | `TQ-QUERY-013` | [src/api-client.tsx:88](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/src/api-client.tsx#L88) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 8 | `TQ-QUERY-014` | [src/eden-query/options/queryOptions.ts:231](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/src/eden-query/options/queryOptions.ts#L231) | Cannot verify @tanstack/react-query#queryOptions onSuccess, onError, onSettled |
| 9 | `TQ-QUERY-016` | [src/eden-query/options/queryOptions.ts:231](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/src/eden-query/options/queryOptions.ts#L231) | Cannot verify @tanstack/react-query#queryOptions cacheTime |
| 10 | `TQ-QUERY-017` | [src/eden-query/options/queryOptions.ts:231](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/src/eden-query/options/queryOptions.ts#L231) | Cannot verify @tanstack/react-query#queryOptions keepPreviousData |
| 11 | `TQ-QUERY-019` | [src/eden-query/options/queryOptions.ts:231](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/src/eden-query/options/queryOptions.ts#L231) | Cannot verify @tanstack/react-query#queryOptions isDataEqual |
| 12 | `TQ-ROUTER-004` | [tests/i18n-routing.test.tsx:44](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/tests/i18n-routing.test.tsx#L44) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 13 | `TQ-ROUTER-005` | [src/react.tsx:13](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/src/react.tsx#L13) | Cannot verify @tanstack/react-router#RouterProvider router |
| 14 | `TQ-ROUTER-005` | [tests/i18n-routing.test.tsx:49](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/tests/i18n-routing.test.tsx#L49) | Cannot verify @tanstack/react-router#RouterProvider router |
| 15 | `TQ-ROUTER-016` | [tests/i18n-routing.test.tsx:44](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/tests/i18n-routing.test.tsx#L44) | Cannot verify @tanstack/react-router#createRouter defaultPreload |
| 16 | `TQ-ROUTER-018` | [tests/i18n-routing.test.tsx:44](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/tests/i18n-routing.test.tsx#L44) | Cannot verify @tanstack/react-router#createRouter parseSearch, stringifySearch |
| 17 | `VITE-REACT-002` | [src/vite.ts:74](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/src/vite.ts#L74) | Cannot verify @vitejs/plugin-react#default babel |
| 18 | `VITE-REACT-003` | [src/vite.ts:74](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/src/vite.ts#L74) | Cannot verify @vitejs/plugin-react#default fastRefresh, jsxPure |
| 19 | `VITE-REACT-004` | [src/vite.ts:74](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/src/vite.ts#L74) | Cannot verify @vitejs/plugin-react#default disableOxcRecommendation |
| 20 | `VITE-REACT-005` | [src/vite.ts:74](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/src/vite.ts#L74) | Cannot verify @vitejs/plugin-react#default compiler.logDiagnostics |
| 21 | `VITE-REACT-006` | [src/vite.ts:74](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/src/vite.ts#L74) | Cannot verify @vitejs/plugin-react#default compiler |
| 22 | `VITE-REACT-007` | [src/vite.ts:74](https://github.com/prinpo/stack/blob/d432e9319d3849a366d426b02d147a340baa3b89/src/vite.ts#L74) | Cannot verify @vitejs/plugin-react#default jsxImportSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 179 | 0 | 7 |
| `zod` | 4.6.7 | 0 | 79 | 0 | 0 |
| `better-auth` | 1.7.28 | 0 | 22 | 3 | 8 |
| `react` | 19.3.1 | 0 | 16 | 0 | 0 |
| `elysia` | 1.4.32 | 0 | 1 | 0 | 13 |
| `@tanstack/react-router` | 1.170.46 | 0 | 5 | 5 | 0 |
| `@tanstack/react-query` | 5.108.4 | 0 | 3 | 6 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 0 | 6 | 1 |
| `bullmq` | 6.7.10 | 0 | 0 | 2 | 1 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `drizzle-orm` | 1.0.0-rc.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **306** | **22** | **30** |

<details>
<summary>Results by rule (54 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 11 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 11 | 0 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 3 | 8 |
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 0 | 0 | 1 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`BULLMQ-004`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 13 |
| [`ELYSIA-006`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/CHANGELOG.md#L678-L678) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 6 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 3 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 36 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 0 | 0 | 1 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 3 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 36 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 3 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 33 | 0 | 3 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 20 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 9 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 3 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 36 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 7 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 66 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.5 (rules cover 0.x).
- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 35 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/parser`, `@better-auth/drizzle-adapter`, `@clack/prompts`, `@elysia/openapi`, `@elysiajs/eden`, `@elysiajs/static`, `@evlog/cli`, `@rollup/plugin-replace`, `@sinclair/typebox`, `@standard-schema/spec`, `@tanstack/react-router-devtools`, `@tanstack/router-generator`, `@tanstack/router-plugin`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/bun`, `@types/node`, `@types/react`, `@types/react-dom`, `auth`, `chalk`, `citty`, `drizzle-kit`, `evlog`, `file-type`, `generaltranslation`, `get-tsconfig`, `gt`, `gt-node`, `gt-react`, `happy-dom`, `openapi-types`, `typescript`, `varlock`, `vite-plus`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/prinpo/stack.git
cd stack
git checkout d432e9319d3849a366d426b02d147a340baa3b89
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
