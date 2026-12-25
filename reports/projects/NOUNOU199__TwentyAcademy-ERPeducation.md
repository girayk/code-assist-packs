# NOUNOU199/TwentyAcademy-ERPeducation

The scan reported no problems. 45 of the 436 checks stayed open.

| | |
|---|---|
| Project | [NOUNOU199/TwentyAcademy-ERPeducation](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation) |
| Commit | [`04a9344`](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/tree/04a9344ca35104acdc2a36587de31da7d698cd7d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 52 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 436 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 145 | The code follows the rule |
| Open | 45 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 246 | The rule does not concern this place or the installed version |
| **Total** | **436** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [NOUNOU199__TwentyAcademy-ERPeducation.csv](NOUNOU199__TwentyAcademy-ERPeducation.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 23 | It comes from other components or from a condition. |
| An export or result cannot be read | 7 | Another function builds it. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **45** | |

<details>
<summary>All 45 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [src/app/(admin)/classes/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/classes/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [src/app/(admin)/dashboard/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [src/app/(admin)/enseignants/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/enseignants/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [src/app/(admin)/etudiants/\[id\]/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/etudiants/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [src/app/(admin)/etudiants/nouveau/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/etudiants/nouveau/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [src/app/(admin)/etudiants/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/etudiants/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [src/app/(admin)/inscriptions/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/inscriptions/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [src/app/(admin)/paiements-enseignants/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/paiements-enseignants/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [src/app/(admin)/planning/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/planning/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [src/app/(admin)/presences/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/presences/page.tsx#L1) | Unsupported view flow |
| 11 | `NEXT-FETCH-001` | [src/app/inscription/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/inscription/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry GET |
| 13 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry POST |
| 14 | `NEXT-HANDLER-001` | [src/app/api/cron/expire-subscriptions/route.ts:59](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/api/cron/expire-subscriptions/route.ts#L59) | Unresolved result for GET |
| 15 | `NEXT-HANDLER-001` | [src/app/api/cron/expire-subscriptions/route.ts:63](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/api/cron/expire-subscriptions/route.ts#L63) | Unresolved result for POST |
| 16 | `NEXT-HANDLER-001` | [src/app/api/receipts/\[id\]/route.ts:14](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/api/receipts/%5Bid%5D/route.ts#L14) | Unresolved result flow for GET |
| 17 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry GET |
| 18 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry POST |
| 19 | `NEXT-ISR-001` | [src/app/api/cron/expire-subscriptions/route.ts:58](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/api/cron/expire-subscriptions/route.ts#L58) | Unresolved invocation target |
| 20 | `NEXT-ISR-001` | [src/app/api/cron/expire-subscriptions/route.ts:62](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/api/cron/expire-subscriptions/route.ts#L62) | Unresolved invocation target |
| 21 | `NEXT-ISR-001` | [src/app/api/receipts/\[id\]/route.ts:14](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/api/receipts/%5Bid%5D/route.ts#L14) | Unresolved invocation target |
| 22 | `NEXT-LINK-001` | [src/components/admin-shell.tsx:66](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/components/admin-shell.tsx#L66) | Cannot verify next/link#default href, as |
| 23 | `NEXT-LINK-001` | [src/components/admin-shell.tsx:113](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/components/admin-shell.tsx#L113) | Cannot verify next/link#default href, as |
| 24 | `NEXT-RSC-001` | [src/app/(admin)/classes/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/classes/page.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-RSC-001` | [src/app/(admin)/dashboard/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 26 | `NEXT-RSC-001` | [src/app/(admin)/enseignants/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/enseignants/page.tsx#L1) | Unresolved nested view calls |
| 27 | `NEXT-RSC-001` | [src/app/(admin)/etudiants/\[id\]/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/etudiants/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 28 | `NEXT-RSC-001` | [src/app/(admin)/etudiants/nouveau/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/etudiants/nouveau/page.tsx#L1) | Unresolved nested view calls |
| 29 | `NEXT-RSC-001` | [src/app/(admin)/etudiants/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/etudiants/page.tsx#L1) | Unresolved nested view calls |
| 30 | `NEXT-RSC-001` | [src/app/(admin)/inscriptions/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/inscriptions/page.tsx#L1) | Unresolved nested view calls |
| 31 | `NEXT-RSC-001` | [src/app/(admin)/paiements-enseignants/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/paiements-enseignants/page.tsx#L1) | Unresolved nested view calls |
| 32 | `NEXT-RSC-001` | [src/app/(admin)/planning/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/planning/page.tsx#L1) | Unresolved nested view calls |
| 33 | `NEXT-RSC-001` | [src/app/(admin)/presences/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/presences/page.tsx#L1) | Unsupported view flow |
| 34 | `NEXT-RSC-001` | [src/app/inscription/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/inscription/page.tsx#L1) | Unresolved nested view calls |
| 35 | `NEXT-SCRIPT-001` | [src/app/(admin)/presences/page.tsx:1](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/%28admin%29/presences/page.tsx#L1) | Unsupported view flow |
| 36 | `NEXTAUTH-002` | [src/app/api/auth/\[...nextauth\]/route.ts:4](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/app/api/auth/%5B...nextauth%5D/route.ts#L4) | Cannot verify next-auth#default providers |
| 37 | `NEXTAUTH-003` | [proxy.ts:5](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/proxy.ts#L5) | Cannot verify next-auth/jwt#getToken req |
| 38 | `NEXTAUTH-003` | [src/proxy.ts:5](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/proxy.ts#L5) | Cannot verify next-auth/jwt#getToken req |
| 39 | `PRISMA-011` | [src/lib/prisma.ts:10](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/lib/prisma.ts#L10) | A condition decides whether @prisma/client#PrismaClient runs |
| 40 | `PRISMA-012` | [src/lib/prisma.ts:10](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/lib/prisma.ts#L10) | A condition decides whether @prisma/client#PrismaClient runs |
| 41 | `PRISMA-015` | [src/lib/prisma.ts:10](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/lib/prisma.ts#L10) | A condition decides whether @prisma/client#PrismaClient runs |
| 42 | `PRISMA-016` | [src/lib/prisma.ts:10](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/lib/prisma.ts#L10) | A condition decides whether @prisma/client#PrismaClient runs |
| 43 | `PRISMA-017` | [src/lib/prisma.ts:10](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/lib/prisma.ts#L10) | A condition decides whether @prisma/client#PrismaClient runs |
| 44 | `PRISMA-018` | [src/lib/prisma.ts:10](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/lib/prisma.ts#L10) | A condition decides whether @prisma/client#PrismaClient runs |
| 45 | `PRISMA-019` | [src/lib/prisma.ts:10](https://github.com/NOUNOU199/TwentyAcademy-ERPeducation/blob/04a9344ca35104acdc2a36587de31da7d698cd7d/src/lib/prisma.ts#L10) | A condition decides whether @prisma/client#PrismaClient runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.4 | 0 | 127 | 35 | 246 |
| `@prisma/client` | 7.8.0 | 0 | 7 | 7 | 0 |
| `next-auth` | 4.24.14 | 0 | 5 | 3 | 0 |
| `react` | 19.2.4 | 0 | 4 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 2 | 0 | 0 |
| `pg` | 8.20.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.4 | 0 | 0 | 0 | 0 |
| `zod` | 4.4.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **145** | **45** | **246** |

<details>
<summary>Results by rule (43 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 0 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 23 | 0 | 72 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 17 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 95 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 32 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 5 | 11 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 13 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 5 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 5 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 21 | 2 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 16 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 27 | 11 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 5 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 19 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 1 | 13 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 2 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 2 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 3 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 1 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 1 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 1 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 1 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 1 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 1 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `pg`, `react-dom`, `tailwindcss`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@prisma/adapter-pg`, `@tailwindcss/postcss`, `@types/node`, `@types/pdfkit`, `@types/pg`, `@types/react`, `@types/react-dom`, `bcryptjs`, `eslint`, `eslint-config-next`, `lucide-react`, `pdfkit`, `prisma`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/NOUNOU199/TwentyAcademy-ERPeducation.git
cd TwentyAcademy-ERPeducation
git checkout 04a9344ca35104acdc2a36587de31da7d698cd7d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
