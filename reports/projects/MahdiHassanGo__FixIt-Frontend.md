# MahdiHassanGo/FixIt-Frontend

The scan reported no problems. 51 of the 732 checks stayed open.

| | |
|---|---|
| Project | [MahdiHassanGo/FixIt-Frontend](https://github.com/MahdiHassanGo/FixIt-Frontend) |
| Commit | [`d7cfea9`](https://github.com/MahdiHassanGo/FixIt-Frontend/tree/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 87 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 732 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 277 | The code follows the rule |
| Open | 51 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 404 | The rule does not concern this place or the installed version |
| **Total** | **732** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MahdiHassanGo__FixIt-Frontend.csv](MahdiHassanGo__FixIt-Frontend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 37 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **51** | |

<details>
<summary>All 51 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-003` | [proxy.ts:24](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/proxy.ts#L24) | Unresolved argument of jsonwebtoken#default.verify |
| 2 | `JWT-004` | [proxy.ts:24](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/proxy.ts#L24) | Unresolved argument of jsonwebtoken#default.verify |
| 3 | `NEXT-FETCH-001` | [app/(dashboardGroup)/dashboard/admin/bookings/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/admin/bookings/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [app/(dashboardGroup)/dashboard/admin/categories/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/admin/categories/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [app/(dashboardGroup)/dashboard/admin/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/admin/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [app/(dashboardGroup)/dashboard/admin/payments/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/admin/payments/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [app/(dashboardGroup)/dashboard/admin/users/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/admin/users/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [app/(dashboardGroup)/dashboard/customer/bookings/\[id\]/pay/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/customer/bookings/%5Bid%5D/pay/page.tsx#L1) | Unsupported view flow |
| 9 | `NEXT-FETCH-001` | [app/(dashboardGroup)/dashboard/customer/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/customer/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [app/(dashboardGroup)/dashboard/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [app/(dashboardGroup)/dashboard/technician/bookings/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/technician/bookings/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [app/(dashboardGroup)/dashboard/technician/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/technician/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [app/(dashboardGroup)/dashboard/technician/services/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/technician/services/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [app/(publicGroup)/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28publicGroup%29/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [app/(publicGroup)/payment-cancel/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28publicGroup%29/payment-cancel/page.tsx#L1) | Unresolved view entry |
| 16 | `NEXT-FETCH-001` | [app/(publicGroup)/payment-success/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28publicGroup%29/payment-success/page.tsx#L1) | Unresolved view entry |
| 17 | `NEXT-FETCH-001` | [app/(publicGroup)/services/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28publicGroup%29/services/page.tsx#L1) | Unsupported view flow |
| 18 | `NEXT-FETCH-001` | [app/(publicGroup)/technicians/\[id\]/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28publicGroup%29/technicians/%5Bid%5D/page.tsx#L1) | Unsupported view flow |
| 19 | `NEXT-LINK-001` | [components/dashboard/dashboard-sidebar.tsx:56](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/components/dashboard/dashboard-sidebar.tsx#L56) | Cannot verify next/link#default href, as |
| 20 | `NEXT-LINK-001` | [components/shared/navbar.tsx:42](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/components/shared/navbar.tsx#L42) | Cannot verify next/link#default href, as |
| 21 | `NEXT-LINK-001` | [components/shared/navbar.tsx:103](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/components/shared/navbar.tsx#L103) | Cannot verify next/link#default href, as |
| 22 | `NEXT-RSC-001` | [app/(dashboardGroup)/dashboard/admin/bookings/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/admin/bookings/page.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-RSC-001` | [app/(dashboardGroup)/dashboard/admin/categories/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/admin/categories/page.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-RSC-001` | [app/(dashboardGroup)/dashboard/admin/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/admin/page.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-RSC-001` | [app/(dashboardGroup)/dashboard/admin/payments/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/admin/payments/page.tsx#L1) | Unresolved nested view calls |
| 26 | `NEXT-RSC-001` | [app/(dashboardGroup)/dashboard/admin/users/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/admin/users/page.tsx#L1) | Unresolved nested view calls |
| 27 | `NEXT-RSC-001` | [app/(dashboardGroup)/dashboard/customer/bookings/\[id\]/pay/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/customer/bookings/%5Bid%5D/pay/page.tsx#L1) | Unsupported view flow |
| 28 | `NEXT-RSC-001` | [app/(dashboardGroup)/dashboard/customer/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/customer/page.tsx#L1) | Unresolved nested view calls |
| 29 | `NEXT-RSC-001` | [app/(dashboardGroup)/dashboard/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 30 | `NEXT-RSC-001` | [app/(dashboardGroup)/dashboard/technician/bookings/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/technician/bookings/page.tsx#L1) | Unresolved nested view calls |
| 31 | `NEXT-RSC-001` | [app/(dashboardGroup)/dashboard/technician/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/technician/page.tsx#L1) | Unresolved nested view calls |
| 32 | `NEXT-RSC-001` | [app/(dashboardGroup)/dashboard/technician/services/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/technician/services/page.tsx#L1) | Unresolved nested view calls |
| 33 | `NEXT-RSC-001` | [app/(publicGroup)/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28publicGroup%29/page.tsx#L1) | Unresolved nested view calls |
| 34 | `NEXT-RSC-001` | [app/(publicGroup)/payment-cancel/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28publicGroup%29/payment-cancel/page.tsx#L1) | Unresolved view entry |
| 35 | `NEXT-RSC-001` | [app/(publicGroup)/payment-success/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28publicGroup%29/payment-success/page.tsx#L1) | Unresolved view entry |
| 36 | `NEXT-RSC-001` | [app/(publicGroup)/services/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28publicGroup%29/services/page.tsx#L1) | Unsupported view flow |
| 37 | `NEXT-RSC-001` | [app/(publicGroup)/technicians/\[id\]/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28publicGroup%29/technicians/%5Bid%5D/page.tsx#L1) | Unsupported view flow |
| 38 | `NEXT-SCRIPT-001` | [app/(dashboardGroup)/dashboard/customer/bookings/\[id\]/pay/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28dashboardGroup%29/dashboard/customer/bookings/%5Bid%5D/pay/page.tsx#L1) | Unsupported view flow |
| 39 | `NEXT-SCRIPT-001` | [app/(publicGroup)/payment-cancel/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28publicGroup%29/payment-cancel/page.tsx#L1) | Unresolved view entry |
| 40 | `NEXT-SCRIPT-001` | [app/(publicGroup)/payment-success/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28publicGroup%29/payment-success/page.tsx#L1) | Unresolved view entry |
| 41 | `NEXT-SCRIPT-001` | [app/(publicGroup)/services/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28publicGroup%29/services/page.tsx#L1) | Unsupported view flow |
| 42 | `NEXT-SCRIPT-001` | [app/(publicGroup)/technicians/\[id\]/page.tsx:1](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/app/%28publicGroup%29/technicians/%5Bid%5D/page.tsx#L1) | Unsupported view flow |
| 43 | `REACT-012` | [components/admin/category-form.tsx:15](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/components/admin/category-form.tsx#L15) | Unresolved argument of react#useActionState |
| 44 | `REACT-012` | [components/admin/delete-category-button.tsx:9](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/components/admin/delete-category-button.tsx#L9) | Unresolved argument of react#useActionState |
| 45 | `REACT-012` | [components/admin/user-status-button.tsx:10](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/components/admin/user-status-button.tsx#L10) | Unresolved argument of react#useActionState |
| 46 | `REACT-012` | [components/auth/login-form.tsx:18](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/components/auth/login-form.tsx#L18) | Unresolved argument of react#useActionState |
| 47 | `REACT-012` | [components/customer/action-button.tsx:19](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/components/customer/action-button.tsx#L19) | Unresolved argument of react#useActionState |
| 48 | `REACT-012` | [components/customer/payment-button.tsx:9](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/components/customer/payment-button.tsx#L9) | Unresolved argument of react#useActionState |
| 49 | `REACT-012` | [components/technician/booking-status-actions.tsx:11](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/components/technician/booking-status-actions.tsx#L11) | Unresolved argument of react#useActionState |
| 50 | `REACT-012` | [components/technician/delete-service-button.tsx:9](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/components/technician/delete-service-button.tsx#L9) | Unresolved argument of react#useActionState |
| 51 | `REACT-012` | [components/technician/service-form.tsx:15](https://github.com/MahdiHassanGo/FixIt-Frontend/blob/d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9/components/technician/service-form.tsx#L15) | Unresolved argument of react#useActionState |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.10 | 0 | 227 | 40 | 399 |
| `zod` | 4.4.3 | 0 | 35 | 0 | 0 |
| `react` | 19.2.4 | 0 | 14 | 9 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 1 | 2 | 5 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **277** | **51** | **404** |

<details>
<summary>Results by rule (42 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 1 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 19 | 0 | 143 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 25 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 162 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 58 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 13 | 16 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 23 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 4 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 42 | 3 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 29 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REDIRECT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L91-L108) | 0 | 2 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 39 | 16 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 29 | 0 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 2 | 5 | 21 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 6 | 9 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 26 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tailwindcss/postcss`, `@types/jsonwebtoken`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `eslint`, `eslint-config-next`, `lucide-react`, `radix-ui`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MahdiHassanGo/FixIt-Frontend.git
cd FixIt-Frontend
git checkout d7cfea9e5796fa307aae5e5417eb6abe7a0c3bf9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
