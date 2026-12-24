# ogarich89/iso

The scan reported no problems. 34 of the 305 checks stayed open.

| | |
|---|---|
| Project | [ogarich89/iso](https://github.com/ogarich89/iso), "Iso is a framework for creating isomorphic single-page applications with SSR, running on Bun." |
| Commit | [`c83140c`](https://github.com/ogarich89/iso/tree/c83140c7eda3f97ffabfe63dedc818d6bc80c34a) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 91 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 305 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 193 | The code follows the rule |
| Open | 34 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 78 | The rule does not concern this place or the installed version |
| **Total** | **305** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ogarich89__iso.csv](ogarich89__iso.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 34 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **34** | |

<details>
<summary>All 34 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [src/lib/api/request.ts:45](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/lib/api/request.ts#L45) | Cannot verify axios#default baseUrl, withXsrfToken |
| 2 | `AXIOS-006` | [src/lib/session/index.ts:12](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/lib/session/index.ts#L12) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 3 | `AXIOS-007` | [src/lib/session/index.ts:17](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/lib/session/index.ts#L17) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 4 | `AXIOS-008` | [src/lib/api/request.ts:45](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/lib/api/request.ts#L45) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 5 | `AXIOS-009` | [src/lib/session/index.ts:12](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/lib/session/index.ts#L12) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 6 | `AXIOS-010` | [src/lib/session/index.ts:17](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/lib/session/index.ts#L17) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 7 | `AXIOS-011` | [src/lib/api/request.ts:45](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/lib/api/request.ts#L45) | Cannot verify axios#default validateStatus |
| 8 | `AXIOS-012` | [src/lib/session/index.ts:12](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/lib/session/index.ts#L12) | Cannot verify axios#default.get validateStatus |
| 9 | `AXIOS-013` | [src/lib/session/index.ts:17](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/lib/session/index.ts#L17) | Cannot verify axios#default.post validateStatus |
| 10 | `FASTIFY-004` | [server/index.mjs:65](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/server/index.mjs#L65) | Cannot verify fastify#default handler |
| 11 | `FASTIFY-014` | [server/index.mjs:68](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/server/index.mjs#L68) | Cannot verify fastify#default handlerTimeout |
| 12 | `FASTIFY-016` | [server/index.mjs:68](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/server/index.mjs#L68) | Cannot verify fastify#default bodyLimit |
| 13 | `FASTIFY-020` | [server/index.mjs:65](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/server/index.mjs#L65) | Cannot verify fastify#default method |
| 14 | `FASTIFY-021` | [server/index.mjs:68](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/server/index.mjs#L68) | Cannot verify fastify#default schema.body |
| 15 | `REACT-007` | [src/lib/lazyWithPreload.tsx:24](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/lib/lazyWithPreload.tsx#L24) | Unresolved argument of react#lazy |
| 16 | `TQ-QUERY-001` | [src/modules/products/product.page.tsx:11](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/modules/products/product.page.tsx#L11) | Unresolved argument of @tanstack/react-query#useQuery |
| 17 | `TQ-QUERY-001` | [src/modules/products/products.page.tsx:9](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/modules/products/products.page.tsx#L9) | Unresolved argument of @tanstack/react-query#useQuery |
| 18 | `TQ-QUERY-002` | [src/modules/products/product.page.test.tsx:14](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/modules/products/product.page.test.tsx#L14) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 19 | `TQ-QUERY-006` | [src/modules/products/product.page.tsx:11](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/modules/products/product.page.tsx#L11) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 20 | `TQ-QUERY-006` | [src/modules/products/products.page.tsx:9](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/modules/products/products.page.tsx#L9) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 21 | `TQ-QUERY-012` | [src/modules/products/product.page.tsx:11](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/modules/products/product.page.tsx#L11) | Cannot verify @tanstack/react-query#useQuery enabled |
| 22 | `TQ-QUERY-012` | [src/modules/products/products.page.tsx:9](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/modules/products/products.page.tsx#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 23 | `TQ-QUERY-014` | [src/modules/products/product.page.tsx:11](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/modules/products/product.page.tsx#L11) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 24 | `TQ-QUERY-014` | [src/modules/products/products.page.tsx:9](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/modules/products/products.page.tsx#L9) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 25 | `TQ-QUERY-015` | [src/modules/products/product.page.tsx:11](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/modules/products/product.page.tsx#L11) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 26 | `TQ-QUERY-015` | [src/modules/products/products.page.tsx:9](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/modules/products/products.page.tsx#L9) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 27 | `TQ-QUERY-016` | [src/modules/products/product.page.tsx:11](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/modules/products/product.page.tsx#L11) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 28 | `TQ-QUERY-016` | [src/modules/products/products.page.tsx:9](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/modules/products/products.page.tsx#L9) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 29 | `TQ-QUERY-017` | [src/modules/products/product.page.tsx:11](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/modules/products/product.page.tsx#L11) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 30 | `TQ-QUERY-017` | [src/modules/products/products.page.tsx:9](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/modules/products/products.page.tsx#L9) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 31 | `TQ-QUERY-019` | [src/modules/products/product.page.tsx:11](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/modules/products/product.page.tsx#L11) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 32 | `TQ-QUERY-019` | [src/modules/products/products.page.tsx:9](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/src/modules/products/products.page.tsx#L9) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 33 | `VITE-004` | [vite.config.ts:12](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/vite.config.ts#L12) | Unresolved argument of vite#loadEnv |
| 34 | `VITE-007` | [vite.config.ts:12](https://github.com/ogarich89/iso/blob/c83140c7eda3f97ffabfe63dedc818d6bc80c34a/vite.config.ts#L12) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 125 | 0 | 39 |
| `@tanstack/react-query` | 5.103.1 | 0 | 22 | 17 | 0 |
| `fastify` | 5.12.5 | 0 | 5 | 5 | 5 |
| `zod` | 4.6.5 | 0 | 14 | 0 | 0 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 10 | 0 | 3 |
| `i18next` | 26.4.2 | 0 | 0 | 0 | 12 |
| `axios` | 1.20.0 | 0 | 2 | 9 | 0 |
| `react` | 19.3.0 | 0 | 9 | 1 | 0 |
| `react-i18next` | 17.0.14 | 0 | 0 | 0 | 10 |
| `redis` | 6.2.1 | 0 | 2 | 0 | 5 |
| `vite` | 8.3.0 | 0 | 0 | 2 | 1 |
| `zustand` | 5.0.15 | 0 | 2 | 0 | 1 |
| `vitest` | 5.0.1 | 0 | 1 | 0 | 1 |
| `react-dom` | 19.3.0 | 0 | 1 | 0 | 0 |
| `react-router` | 8.4.0 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **193** | **34** | **78** |

<details>
<summary>Results by rule (82 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 2 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 1 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 1 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 0 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 0 |
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-004`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L224-L226) | 0 | 0 | 1 | 0 |
| [`FASTIFY-009`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L228-L230) | 0 | 0 | 0 | 1 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 1 | 0 | 1 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 1 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 1 | 0 | 1 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 1 |
| [`FASTIFY-020`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L667-L670) | 0 | 0 | 1 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 1 | 0 |
| [`FASTIFY-023`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L285-L294) | 0 | 1 | 0 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 2 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 0 | 0 | 1 |
| [`I18NEXT-007`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L297-L304) | 0 | 0 | 0 | 2 |
| [`I18NEXT-008`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L520-L534) | 0 | 0 | 0 | 1 |
| [`I18NEXT-012`](https://www.i18next.com/misc/migration-guide.md) | 0 | 0 | 0 | 2 |
| [`I18NEXT-013`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/CHANGELOG.md#L140-L142) | 0 | 0 | 0 | 2 |
| [`I18NEXT-014`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L194-L200) | 0 | 0 | 0 | 2 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 0 | 2 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-005`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 0 | 0 | 2 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 5 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 0 | 0 | 1 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 0 | 0 | 1 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 1 | 0 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 38 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 0 | 0 | 1 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 38 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 38 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 10 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 38 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 4 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 1 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 9 | 0 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 0 | 0 | 1 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `i18next` 26.4.2 (rules cover 27.x), `react-i18next` 17.0.14 (rules cover 18.x).
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@fastify/cookie`, `@fastify/helmet`, `@fastify/http-proxy`, `@fastify/middie`, `@fastify/session`, `@fastify/static`, `@fullhuman/postcss-purgecss`, `@sentry/bun`, `@sentry/react`, `@testing-library/dom`, `@types/node`, `@types/qs`, `@types/react`, `@types/react-dom`, `@types/serialize-javascript`, `@vitest/coverage-v8`, `autoprefixer`, `classnames`, `connect-redis`, `cssnano`, `i18next-http-backend`, `jsdom`, `knip`, `lucide-react`, `pino-pretty`, `postcss`, `postcss-combine-media-query`, `postcss-import`, `postcss-scss`, `pre-commit`, `qs`, `react-error-boundary`, `reset-css`, `sass-embedded`, `serialize-javascript`, `stylelint`, `typescript`, `vite-plugin-svgr`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ogarich89/iso.git
cd iso
git checkout c83140c7eda3f97ffabfe63dedc818d6bc80c34a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
