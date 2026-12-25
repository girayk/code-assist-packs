# Santa-Technologies/multirotor-ops

The scan reported 1 warning. The review could not say for certain whether it is right.

| | |
|---|---|
| Project | [Santa-Technologies/multirotor-ops](https://github.com/Santa-Technologies/multirotor-ops) |
| Commit | [`580d4ba`](https://github.com/Santa-Technologies/multirotor-ops/tree/580d4ba18c6699249a5c0cc13b8c0d249c38bf39) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 207 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,353 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 353 | The code follows the rule |
| Open | 37 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 962 | The rule does not concern this place or the installed version |
| **Total** | **1,353** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Santa-Technologies__multirotor-ops.csv](Santa-Technologies__multirotor-ops.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `DRIZZLE-008`, 1 place

| | |
|---|---|
| Rule | `DRIZZLE-008` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.4 |
| Review | Unclear |

**Problem.** sql.raw() embeds the string verbatim, so interpolated values bypass parameter binding.

**Fix.** Use sql`...` with bound parameters or sql.placeholder() instead of interpolating values into sql.raw().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 23 | It comes from other components or from a condition. |
| An export or result cannot be read | 5 | Another function builds it. |
| The call cannot be followed | 5 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **37** | |

<details>
<summary>All 37 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [app/(app)/costs/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/costs/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [app/(app)/inventory/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/inventory/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [app/(app)/orders/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/orders/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [app/(app)/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [app/(app)/parts/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/parts/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [app/(app)/products/\[productId\]/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/products/%5BproductId%5D/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [app/(app)/products/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/products/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [app/(app)/quotes/\[quoteId\]/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/quotes/%5BquoteId%5D/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [app/(app)/quotes/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/quotes/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [app/(app)/requests/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/requests/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [app/(app)/rfq/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/rfq/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-HANDLER-001` | [app/api/cron/weekly-cost/route.ts:13](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/api/cron/weekly-cost/route.ts#L13) | Unresolved result flow for GET |
| 13 | `NEXT-HANDLER-001` | [app/api/entities/\[type\]/route.ts:13](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/api/entities/%5Btype%5D/route.ts#L13) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [app/api/quotes/\[quoteId\]/pdf/route.ts:11](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/api/quotes/%5BquoteId%5D/pdf/route.ts#L11) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [app/api/webhooks/resend/route.ts:17](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/api/webhooks/resend/route.ts#L17) | Unresolved result flow for POST |
| 16 | `NEXT-HANDLER-001` | [app/auth/signout/route.ts:6](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/auth/signout/route.ts#L6) | Unresolved result flow for POST |
| 17 | `NEXT-ISR-001` | [app/api/cron/weekly-cost/route.ts:13](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/api/cron/weekly-cost/route.ts#L13) | Unresolved invocation target |
| 18 | `NEXT-ISR-001` | [app/api/entities/\[type\]/route.ts:13](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/api/entities/%5Btype%5D/route.ts#L13) | Unresolved invocation target |
| 19 | `NEXT-ISR-001` | [app/api/quotes/\[quoteId\]/pdf/route.ts:11](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/api/quotes/%5BquoteId%5D/pdf/route.ts#L11) | Unresolved invocation target |
| 20 | `NEXT-ISR-001` | [app/api/webhooks/resend/route.ts:17](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/api/webhooks/resend/route.ts#L17) | Unresolved invocation target |
| 21 | `NEXT-ISR-001` | [app/auth/signout/route.ts:6](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/auth/signout/route.ts#L6) | Unresolved invocation target |
| 22 | `NEXT-LINK-001` | [app/(app)/customers/deals/\[dealId\]/deal-detail.tsx:160](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/customers/deals/%5BdealId%5D/deal-detail.tsx#L160) | Cannot verify next/link#default href, as |
| 23 | `NEXT-LINK-001` | [components/app-sidebar.tsx:55](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/components/app-sidebar.tsx#L55) | Cannot verify next/link#default href, as |
| 24 | `NEXT-RSC-001` | [app/(app)/costs/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/costs/page.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-RSC-001` | [app/(app)/inventory/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/inventory/page.tsx#L1) | Unresolved nested view calls |
| 26 | `NEXT-RSC-001` | [app/(app)/orders/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/orders/page.tsx#L1) | Unresolved nested view calls |
| 27 | `NEXT-RSC-001` | [app/(app)/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/page.tsx#L1) | Unresolved nested view calls |
| 28 | `NEXT-RSC-001` | [app/(app)/parts/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/parts/page.tsx#L1) | Unresolved nested view calls |
| 29 | `NEXT-RSC-001` | [app/(app)/products/\[productId\]/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/products/%5BproductId%5D/page.tsx#L1) | Unresolved nested view calls |
| 30 | `NEXT-RSC-001` | [app/(app)/products/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/products/page.tsx#L1) | Unresolved nested view calls |
| 31 | `NEXT-RSC-001` | [app/(app)/quotes/\[quoteId\]/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/quotes/%5BquoteId%5D/page.tsx#L1) | Unresolved nested view calls |
| 32 | `NEXT-RSC-001` | [app/(app)/quotes/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/quotes/page.tsx#L1) | Unresolved nested view calls |
| 33 | `NEXT-RSC-001` | [app/(app)/requests/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/requests/page.tsx#L1) | Unresolved nested view calls |
| 34 | `NEXT-RSC-001` | [app/(app)/rfq/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/rfq/page.tsx#L1) | Unresolved nested view calls |
| 35 | `NEXT-SCRIPT-001` | [app/(app)/quotes/page.tsx:1](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/app/%28app%29/quotes/page.tsx#L1) | Unsupported view flow |
| 36 | `RESEND-004` | [lib/email/resend.ts:65](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/lib/email/resend.ts#L65) | Unresolved argument of resend#Resend |
| 37 | `RESEND-006` | [lib/email/resend.ts:81](https://github.com/Santa-Technologies/multirotor-ops/blob/580d4ba18c6699249a5c0cc13b8c0d249c38bf39/lib/email/resend.ts#L81) | Cannot verify resend#Resend payload, webhookSecret, headers, headers.id, headers.timestamp, headers.signature |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.6 | 0 | 255 | 35 | 962 |
| `react` | 19.3.0 | 0 | 49 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 1 | 33 | 0 | 0 |
| `vitest` | 5.1.1 | 0 | 14 | 0 | 0 |
| `resend` | 6.40.0 | 0 | 1 | 2 | 0 |
| `@supabase/supabase-js` | 2.119.2 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **353** | **37** | **962** |

<details>
<summary>Results by rule (47 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 32 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 1 | 0 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 33 | 0 | 429 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 22 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 462 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 40 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 9 | 11 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 13 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 5 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 5 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 20 | 2 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 11 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 20 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 98 | 11 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 5 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 25 | 0 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 18 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 29 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 9 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-006`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/webhooks/webhooks.ts#L130-L137) | 0 | 0 | 1 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 3 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 5 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 5 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@react-pdf/renderer`, `@supabase/ssr`, `@tailwindcss/turbopack`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `cn`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `lucide-react`, `next-themes`, `postgres`, `prettier`, `prettier-plugin-tailwindcss`, `server-only`, `shadcn`, `sonner`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Santa-Technologies/multirotor-ops.git
cd multirotor-ops
git checkout 580d4ba18c6699249a5c0cc13b8c0d249c38bf39
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
