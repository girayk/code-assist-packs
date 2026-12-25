# z1m1n/glyphnav

The scan reported no problems. 26 of the 900 checks stayed open.

| | |
|---|---|
| Project | [z1m1n/glyphnav](https://github.com/z1m1n/glyphnav), "Animate navigation: random glyphs resolve into the destination URL right in the address bar. Framework-agnostic core with Vue Router, React Router, Solid Router, TanStack Router (React & Solid), Angul" |
| Commit | [`171b7b5`](https://github.com/z1m1n/glyphnav/tree/171b7b5c3172d41336a36e77fb99536b2210ee69) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 128 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 900 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 411 | The code follows the rule |
| Open | 26 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 463 | The rule does not concern this place or the installed version |
| **Total** | **900** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [z1m1n__glyphnav.csv](z1m1n__glyphnav.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 20 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| A configuration value cannot be read | 1 | For example, a function builds the configuration. |
| **Total** | **26** | |

<details>
<summary>All 26 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-CONFIG-003` | [demo/next/next.config.mjs:13](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/demo/next/next.config.mjs#L13) | Unresolved configuration field basePath |
| 2 | `REACT-001` | [src/next/index.tsx:530](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/src/next/index.tsx#L530) | A condition decides whether react#createElement runs |
| 3 | `REACT-001` | [test/next.test.tsx:141](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/test/next.test.tsx#L141) | A condition decides whether react#createElement runs |
| 4 | `REACT-002` | [src/next/index.tsx:529](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/src/next/index.tsx#L529) | A condition decides whether react#cloneElement runs |
| 5 | `REACT-002` | [test/next.test.tsx:140](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/test/next.test.tsx#L140) | A condition decides whether react#cloneElement runs |
| 6 | `REACT-019` | [src/next/index.tsx:426](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/src/next/index.tsx#L426) | A condition decides whether react#Children.only runs |
| 7 | `REACT-ROUTER-010` | [test/browser/fixture/main.jsx:59](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/test/browser/fixture/main.jsx#L59) | Cannot verify react-router#RouterProvider router |
| 8 | `REACT-ROUTER-010` | [test/react-router.test.tsx:186](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/test/react-router.test.tsx#L186) | Cannot verify react-router#RouterProvider router |
| 9 | `REACT-ROUTER-010` | [test/react-router.test.tsx:240](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/test/react-router.test.tsx#L240) | Cannot verify react-router#RouterProvider router |
| 10 | `REACT-ROUTER-010` | [test/react-router.test.tsx:280](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/test/react-router.test.tsx#L280) | Cannot verify react-router#RouterProvider router |
| 11 | `REACT-ROUTER-010` | [test/react-router.test.tsx:327](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/test/react-router.test.tsx#L327) | Cannot verify react-router#RouterProvider router |
| 12 | `REACT-ROUTER-010` | [test/react-router.test.tsx:378](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/test/react-router.test.tsx#L378) | Cannot verify react-router#RouterProvider router |
| 13 | `TQ-ROUTER-004` | [demo/tanstack-router/react/main.tsx:342](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/demo/tanstack-router/react/main.tsx#L342) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 14 | `TQ-ROUTER-004` | [test/tanstack-react-router.test.tsx:65](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/test/tanstack-react-router.test.tsx#L65) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 15 | `TQ-ROUTER-004` | [test/tanstack-react-router.test.tsx:149](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/test/tanstack-react-router.test.tsx#L149) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 16 | `TQ-ROUTER-004` | [test/tanstack-react-router.test.tsx:193](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/test/tanstack-react-router.test.tsx#L193) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 17 | `TQ-ROUTER-005` | [demo/tanstack-router/react/main.tsx:350](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/demo/tanstack-router/react/main.tsx#L350) | Cannot verify @tanstack/react-router#RouterProvider router |
| 18 | `TQ-ROUTER-005` | [test/tanstack-react-router.test.tsx:70](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/test/tanstack-react-router.test.tsx#L70) | Cannot verify @tanstack/react-router#RouterProvider router |
| 19 | `TQ-ROUTER-005` | [test/tanstack-react-router.test.tsx:154](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/test/tanstack-react-router.test.tsx#L154) | Cannot verify @tanstack/react-router#RouterProvider router |
| 20 | `TQ-ROUTER-005` | [test/tanstack-react-router.test.tsx:195](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/test/tanstack-react-router.test.tsx#L195) | Cannot verify @tanstack/react-router#RouterProvider router |
| 21 | `VITE-001` | [test/browser/astro-picker.config.mjs:5](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/test/browser/astro-picker.config.mjs#L5) | Unresolved argument of vite#mergeConfig |
| 22 | `VUE-005` | [demo/vue-router/main.ts:91](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/demo/vue-router/main.ts#L91) | Unresolved argument of vue#createApp |
| 23 | `VUE-007` | [demo/vue-router/main.ts:91](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/demo/vue-router/main.ts#L91) | Unresolved argument of vue#createApp |
| 24 | `VUE-007` | [demo/vue-router/main.ts:91](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/demo/vue-router/main.ts#L91) | Unresolved argument of vue#createApp |
| 25 | `VUE-007` | [test/vue-router.test.ts:98](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/test/vue-router.test.ts#L98) | Unresolved argument of vue#createApp |
| 26 | `VUE-007` | [test/vue-router.test.ts:108](https://github.com/z1m1n/glyphnav/blob/171b7b5c3172d41336a36e77fb99536b2210ee69/test/vue-router.test.ts#L108) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.6 | 0 | 29 | 1 | 418 |
| `@testing-library/react` | 16.3.3 | 0 | 130 | 0 | 43 |
| `vitest` | 5.1.1 | 0 | 78 | 0 | 0 |
| `react` | 19.3.1 | 0 | 67 | 5 | 0 |
| `@tanstack/react-router` | 1.170.46 | 0 | 56 | 8 | 0 |
| `react-router` | 8.5.3 | 0 | 21 | 6 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 11 | 0 | 2 |
| `vue` | 3.5.46 | 0 | 7 | 5 | 0 |
| `astro` | 7.4.13 | 0 | 4 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 3 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 2 | 1 | 0 |
| `@sveltejs/kit` | 3.4.0 | 0 | 1 | 0 | 0 |
| `nuxt` | 4.7.0 | 0 | 1 | 0 | 0 |
| `svelte` | 5.59.1 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **411** | **26** | **463** |

<details>
<summary>Results by rule (73 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 2 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-009`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/core/middleware/defineMiddleware.ts#L3-L5) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 198 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 4 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 198 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 10 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 1 | 0 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 5 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 4 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 1 | 0 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 5 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 6 | 0 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 5 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 4 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 1 | 0 | 0 |
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 5 | 2 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 2 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 25 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 33 | 0 | 0 |
| [`REACT-019`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L455-L462) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 3 | 0 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 6 | 0 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 2 | 0 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 6 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 6 | 0 | 0 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 6 | 0 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-001`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L197-L199) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 43 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 43 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 43 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 43 | 0 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 11 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 11 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 11 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 4 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 4 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 4 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 11 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 4 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 4 | 0 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 1 | 0 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 15 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 33 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 9 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 19 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 3 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 2 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 2 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 4 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 35 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular/common`, `@angular/compiler`, `@angular/core`, `@angular/platform-browser`, `@angular/router`, `@astrojs/check`, `@playwright/test`, `@solidjs/router`, `@stylistic/eslint-plugin`, `@sveltejs/adapter-static`, `@sveltejs/vite-plugin-svelte`, `@tanstack/solid-router`, `@testing-library/dom`, `@testing-library/preact`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript/native`, `@vitejs/plugin-vue`, `@vitest/coverage-v8`, `jsdom`, `marked`, `npm-run-all2`, `oxfmt`, `oxlint`, `preact`, `preact-iso`, `solid-js`, `sugar-high`, `svelte-check`, `tsrs`, `typescript`, `vite-plugin-solid`, `vue-router`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/z1m1n/glyphnav.git
cd glyphnav
git checkout 171b7b5c3172d41336a36e77fb99536b2210ee69
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
