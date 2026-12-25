# DigitalHerencia/FleetFusion

The scan reported no problems. 43 of the 4,878 checks stayed open.

| | |
|---|---|
| Project | [DigitalHerencia/FleetFusion](https://github.com/DigitalHerencia/FleetFusion) |
| Commit | [`c212c45`](https://github.com/DigitalHerencia/FleetFusion/tree/c212c4556bb4b53746210f66edfa72bd5af47132) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 521 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4,878 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,228 | The code follows the rule |
| Open | 43 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3,607 | The rule does not concern this place or the installed version |
| **Total** | **4,878** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DigitalHerencia__FleetFusion.csv.gz](DigitalHerencia__FleetFusion.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 20 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 11 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| An export or result cannot be read | 4 | Another function builds it. |
| The call cannot be followed | 4 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **43** | |

<details>
<summary>All 43 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [components/ui/date-picker.tsx:61](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/ui/date-picker.tsx#L61) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [components/ui/date-range-picker.tsx:125](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/ui/date-range-picker.tsx#L125) | A condition decides whether date-fns#format runs |
| 3 | `DATEFNS-008` | [components/ui/date-range-picker.tsx:126](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/ui/date-range-picker.tsx#L126) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [components/ui/date-range-picker.tsx:126](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/ui/date-range-picker.tsx#L126) | Unresolved argument of date-fns#format |
| 5 | `NEXT-FETCH-001` | [app/(setup)/layout.tsx:1](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/app/%28setup%29/layout.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [app/(tenant)/layout.tsx:1](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/app/%28tenant%29/layout.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-HANDLER-001` | [app/api/ai/generate/route.ts:10](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/app/api/ai/generate/route.ts#L10) | Unresolved result flow for POST |
| 8 | `NEXT-HANDLER-001` | [app/api/clerk/webhooks/route.ts:9](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/app/api/clerk/webhooks/route.ts#L9) | Unresolved result flow for POST |
| 9 | `NEXT-HANDLER-001` | [app/api/sendgrid/webhooks/route.ts:7](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/app/api/sendgrid/webhooks/route.ts#L7) | Unresolved result flow for POST |
| 10 | `NEXT-HANDLER-001` | [app/api/stripe/webhooks/route.ts:7](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/app/api/stripe/webhooks/route.ts#L7) | Unresolved result flow for POST |
| 11 | `NEXT-IMAGE-001` | [components/blocks/cta-section.tsx:304](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/blocks/cta-section.tsx#L304) | Cannot verify next/image#default width, height |
| 12 | `NEXT-IMAGE-001` | [components/blocks/feature-grid.tsx:257](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/blocks/feature-grid.tsx#L257) | Cannot verify next/image#default width, height |
| 13 | `NEXT-IMAGE-001` | [components/blocks/feature-grid.tsx:332](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/blocks/feature-grid.tsx#L332) | Cannot verify next/image#default width, height |
| 14 | `NEXT-IMAGE-001` | [components/blocks/onboarding-flow.tsx:373](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/blocks/onboarding-flow.tsx#L373) | Cannot verify next/image#default width, height |
| 15 | `NEXT-ISR-001` | [app/api/ai/generate/route.ts:10](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/app/api/ai/generate/route.ts#L10) | Unsupported invocation path |
| 16 | `NEXT-ISR-001` | [app/api/clerk/webhooks/route.ts:9](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/app/api/clerk/webhooks/route.ts#L9) | Unresolved invocation target |
| 17 | `NEXT-ISR-001` | [app/api/sendgrid/webhooks/route.ts:7](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/app/api/sendgrid/webhooks/route.ts#L7) | Unsupported invocation path |
| 18 | `NEXT-ISR-001` | [app/api/stripe/webhooks/route.ts:7](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/app/api/stripe/webhooks/route.ts#L7) | Unsupported invocation path |
| 19 | `NEXT-LINK-001` | [components/blocks/application-sections.tsx:77](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/blocks/application-sections.tsx#L77) | Cannot verify next/link#default href, as |
| 20 | `NEXT-LINK-001` | [components/blocks/application-sections.tsx:215](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/blocks/application-sections.tsx#L215) | Cannot verify next/link#default href, as |
| 21 | `NEXT-LINK-001` | [components/blocks/application-sections.tsx:299](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/blocks/application-sections.tsx#L299) | Cannot verify next/link#default href, as |
| 22 | `NEXT-LINK-001` | [components/blocks/application-sections.tsx:479](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/blocks/application-sections.tsx#L479) | Cannot verify next/link#default href, as |
| 23 | `NEXT-LINK-001` | [components/blocks/dashboard-layout.tsx:157](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/blocks/dashboard-layout.tsx#L157) | Cannot verify next/link#default href, as |
| 24 | `NEXT-LINK-001` | [components/nav/mobile-bottom-nav.tsx:41](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/nav/mobile-bottom-nav.tsx#L41) | Cannot verify next/link#default href, as |
| 25 | `NEXT-LINK-001` | [components/nav/public-header.tsx:22](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/nav/public-header.tsx#L22) | Cannot verify next/link#default href, as |
| 26 | `NEXT-LINK-001` | [components/nav/public-nav-link.tsx:10](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/nav/public-nav-link.tsx#L10) | Cannot verify next/link#default href, as |
| 27 | `NEXT-LINK-001` | [components/shells/docs-shell.tsx:23](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/shells/docs-shell.tsx#L23) | Cannot verify next/link#default href, as |
| 28 | `NEXT-LINK-001` | [components/shells/docs-shell.tsx:39](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/shells/docs-shell.tsx#L39) | Cannot verify next/link#default href, as |
| 29 | `NEXT-LINK-001` | [components/shells/tenant-shell.tsx:26](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/shells/tenant-shell.tsx#L26) | Cannot verify next/link#default href, as |
| 30 | `NEXT-LINK-001` | [components/templates/sharedDashboardTemplate.tsx:61](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/templates/sharedDashboardTemplate.tsx#L61) | Cannot verify next/link#default href, as |
| 31 | `NEXT-LINK-001` | [components/ui/tree-view.tsx:251](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/ui/tree-view.tsx#L251) | Cannot verify next/link#default href, as |
| 32 | `NEXT-RSC-001` | [app/(setup)/layout.tsx:1](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/app/%28setup%29/layout.tsx#L1) | Unresolved nested view calls |
| 33 | `NEXT-RSC-001` | [app/(tenant)/layout.tsx:1](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/app/%28tenant%29/layout.tsx#L1) | Unresolved nested view calls |
| 34 | `PRISMA-011` | [lib/db/client.ts:46](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/lib/db/client.ts#L46) | A condition decides whether @prisma/client#PrismaClient runs |
| 35 | `PRISMA-012` | [lib/db/client.ts:46](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/lib/db/client.ts#L46) | A condition decides whether @prisma/client#PrismaClient runs |
| 36 | `PRISMA-015` | [lib/db/client.ts:46](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/lib/db/client.ts#L46) | A condition decides whether @prisma/client#PrismaClient runs |
| 37 | `PRISMA-016` | [lib/db/client.ts:46](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/lib/db/client.ts#L46) | A condition decides whether @prisma/client#PrismaClient runs |
| 38 | `PRISMA-017` | [lib/db/client.ts:46](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/lib/db/client.ts#L46) | A condition decides whether @prisma/client#PrismaClient runs |
| 39 | `PRISMA-018` | [lib/db/client.ts:46](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/lib/db/client.ts#L46) | A condition decides whether @prisma/client#PrismaClient runs |
| 40 | `PRISMA-019` | [lib/db/client.ts:46](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/lib/db/client.ts#L46) | A condition decides whether @prisma/client#PrismaClient runs |
| 41 | `REACT-002` | [components/ui/empty-state.tsx:141](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/ui/empty-state.tsx#L141) | A condition decides whether react#cloneElement runs |
| 42 | `REACT-DOM-003` | [components/ui/tour.tsx:420](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/ui/tour.tsx#L420) | A condition decides whether react-dom#createPortal runs |
| 43 | `TQ-TABLE-002` | [components/ui/data-table.tsx:355](https://github.com/DigitalHerencia/FleetFusion/blob/c212c4556bb4b53746210f66edfa72bd5af47132/components/ui/data-table.tsx#L355) | Cannot verify @tanstack/react-table#useTable features |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.4 | 0 | 613 | 29 | 3,601 |
| `react` | 19.2.8 | 0 | 406 | 1 | 0 |
| `zod` | 4.5.4 | 0 | 134 | 0 | 0 |
| `react-hook-form` | 7.87.0 | 0 | 43 | 0 | 0 |
| `@prisma/client` | 7.10.0 | 0 | 17 | 7 | 0 |
| `@clerk/nextjs` | 7.9.1 | 0 | 9 | 0 | 0 |
| `@tanstack/react-table` | 9.2.4 | 0 | 6 | 1 | 0 |
| `stripe` | 22.6.1 | 0 | 0 | 0 | 6 |
| `date-fns` | 4.4.0 | 0 | 0 | 4 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 1 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,228** | **43** | **3,607** |

<details>
<summary>Results by rule (83 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CLERK-NEXT-001`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`CLERK-NEXT-006`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/auth.ts#L74-L81) | 0 | 3 | 0 | 0 |
| [`CLERK-NEXT-008`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/clerkClient.ts#L13-L36) | 0 | 1 | 0 | 0 |
| [`CLERK-NEXT-009`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/currentUser.ts#L33-L46) | 0 | 1 | 0 | 0 |
| [`CLERK-NEXT-010`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/webhooks.ts#L50-L57) | 0 | 3 | 0 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 4 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 36 | 0 | 1,631 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 69 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 1,667 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 140 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 68 | 2 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 42 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 4 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 4 | 8 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 4 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 62 | 13 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 70 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REVALIDATE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 257 | 2 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 4 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 74 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 2 | 0 | 67 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 2 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 2 | 1 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 2 | 1 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 2 | 1 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 2 | 1 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 2 | 1 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 2 | 1 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 2 | 1 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 3 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 12 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 272 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 24 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 20 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 70 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 1 | 0 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 8 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 8 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 8 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 8 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 8 | 0 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 1 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 0 | 0 | 1 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 1 | 0 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 33 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 11 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 83 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `stripe` 22.6.1 (rules cover 23.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 64 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@huggingface/inference`, `@neondatabase/serverless`, `@prisma/adapter-neon`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@sendgrid/eventwebhook`, `@sendgrid/mail`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/ws`, `@vercel/blob`, `class-variance-authority`, `cloudinary`, `clsx`, `cmdk`, `concurrently`, `dotenv`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `input-otp`, `lucide-react`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `prisma`, `react-day-picker`, `react-resizable-panels`, `recharts`, `server-only`, `sonner`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`, `vaul`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DigitalHerencia/FleetFusion.git
cd FleetFusion
git checkout c212c4556bb4b53746210f66edfa72bd5af47132
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
