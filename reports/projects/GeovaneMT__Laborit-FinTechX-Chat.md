# GeovaneMT/Laborit-FinTechX-Chat

The scan reported no problems. 36 of the 1,823 checks stayed open.

| | |
|---|---|
| Project | [GeovaneMT/Laborit-FinTechX-Chat](https://github.com/GeovaneMT/Laborit-FinTechX-Chat) |
| Commit | [`01e4b6f`](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/tree/01e4b6fe800539e5373c2e0f071a11cd62e2bdba) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 296 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,823 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 323 | The code follows the rule |
| Open | 36 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,464 | The rule does not concern this place or the installed version |
| **Total** | **1,823** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [GeovaneMT__Laborit-FinTechX-Chat.csv](GeovaneMT__Laborit-FinTechX-Chat.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 21 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The code may not run | 4 | It depends on a condition that the source does not settle. |
| An export or result cannot be read | 4 | Another function builds it. |
| The call cannot be followed | 4 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **36** | |

<details>
<summary>All 36 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [src/mocks/browser.ts:4](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/mocks/browser.ts#L4) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [src/mocks/handlers.ts:3](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/mocks/handlers.ts#L3) | Conditional module reachability |
| 3 | `NEXT-CACHE-001` | [src/mocks/browser.ts:4](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/mocks/browser.ts#L4) | Conditional module reachability |
| 4 | `NEXT-CACHE-001` | [src/mocks/handlers.ts:3](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/mocks/handlers.ts#L3) | Conditional module reachability |
| 5 | `NEXT-FETCH-001` | [src/app/\[locale\]/layout.tsx:1](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/app/%5Blocale%5D/layout.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-HANDLER-001` | [src/app/api/revalidate/route.ts:4](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/app/api/revalidate/route.ts#L4) | Unresolved result flow for POST |
| 7 | `NEXT-HANDLER-001` | [src/app/api/v1/chat/route.ts:30](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/app/api/v1/chat/route.ts#L30) | Unresolved result flow for POST |
| 8 | `NEXT-HANDLER-001` | [src/app/api/v1/me/route.ts:4](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/app/api/v1/me/route.ts#L4) | Unresolved result for GET |
| 9 | `NEXT-HANDLER-001` | [src/app/api/v1/profile/route.ts:16](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/app/api/v1/profile/route.ts#L16) | Unresolved result flow for PATCH |
| 10 | `NEXT-IMAGE-001` | [src/presentation/features/profile/components/profile-presentation.tsx:20](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/features/profile/components/profile-presentation.tsx#L20) | Cannot verify next/image#default width, height |
| 11 | `NEXT-ISR-001` | [src/app/api/revalidate/route.ts:4](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/app/api/revalidate/route.ts#L4) | Unresolved invocation target |
| 12 | `NEXT-ISR-001` | [src/app/api/v1/chat/route.ts:30](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/app/api/v1/chat/route.ts#L30) | Unsupported invocation path |
| 13 | `NEXT-ISR-001` | [src/app/api/v1/me/route.ts:3](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/app/api/v1/me/route.ts#L3) | Unresolved invocation target |
| 14 | `NEXT-ISR-001` | [src/app/api/v1/profile/route.ts:16](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/app/api/v1/profile/route.ts#L16) | Unsupported invocation path |
| 15 | `NEXT-LINK-001` | [src/presentation/features/chat/components/chat-screen.tsx:63](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/features/chat/components/chat-screen.tsx#L63) | Cannot verify next/link#default href, as |
| 16 | `NEXT-LINK-001` | [src/presentation/features/onboarding/components/onboarding-screen.tsx:42](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/features/onboarding/components/onboarding-screen.tsx#L42) | Cannot verify next/link#default href, as |
| 17 | `NEXT-LINK-001` | [src/presentation/features/preferences/components/change-password-settings.tsx:25](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/features/preferences/components/change-password-settings.tsx#L25) | Cannot verify next/link#default href, as |
| 18 | `NEXT-LINK-001` | [src/presentation/features/preferences/components/edit-info-settings.tsx:22](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/features/preferences/components/edit-info-settings.tsx#L22) | Cannot verify next/link#default href, as |
| 19 | `NEXT-LINK-001` | [src/presentation/features/preferences/components/invite-settings.tsx:22](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/features/preferences/components/invite-settings.tsx#L22) | Cannot verify next/link#default href, as |
| 20 | `NEXT-LINK-001` | [src/presentation/features/preferences/components/payment-methods-settings.tsx:25](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/features/preferences/components/payment-methods-settings.tsx#L25) | Cannot verify next/link#default href, as |
| 21 | `NEXT-LINK-001` | [src/presentation/features/profile/components/account-preferences.tsx:21](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/features/profile/components/account-preferences.tsx#L21) | Cannot verify next/link#default href, as |
| 22 | `NEXT-LINK-001` | [src/presentation/features/profile/components/account-scurity.tsx:31](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/features/profile/components/account-scurity.tsx#L31) | Cannot verify next/link#default href, as |
| 23 | `NEXT-LINK-001` | [src/presentation/features/profile/components/bottom-nav.tsx:35](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/features/profile/components/bottom-nav.tsx#L35) | Cannot verify next/link#default href, as |
| 24 | `NEXT-LINK-001` | [src/presentation/features/profile/components/customer-support.tsx:21](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/features/profile/components/customer-support.tsx#L21) | Cannot verify next/link#default href, as |
| 25 | `NEXT-LINK-001` | [src/presentation/layouts/not-found.tsx:46](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/layouts/not-found.tsx#L46) | Cannot verify next/link#default href, as |
| 26 | `NEXT-LINK-001` | [src/presentation/layouts/private-layout.tsx:30](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/layouts/private-layout.tsx#L30) | Cannot verify next/link#default href, as |
| 27 | `NEXT-LINK-001` | [src/presentation/layouts/site-footer.tsx:23](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/layouts/site-footer.tsx#L23) | Cannot verify next/link#default href, as |
| 28 | `NEXT-LINK-001` | [src/presentation/layouts/site-header.tsx:25](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/layouts/site-header.tsx#L25) | Cannot verify next/link#default href, as |
| 29 | `NEXT-LINK-001` | [src/presentation/layouts/site-header.tsx:66](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/layouts/site-header.tsx#L66) | Cannot verify next/link#default href, as |
| 30 | `NEXT-LINK-001` | [src/presentation/ui/details-item.tsx:131](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/ui/details-item.tsx#L131) | Cannot verify next/link#default href, as |
| 31 | `NEXT-REVALIDATE-001` | [src/app/api/revalidate/route.ts:11](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/app/api/revalidate/route.ts#L11) | A condition decides whether next/cache#revalidateTag runs |
| 32 | `NEXT-RSC-001` | [src/app/\[locale\]/layout.tsx:1](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/app/%5Blocale%5D/layout.tsx#L1) | Unresolved nested view calls |
| 33 | `RHF-001` | [src/presentation/ui/form.tsx:42](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/ui/form.tsx#L42) | Cannot verify react-hook-form#Controller render |
| 34 | `RHF-010` | [src/presentation/ui/form.tsx:42](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/ui/form.tsx#L42) | Cannot verify react-hook-form#Controller name |
| 35 | `TQ-QUERY-002` | [src/presentation/providers/query-provider.tsx:26](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/presentation/providers/query-provider.tsx#L26) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 36 | `TQ-QUERY-006` | [src/infra/data/tanstack/react-query/queries/me/use-get-me.query.ts:7](https://github.com/GeovaneMT/Laborit-FinTechX-Chat/blob/01e4b6fe800539e5373c2e0f071a11cd62e2bdba/src/infra/data/tanstack/react-query/queries/me/use-get-me.query.ts#L7) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.3 | 0 | 168 | 32 | 1,446 |
| `react` | 19.2.5 | 0 | 89 | 0 | 0 |
| `react-hook-form` | 7.72.1 | 0 | 25 | 2 | 0 |
| `zod` | 4.3.6 | 0 | 19 | 0 | 1 |
| `@tanstack/react-query` | 5.97.0 | 0 | 11 | 2 | 0 |
| `zustand` | 5.0.12 | 0 | 9 | 0 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `openai` | 6.34.0 | 0 | 0 | 0 | 6 |
| `vitest` | 4.1.4 | 0 | 0 | 0 | 3 |
| `@tanstack/react-form` | 1.28.6 | 0 | 2 | 0 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 2 |
| `@testing-library/react` | 16.3.2 | 0 | 0 | 0 | 0 |
| `playwright` | 1.59.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.5 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.0.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **323** | **36** | **1,464** |

<details>
<summary>Results by rule (76 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 5 | 2 | 675 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 15 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 2 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 2 | 680 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 44 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 21 | 1 | 1 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 4 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 6 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 0 | 0 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 4 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 2 | 16 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 23 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 5 | 0 | 0 |
| [`NEXT-REVALIDATE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45) | 0 | 2 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 61 | 1 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 4 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 27 | 0 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 22 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 2 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 2 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 2 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 9 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 9 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 22 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 39 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 5 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 5 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 5 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 5 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 5 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 3 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 12 | 0 | 1 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-006`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `openai` 6.34.0 (rules cover 7.x), `vitest` 4.1.4 (rules cover 5.x).
- **No matching code.** The rules for `@testing-library/react`, `playwright`, `react-dom`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 78 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@chromatic-com/storybook`, `@eslint/eslintrc`, `@hookform/resolvers`, `@netlify/plugin-nextjs`, `@next/eslint-plugin-next`, `@radix-ui/react-accessible-icon`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-slot`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/addon-onboarding`, `@storybook/addon-viewport`, `@storybook/addon-vitest`, `@storybook/nextjs-vite`, `@storybook/react`, `@storybook/test-runner`, `@tailwindcss/postcss`, `@tailwindcss/vite`, `@tanstack/react-query-devtools`, `@tanstack/react-virtual`, `@testing-library/jest-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `class-variance-authority`, `clsx`, `cmdk`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-boundaries`, `eslint-plugin-oxlint`, `eslint-plugin-react-hooks`, `eslint-plugin-simple-import-sort`, `eslint-plugin-storybook`, `eslint-plugin-unused-imports`, `groq-sdk`, `input-otp`, `jsdom`, `knip`, `ky`, `lucide-react`, `motion`, `msw`, `next-themes`, `orval`, `oxlint`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `radix-ui`, `react-day-picker`, `react-error-boundary`, `react-resizable-panels`, `recharts`, `shadcn`, `sonner`, `storybook`, `tailwind-merge`, `tailwindcss-animate`, `tw-animate-css`, `typescript`, `typescript-eslint`, `vaul`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/GeovaneMT/Laborit-FinTechX-Chat.git
cd Laborit-FinTechX-Chat
git checkout 01e4b6fe800539e5373c2e0f071a11cd62e2bdba
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
