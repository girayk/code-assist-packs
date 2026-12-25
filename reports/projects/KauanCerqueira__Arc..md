# KauanCerqueira/Arc.

The scan reported no problems. 27 of the 1,546 checks stayed open.

| | |
|---|---|
| Project | [KauanCerqueira/Arc.](https://github.com/KauanCerqueira/Arc.) |
| Commit | [`a90b3df`](https://github.com/KauanCerqueira/Arc./tree/a90b3df39295b7c84b04ce2c952d4e5b5f290453) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 166 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,546 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 793 | The code follows the rule |
| Open | 27 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 726 | The rule does not concern this place or the installed version |
| **Total** | **1,546** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [KauanCerqueira__Arc..csv](KauanCerqueira__Arc..csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 21 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 1 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **27** | |

<details>
<summary>All 27 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-HANDLER-001` | [frontend/src/app/api/auth/set-cookie/route.ts:4](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/app/api/auth/set-cookie/route.ts#L4) | Unresolved result flow for POST |
| 2 | `NEXT-HEADER-001` | [frontend/next.config.mjs:60](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/next.config.mjs#L60) | Unresolved collection headers |
| 3 | `NEXT-ISR-001` | [frontend/src/app/api/auth/set-cookie/route.ts:4](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/app/api/auth/set-cookie/route.ts#L4) | Unsupported invocation path |
| 4 | `NEXT-LINK-001` | [frontend/src/app/(workspace)/components/header/Header.tsx:102](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/app/%28workspace%29/components/header/Header.tsx#L102) | Cannot verify next/link#default href, as |
| 5 | `NEXT-LINK-001` | [frontend/src/app/(workspace)/components/square/SquareSidebar.tsx:484](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/app/%28workspace%29/components/square/SquareSidebar.tsx#L484) | Cannot verify next/link#default href, as |
| 6 | `NEXT-LINK-001` | [frontend/src/app/(workspace)/components/square/SquareSidebar.tsx:555](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/app/%28workspace%29/components/square/SquareSidebar.tsx#L555) | Cannot verify next/link#default href, as |
| 7 | `NEXT-LINK-001` | [frontend/src/app/(workspace)/master/page.tsx:228](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/app/%28workspace%29/master/page.tsx#L228) | Cannot verify next/link#default href, as |
| 8 | `NEXT-LINK-001` | [frontend/src/app/page.tsx:177](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/app/page.tsx#L177) | Cannot verify next/link#default href, as |
| 9 | `REACT-001` | [frontend/src/app/(workspace)/components/square/SquareSidebar.tsx:946](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/app/%28workspace%29/components/square/SquareSidebar.tsx#L946) | Unresolved argument of react#createElement |
| 10 | `REACT-001` | [frontend/src/app/(workspace)/components/square/SquareSidebar.tsx:1062](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/app/%28workspace%29/components/square/SquareSidebar.tsx#L1062) | A condition decides whether react#createElement runs |
| 11 | `REACT-001` | [frontend/src/app/(workspace)/templates/study.tsx:1221](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/app/%28workspace%29/templates/study.tsx#L1221) | Unresolved argument of react#default.createElement |
| 12 | `REACT-001` | [frontend/src/app/(workspace)/templates/study.tsx:1244](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/app/%28workspace%29/templates/study.tsx#L1244) | A condition decides whether react#default.createElement runs |
| 13 | `REACT-001` | [frontend/src/app/(workspace)/templates/study.tsx:1626](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/app/%28workspace%29/templates/study.tsx#L1626) | Unresolved argument of react#default.createElement |
| 14 | `REACT-001` | [frontend/src/app/(workspace)/templates/study.tsx:1639](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/app/%28workspace%29/templates/study.tsx#L1639) | A condition decides whether react#default.createElement runs |
| 15 | `REACT-001` | [frontend/src/app/(workspace)/templates/study.tsx:1972](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/app/%28workspace%29/templates/study.tsx#L1972) | Unresolved argument of react#default.createElement |
| 16 | `TQ-QUERY-002` | [frontend/src/core/providers/query-provider.tsx:52](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/core/providers/query-provider.tsx#L52) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 17 | `TQ-QUERY-006` | [frontend/src/core/hooks/use-api.ts:91](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/core/hooks/use-api.ts#L91) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 18 | `TQ-QUERY-012` | [frontend/src/core/hooks/use-api.ts:91](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/core/hooks/use-api.ts#L91) | Cannot verify @tanstack/react-query#useQuery enabled |
| 19 | `TQ-QUERY-012` | [frontend/src/core/hooks/useAutomations.ts:32](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/core/hooks/useAutomations.ts#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 20 | `TQ-QUERY-012` | [frontend/src/core/hooks/useAutomations.ts:43](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/core/hooks/useAutomations.ts#L43) | Cannot verify @tanstack/react-query#useQuery enabled |
| 21 | `TQ-QUERY-012` | [frontend/src/core/hooks/useAutomations.ts:57](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/core/hooks/useAutomations.ts#L57) | Cannot verify @tanstack/react-query#useQuery enabled |
| 22 | `TQ-QUERY-014` | [frontend/src/core/hooks/use-api.ts:91](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/core/hooks/use-api.ts#L91) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 23 | `TQ-QUERY-015` | [frontend/src/core/hooks/use-api.ts:91](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/core/hooks/use-api.ts#L91) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 24 | `TQ-QUERY-015` | [frontend/src/core/hooks/use-api.ts:125](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/core/hooks/use-api.ts#L125) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 25 | `TQ-QUERY-016` | [frontend/src/core/hooks/use-api.ts:91](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/core/hooks/use-api.ts#L91) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 26 | `TQ-QUERY-017` | [frontend/src/core/hooks/use-api.ts:91](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/core/hooks/use-api.ts#L91) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 27 | `TQ-QUERY-019` | [frontend/src/core/hooks/use-api.ts:91](https://github.com/KauanCerqueira/Arc./blob/a90b3df39295b7c84b04ce2c952d4e5b5f290453/frontend/src/core/hooks/use-api.ts#L91) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.6 | 0 | 265 | 8 | 714 |
| `react` | 19.2.0 | 0 | 387 | 7 | 0 |
| `axios` | 1.12.2 | 0 | 98 | 0 | 5 |
| `@tanstack/react-query` | 5.90.8 | 0 | 43 | 12 | 0 |
| `zustand` | 4.5.7 | 0 | 0 | 0 | 7 |
| `react-dom` | 19.2.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.18 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **793** | **27** | **726** |

<details>
<summary>Results by rule (56 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 2 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 89 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 1 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 293 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 26 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 293 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 48 | 0 | 8 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 0 | 24 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 22 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 1 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 2 | 1 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 6 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 1 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 122 | 5 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 28 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 8 | 0 | 24 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 1 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 29 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 2 | 0 | 25 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 7 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 39 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 94 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 57 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 193 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 11 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 4 | 1 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 4 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 9 | 2 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 1 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 0 | 0 | 1 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 0 | 0 | 3 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 0 | 0 | 3 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `tailwindcss` 3.4.18 (rules cover 4.x), `zustand` 4.5.7 (rules cover 5.x).
- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 48 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@microsoft/signalr`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@tanstack/react-query-devtools`, `@tinymce/tinymce-react`, `@tiptap/extension-color`, `@tiptap/extension-font-family`, `@tiptap/extension-highlight`, `@tiptap/extension-image`, `@tiptap/extension-link`, `@tiptap/extension-placeholder`, `@tiptap/extension-text-align`, `@tiptap/extension-text-style`, `@tiptap/react`, `@tiptap/starter-kit`, `@types/node`, `@types/react`, `@types/react-dom`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `eslint`, `eslint-config-next`, `exceljs`, `framer-motion`, `jspdf`, `jspdf-autotable`, `lucide-react`, `postcss`, `react-circular-progressbar`, `react-day-picker`, `reactflow`, `recharts`, `styled-components`, `tailwind-merge`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/KauanCerqueira/Arc..git
cd Arc.
git checkout a90b3df39295b7c84b04ce2c952d4e5b5f290453
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
