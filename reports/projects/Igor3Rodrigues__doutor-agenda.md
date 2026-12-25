# Igor3Rodrigues/doutor-agenda

The scan reported no problems. 31 of the 806 checks stayed open.

| | |
|---|---|
| Project | [Igor3Rodrigues/doutor-agenda](https://github.com/Igor3Rodrigues/doutor-agenda) |
| Commit | [`6c3c437`](https://github.com/Igor3Rodrigues/doutor-agenda/tree/6c3c43743952e2b221b783c8bb1f0e24f86751dc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 89 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 806 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 126 | The code follows the rule |
| Open | 31 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 649 | The rule does not concern this place or the installed version |
| **Total** | **806** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Igor3Rodrigues__doutor-agenda.csv](Igor3Rodrigues__doutor-agenda.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 16 | It comes from other components or from a condition. |
| An export or result cannot be read | 11 | Another function builds it. |
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **31** | |

<details>
<summary>All 31 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [src/actions/add-appointment/index.ts:15](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/actions/add-appointment/index.ts#L15) | Unresolved use server contract |
| 2 | `NEXT-ACTION-001` | [src/actions/create-stripe-checkout/index.ts:9](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/actions/create-stripe-checkout/index.ts#L9) | Unresolved use server contract |
| 3 | `NEXT-ACTION-001` | [src/actions/delete-appointment/index.ts:13](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/actions/delete-appointment/index.ts#L13) | Unresolved use server contract |
| 4 | `NEXT-ACTION-001` | [src/actions/delete-doctor/index.ts:13](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/actions/delete-doctor/index.ts#L13) | Unresolved use server contract |
| 5 | `NEXT-ACTION-001` | [src/actions/delete-patient/index.ts:13](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/actions/delete-patient/index.ts#L13) | Unresolved use server contract |
| 6 | `NEXT-ACTION-001` | [src/actions/get-available-times/index.ts:19](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/actions/get-available-times/index.ts#L19) | Unresolved use server contract |
| 7 | `NEXT-ACTION-001` | [src/actions/upsert-doctor/index.ts:17](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/actions/upsert-doctor/index.ts#L17) | Unresolved use server contract |
| 8 | `NEXT-ACTION-001` | [src/actions/upsert-patient/index.ts:13](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/actions/upsert-patient/index.ts#L13) | Unresolved use server contract |
| 9 | `NEXT-FETCH-001` | [src/app/(protected)/appointments/page.tsx:1](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/%28protected%29/appointments/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [src/app/(protected)/clinic-form/page.tsx:1](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/%28protected%29/clinic-form/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [src/app/(protected)/dashboard/page.tsx:1](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/%28protected%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [src/app/(protected)/doctors/page.tsx:1](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/%28protected%29/doctors/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [src/app/(protected)/patients/page.tsx:1](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/%28protected%29/patients/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [src/app/(protected)/subscription/page.tsx:1](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/%28protected%29/subscription/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [src/app/authentication/page.tsx:1](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/authentication/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [src/app/new-subscription/page.tsx:1](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/new-subscription/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:4](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry GET |
| 18 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:4](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry POST |
| 19 | `NEXT-HANDLER-001` | [src/app/api/stripe/webhook/route.ts:8](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/api/stripe/webhook/route.ts#L8) | Unresolved result flow for POST |
| 20 | `NEXT-LINK-001` | [src/app/(protected)/\_components/app-sidebar.tsx:86](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/%28protected%29/_components/app-sidebar.tsx#L86) | Cannot verify next/link#default href, as |
| 21 | `NEXT-RSC-001` | [src/app/(protected)/appointments/page.tsx:1](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/%28protected%29/appointments/page.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-RSC-001` | [src/app/(protected)/clinic-form/page.tsx:1](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/%28protected%29/clinic-form/page.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-RSC-001` | [src/app/(protected)/dashboard/page.tsx:1](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/%28protected%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-RSC-001` | [src/app/(protected)/doctors/page.tsx:1](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/%28protected%29/doctors/page.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-RSC-001` | [src/app/(protected)/patients/page.tsx:1](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/%28protected%29/patients/page.tsx#L1) | Unresolved nested view calls |
| 26 | `NEXT-RSC-001` | [src/app/(protected)/subscription/page.tsx:1](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/%28protected%29/subscription/page.tsx#L1) | Unresolved nested view calls |
| 27 | `NEXT-RSC-001` | [src/app/authentication/page.tsx:1](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/authentication/page.tsx#L1) | Unresolved nested view calls |
| 28 | `NEXT-RSC-001` | [src/app/new-subscription/page.tsx:1](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/new-subscription/page.tsx#L1) | Unresolved nested view calls |
| 29 | `RHF-001` | [src/components/ui/form.tsx:40](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 30 | `RHF-010` | [src/components/ui/form.tsx:40](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 31 | `TQ-QUERY-012` | [src/app/(protected)/appointments/\_components/add-appointment-form.tsx:98](https://github.com/Igor3Rodrigues/doutor-agenda/blob/6c3c43743952e2b221b783c8bb1f0e24f86751dc/src/app/%28protected%29/appointments/_components/add-appointment-form.tsx#L98) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.3.2 | 0 | 54 | 28 | 498 |
| `drizzle-orm` | 0.43.1 | 0 | 0 | 0 | 70 |
| `zod` | 3.25.30 | 0 | 0 | 0 | 58 |
| `react-hook-form` | 7.56.4 | 0 | 30 | 2 | 0 |
| `react` | 19.1.0 | 0 | 30 | 0 | 0 |
| `stripe` | 18.2.0 | 0 | 0 | 0 | 15 |
| `@tanstack/react-query` | 5.76.2 | 0 | 10 | 1 | 0 |
| `date-fns` | 3.6.0 | 0 | 0 | 0 | 5 |
| `better-auth` | 1.2.7 | 0 | 2 | 0 | 1 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 2 |
| `pg` | 8.15.6 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.1.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **126** | **31** | **649** |

<details>
<summary>Results by rule (76 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 0 | 5 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 9 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 0 | 0 | 6 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-009`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 30 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 5 |
| [`DRIZZLE-020`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 0 | 0 | 13 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 1 | 8 | 214 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 11 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 223 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 22 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 8 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 9 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 3 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 1 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 11 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 17 | 8 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 13 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 10 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 8 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 5 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 10 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 6 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 6 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 6 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 6 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 6 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 2 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 2 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 2 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 2 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 2 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 0 | 1 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 0 | 1 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 0 | 1 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 1 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 1 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 13 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 2 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 43 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `date-fns` 3.6.0 (rules cover 4.x), `drizzle-orm` 0.43.1 (rules cover 0.x), `stripe` 18.2.0 (rules cover 23.x), `zod` 3.25.30 (rules cover 4.x).
- **No matching code.** The rules for `pg`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@hookform/resolvers`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@stripe/stripe-js`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `dayjs`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-config-next`, `eslint-plugin-simple-import-sort`, `lucide-react`, `next-safe-action`, `next-themes`, `nuqs`, `prettier`, `prettier-plugin-tailwindcss`, `react-day-picker`, `react-number-format`, `recharts`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Igor3Rodrigues/doutor-agenda.git
cd doutor-agenda
git checkout 6c3c43743952e2b221b783c8bb1f0e24f86751dc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
