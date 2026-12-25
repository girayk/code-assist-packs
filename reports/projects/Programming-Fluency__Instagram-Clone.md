# Programming-Fluency/Instagram-Clone

The scan reported no problems. 28 of the 747 checks stayed open.

| | |
|---|---|
| Project | [Programming-Fluency/Instagram-Clone](https://github.com/Programming-Fluency/Instagram-Clone) |
| Commit | [`73ad4a7`](https://github.com/Programming-Fluency/Instagram-Clone/tree/73ad4a7a9134d25e5760abc74f24216eba37aa77) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 89 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 747 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 286 | The code follows the rule |
| Open | 28 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 433 | The rule does not concern this place or the installed version |
| **Total** | **747** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Programming-Fluency__Instagram-Clone.csv](Programming-Fluency__Instagram-Clone.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 10 | It comes from other components or from a condition. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 5 | Another function builds it. |
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **28** | |

<details>
<summary>All 28 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-015` | [app/(main)/feed/components/StoryViewer.tsx:237](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/%28main%29/feed/components/StoryViewer.tsx#L237) | A condition decides whether date-fns#formatDistanceToNow runs |
| 2 | `DATEFNS-015` | [app/(main)/feed/components/StoryViewer.tsx:374](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/%28main%29/feed/components/StoryViewer.tsx#L374) | Unresolved argument of date-fns#formatDistanceToNow |
| 3 | `NEXT-FETCH-001` | [app/(main)/feed/page.tsx:1](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/%28main%29/feed/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [app/(main)/layout.tsx:1](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/%28main%29/layout.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [app/(main)/profile/\[username\]/page.tsx:1](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/%28main%29/profile/%5Busername%5D/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [app/(main)/profile/page.tsx:1](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/%28main%29/profile/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/layout.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-HANDLER-001` | [app/api/uploadthing/route.ts:6](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/api/uploadthing/route.ts#L6) | Unresolved entry GET |
| 9 | `NEXT-HANDLER-001` | [app/api/uploadthing/route.ts:6](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/api/uploadthing/route.ts#L6) | Unresolved entry POST |
| 10 | `NEXT-HANDLER-001` | [app/api/webhooks/clerk/route.ts:10](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/api/webhooks/clerk/route.ts#L10) | Unresolved result flow for POST |
| 11 | `NEXT-IMAGE-001` | [app/(main)/components/NotificationsPanel.tsx:270](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/%28main%29/components/NotificationsPanel.tsx#L270) | Cannot verify next/image#default width, height |
| 12 | `NEXT-ISR-001` | [app/api/uploadthing/route.ts:6](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/api/uploadthing/route.ts#L6) | Unresolved entry GET |
| 13 | `NEXT-ISR-001` | [app/api/uploadthing/route.ts:6](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/api/uploadthing/route.ts#L6) | Unresolved entry POST |
| 14 | `NEXT-ISR-001` | [app/api/webhooks/clerk/route.ts:10](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/api/webhooks/clerk/route.ts#L10) | Unsupported invocation path |
| 15 | `NEXT-LINK-001` | [app/(main)/components/LeftSidebar.tsx:156](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/%28main%29/components/LeftSidebar.tsx#L156) | Cannot verify next/link#default href, as |
| 16 | `NEXT-LINK-001` | [app/(main)/components/LeftSidebar.tsx:220](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/%28main%29/components/LeftSidebar.tsx#L220) | Cannot verify next/link#default href, as |
| 17 | `NEXT-RSC-001` | [app/(main)/feed/page.tsx:1](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/%28main%29/feed/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-RSC-001` | [app/(main)/layout.tsx:1](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/%28main%29/layout.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-RSC-001` | [app/(main)/profile/\[username\]/page.tsx:1](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/%28main%29/profile/%5Busername%5D/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-RSC-001` | [app/(main)/profile/page.tsx:1](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/%28main%29/profile/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/app/layout.tsx#L1) | Unresolved nested view calls |
| 22 | `PRISMA-011` | [lib/prisma.ts:11](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/lib/prisma.ts#L11) | A condition decides whether @prisma/client#PrismaClient runs |
| 23 | `PRISMA-012` | [lib/prisma.ts:11](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/lib/prisma.ts#L11) | A condition decides whether @prisma/client#PrismaClient runs |
| 24 | `PRISMA-015` | [lib/prisma.ts:11](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/lib/prisma.ts#L11) | A condition decides whether @prisma/client#PrismaClient runs |
| 25 | `PRISMA-016` | [lib/prisma.ts:11](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/lib/prisma.ts#L11) | A condition decides whether @prisma/client#PrismaClient runs |
| 26 | `PRISMA-017` | [lib/prisma.ts:11](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/lib/prisma.ts#L11) | A condition decides whether @prisma/client#PrismaClient runs |
| 27 | `PRISMA-018` | [lib/prisma.ts:11](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/lib/prisma.ts#L11) | A condition decides whether @prisma/client#PrismaClient runs |
| 28 | `PRISMA-019` | [lib/prisma.ts:11](https://github.com/Programming-Fluency/Instagram-Clone/blob/73ad4a7a9134d25e5760abc74f24216eba37aa77/lib/prisma.ts#L11) | A condition decides whether @prisma/client#PrismaClient runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.6 | 0 | 142 | 19 | 432 |
| `react-hook-form` | 7.71.2 | 0 | 47 | 0 | 0 |
| `react` | 19.2.3 | 0 | 46 | 0 | 0 |
| `@clerk/nextjs` | 7.0.2 | 0 | 22 | 0 | 1 |
| `zod` | 4.3.6 | 0 | 22 | 0 | 0 |
| `@prisma/client` | 7.4.2 | 0 | 3 | 7 | 0 |
| `date-fns` | 4.1.0 | 0 | 4 | 2 | 0 |
| `pg` | 8.20.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **286** | **28** | **433** |

<details>
<summary>Results by rule (57 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CLERK-NEXT-005`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/routeMatcher.ts#L26-L42) | 0 | 0 | 0 | 1 |
| [`CLERK-NEXT-009`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/currentUser.ts#L33-L46) | 0 | 21 | 0 | 0 |
| [`CLERK-NEXT-010`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/webhooks.ts#L50-L57) | 0 | 1 | 0 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 0 | 0 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 1 | 0 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 2 | 2 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 41 | 0 | 150 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 10 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 191 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 18 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 5 | 1 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 8 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 5 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 3 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 30 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 3 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 27 | 2 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 7 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 10 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 32 | 5 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 12 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 9 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 3 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 1 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 1 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 1 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 1 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 1 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 1 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 17 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 26 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 11 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 5 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 5 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 5 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 5 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 5 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 11 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 6 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 14 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `pg`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@prisma/adapter-pg`, `@tailwindcss/postcss`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@uploadthing/react`, `class-variance-authority`, `clsx`, `dotenv`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `lucide-react`, `prisma`, `radix-ui`, `shadcn`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`, `uploadthing`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Programming-Fluency/Instagram-Clone.git
cd Instagram-Clone
git checkout 73ad4a7a9134d25e5760abc74f24216eba37aa77
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
