# DiegoIpaez/pr-review-pulse

The scan reported no problems. 37 of the 1,082 checks stayed open.

| | |
|---|---|
| Project | [DiegoIpaez/pr-review-pulse](https://github.com/DiegoIpaez/pr-review-pulse) |
| Commit | [`133309d`](https://github.com/DiegoIpaez/pr-review-pulse/tree/133309df035d837b500baa9036f3cb9367430b14) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 146 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,082 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 353 | The code follows the rule |
| Open | 37 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 692 | The rule does not concern this place or the installed version |
| **Total** | **1,082** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DiegoIpaez__pr-review-pulse.csv](DiegoIpaez__pr-review-pulse.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 17 | Another function builds it. |
| The call cannot be followed | 13 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **37** | |

<details>
<summary>All 37 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/components/ui/custom/date-range-picker.tsx:47](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/components/ui/custom/date-range-picker.tsx#L47) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [src/components/ui/custom/date-range-picker.tsx:76](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/components/ui/custom/date-range-picker.tsx#L76) | A condition decides whether date-fns#format runs |
| 3 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:56](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/auth/%5B...nextauth%5D/route.ts#L56) | Unresolved entry GET |
| 4 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:56](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/auth/%5B...nextauth%5D/route.ts#L56) | Unresolved entry POST |
| 5 | `NEXT-HANDLER-001` | [src/app/api/pull-requests/distribution/route.ts:69](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/pull-requests/distribution/route.ts#L69) | Unresolved result flow for GET |
| 6 | `NEXT-HANDLER-001` | [src/app/api/pull-requests/kpis/route.ts:39](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/pull-requests/kpis/route.ts#L39) | Unresolved result flow for GET |
| 7 | `NEXT-HANDLER-001` | [src/app/api/pull-requests/route.ts:89](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/pull-requests/route.ts#L89) | Unresolved result flow for GET |
| 8 | `NEXT-HANDLER-001` | [src/app/api/pull-requests/stats/route.ts:55](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/pull-requests/stats/route.ts#L55) | Unresolved result flow for GET |
| 9 | `NEXT-HANDLER-001` | [src/app/api/repositories/route.ts:65](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/repositories/route.ts#L65) | Unresolved result flow for GET |
| 10 | `NEXT-HANDLER-001` | [src/app/api/users/\[id\]/route.ts:37](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/users/%5Bid%5D/route.ts#L37) | Unresolved result flow for GET |
| 11 | `NEXT-HANDLER-001` | [src/app/api/users/\[id\]/route.ts:89](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/users/%5Bid%5D/route.ts#L89) | Unresolved result flow for PATCH |
| 12 | `NEXT-HANDLER-001` | [src/app/api/users/me/pull-requests/distribution/route.ts:69](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/users/me/pull-requests/distribution/route.ts#L69) | Unresolved result flow for GET |
| 13 | `NEXT-HANDLER-001` | [src/app/api/users/me/pull-requests/kpis/route.ts:39](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/users/me/pull-requests/kpis/route.ts#L39) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [src/app/api/users/me/pull-requests/route.ts:89](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/users/me/pull-requests/route.ts#L89) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [src/app/api/users/me/pull-requests/stats/route.ts:55](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/users/me/pull-requests/stats/route.ts#L55) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [src/app/api/users/route.ts:67](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/users/route.ts#L67) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [src/app/api/webhooks/github/route.ts:10](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/webhooks/github/route.ts#L10) | Unresolved result flow for POST |
| 18 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:56](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/auth/%5B...nextauth%5D/route.ts#L56) | Unresolved entry GET |
| 19 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:56](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/auth/%5B...nextauth%5D/route.ts#L56) | Unresolved entry POST |
| 20 | `NEXT-ISR-001` | [src/app/api/pull-requests/distribution/route.ts:69](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/pull-requests/distribution/route.ts#L69) | Unsupported invocation path |
| 21 | `NEXT-ISR-001` | [src/app/api/pull-requests/kpis/route.ts:39](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/pull-requests/kpis/route.ts#L39) | Unsupported invocation path |
| 22 | `NEXT-ISR-001` | [src/app/api/pull-requests/route.ts:89](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/pull-requests/route.ts#L89) | Unsupported invocation path |
| 23 | `NEXT-ISR-001` | [src/app/api/pull-requests/stats/route.ts:55](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/pull-requests/stats/route.ts#L55) | Unsupported invocation path |
| 24 | `NEXT-ISR-001` | [src/app/api/repositories/route.ts:65](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/repositories/route.ts#L65) | Unsupported invocation path |
| 25 | `NEXT-ISR-001` | [src/app/api/users/\[id\]/route.ts:37](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/users/%5Bid%5D/route.ts#L37) | Unsupported invocation path |
| 26 | `NEXT-ISR-001` | [src/app/api/users/\[id\]/route.ts:89](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/users/%5Bid%5D/route.ts#L89) | Unsupported invocation path |
| 27 | `NEXT-ISR-001` | [src/app/api/users/me/pull-requests/distribution/route.ts:69](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/users/me/pull-requests/distribution/route.ts#L69) | Unsupported invocation path |
| 28 | `NEXT-ISR-001` | [src/app/api/users/me/pull-requests/kpis/route.ts:39](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/users/me/pull-requests/kpis/route.ts#L39) | Unsupported invocation path |
| 29 | `NEXT-ISR-001` | [src/app/api/users/me/pull-requests/route.ts:89](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/users/me/pull-requests/route.ts#L89) | Unsupported invocation path |
| 30 | `NEXT-ISR-001` | [src/app/api/users/me/pull-requests/stats/route.ts:55](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/users/me/pull-requests/stats/route.ts#L55) | Unsupported invocation path |
| 31 | `NEXT-ISR-001` | [src/app/api/users/route.ts:67](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/users/route.ts#L67) | Unsupported invocation path |
| 32 | `NEXT-ISR-001` | [src/app/api/webhooks/github/route.ts:10](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/app/api/webhooks/github/route.ts#L10) | Unsupported invocation path |
| 33 | `NEXT-LINK-001` | [src/components/ui/custom/sidebar/sidebar-item.tsx:41](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/components/ui/custom/sidebar/sidebar-item.tsx#L41) | Cannot verify next/link#default href, as |
| 34 | `NEXT-LINK-001` | [src/components/ui/custom/sidebar/sidebar-item.tsx:91](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/components/ui/custom/sidebar/sidebar-item.tsx#L91) | Cannot verify next/link#default href, as |
| 35 | `NEXTAUTH-003` | [src/proxy.ts:26](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/proxy.ts#L26) | Cannot verify next-auth/jwt#getToken req |
| 36 | `RHF-001` | [src/components/ui/form.tsx:40](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 37 | `RHF-010` | [src/components/ui/form.tsx:40](https://github.com/DiegoIpaez/pr-review-pulse/blob/133309df035d837b500baa9036f3cb9367430b14/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.4 | 0 | 132 | 32 | 688 |
| `@tanstack/react-query` | 5.90.21 | 0 | 85 | 0 | 0 |
| `zod` | 4.3.6 | 0 | 81 | 0 | 0 |
| `react` | 19.2.5 | 0 | 29 | 0 | 0 |
| `axios` | 1.15.1 | 0 | 14 | 0 | 1 |
| `@prisma/client` | 7.7.0 | 0 | 8 | 0 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 3 |
| `next-auth` | 4.24.14 | 0 | 2 | 1 | 0 |
| `react-hook-form` | 7.72.1 | 0 | 1 | 2 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 2 | 0 |
| `zustand` | 5.0.12 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.5 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **353** | **37** | **692** |

<details>
<summary>Results by rule (71 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 12 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 2 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 294 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 23 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 294 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 20 | 0 | 12 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 6 | 0 | 10 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 10 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 15 | 0 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 15 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 1 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 16 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 51 | 0 | 10 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 15 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 29 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 15 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 6 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 14 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 11 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 10 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 0 | 0 | 1 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 2 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 15 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 7 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 55 | 0 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 48 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@commitlint/cli`, `@commitlint/config-conventional`, `@hookform/resolvers`, `@prisma/adapter-pg`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-tooltip`, `@tailwindcss/postcss`, `@tanstack/react-query-devtools`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/swagger-ui-react`, `class-variance-authority`, `clsx`, `cmdk`, `dotenv`, `http-status`, `husky`, `lucide-react`, `next-swagger-doc`, `next-themes`, `prisma`, `radix-ui`, `react-day-picker`, `react-markdown`, `recharts`, `remark-gfm`, `sonner`, `swagger-ui-react`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`, `winston`, `winston-daily-rotate-file`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DiegoIpaez/pr-review-pulse.git
cd pr-review-pulse
git checkout 133309df035d837b500baa9036f3cb9367430b14
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
