# YatoVoid/FullHearts

The scan reported no problems. 44 of the 1,428 checks stayed open.

| | |
|---|---|
| Project | [YatoVoid/FullHearts](https://github.com/YatoVoid/FullHearts) |
| Commit | [`08b765c`](https://github.com/YatoVoid/FullHearts/tree/08b765c2ac39b053ba7ab7caf0b5258e8a300f43) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 200 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,428 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 370 | The code follows the rule |
| Open | 44 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,014 | The rule does not concern this place or the installed version |
| **Total** | **1,428** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [YatoVoid__FullHearts.csv](YatoVoid__FullHearts.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 24 | Another function builds it. |
| The rendered output cannot be read | 11 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 3 | For example, a function builds the configuration. |
| **Total** | **44** | |

<details>
<summary>All 44 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-CONFIG-003` | [next.config.mjs:6](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/next.config.mjs#L6) | Unresolved configuration field basePath |
| 2 | `NEXT-FETCH-001` | [app/admin/page.tsx:1](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/admin/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [app/explore/\[tag\]/page.tsx:1](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/explore/%5Btag%5D/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [app/page.tsx:1](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [app/server/account/page.tsx:1](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/server/account/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [app/server/page.tsx:1](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/server/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-HANDLER-001` | [app/api/admin/children/\[id\]/route.ts:33](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/admin/children/%5Bid%5D/route.ts#L33) | Unresolved result flow for POST |
| 8 | `NEXT-HANDLER-001` | [app/api/admin/emails/\[id\]/retry/route.ts:6](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/admin/emails/%5Bid%5D/retry/route.ts#L6) | Unresolved result flow for POST |
| 9 | `NEXT-HANDLER-001` | [app/api/admin/login/challenge/route.ts:6](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/admin/login/challenge/route.ts#L6) | Unresolved result flow for POST |
| 10 | `NEXT-HANDLER-001` | [app/api/admin/login/route.ts:25](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/admin/login/route.ts#L25) | Unresolved result flow for POST |
| 11 | `NEXT-HANDLER-001` | [app/api/admin/logout/route.ts:3](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/admin/logout/route.ts#L3) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [app/api/admin/realms/\[id\]/sync/route.ts:8](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/admin/realms/%5Bid%5D/sync/route.ts#L8) | Unresolved result flow for POST |
| 13 | `NEXT-HANDLER-001` | [app/api/admin/realms/route.ts:10](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/admin/realms/route.ts#L10) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [app/api/loader-version/route.ts:56](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/loader-version/route.ts#L56) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [app/api/manifest-deps/route.ts:39](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/manifest-deps/route.ts#L39) | Unresolved result flow for POST |
| 16 | `NEXT-HANDLER-001` | [app/api/register/route.ts:2](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/register/route.ts#L2) | Unresolved result for POST |
| 17 | `NEXT-HANDLER-001` | [app/api/server/auth/logout/route.ts:5](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/server/auth/logout/route.ts#L5) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [app/api/server/auth/request-code/route.ts:7](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/server/auth/request-code/route.ts#L7) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [app/api/server/auth/verify-code/route.ts:10](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/server/auth/verify-code/route.ts#L10) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [app/api/server/billing/cancel/route.ts:5](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/server/billing/cancel/route.ts#L5) | Unresolved result flow for POST |
| 21 | `NEXT-HANDLER-001` | [app/api/server/billing/checkout/route.ts:14](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/server/billing/checkout/route.ts#L14) | Unresolved result flow for POST |
| 22 | `NEXT-HANDLER-001` | [app/api/server/billing/portal/route.ts:5](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/server/billing/portal/route.ts#L5) | Unresolved result flow for POST |
| 23 | `NEXT-HANDLER-001` | [app/api/server/mc-username/route.ts:8](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/server/mc-username/route.ts#L8) | Unresolved result flow for POST |
| 24 | `NEXT-HANDLER-001` | [app/api/server/pay/checkout/route.ts:8](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/server/pay/checkout/route.ts#L8) | Unresolved result flow for POST |
| 25 | `NEXT-HANDLER-001` | [app/api/server/pay/info/route.ts:5](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/server/pay/info/route.ts#L5) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [app/api/server/register/route.ts:11](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/server/register/route.ts#L11) | Unresolved result flow for POST |
| 27 | `NEXT-HANDLER-001` | [app/api/stripe/webhook/route.ts:6](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/stripe/webhook/route.ts#L6) | Unresolved result flow for POST |
| 28 | `NEXT-HANDLER-001` | [app/api/sync/v1/report/route.ts:6](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/sync/v1/report/route.ts#L6) | Unresolved result flow for POST |
| 29 | `NEXT-HANDLER-001` | [app/api/sync/v1/whitelist/route.ts:7](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/api/sync/v1/whitelist/route.ts#L7) | Unresolved result flow for GET |
| 30 | `NEXT-INSTRUMENT-001` | [instrumentation.ts:1](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/instrumentation.ts#L1) | Unresolved configuration field output |
| 31 | `NEXT-LINK-001` | [components/SiteHeader.tsx:25](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/components/SiteHeader.tsx#L25) | Cannot verify next/link#default href, as |
| 32 | `NEXT-LOCALE-001` | [next.config.mjs:1](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/next.config.mjs#L1) | Unresolved configuration combination |
| 33 | `NEXT-RENDER-001` | [app/explore/\[tag\]/page.tsx:7](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/explore/%5Btag%5D/page.tsx#L7) | Unresolved return for generateStaticParams |
| 34 | `NEXT-RSC-001` | [app/admin/page.tsx:1](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/admin/page.tsx#L1) | Unresolved nested view calls |
| 35 | `NEXT-RSC-001` | [app/explore/\[tag\]/page.tsx:1](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/explore/%5Btag%5D/page.tsx#L1) | Unresolved nested view calls |
| 36 | `NEXT-RSC-001` | [app/page.tsx:1](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/page.tsx#L1) | Unresolved nested view calls |
| 37 | `NEXT-RSC-001` | [app/server/account/page.tsx:1](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/server/account/page.tsx#L1) | Unresolved nested view calls |
| 38 | `NEXT-RSC-001` | [app/server/page.tsx:1](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/server/page.tsx#L1) | Unresolved nested view calls |
| 39 | `NEXT-SCRIPT-001` | [app/quiz/page.tsx:1](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/app/quiz/page.tsx#L1) | Unsupported view flow |
| 40 | `STRIPE-002` | [lib/billing.ts:23](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/lib/billing.ts#L23) | Unresolved argument of stripe#default |
| 41 | `STRIPE-003` | [lib/billing.ts:23](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/lib/billing.ts#L23) | Unresolved argument of stripe#default |
| 42 | `STRIPE-008` | [lib/billing.ts:23](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/lib/billing.ts#L23) | Unresolved argument of stripe#default |
| 43 | `STRIPE-009` | [lib/billing.ts:23](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/lib/billing.ts#L23) | Cannot verify stripe#default authenticator, apiVersion, typescript, maxNetworkRetries, httpAgent, httpClient, timeout, host, port, protocol, telemetry, emitEven |
| 44 | `STRIPE-010` | [lib/billing.ts:23](https://github.com/YatoVoid/FullHearts/blob/08b765c2ac39b053ba7ab7caf0b5258e8a300f43/lib/billing.ts#L23) | Cannot verify stripe#default appInfo |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.19 | 0 | 279 | 39 | 985 |
| `react` | 19.2.7 | 0 | 88 | 0 | 0 |
| `vitest` | 2.1.9 | 0 | 0 | 0 | 21 |
| `stripe` | 23.0.0 | 0 | 3 | 5 | 2 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `react-dom` | 19.2.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **370** | **44** | **1,014** |

<details>
<summary>Results by rule (43 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 400 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 44 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 400 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 10 | 0 | 46 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 18 | 5 | 5 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 2 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 20 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 23 | 0 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 23 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 69 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 28 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 86 | 5 | 5 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 23 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 51 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 1 | 25 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 26 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 10 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 52 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 1 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 1 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 1 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 1 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 1 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 19 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `vitest` 2.1.9 (rules cover 5.x).
- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`, `@types/react`, `@types/react-dom`, `eslint`, `eslint-config-next`, `fflate`, `jsdom`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/YatoVoid/FullHearts.git
cd FullHearts
git checkout 08b765c2ac39b053ba7ab7caf0b5258e8a300f43
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
