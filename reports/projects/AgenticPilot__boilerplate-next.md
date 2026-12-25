# AgenticPilot/boilerplate-next

The scan reported no problems. 36 of the 1,616 checks stayed open.

| | |
|---|---|
| Project | [AgenticPilot/boilerplate-next](https://github.com/AgenticPilot/boilerplate-next), "Boilerplate Next.js App Router, boilerplates-ui, TanStack Query, react-hook-form et zod, avec lint, tests unitaires, e2e, accessibilité et Lighthouse" |
| Commit | [`a83883f`](https://github.com/AgenticPilot/boilerplate-next/tree/a83883f9ac418dcdd2a96324f2014514976f6e09) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 308 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,616 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 472 | The code follows the rule |
| Open | 36 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,108 | The rule does not concern this place or the installed version |
| **Total** | **1,616** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AgenticPilot__boilerplate-next.csv](AgenticPilot__boilerplate-next.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 22 | It comes from other components or from a condition. |
| An export or result cannot be read | 6 | Another function builds it. |
| A configuration value cannot be read | 4 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **36** | |

<details>
<summary>All 36 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/next.config.ts#L1) | Unresolved configuration field distDir |
| 2 | `NEXT-EXPORT-001` | [next.config.ts:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/next.config.ts#L1) | Unresolved configuration combination |
| 3 | `NEXT-FETCH-001` | [src/app/\[lang\]/@languages/\[...rest\]/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/%40languages/%5B...rest%5D/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [src/app/\[lang\]/@languages/blog/\[slug\]/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/%40languages/blog/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [src/app/\[lang\]/@languages/catalogue/\[\[...slug\]\]/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/%40languages/catalogue/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [src/app/\[lang\]/@languages/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/%40languages/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [src/app/\[lang\]/@languages/produit/\[slug\]/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/%40languages/produit/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [src/app/\[lang\]/blog/\[slug\]/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/blog/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [src/app/\[lang\]/blog/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/blog/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [src/app/\[lang\]/catalogue/\[\[...slug\]\]/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/catalogue/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [src/app/\[lang\]/layout.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/layout.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [src/app/\[lang\]/panier/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/panier/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [src/app/\[lang\]/produit/\[slug\]/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/produit/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-HANDLER-001` | [src/app/api/csp-report/route.ts:3](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/api/csp-report/route.ts#L3) | Unresolved entry POST |
| 15 | `NEXT-HANDLER-001` | [src/modules/site/ui/siteTheme.ts:22](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/modules/site/ui/siteTheme.ts#L22) | Unresolved result flow for GET |
| 16 | `NEXT-HEADER-001` | [next.config.ts:26](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/next.config.ts#L26) | Unresolved collection headers |
| 17 | `NEXT-INSTRUMENT-001` | [src/instrumentation.ts:3](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/instrumentation.ts#L3) | Unresolved configuration field output |
| 18 | `NEXT-ISR-001` | [src/app/api/csp-report/route.ts:3](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/api/csp-report/route.ts#L3) | Unresolved entry POST |
| 19 | `NEXT-ISR-001` | [src/app/theme.css/route.ts:5](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/theme.css/route.ts#L5) | Unresolved invocation target |
| 20 | `NEXT-LINK-001` | [src/shared/ui/kit/Link.tsx:14](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/shared/ui/kit/Link.tsx#L14) | Cannot verify next/link#default href, as |
| 21 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/next.config.ts#L1) | Unresolved configuration combination |
| 22 | `NEXT-RENDER-001` | [src/app/\[lang\]/blog/\[slug\]/page.tsx:13](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/blog/%5Bslug%5D/page.tsx#L13) | Unresolved return for generateStaticParams |
| 23 | `NEXT-RENDER-001` | [src/app/\[lang\]/layout.tsx:14](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/layout.tsx#L14) | Unresolved return for generateStaticParams |
| 24 | `NEXT-RENDER-001` | [src/app/\[lang\]/produit/\[slug\]/page.tsx:21](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/produit/%5Bslug%5D/page.tsx#L21) | Unresolved return for generateStaticParams |
| 25 | `NEXT-RSC-001` | [src/app/\[lang\]/@languages/\[...rest\]/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/%40languages/%5B...rest%5D/page.tsx#L1) | Unresolved nested view calls |
| 26 | `NEXT-RSC-001` | [src/app/\[lang\]/@languages/blog/\[slug\]/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/%40languages/blog/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 27 | `NEXT-RSC-001` | [src/app/\[lang\]/@languages/catalogue/\[\[...slug\]\]/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/%40languages/catalogue/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 28 | `NEXT-RSC-001` | [src/app/\[lang\]/@languages/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/%40languages/page.tsx#L1) | Unresolved nested view calls |
| 29 | `NEXT-RSC-001` | [src/app/\[lang\]/@languages/produit/\[slug\]/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/%40languages/produit/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 30 | `NEXT-RSC-001` | [src/app/\[lang\]/blog/\[slug\]/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/blog/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 31 | `NEXT-RSC-001` | [src/app/\[lang\]/blog/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/blog/page.tsx#L1) | Unresolved nested view calls |
| 32 | `NEXT-RSC-001` | [src/app/\[lang\]/catalogue/\[\[...slug\]\]/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/catalogue/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 33 | `NEXT-RSC-001` | [src/app/\[lang\]/layout.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/layout.tsx#L1) | Unresolved nested view calls |
| 34 | `NEXT-RSC-001` | [src/app/\[lang\]/panier/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/panier/page.tsx#L1) | Unresolved nested view calls |
| 35 | `NEXT-RSC-001` | [src/app/\[lang\]/produit/\[slug\]/page.tsx:1](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/app/%5Blang%5D/produit/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 36 | `TQ-QUERY-002` | [src/shared/providers/Providers.tsx:24](https://github.com/AgenticPilot/boilerplate-next/blob/a83883f9ac418dcdd2a96324f2014514976f6e09/src/shared/providers/Providers.tsx#L24) | Cannot verify @tanstack/react-query#QueryClientProvider client |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.4 | 0 | 207 | 35 | 1,072 |
| `@testing-library/react` | 16.3.3 | 0 | 105 | 0 | 32 |
| `@testing-library/user-event` | 14.6.8 | 0 | 52 | 0 | 0 |
| `react` | 19.3.1 | 0 | 47 | 0 | 0 |
| `openapi-fetch` | 0.17.0 | 0 | 15 | 0 | 3 |
| `zod` | 4.6.7 | 0 | 16 | 0 | 0 |
| `@tanstack/react-query` | 5.105.3 | 0 | 14 | 1 | 0 |
| `@vitejs/plugin-react` | 6.2.1 | 0 | 6 | 0 | 1 |
| `react-hook-form` | 7.91.0 | 0 | 6 | 0 | 0 |
| `vitest` | 5.1.0 | 0 | 3 | 0 | 0 |
| `vite` | 8.3.5 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **472** | **36** | **1,108** |

<details>
<summary>Results by rule (90 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 492 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 21 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 492 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 40 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 9 | 11 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 2 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 0 | 1 | 0 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 2 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 20 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 3 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 150 | 11 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 22 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 18 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 14 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 6 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 3 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 5 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 5 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 14 | 0 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 1 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 1 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 1 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 1 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 31 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 1 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 31 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 31 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 0 | 0 | 1 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 4 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 4 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 31 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 1 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 21 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 9 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 12 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 9 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@axe-core/playwright`, `@boundaries/eslint-plugin`, `@hookform/resolvers`, `@iconify-json/lucide`, `@kewinmarchand/boilerplates-ui`, `@kewinmarchand/csp`, `@lhci/cli`, `@playwright/test`, `@sentry/nextjs`, `@tanstack/react-query-devtools`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `embla-carousel-react`, `embla-carousel-wheel-gestures`, `eslint`, `eslint-config-next`, `eslint-plugin-simple-import-sort`, `husky`, `jsdom`, `lint-staged`, `openapi-typescript`, `prettier`, `svgstore`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AgenticPilot/boilerplate-next.git
cd boilerplate-next
git checkout a83883f9ac418dcdd2a96324f2014514976f6e09
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
