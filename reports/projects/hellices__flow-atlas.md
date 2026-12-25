# hellices/flow-atlas

The scan reported no problems. 39 of the 529 checks stayed open.

| | |
|---|---|
| Project | [hellices/flow-atlas](https://github.com/hellices/flow-atlas), "Find cross-component flow problems in a monorepo while you develop: surfaces nobody calls, calls nothing serves, undeclared boundary calls, and registry entries without a producer or consumer." |
| Commit | [`5347bd2`](https://github.com/hellices/flow-atlas/tree/5347bd26ff5b0240b8455fee934ca6e2e045f8c8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 520 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 529 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 231 | The code follows the rule |
| Open | 39 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 259 | The rule does not concern this place or the installed version |
| **Total** | **529** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [hellices__flow-atlas.csv](hellices__flow-atlas.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 13 | Another function builds it. |
| The call cannot be followed | 13 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| **Total** | **39** | |

<details>
<summary>All 39 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [fixtures/frameworks/express/src/app.js:39](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/express/src/app.js#L39) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [fixtures/frameworks/express/src/app.js:40](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/express/src/app.js#L40) | Unresolved condition argument of express#default |
| 3 | `FASTIFY-013` | [fixtures/frameworks/fastify/oracle.mjs:80](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/fastify/oracle.mjs#L80) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [fixtures/frameworks/fastify/oracle.mjs:80](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/fastify/oracle.mjs#L80) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-015` | [fixtures/frameworks/fastify/oracle.mjs:80](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/fastify/oracle.mjs#L80) | Cannot verify fastify#default bodyLimit |
| 6 | `FASTIFY-016` | [fixtures/frameworks/fastify/oracle.mjs:80](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/fastify/oracle.mjs#L80) | Cannot verify fastify#default bodyLimit |
| 7 | `FASTIFY-021` | [fixtures/frameworks/fastify/oracle.mjs:80](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/fastify/oracle.mjs#L80) | Cannot verify fastify#default schema.body |
| 8 | `NEXT-FETCH-001` | [fixtures/frameworks/nextjs/src/app/docs/\[\[...slug\]\]/page.jsx:1](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/docs/%5B%5B...slug%5D%5D/page.jsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [fixtures/frameworks/nextjs/src/app/shop/\[...slug\]/page.jsx:1](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/shop/%5B...slug%5D/page.jsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-HANDLER-001` | [fixtures/frameworks/nextjs/src/app/api/auth/\[...action\]/route.js:2](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/auth/%5B...action%5D/route.js#L2) | Unresolved result flow for GET |
| 11 | `NEXT-HANDLER-001` | [fixtures/frameworks/nextjs/src/app/api/auth/\[...action\]/route.js:2](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/auth/%5B...action%5D/route.js#L2) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [fixtures/frameworks/nextjs/src/app/api/auth/session/route.js:3](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/auth/session/route.js#L3) | Unresolved result for GET |
| 13 | `NEXT-HANDLER-001` | [fixtures/frameworks/nextjs/src/app/api/catalog/\[...path\]/route.js:2](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/catalog/%5B...path%5D/route.js#L2) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [fixtures/frameworks/nextjs/src/app/api/catalog/\[id\]/route.js:2](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/catalog/%5Bid%5D/route.js#L2) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [fixtures/frameworks/nextjs/src/app/api/files/\[...path\]/route.js:1](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/files/%5B...path%5D/route.js#L1) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [fixtures/frameworks/nextjs/src/app/api/health/route.js:1](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/health/route.js#L1) | Unresolved result for GET |
| 17 | `NEXT-HANDLER-001` | [fixtures/frameworks/nextjs/src/app/api/items/\[id\]/route.js:1](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/items/%5Bid%5D/route.js#L1) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [fixtures/frameworks/nextjs/src/app/api/items/\[id\]/route.js:6](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/items/%5Bid%5D/route.js#L6) | Unresolved result flow for PUT |
| 19 | `NEXT-HANDLER-001` | [fixtures/frameworks/nextjs/src/app/api/items/\[id\]/route.js:11](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/items/%5Bid%5D/route.js#L11) | Unresolved result flow for PATCH |
| 20 | `NEXT-HANDLER-001` | [fixtures/frameworks/nextjs/src/app/api/items/route.js:2](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/items/route.js#L2) | Unresolved result for GET |
| 21 | `NEXT-HANDLER-001` | [fixtures/frameworks/nextjs/src/app/api/items/route.js:6](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/items/route.js#L6) | Unresolved result for POST |
| 22 | `NEXT-HANDLER-001` | [fixtures/frameworks/nextjs/src/app/api/search/\[\[...filters\]\]/route.js:1](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/search/%5B%5B...filters%5D%5D/route.js#L1) | Unresolved result flow for GET |
| 23 | `NEXT-ISR-001` | [fixtures/frameworks/nextjs/src/app/api/auth/\[...action\]/route.js:7](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/auth/%5B...action%5D/route.js#L7) | Unresolved invocation target |
| 24 | `NEXT-ISR-001` | [fixtures/frameworks/nextjs/src/app/api/auth/\[...action\]/route.js:7](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/auth/%5B...action%5D/route.js#L7) | Unresolved invocation target |
| 25 | `NEXT-ISR-001` | [fixtures/frameworks/nextjs/src/app/api/auth/session/route.js:2](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/auth/session/route.js#L2) | Unresolved invocation target |
| 26 | `NEXT-ISR-001` | [fixtures/frameworks/nextjs/src/app/api/catalog/\[...path\]/route.js:2](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/catalog/%5B...path%5D/route.js#L2) | Unresolved invocation target |
| 27 | `NEXT-ISR-001` | [fixtures/frameworks/nextjs/src/app/api/catalog/\[id\]/route.js:2](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/catalog/%5Bid%5D/route.js#L2) | Unresolved invocation target |
| 28 | `NEXT-ISR-001` | [fixtures/frameworks/nextjs/src/app/api/files/\[...path\]/route.js:1](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/files/%5B...path%5D/route.js#L1) | Unresolved invocation target |
| 29 | `NEXT-ISR-001` | [fixtures/frameworks/nextjs/src/app/api/health/route.js:1](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/health/route.js#L1) | Unresolved invocation target |
| 30 | `NEXT-ISR-001` | [fixtures/frameworks/nextjs/src/app/api/items/\[id\]/route.js:1](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/items/%5Bid%5D/route.js#L1) | Unresolved invocation target |
| 31 | `NEXT-ISR-001` | [fixtures/frameworks/nextjs/src/app/api/items/\[id\]/route.js:6](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/items/%5Bid%5D/route.js#L6) | Unresolved invocation target |
| 32 | `NEXT-ISR-001` | [fixtures/frameworks/nextjs/src/app/api/items/\[id\]/route.js:11](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/items/%5Bid%5D/route.js#L11) | Unresolved invocation target |
| 33 | `NEXT-ISR-001` | [fixtures/frameworks/nextjs/src/app/api/items/route.js:1](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/items/route.js#L1) | Unresolved invocation target |
| 34 | `NEXT-ISR-001` | [fixtures/frameworks/nextjs/src/app/api/items/route.js:5](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/items/route.js#L5) | Unresolved invocation target |
| 35 | `NEXT-ISR-001` | [fixtures/frameworks/nextjs/src/app/api/search/\[\[...filters\]\]/route.js:1](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/api/search/%5B%5B...filters%5D%5D/route.js#L1) | Unresolved invocation target |
| 36 | `NEXT-RSC-001` | [fixtures/frameworks/nextjs/src/app/docs/\[\[...slug\]\]/page.jsx:1](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/docs/%5B%5B...slug%5D%5D/page.jsx#L1) | Unresolved nested view calls |
| 37 | `NEXT-RSC-001` | [fixtures/frameworks/nextjs/src/app/shop/\[...slug\]/page.jsx:1](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/frameworks/nextjs/src/app/shop/%5B...slug%5D/page.jsx#L1) | Unresolved nested view calls |
| 38 | `RTK-016` | [fixtures/clients/rtkquery/src/services/api.ts:17](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/clients/rtkquery/src/services/api.ts#L17) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 39 | `RTK-016` | [fixtures/clients/rtkquery/src/services/reports.ts:9](https://github.com/hellices/flow-atlas/blob/5347bd26ff5b0240b8455fee934ca6e2e045f8c8/fixtures/clients/rtkquery/src/services/reports.ts#L9) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.3 | 0 | 141 | 30 | 242 |
| `axios` | 1.21.0 | 0 | 21 | 0 | 5 |
| `express` | 5.3.0 | 0 | 19 | 2 | 0 |
| `vitest` | 5.0.5 | 0 | 19 | 0 | 0 |
| `openapi-fetch` | 0.17.0 | 0 | 13 | 0 | 3 |
| `@reduxjs/toolkit` | 2.13.0 | 0 | 11 | 2 | 0 |
| `fastify` | 5.12.7 | 0 | 5 | 5 | 0 |
| `elysia` | 1.4.30 | 0 | 0 | 0 | 9 |
| `astro` | 7.4.4 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 1 | 0 | 0 |
| `@nestjs/core` | 12.3.2 | 0 | 0 | 0 | 0 |
| `@sveltejs/kit` | 3.1.1 | 0 | 0 | 0 | 0 |
| `hono` | 4.13.14 | 0 | 0 | 0 | 0 |
| `nuxt` | 4.6.3 | 0 | 0 | 0 | 0 |
| `react` | 19.3.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `react-router` | 8.5.1 | 0 | 0 | 0 | 0 |
| `svelte` | 5.57.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.5 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.44 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **231** | **39** | **259** |

<details>
<summary>Results by rule (70 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 10 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 5 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 5 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 5 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 9 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 2 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 19 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 1 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 1 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 3 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 0 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 0 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 61 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 26 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 61 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 40 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-DYN-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 3 | 0 | 0 |
| [`NEXT-DYN-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 3 | 0 | 0 |
| [`NEXT-DYN-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 3 | 0 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-API`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 3 |
| [`NEXT-EXPORT-SSR`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 6 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 18 | 2 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 6 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 4 | 13 | 0 |
| [`NEXT-INTERCEPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/interception-routes.ts#L155-L210) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 4 | 13 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 20 | 0 | 0 |
| [`NEXT-PAGES-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103) | 0 | 6 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 33 | 2 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 17 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 30 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 10 | 0 | 16 |
| [`NEXT-SLOT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/parallel-routes.mdx#L92-L114) | 0 | 2 | 0 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-001`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L386-L388) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 10 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L314-L324) | 0 | 1 | 0 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 1 | 0 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 1 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 1 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 1 | 0 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 1 | 0 | 0 |
| [`RTK-013`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/createApi.ts#L460-L527) | 0 | 2 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 1 | 0 | 0 |
| [`RTK-016`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/core/buildThunks.ts#L728-L738) | 0 | 0 | 2 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 16 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 2 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.14 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/core`, `@sveltejs/kit`, `nuxt`, `react`, `react-dom`, `react-router`, `svelte`, `vite`, `vue` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@tanstack/react-query`, `@tanstack/react-router`, `axios`, `express`, `react`, `react-dom`, `react-router`, so their rules did not run.
- **No rule pack.** 49 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@adonisjs/core`, `@adonisjs/tsconfig`, `@angular/common`, `@angular/compiler`, `@angular/core`, `@astrojs/node`, `@eslint/js`, `@fastify/static`, `@hapi/hapi`, `@hey-api/client-axios`, `@hey-api/openapi-ts`, `@hono/node-server`, `@koa/router`, `@lingui/core`, `@lingui/react`, `@nestjs/common`, `@nestjs/platform-express`, `@poppinss/ts-exec`, `@react-router/dev`, `@react-router/fs-routes`, `@react-router/node`, `@react-router/serve`, `@sentry/react`, `@sveltejs/adapter-node`, `@sveltejs/vite-plugin-svelte`, `@types/express`, `@types/node`, `@types/picomatch`, `@types/react`, `ajv`, `ajv-draft-04`, `eslint`, `globals`, `isbot`, `koa`, `ky`, `ofetch`, `openapi-typescript`, `orval`, `picomatch`, `react-redux`, `react-router-dom`, `reflect-metadata`, `tslib`, `tsx`, `typescript`, `typescript-eslint`, `vue-router`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/hellices/flow-atlas.git
cd flow-atlas
git checkout 5347bd26ff5b0240b8455fee934ca6e2e045f8c8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
