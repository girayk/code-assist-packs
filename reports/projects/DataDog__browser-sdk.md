# DataDog/browser-sdk

The scan reported no problems. 14 of the 1,144 checks stayed open.

| | |
|---|---|
| Project | [DataDog/browser-sdk](https://github.com/DataDog/browser-sdk), "browser SDK" |
| Commit | [`f36ed92`](https://github.com/DataDog/browser-sdk/tree/f36ed92dc972c2cc80ea6a642db5c32b1aac994c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,284 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,144 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 994 | The code follows the rule |
| Open | 14 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 136 | The rule does not concern this place or the installed version |
| **Total** | **1,144** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DataDog__browser-sdk.csv](DataDog__browser-sdk.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| The code may not run | 2 | It depends on a condition that the source does not settle. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **14** | |

<details>
<summary>All 14 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [scripts/dev-server/lib/server.ts:58](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/scripts/dev-server/lib/server.ts#L58) | Unresolved condition argument of express#default |
| 2 | `NEXT-ACTION-001` | [test/apps/nextjs/app/hydration-marker.tsx:5](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/hydration-marker.tsx#L5) | Conditional module reachability |
| 3 | `NEXT-CACHE-001` | [test/apps/nextjs/app/hydration-marker.tsx:5](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/hydration-marker.tsx#L5) | Conditional module reachability |
| 4 | `NEXT-FETCH-001` | [test/apps/nextjs/app/@sidebar/guides/\[...slug\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/%40sidebar/guides/%5B...slug%5D/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [test/apps/nextjs/app/guides/\[...slug\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/guides/%5B...slug%5D/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-RSC-001` | [test/apps/nextjs/app/@sidebar/guides/\[...slug\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/%40sidebar/guides/%5B...slug%5D/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-RSC-001` | [test/apps/nextjs/app/guides/\[...slug\]/page.tsx:1](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/nextjs/app/guides/%5B...slug%5D/page.tsx#L1) | Unresolved nested view calls |
| 8 | `REACT-016` | [packages/browser-rum-react/src/domain/performance/reactComponentTracker.tsx:80](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/packages/browser-rum-react/src/domain/performance/reactComponentTracker.tsx#L80) | Unresolved argument of react#useLayoutEffect |
| 9 | `REACT-016` | [packages/browser-rum-react/src/domain/performance/reactComponentTracker.tsx:81](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/packages/browser-rum-react/src/domain/performance/reactComponentTracker.tsx#L81) | Unresolved argument of react#useEffect |
| 10 | `REACT-ROUTER-010` | [test/apps/react-router-app/app.tsx:177](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/react-router-app/app.tsx#L177) | Cannot verify react-router#RouterProvider router |
| 11 | `TQ-ROUTER-005` | [test/apps/tanstack-router-app/app.tsx:122](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/tanstack-router-app/app.tsx#L122) | Cannot verify @tanstack/react-router#RouterProvider router |
| 12 | `VITEST-001` | [packages/browser-core/test/consoleLog.ts:22](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/packages/browser-core/test/consoleLog.ts#L22) | A condition decides whether vitest#vi.spyOn runs |
| 13 | `VUE-005` | [test/apps/vue-router-app/src/main.ts:38](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/vue-router-app/src/main.ts#L38) | Unresolved argument of vue#createApp |
| 14 | `VUE-007` | [test/apps/vue-router-app/src/main.ts:40](https://github.com/DataDog/browser-sdk/blob/f36ed92dc972c2cc80ea6a642db5c32b1aac994c/test/apps/vue-router-app/src/main.ts#L40) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 670 | 1 | 0 |
| `next` | 16.5.1 | 0 | 78 | 6 | 129 |
| `react` | 19.3.1 | 0 | 172 | 2 | 0 |
| `@tanstack/react-router` | 1.171.0 | 0 | 36 | 1 | 0 |
| `express` | 5.3.0 | 0 | 15 | 1 | 3 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 10 | 0 | 2 |
| `react-dom` | 19.3.1 | 0 | 9 | 0 | 0 |
| `vue` | 3.5.47 | 0 | 2 | 2 | 0 |
| `cors` | 2.8.6 | 0 | 0 | 0 | 2 |
| `react-router` | 8.5.4 | 0 | 1 | 1 | 0 |
| `nuxt` | 4.7.1 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.2, 8.4.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **994** | **14** | **136** |

<details>
<summary>Results by rule (70 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 2 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 11 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 2 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 1 | 37 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 9 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 1 | 37 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 18 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-DYN-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 2 | 0 | 0 |
| [`NEXT-DYN-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 2 | 0 | 0 |
| [`NEXT-DYN-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 2 | 0 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-SSR`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 4 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 7 | 2 | 1 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 4 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 22 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 10 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PAGES-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103) | 0 | 4 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 7 | 2 | 1 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 10 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 3 | 0 | 11 |
| [`NEXT-SLOT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/parallel-routes.mdx#L92-L114) | 0 | 1 | 0 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NUXT-007`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/index.ts#L6-L8) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 4 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 5 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 34 | 2 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 19 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 98 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 9 | 0 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 9 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 284 | 1 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 383 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 3 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `nuxt`, so their rules did not run.
- **No rule pack.** 86 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/core-15`, `@angular/platform-browser`, `@angular/router`, `@datadog/rum-events-format`, `@datadog/webpack-plugin`, `@eslint/js`, `@mantine/core`, `@mantine/hooks`, `@microsoft/api-extractor`, `@module-federation/enhanced`, `@ngtools/webpack`, `@oxc-project/runtime`, `@playwright/test`, `@salesforce/cli`, `@shopify/web-pixels-extension`, `@tabler/icons-react`, `@types/busboy`, `@types/chrome`, `@types/cors`, `@types/express`, `@types/node`, `@types/node-forge`, `@types/react`, `@types/react-dom`, `@types/ws`, `@typescript-eslint/utils`, `@vitejs/plugin-vue`, `@vitest/browser`, `@vitest/browser-playwright`, `@vitest/browser-webdriverio`, `@vitest/coverage-istanbul`, `@vitest/ui`, `@vue/compiler-dom`, `@vue/test-utils`, `@wxt-dev/module-react`, `ajv`, `babel-loader`, `browserstack-local`, `busboy`, `chrome-webstore-upload`, `clsx`, `dd-trace`, `eslint`, `eslint-import-resolver-typescript`, `eslint-plugin-import-x`, `eslint-plugin-jsdoc`, `eslint-plugin-unicorn`, `fflate`, `globals`, `html-webpack-plugin`, `http-server`, `json-schema-to-typescript`, `minimatch`, `next-15-3`, `node-forge`, `nuxt-3`, `pako`, `prettier`, `puppeteer`, `react-is`, `react-router-dom`, `react-router-dom-6`, `react-window`, `recharts`, `release-please`, `terser-webpack-plugin`, `ts-loader`, `tsconfig-paths-webpack-plugin`, `tsdown`, `typedoc`, `typescript`, `typescript-eslint`, `undici`, `vue-router`, `vue-router-4`, `webdriverio`, `webpack`, `webpack-cli`, `webpack-dev-middleware`, `ws`, `wxt`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DataDog/browser-sdk.git
cd browser-sdk
git checkout f36ed92dc972c2cc80ea6a642db5c32b1aac994c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
