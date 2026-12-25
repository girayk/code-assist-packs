# omsimos/umedu

The scan reported no problems. 28 of the 524 checks stayed open.

| | |
|---|---|
| Project | [omsimos/umedu](https://github.com/omsimos/umedu) |
| Commit | [`1cb1d5c`](https://github.com/omsimos/umedu/tree/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 67 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 524 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 129 | The code follows the rule |
| Open | 28 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 367 | The rule does not concern this place or the installed version |
| **Total** | **524** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [omsimos__umedu.csv](omsimos__umedu.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 19 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 7 | Another function builds it. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| **Total** | **28** | |

<details>
<summary>All 28 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [app/posts/\[id\]/page.tsx:1](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/posts/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-HANDLER-001` | [app/api/posts/route.ts:12](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/api/posts/route.ts#L12) | Unresolved result flow for GET |
| 3 | `NEXT-HANDLER-001` | [app/api/posts/route.ts:100](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/api/posts/route.ts#L100) | Unresolved result flow for POST |
| 4 | `NEXT-HANDLER-001` | [app/api/tags/route.ts:9](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/api/tags/route.ts#L9) | Unresolved result flow for GET |
| 5 | `NEXT-HANDLER-001` | [app/api/tags/route.ts:32](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/api/tags/route.ts#L32) | Unresolved result flow for POST |
| 6 | `NEXT-HANDLER-001` | [app/api/tags/route.ts:60](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/api/tags/route.ts#L60) | Unresolved result flow for DELETE |
| 7 | `NEXT-HANDLER-001` | [app/auth/google/callback/route.ts:20](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/auth/google/callback/route.ts#L20) | Unresolved result flow for GET |
| 8 | `NEXT-HANDLER-001` | [app/auth/google/route.ts:5](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/auth/google/route.ts#L5) | Unresolved result flow for GET |
| 9 | `NEXT-LINK-001` | [components/hover-prefetch-link.tsx:13](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/components/hover-prefetch-link.tsx#L13) | Cannot verify next/link#default href, as |
| 10 | `NEXT-RSC-001` | [app/posts/\[id\]/page.tsx:1](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/posts/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 11 | `TQ-FORM-006` | [hooks/form.tsx:101](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/hooks/form.tsx#L101) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 12 | `TQ-QUERY-001` | [app/forum/submit/components/display-tags.tsx:18](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/forum/submit/components/display-tags.tsx#L18) | Unresolved argument of @tanstack/react-query#useQuery |
| 13 | `TQ-QUERY-001` | [app/forum/submit/page.tsx:29](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/forum/submit/page.tsx#L29) | Unresolved argument of @tanstack/react-query#useQuery |
| 14 | `TQ-QUERY-002` | [app/providers.tsx:12](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/providers.tsx#L12) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 15 | `TQ-QUERY-006` | [app/forum/submit/components/display-tags.tsx:18](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/forum/submit/components/display-tags.tsx#L18) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 16 | `TQ-QUERY-006` | [app/forum/submit/page.tsx:29](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/forum/submit/page.tsx#L29) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 17 | `TQ-QUERY-012` | [app/forum/submit/components/display-tags.tsx:18](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/forum/submit/components/display-tags.tsx#L18) | Cannot verify @tanstack/react-query#useQuery enabled |
| 18 | `TQ-QUERY-012` | [app/forum/submit/page.tsx:29](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/forum/submit/page.tsx#L29) | Cannot verify @tanstack/react-query#useQuery enabled |
| 19 | `TQ-QUERY-014` | [app/forum/submit/components/display-tags.tsx:18](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/forum/submit/components/display-tags.tsx#L18) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 20 | `TQ-QUERY-014` | [app/forum/submit/page.tsx:29](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/forum/submit/page.tsx#L29) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 21 | `TQ-QUERY-015` | [app/forum/submit/components/display-tags.tsx:18](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/forum/submit/components/display-tags.tsx#L18) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 22 | `TQ-QUERY-015` | [app/forum/submit/page.tsx:29](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/forum/submit/page.tsx#L29) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 23 | `TQ-QUERY-016` | [app/forum/submit/components/display-tags.tsx:18](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/forum/submit/components/display-tags.tsx#L18) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 24 | `TQ-QUERY-016` | [app/forum/submit/page.tsx:29](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/forum/submit/page.tsx#L29) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 25 | `TQ-QUERY-017` | [app/forum/submit/components/display-tags.tsx:18](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/forum/submit/components/display-tags.tsx#L18) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 26 | `TQ-QUERY-017` | [app/forum/submit/page.tsx:29](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/forum/submit/page.tsx#L29) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 27 | `TQ-QUERY-019` | [app/forum/submit/components/display-tags.tsx:18](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/forum/submit/components/display-tags.tsx#L18) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 28 | `TQ-QUERY-019` | [app/forum/submit/page.tsx:29](https://github.com/omsimos/umedu/blob/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12/app/forum/submit/page.tsx#L29) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.6 | 0 | 85 | 10 | 331 |
| `@tanstack/react-query` | 5.90.5 | 0 | 19 | 17 | 0 |
| `drizzle-orm` | 0.44.7 | 0 | 0 | 0 | 36 |
| `zod` | 4.1.12 | 0 | 15 | 0 | 0 |
| `react` | 19.2.0 | 0 | 7 | 0 | 0 |
| `@tanstack/react-form` | 1.23.8 | 0 | 2 | 1 | 0 |
| `date-fns` | 4.1.0 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.16 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **129** | **28** | **367** |

<details>
<summary>Results by rule (59 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 5 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 0 | 0 | 3 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 16 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 5 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 0 | 0 | 5 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 1 | 0 | 135 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 10 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 136 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 4 | 0 | 12 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 5 | 1 | 2 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 5 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 7 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 7 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 17 | 1 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 3 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 8 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-REVALIDATE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 31 | 1 | 2 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 7 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 12 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 7 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 3 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-032`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 0.44.7 (rules cover 0.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 38 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@bprogress/next`, `@faker-js/faker`, `@libsql/client`, `@oslojs/crypto`, `@oslojs/encoding`, `@radix-ui/react-accordion`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@tanstack/react-pacer`, `@tanstack/react-query-devtools`, `@tanstack/react-virtual`, `@types/node`, `@types/react`, `@types/react-dom`, `arctic`, `class-variance-authority`, `clsx`, `drizzle-kit`, `drizzle-seed`, `lefthook`, `lucide-react`, `nanoid`, `next-themes`, `react-intersection-observer`, `react-markdown`, `remark-gfm`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `typescript`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/omsimos/umedu.git
cd umedu
git checkout 1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
