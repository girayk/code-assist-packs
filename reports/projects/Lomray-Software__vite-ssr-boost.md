# Lomray-Software/vite-ssr-boost

The scan reported no problems. 54 of the 610 checks stayed open.

| | |
|---|---|
| Project | [Lomray-Software/vite-ssr-boost](https://github.com/Lomray-Software/vite-ssr-boost), "SSR and streaming for existing Vite + React Router apps in Data mode, without Framework mode" |
| Commit | [`c3e9d78`](https://github.com/Lomray-Software/vite-ssr-boost/tree/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 363 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 610 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 517 | The code follows the rule |
| Open | 54 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 39 | The rule does not concern this place or the installed version |
| **Total** | **610** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Lomray-Software__vite-ssr-boost.csv](Lomray-Software__vite-ssr-boost.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 50 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **54** | |

<details>
<summary>All 54 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [\_\_tests\_\_/adapters/express.ts:24](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/adapters/express.ts#L24) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [\_\_tests\_\_/adapters/express.ts:29](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/adapters/express.ts#L29) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [\_\_tests\_\_/adapters/express.ts:34](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/adapters/express.ts#L34) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [\_\_tests\_\_/adapters/express/static-files.ts:38](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/adapters/express/static-files.ts#L38) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [\_\_tests\_\_/node/serve-static.ts:185](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/node/serve-static.ts#L185) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [scripts/browser-server.mjs:34](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/scripts/browser-server.mjs#L34) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [scripts/profile-stream.mjs:92](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/scripts/profile-stream.mjs#L92) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [scripts/profile-stream.mjs:93](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/scripts/profile-stream.mjs#L93) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-019` | [src/adapters/express/static-files.ts:24](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/src/adapters/express/static-files.ts#L24) | Cannot verify express#default.static setHeaders |
| 10 | `EXPRESS-019` | [src/adapters/express/static-files.ts:78](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/src/adapters/express/static-files.ts#L78) | Cannot verify express#default.static setHeaders |
| 11 | `EXPRESS-019` | [src/adapters/express/static-files.ts:84](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/src/adapters/express/static-files.ts#L84) | Cannot verify express#default.static setHeaders |
| 12 | `FASTIFY-008` | [\_\_tests\_\_/adapters/fastify.ts:109](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/adapters/fastify.ts#L109) | Cannot verify fastify#default parseAs |
| 13 | `FASTIFY-014` | [\_\_tests\_\_/adapters/fastify.ts:10](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/adapters/fastify.ts#L10) | Cannot verify fastify#default handlerTimeout |
| 14 | `FASTIFY-014` | [\_\_tests\_\_/adapters/fastify.ts:59](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/adapters/fastify.ts#L59) | Cannot verify fastify#default handlerTimeout |
| 15 | `FASTIFY-014` | [\_\_tests\_\_/adapters/fastify.ts:86](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/adapters/fastify.ts#L86) | Cannot verify fastify#default handlerTimeout |
| 16 | `FASTIFY-014` | [\_\_tests\_\_/adapters/fastify.ts:112](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/adapters/fastify.ts#L112) | Cannot verify fastify#default handlerTimeout |
| 17 | `FASTIFY-014` | [\_\_tests\_\_/adapters/fastify.ts:121](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/adapters/fastify.ts#L121) | Cannot verify fastify#default handlerTimeout |
| 18 | `FASTIFY-014` | [\_\_tests\_\_/integration/adapter-conformance.tsx:233](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/integration/adapter-conformance.tsx#L233) | Cannot verify fastify#default handlerTimeout |
| 19 | `FASTIFY-014` | [\_\_tests\_\_/integration/adapter-loader-cancellation.tsx:78](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/integration/adapter-loader-cancellation.tsx#L78) | Cannot verify fastify#default handlerTimeout |
| 20 | `FASTIFY-014` | [\_\_tests\_\_/integration/http2.ts:37](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/integration/http2.ts#L37) | Cannot verify fastify#default handlerTimeout |
| 21 | `FASTIFY-016` | [\_\_tests\_\_/adapters/fastify.ts:10](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/adapters/fastify.ts#L10) | Cannot verify fastify#default bodyLimit |
| 22 | `FASTIFY-016` | [\_\_tests\_\_/adapters/fastify.ts:59](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/adapters/fastify.ts#L59) | Cannot verify fastify#default bodyLimit |
| 23 | `FASTIFY-016` | [\_\_tests\_\_/adapters/fastify.ts:86](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/adapters/fastify.ts#L86) | Cannot verify fastify#default bodyLimit |
| 24 | `FASTIFY-016` | [\_\_tests\_\_/adapters/fastify.ts:112](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/adapters/fastify.ts#L112) | Cannot verify fastify#default bodyLimit |
| 25 | `FASTIFY-016` | [\_\_tests\_\_/adapters/fastify.ts:121](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/adapters/fastify.ts#L121) | Cannot verify fastify#default bodyLimit |
| 26 | `FASTIFY-016` | [\_\_tests\_\_/integration/adapter-conformance.tsx:233](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/integration/adapter-conformance.tsx#L233) | Cannot verify fastify#default bodyLimit |
| 27 | `FASTIFY-016` | [\_\_tests\_\_/integration/adapter-loader-cancellation.tsx:78](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/integration/adapter-loader-cancellation.tsx#L78) | Cannot verify fastify#default bodyLimit |
| 28 | `FASTIFY-016` | [\_\_tests\_\_/integration/http2.ts:37](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/integration/http2.ts#L37) | Cannot verify fastify#default bodyLimit |
| 29 | `FASTIFY-021` | [\_\_tests\_\_/adapters/fastify.ts:86](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/adapters/fastify.ts#L86) | Cannot verify fastify#default schema.body |
| 30 | `REACT-001` | [\_\_tests\_\_/edge/render-to-stream.tsx:26](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/edge/render-to-stream.tsx#L26) | Unresolved argument of react#default.createElement |
| 31 | `REACT-006` | [\_\_fixtures\_\_/browser-template/routes.jsx:17](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__fixtures__/browser-template/routes.jsx#L17) | Unresolved argument of react#default.use |
| 32 | `REACT-006` | [\_\_helpers\_\_/data-stream.tsx:215](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__helpers__/data-stream.tsx#L215) | Unresolved argument of react#default.use |
| 33 | `REACT-DOM-001` | [src/browser/entry.tsx:150](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/src/browser/entry.tsx#L150) | A condition decides whether react-dom/client#default.createRoot runs |
| 34 | `REACT-ROUTER-005` | [\_\_tests\_\_/components/scroll-to-top.tsx:45](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/components/scroll-to-top.tsx#L45) | Unresolved argument of react-router#createBrowserRouter |
| 35 | `REACT-ROUTER-005` | [\_\_tests\_\_/components/scroll-to-top.tsx:74](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/components/scroll-to-top.tsx#L74) | Unresolved argument of react-router#createBrowserRouter |
| 36 | `REACT-ROUTER-006` | [\_\_fixtures\_\_/browser-template/server.jsx:12](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__fixtures__/browser-template/server.jsx#L12) | Unresolved argument of react-router#createStaticHandler |
| 37 | `REACT-ROUTER-006` | [\_\_helpers\_\_/request-handler.tsx:81](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__helpers__/request-handler.tsx#L81) | Unresolved argument of react-router#createStaticHandler |
| 38 | `REACT-ROUTER-006` | [scripts/profile-stream.mjs:61](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/scripts/profile-stream.mjs#L61) | Unresolved argument of react-router#createStaticHandler |
| 39 | `REACT-ROUTER-006` | [scripts/profile-stream.mjs:62](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/scripts/profile-stream.mjs#L62) | Unresolved argument of react-router#createStaticHandler |
| 40 | `REACT-ROUTER-006` | [src/adapters/express/entry.tsx:101](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/src/adapters/express/entry.tsx#L101) | Unresolved argument of react-router#createStaticHandler |
| 41 | `REACT-ROUTER-006` | [src/cloudflare.ts:174](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/src/cloudflare.ts#L174) | Unresolved argument of react-router#createStaticHandler |
| 42 | `REACT-ROUTER-006` | [src/core/entry.ts:57](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/src/core/entry.ts#L57) | Unresolved argument of react-router#createStaticHandler |
| 43 | `REACT-ROUTER-006` | [src/testing/create-handler.tsx:62](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/src/testing/create-handler.tsx#L62) | Unresolved argument of react-router#createStaticHandler |
| 44 | `REACT-ROUTER-007` | [src/core/render.tsx:441](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/src/core/render.tsx#L441) | Unresolved argument of react-router#createStaticRouter |
| 45 | `REACT-ROUTER-008` | [\_\_tests\_\_/integration/incremental-ssr.tsx:106](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/integration/incremental-ssr.tsx#L106) | A condition decides whether react-router#redirect runs |
| 46 | `REACT-ROUTER-010` | [\_\_tests\_\_/components/navigate.tsx:21](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/components/navigate.tsx#L21) | Cannot verify react-router#RouterProvider router |
| 47 | `REACT-ROUTER-010` | [\_\_tests\_\_/components/scroll-to-top.tsx:44](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/components/scroll-to-top.tsx#L44) | Cannot verify react-router#RouterProvider router |
| 48 | `REACT-ROUTER-010` | [\_\_tests\_\_/components/scroll-to-top.tsx:73](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/components/scroll-to-top.tsx#L73) | Cannot verify react-router#RouterProvider router |
| 49 | `REACT-ROUTER-010` | [src/browser/entry.tsx:145](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/src/browser/entry.tsx#L145) | Cannot verify react-router#RouterProvider router |
| 50 | `REACT-ROUTER-010` | [src/core/render.tsx:445](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/src/core/render.tsx#L445) | Cannot verify react-router#StaticRouterProvider router |
| 51 | `REACT-ROUTER-012` | [\_\_tests\_\_/components/scroll-to-top.tsx:45](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/components/scroll-to-top.tsx#L45) | Cannot verify react-router#createBrowserRouter basename, getContext, future, hydrationData, instrumentations, dataStrategy, patchRoutesOnNavigation, window |
| 52 | `REACT-ROUTER-012` | [\_\_tests\_\_/components/scroll-to-top.tsx:74](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/components/scroll-to-top.tsx#L74) | Cannot verify react-router#createBrowserRouter basename, getContext, future, hydrationData, instrumentations, dataStrategy, patchRoutesOnNavigation, window |
| 53 | `VITEST-001` | [\_\_tests\_\_/core/transform-html.ts:128](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/core/transform-html.ts#L128) | A condition decides whether vitest#vi.spyOn runs |
| 54 | `VITEST-001` | [\_\_tests\_\_/core/transform-html.ts:226](https://github.com/Lomray-Software/vite-ssr-boost/blob/c3e9d78ce31b426ccd845f2bac63c37ea7f91e49/__tests__/core/transform-html.ts#L226) | A condition decides whether vitest#vi.spyOn runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 360 | 2 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 57 | 0 | 17 |
| `react-router` | 8.5.3 | 0 | 39 | 19 | 0 |
| `fastify` | 5.12.8 | 0 | 12 | 18 | 17 |
| `express` | 5.3.0 | 0 | 28 | 11 | 4 |
| `react` | 19.3.1 | 0 | 14 | 3 | 0 |
| `vite` | 8.3.8 | 0 | 6 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 1 | 0 |
| `hono` | 4.13.23 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **517** | **54** | **39** |

<details>
<summary>Results by rule (54 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 4 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 15 | 8 | 3 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 3 | 0 | 1 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 2 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 3 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 1 | 0 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 0 | 0 |
| [`FASTIFY-008`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L62-L66) | 0 | 0 | 1 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 7 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 8 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 8 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 8 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 8 | 0 |
| [`FASTIFY-017`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L44-L82) | 0 | 1 | 0 | 0 |
| [`FASTIFY-018`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 1 | 0 | 0 |
| [`FASTIFY-019`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 0 | 0 | 1 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 1 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 5 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 0 | 2 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 1 | 2 | 0 |
| [`REACT-ROUTER-006`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L4393-L4396) | 0 | 24 | 8 | 0 |
| [`REACT-ROUTER-007`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/server.tsx#L364-L392) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 7 | 1 | 0 |
| [`REACT-ROUTER-009`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2232-L2274) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 5 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 4 | 0 | 0 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 1 | 2 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 17 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 17 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 17 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 5 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 17 | 0 | 0 |
| [`VITE-003`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/config.ts#L1480-L1499) | 0 | 5 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 172 | 2 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 103 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 15 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 66 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.23 (rules cover 5.x).
- **No rule pack.** 60 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/generator`, `@babel/parser`, `@babel/traverse`, `@babel/types`, `@cloudflare/vite-plugin`, `@cloudflare/workers-types`, `@commitlint/cli`, `@commitlint/config-conventional`, `@lomray/eslint-config`, `@lomray/eslint-config-react`, `@lomray/prettier-config`, `@playwright/test`, `@rollup/plugin-terser`, `@rollup/plugin-typescript`, `@types/babel__generator`, `@types/babel__traverse`, `@types/compression`, `@types/express`, `@types/hoist-non-react-statics`, `@types/mime-types`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/semver`, `@types/serve-static`, `@types/sinon`, `@vitest/coverage-v8`, `chalk`, `commander`, `conventional-changelog-conventionalcommits`, `devalue`, `diff`, `esbuild`, `eslint`, `globals`, `hoist-non-react-statics`, `husky`, `isbot`, `jsdom`, `json5`, `lint-staged`, `mime-types`, `miniflare`, `parse5`, `path-to-regexp`, `prettier`, `rollup`, `rollup-plugin-folder-input`, `rollup-plugin-peer-deps-external`, `rollup-plugin-preserve-shebangs`, `semantic-release`, `semver`, `serve-static`, `sinon`, `tsc-alias`, `typescript`, `typescript-eslint`, `vitepress`, `wrangler`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Lomray-Software/vite-ssr-boost.git
cd vite-ssr-boost
git checkout c3e9d78ce31b426ccd845f2bac63c37ea7f91e49
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
