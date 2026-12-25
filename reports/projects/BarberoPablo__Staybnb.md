# BarberoPablo/Staybnb

The scan reported no problems. 47 of the 1,353 checks stayed open.

| | |
|---|---|
| Project | [BarberoPablo/Staybnb](https://github.com/BarberoPablo/Staybnb) |
| Commit | [`ce02ded`](https://github.com/BarberoPablo/Staybnb/tree/ce02ded60fd905b0a28e51607a0f1a87e097b001) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 212 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,353 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 351 | The code follows the rule |
| Open | 47 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 955 | The rule does not concern this place or the installed version |
| **Total** | **1,353** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [BarberoPablo__Staybnb.csv](BarberoPablo__Staybnb.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 24 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The code may not run | 7 | It depends on a condition that the source does not settle. |
| An export or result cannot be read | 3 | Another function builds it. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **47** | |

<details>
<summary>All 47 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/components/Booking/bookingFormUtils.tsx:61](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/components/Booking/bookingFormUtils.tsx#L61) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-012` | [src/lib/utils.ts:100](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/lib/utils.ts#L100) | A condition decides whether date-fns#eachDayOfInterval runs |
| 3 | `DATEFNS-012` | [src/lib/utils.ts:101](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/lib/utils.ts#L101) | A condition decides whether date-fns#eachDayOfInterval runs |
| 4 | `NEXT-ACTION-001` | [src/app/(hosting)/hosting/create/components/MapLocation.tsx:19](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28hosting%29/hosting/create/components/MapLocation.tsx#L19) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [src/app/(site)/search/components/ListingsMap.tsx:29](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/search/components/ListingsMap.tsx#L29) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [src/app/(site)/search/components/MapEventsHandler.ts:14](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/search/components/MapEventsHandler.ts#L14) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [src/components/Navbar/FilterButtons.tsx:17](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/components/Navbar/FilterButtons.tsx#L17) | Conditional module reachability |
| 8 | `NEXT-ACTION-001` | [src/components/Navbar/FiltersDialog.tsx:14](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/components/Navbar/FiltersDialog.tsx#L14) | Conditional module reachability |
| 9 | `NEXT-ACTION-001` | [src/components/Navbar/SelectDays.tsx:9](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/components/Navbar/SelectDays.tsx#L9) | Conditional module reachability |
| 10 | `NEXT-ACTION-001` | [src/components/Navbar/SelectGuests.tsx:12](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/components/Navbar/SelectGuests.tsx#L12) | Conditional module reachability |
| 11 | `NEXT-FETCH-001` | [src/app/(hosting)/hosting/create/listing/\[id\]/layout.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28hosting%29/hosting/create/listing/%5Bid%5D/layout.tsx#L1) | Unsupported view flow |
| 12 | `NEXT-FETCH-001` | [src/app/(hosting)/hosting/listings/edit/\[id\]/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28hosting%29/hosting/listings/edit/%5Bid%5D/page.tsx#L1) | Unsupported view flow |
| 13 | `NEXT-FETCH-001` | [src/app/(site)/about/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/about/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [src/app/(site)/checkout/\[listingId\]/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/checkout/%5BlistingId%5D/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [src/app/(site)/listing/\[id\]/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/listing/%5Bid%5D/page.tsx#L1) | Unsupported view flow |
| 16 | `NEXT-FETCH-001` | [src/app/(site)/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-FETCH-001` | [src/app/(site)/profile/favorites/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/profile/favorites/page.tsx#L1) | Unsupported view flow |
| 18 | `NEXT-FETCH-001` | [src/app/(site)/profile/reservations/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/profile/reservations/page.tsx#L1) | Unsupported view flow |
| 19 | `NEXT-FETCH-001` | [src/app/(site)/search/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/search/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-HANDLER-001` | [src/app/api/email-preview/route.ts:3](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/api/email-preview/route.ts#L3) | Unresolved result flow for GET |
| 21 | `NEXT-HANDLER-001` | [src/app/api/uploadthing/route.ts:4](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/api/uploadthing/route.ts#L4) | Unresolved entry GET |
| 22 | `NEXT-HANDLER-001` | [src/app/api/uploadthing/route.ts:4](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/api/uploadthing/route.ts#L4) | Unresolved entry POST |
| 23 | `NEXT-IMAGE-001` | [src/app/(hosting)/hosting/create/components/PhotosUploadModal.tsx:253](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28hosting%29/hosting/create/components/PhotosUploadModal.tsx#L253) | Cannot verify next/image#default width, height |
| 24 | `NEXT-IMAGE-001` | [src/app/(site)/auth/callback/components/AuthCallbackContent.tsx:244](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/auth/callback/components/AuthCallbackContent.tsx#L244) | Cannot verify next/image#default width, height |
| 25 | `NEXT-IMAGE-001` | [src/app/(site)/profile/page.tsx:158](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/profile/page.tsx#L158) | Cannot verify next/image#default width, height |
| 26 | `NEXT-IMAGE-001` | [src/app/(site)/profile/page.tsx:173](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/profile/page.tsx#L173) | Cannot verify next/image#default width, height |
| 27 | `NEXT-IMAGE-001` | [src/components/ImageWithFallback.tsx:47](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/components/ImageWithFallback.tsx#L47) | Cannot verify next/image#default width, height |
| 28 | `NEXT-LINK-001` | [src/app/(site)/components/HomeListingCard.tsx:37](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/components/HomeListingCard.tsx#L37) | Cannot verify next/link#default href, as |
| 29 | `NEXT-LINK-001` | [src/components/ImagesSlider.tsx:149](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/components/ImagesSlider.tsx#L149) | Cannot verify next/link#default href, as |
| 30 | `NEXT-RSC-001` | [src/app/(hosting)/hosting/create/listing/\[id\]/layout.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28hosting%29/hosting/create/listing/%5Bid%5D/layout.tsx#L1) | Unsupported view flow |
| 31 | `NEXT-RSC-001` | [src/app/(hosting)/hosting/listings/edit/\[id\]/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28hosting%29/hosting/listings/edit/%5Bid%5D/page.tsx#L1) | Unsupported view flow |
| 32 | `NEXT-RSC-001` | [src/app/(site)/about/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/about/page.tsx#L1) | Unresolved nested view calls |
| 33 | `NEXT-RSC-001` | [src/app/(site)/checkout/\[listingId\]/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/checkout/%5BlistingId%5D/page.tsx#L1) | Unresolved nested view calls |
| 34 | `NEXT-RSC-001` | [src/app/(site)/listing/\[id\]/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/listing/%5Bid%5D/page.tsx#L1) | Unsupported view flow |
| 35 | `NEXT-RSC-001` | [src/app/(site)/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/page.tsx#L1) | Unresolved nested view calls |
| 36 | `NEXT-RSC-001` | [src/app/(site)/profile/favorites/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/profile/favorites/page.tsx#L1) | Unsupported view flow |
| 37 | `NEXT-RSC-001` | [src/app/(site)/profile/reservations/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/profile/reservations/page.tsx#L1) | Unsupported view flow |
| 38 | `NEXT-RSC-001` | [src/app/(site)/search/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/search/page.tsx#L1) | Unresolved nested view calls |
| 39 | `NEXT-SCRIPT-001` | [src/app/(hosting)/hosting/create/listing/\[id\]/layout.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28hosting%29/hosting/create/listing/%5Bid%5D/layout.tsx#L1) | Unsupported view flow |
| 40 | `NEXT-SCRIPT-001` | [src/app/(hosting)/hosting/listings/edit/\[id\]/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28hosting%29/hosting/listings/edit/%5Bid%5D/page.tsx#L1) | Unsupported view flow |
| 41 | `NEXT-SCRIPT-001` | [src/app/(site)/checkout/\[listingId\]/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/checkout/%5BlistingId%5D/page.tsx#L1) | Unsupported view flow |
| 42 | `NEXT-SCRIPT-001` | [src/app/(site)/listing/\[id\]/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/listing/%5Bid%5D/page.tsx#L1) | Unsupported view flow |
| 43 | `NEXT-SCRIPT-001` | [src/app/(site)/profile/favorites/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/profile/favorites/page.tsx#L1) | Unsupported view flow |
| 44 | `NEXT-SCRIPT-001` | [src/app/(site)/profile/reservations/page.tsx:1](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28site%29/profile/reservations/page.tsx#L1) | Unsupported view flow |
| 45 | `RESEND-004` | [src/lib/email/resend.ts:2](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/lib/email/resend.ts#L2) | Unresolved argument of resend#Resend |
| 46 | `RHF-010` | [src/app/(hosting)/hosting/create/listing/\[id\]/(steps)/location/page.tsx:164](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28hosting%29/hosting/create/listing/%5Bid%5D/%28steps%29/location/page.tsx#L164) | Cannot verify react-hook-form#Controller name |
| 47 | `RHF-010` | [src/app/(hosting)/hosting/listings/edit/\[id\]/components/LocationSection.tsx:107](https://github.com/BarberoPablo/Staybnb/blob/ce02ded60fd905b0a28e51607a0f1a87e097b001/src/app/%28hosting%29/hosting/listings/edit/%5Bid%5D/components/LocationSection.tsx#L107) | Cannot verify react-hook-form#Controller name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.3.8 | 0 | 236 | 41 | 816 |
| `react` | 18.2.0 | 0 | 0 | 0 | 130 |
| `zod` | 4.1.5 | 0 | 89 | 0 | 0 |
| `react-hook-form` | 7.62.0 | 0 | 20 | 2 | 0 |
| `@prisma/client` | 6.15.0 | 0 | 0 | 0 | 9 |
| `date-fns` | 4.1.0 | 0 | 2 | 3 | 0 |
| `resend` | 6.1.2 | 0 | 2 | 1 | 0 |
| `zustand` | 5.0.6 | 0 | 2 | 0 | 0 |
| `@supabase/supabase-js` | 2.50.2 | 0 | 0 | 0 | 0 |
| `@testing-library/react` | 16.3.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 18.2.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.10 | 0 | 0 | 0 | 0 |
| `vitest` | 4.0.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **351** | **47** | **955** |

<details>
<summary>Results by rule (60 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 1 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 1 | 0 | 0 |
| [`DATEFNS-012`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89) | 0 | 0 | 2 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 30 | 7 | 304 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 34 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 341 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 28 | 0 | 50 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 16 | 9 | 14 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 17 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 3 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 1 | 5 | 7 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 11 | 2 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 3 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 39 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 55 | 9 | 14 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 41 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 6 | 31 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 0 | 2 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 0 | 0 | 2 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 1 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 0 | 3 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 44 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 13 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 67 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 5 | 0 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 2 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 2 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 2 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 2 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 2 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 3 | 2 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 16 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 7 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 62 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.15.0 (rules cover 7.x), `react` 18.2.0 (rules cover 19.x), `react-dom` 18.2.0 (rules cover 19.x), `vitest` 4.0.3 (rules cover 5.x).
- **No matching code.** The rules for `@supabase/supabase-js`, `@testing-library/react`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 45 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@dnd-kit/core`, `@dnd-kit/modifiers`, `@dnd-kit/sortable`, `@eslint/eslintrc`, `@faker-js/faker`, `@headlessui/react`, `@hookform/resolvers`, `@react-email/components`, `@react-email/render`, `@supabase/ssr`, `@tailwindcss/postcss`, `@testing-library/jest-dom`, `@types/geojson`, `@types/leaflet`, `@types/leaflet.markercluster`, `@types/node`, `@types/react`, `@types/react-date-range`, `@types/react-dom`, `@types/sanitize-html`, `@uploadthing/react`, `@vercel/speed-insights`, `@vitest/ui`, `date-fns-tz`, `dotenv`, `dotenv-cli`, `eslint`, `eslint-config-next`, `framer-motion`, `keen-slider`, `leaflet`, `nextjs-toploader`, `prisma`, `react-date-range`, `react-dropzone`, `react-hot-toast`, `react-icons`, `react-leaflet`, `react-leaflet-cluster`, `rsuite`, `sanitize-html`, `supabase`, `tsx`, `typescript`, `uploadthing`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/BarberoPablo/Staybnb.git
cd Staybnb
git checkout ce02ded60fd905b0a28e51607a0f1a87e097b001
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
