# mcheemaa/rendi

The scan reported no problems. 41 of the 2,223 checks stayed open.

| | |
|---|---|
| Project | [mcheemaa/rendi](https://github.com/mcheemaa/rendi), "Questions become interfaces: a chat agent whose answers are live, steerable instruments over ClickHouse, on Trigger.dev durable sessions." |
| Commit | [`08c39b1`](https://github.com/mcheemaa/rendi/tree/08c39b1fbd2b9ee524ab719cda1d8272d713d247) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 266 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,223 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 680 | The code follows the rule |
| Open | 41 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,502 | The rule does not concern this place or the installed version |
| **Total** | **2,223** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mcheemaa__rendi.csv](mcheemaa__rendi.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 12 | Another function builds it. |
| The call cannot be followed | 11 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 8 | It comes from other components or from a condition. |
| **Total** | **41** | |

<details>
<summary>All 41 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AI-SDK-009` | [trigger/chat.ts:102](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/trigger/chat.ts#L102) | Cannot verify ai#streamText prompt, messages |
| 2 | `NEXT-ACTION-001` | [app/actions.ts:67](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/actions.ts#L67) | Unresolved use server contract |
| 3 | `NEXT-FETCH-001` | [app/(app)/c/\[id\]/page.tsx:1](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/%28app%29/c/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [app/(app)/layout.tsx:1](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/%28app%29/layout.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [app/(render)/internal/canvas/\[id\]/render/page.tsx:1](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/%28render%29/internal/canvas/%5Bid%5D/render/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [app/(share)/s/\[id\]/page.tsx:1](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/%28share%29/s/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-HANDLER-001` | [app/api/canvas/\[id\]/ops/route.ts:12](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/canvas/%5Bid%5D/ops/route.ts#L12) | Unresolved result flow for GET |
| 8 | `NEXT-HANDLER-001` | [app/api/canvas/\[id\]/ops/route.ts:21](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/canvas/%5Bid%5D/ops/route.ts#L21) | Unresolved result flow for POST |
| 9 | `NEXT-HANDLER-001` | [app/api/conversations/\[id\]/messages/route.ts:8](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/conversations/%5Bid%5D/messages/route.ts#L8) | Unresolved result flow for GET |
| 10 | `NEXT-HANDLER-001` | [app/api/datasets/\[slug\]/route.ts:7](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/datasets/%5Bslug%5D/route.ts#L7) | Unresolved result flow for GET |
| 11 | `NEXT-HANDLER-001` | [app/api/doordash/approvals/\[id\]/cancel/route.ts:17](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/doordash/approvals/%5Bid%5D/cancel/route.ts#L17) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [app/api/doordash/approvals/\[id\]/route.ts:15](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/doordash/approvals/%5Bid%5D/route.ts#L15) | Unresolved result flow for GET |
| 13 | `NEXT-HANDLER-001` | [app/api/doordash/approvals/\[id\]/verify/route.ts:22](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/doordash/approvals/%5Bid%5D/verify/route.ts#L22) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [app/api/doordash/carts/\[uuid\]/ops/route.ts:32](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/doordash/carts/%5Buuid%5D/ops/route.ts#L32) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [app/api/doordash/carts/\[uuid\]/route.ts:6](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/doordash/carts/%5Buuid%5D/route.ts#L6) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [app/api/images/\[id\]/route.ts:7](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/images/%5Bid%5D/route.ts#L7) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [app/api/instruments/exec/route.ts:30](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/instruments/exec/route.ts#L30) | Unresolved result flow for POST |
| 18 | `NEXT-IMAGE-001` | [components/chat/image-card.tsx:62](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/components/chat/image-card.tsx#L62) | Cannot verify next/image#default width, height |
| 19 | `NEXT-IMAGE-001` | [components/chat/screenshot-card.tsx:58](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/components/chat/screenshot-card.tsx#L58) | Cannot verify next/image#default width, height |
| 20 | `NEXT-IMAGE-001` | [components/doordash/zoomable-image.tsx:34](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/components/doordash/zoomable-image.tsx#L34) | Cannot verify next/image#default width, height |
| 21 | `NEXT-ISR-001` | [app/api/canvas/\[id\]/ops/route.ts:12](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/canvas/%5Bid%5D/ops/route.ts#L12) | Unresolved invocation target |
| 22 | `NEXT-ISR-001` | [app/api/canvas/\[id\]/ops/route.ts:21](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/canvas/%5Bid%5D/ops/route.ts#L21) | Unresolved invocation target |
| 23 | `NEXT-ISR-001` | [app/api/conversations/\[id\]/messages/route.ts:8](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/conversations/%5Bid%5D/messages/route.ts#L8) | Unresolved invocation target |
| 24 | `NEXT-ISR-001` | [app/api/datasets/\[slug\]/route.ts:7](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/datasets/%5Bslug%5D/route.ts#L7) | Unresolved invocation target |
| 25 | `NEXT-ISR-001` | [app/api/doordash/approvals/\[id\]/cancel/route.ts:17](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/doordash/approvals/%5Bid%5D/cancel/route.ts#L17) | Unresolved invocation target |
| 26 | `NEXT-ISR-001` | [app/api/doordash/approvals/\[id\]/route.ts:15](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/doordash/approvals/%5Bid%5D/route.ts#L15) | Unresolved invocation target |
| 27 | `NEXT-ISR-001` | [app/api/doordash/approvals/\[id\]/verify/route.ts:22](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/doordash/approvals/%5Bid%5D/verify/route.ts#L22) | Unresolved invocation target |
| 28 | `NEXT-ISR-001` | [app/api/doordash/carts/\[uuid\]/ops/route.ts:32](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/doordash/carts/%5Buuid%5D/ops/route.ts#L32) | Unresolved invocation target |
| 29 | `NEXT-ISR-001` | [app/api/doordash/carts/\[uuid\]/route.ts:6](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/doordash/carts/%5Buuid%5D/route.ts#L6) | Unresolved invocation target |
| 30 | `NEXT-ISR-001` | [app/api/images/\[id\]/route.ts:7](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/images/%5Bid%5D/route.ts#L7) | Unresolved invocation target |
| 31 | `NEXT-ISR-001` | [app/api/instruments/exec/route.ts:30](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/api/instruments/exec/route.ts#L30) | Unresolved invocation target |
| 32 | `NEXT-RSC-001` | [app/(app)/c/\[id\]/page.tsx:1](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/%28app%29/c/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 33 | `NEXT-RSC-001` | [app/(app)/layout.tsx:1](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/%28app%29/layout.tsx#L1) | Unresolved nested view calls |
| 34 | `NEXT-RSC-001` | [app/(render)/internal/canvas/\[id\]/render/page.tsx:1](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/%28render%29/internal/canvas/%5Bid%5D/render/page.tsx#L1) | Unresolved nested view calls |
| 35 | `NEXT-RSC-001` | [app/(share)/s/\[id\]/page.tsx:1](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/app/%28share%29/s/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 36 | `REACT-012` | [components/gate/gate-view.tsx:34](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/components/gate/gate-view.tsx#L34) | Unresolved argument of react#useActionState |
| 37 | `REACT-013` | [components/canvas/camera.ts:83](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/components/canvas/camera.ts#L83) | Unresolved argument of react#useSyncExternalStore |
| 38 | `REACT-013` | [components/canvas/canvas-store.ts:91](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/components/canvas/canvas-store.ts#L91) | Unresolved argument of react#useSyncExternalStore |
| 39 | `REACT-014` | [components/canvas/camera.ts:83](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/components/canvas/camera.ts#L83) | Unresolved argument of react#useSyncExternalStore |
| 40 | `RESEND-004` | [lib/rendi/doordash-email.ts:13](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/lib/rendi/doordash-email.ts#L13) | Unresolved argument of resend#Resend |
| 41 | `RESEND-004` | [trigger/tools/send-email.ts:19](https://github.com/mcheemaa/rendi/blob/08c39b1fbd2b9ee524ab719cda1d8272d713d247/trigger/tools/send-email.ts#L19) | Unresolved argument of resend#Resend |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.11 | 0 | 86 | 34 | 1,455 |
| `zod` | 4.4.3 | 0 | 395 | 0 | 0 |
| `react` | 19.2.4 | 0 | 166 | 4 | 0 |
| `vitest` | 4.1.10 | 0 | 0 | 0 | 47 |
| `ai` | 7.0.31 | 0 | 17 | 1 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 13 | 0 | 0 |
| `resend` | 6.18.0 | 0 | 1 | 2 | 0 |
| `playwright` | 1.61.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.1.5 | 0 | 1 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **680** | **41** | **1,502** |

<details>
<summary>Results by rule (56 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 1 | 0 | 0 |
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 1 | 0 | 0 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 14 | 0 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 1 | 1 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 13 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 5 | 1 | 694 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 16 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 700 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 16 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 4 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 3 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 11 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 3 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 11 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 4 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 8 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 44 | 4 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 11 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 18 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 7 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 5 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 10 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 3 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 0 | 1 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 52 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 12 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 83 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 2 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 17 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 13 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 16 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 4 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 3 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 3 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 87 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 15 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 31 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 247 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.10 (rules cover 5.x).
- **No matching code.** The rules for `date-fns`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 47 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/anthropic`, `@ai-sdk/otel`, `@ai-sdk/react`, `@base-ui/react`, `@biomejs/biome`, `@chromatic-com/storybook`, `@clickhouse/client`, `@electric-sql/pglite`, `@neondatabase/serverless`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/addon-mcp`, `@storybook/addon-vitest`, `@storybook/nextjs-vite`, `@tailwindcss/postcss`, `@tanstack/react-virtual`, `@trigger.dev/build`, `@trigger.dev/core`, `@trigger.dev/sdk`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/ws`, `@vercel/analytics`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `class-variance-authority`, `clsx`, `cmdk`, `drizzle-kit`, `echarts`, `image-size`, `lucide-react`, `motion`, `nanoid`, `next-themes`, `react-day-picker`, `shadcn`, `shiki`, `sonner`, `storybook`, `streamdown`, `tailwind-merge`, `tw-animate-css`, `typescript`, `use-stick-to-bottom`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mcheemaa/rendi.git
cd rendi
git checkout 08c39b1fbd2b9ee524ab719cda1d8272d713d247
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
