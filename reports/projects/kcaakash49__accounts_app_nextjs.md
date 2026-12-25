# kcaakash49/accounts_app_nextjs

The scan reported no problems. 35 of the 633 checks stayed open.

| | |
|---|---|
| Project | [kcaakash49/accounts_app_nextjs](https://github.com/kcaakash49/accounts_app_nextjs) |
| Commit | [`92b499b`](https://github.com/kcaakash49/accounts_app_nextjs/tree/92b499b803883fa8f18835e4dfce4e03ad8089ae) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 101 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 633 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 265 | The code follows the rule |
| Open | 35 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 333 | The rule does not concern this place or the installed version |
| **Total** | **633** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [kcaakash49__accounts_app_nextjs.csv](kcaakash49__accounts_app_nextjs.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 22 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 10 | It comes from other components or from a condition. |
| An export or result cannot be read | 3 | Another function builds it. |
| **Total** | **35** | |

<details>
<summary>All 35 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [app/api/auth/login/route.ts:32](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/app/api/auth/login/route.ts#L32) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-003` | [action/addExpense.ts:28](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/action/addExpense.ts#L28) | Unresolved argument of jsonwebtoken#default.verify |
| 3 | `JWT-003` | [action/addPayment.ts:27](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/action/addPayment.ts#L27) | Unresolved argument of jsonwebtoken#default.verify |
| 4 | `JWT-003` | [action/addSales.ts:37](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/action/addSales.ts#L37) | Unresolved argument of jsonwebtoken#default.verify |
| 5 | `JWT-003` | [action/fetchAdminInfo.ts:22](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/action/fetchAdminInfo.ts#L22) | Unresolved argument of jsonwebtoken#default.verify |
| 6 | `JWT-003` | [action/inventory.ts:126](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/action/inventory.ts#L126) | Unresolved argument of jsonwebtoken#default.verify |
| 7 | `JWT-003` | [action/inventory.ts:201](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/action/inventory.ts#L201) | Unresolved argument of jsonwebtoken#default.verify |
| 8 | `JWT-003` | [action/inventory.ts:281](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/action/inventory.ts#L281) | Unresolved argument of jsonwebtoken#default.verify |
| 9 | `JWT-003` | [action/inventory.ts:385](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/action/inventory.ts#L385) | Unresolved argument of jsonwebtoken#default.verify |
| 10 | `JWT-003` | [app/dashboard/layout.tsx:19](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/app/dashboard/layout.tsx#L19) | Unresolved argument of jsonwebtoken#default.verify |
| 11 | `JWT-004` | [action/addExpense.ts:28](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/action/addExpense.ts#L28) | Unresolved argument of jsonwebtoken#default.verify |
| 12 | `JWT-004` | [action/addPayment.ts:27](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/action/addPayment.ts#L27) | Unresolved argument of jsonwebtoken#default.verify |
| 13 | `JWT-004` | [action/addSales.ts:37](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/action/addSales.ts#L37) | Unresolved argument of jsonwebtoken#default.verify |
| 14 | `JWT-004` | [action/fetchAdminInfo.ts:22](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/action/fetchAdminInfo.ts#L22) | Unresolved argument of jsonwebtoken#default.verify |
| 15 | `JWT-004` | [action/inventory.ts:126](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/action/inventory.ts#L126) | Unresolved argument of jsonwebtoken#default.verify |
| 16 | `JWT-004` | [action/inventory.ts:201](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/action/inventory.ts#L201) | Unresolved argument of jsonwebtoken#default.verify |
| 17 | `JWT-004` | [action/inventory.ts:281](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/action/inventory.ts#L281) | Unresolved argument of jsonwebtoken#default.verify |
| 18 | `JWT-004` | [action/inventory.ts:385](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/action/inventory.ts#L385) | Unresolved argument of jsonwebtoken#default.verify |
| 19 | `JWT-004` | [app/dashboard/layout.tsx:19](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/app/dashboard/layout.tsx#L19) | Unresolved argument of jsonwebtoken#default.verify |
| 20 | `NEXT-FETCH-001` | [app/dashboard/expenses/page.tsx:1](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/app/dashboard/expenses/page.tsx#L1) | Unsupported view flow |
| 21 | `NEXT-FETCH-001` | [app/dashboard/inventory/\[id\]/page.tsx:1](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/app/dashboard/inventory/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-FETCH-001` | [app/dashboard/inventory/page.tsx:1](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/app/dashboard/inventory/page.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-FETCH-001` | [app/dashboard/layout.tsx:1](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/app/dashboard/layout.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-HANDLER-001` | [app/api/auth/login/route.ts:13](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/app/api/auth/login/route.ts#L13) | Unresolved result flow for POST |
| 25 | `NEXT-HANDLER-001` | [app/api/auth/logout/route.ts:4](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/app/api/auth/logout/route.ts#L4) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [app/api/bulkcustomers/route.ts:13](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/app/api/bulkcustomers/route.ts#L13) | Unresolved result flow for POST |
| 27 | `NEXT-LINK-001` | [components/LinkButton.tsx:6](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/components/LinkButton.tsx#L6) | Cannot verify next/link#default href, as |
| 28 | `NEXT-LINK-001` | [components/NavLink.tsx:14](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/components/NavLink.tsx#L14) | Cannot verify next/link#default href, as |
| 29 | `NEXT-LINK-001` | [components/Sidebar.tsx:101](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/components/Sidebar.tsx#L101) | Cannot verify next/link#default href, as |
| 30 | `NEXT-RSC-001` | [app/dashboard/expenses/page.tsx:1](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/app/dashboard/expenses/page.tsx#L1) | Unsupported view flow |
| 31 | `NEXT-RSC-001` | [app/dashboard/inventory/\[id\]/page.tsx:1](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/app/dashboard/inventory/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 32 | `NEXT-RSC-001` | [app/dashboard/inventory/page.tsx:1](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/app/dashboard/inventory/page.tsx#L1) | Unresolved nested view calls |
| 33 | `NEXT-RSC-001` | [app/dashboard/layout.tsx:1](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/app/dashboard/layout.tsx#L1) | Unresolved nested view calls |
| 34 | `NEXT-SCRIPT-001` | [app/dashboard/expenses/page.tsx:1](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/app/dashboard/expenses/page.tsx#L1) | Unsupported view flow |
| 35 | `NEXT-SCRIPT-001` | [app/dashboard/layout.tsx:1](https://github.com/kcaakash49/accounts_app_nextjs/blob/92b499b803883fa8f18835e4dfce4e03ad8089ae/app/dashboard/layout.tsx#L1) | Unsupported view flow |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.9 | 0 | 135 | 16 | 271 |
| `@tanstack/react-query` | 5.90.18 | 0 | 85 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 16 | 19 | 45 |
| `react` | 19.2.3 | 0 | 25 | 0 | 0 |
| `@prisma/client` | 6.19.2 | 0 | 0 | 0 | 13 |
| `axios` | 1.13.2 | 0 | 4 | 0 | 4 |
| `date-fns` | 4.1.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **265** | **35** | **333** |

<details>
<summary>Results by rule (68 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 2 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 2 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 9 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 9 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 9 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 9 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 9 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 9 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 9 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 9 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 32 | 0 | 78 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 18 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 110 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 10 | 0 | 24 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 8 | 4 | 5 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 12 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 3 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 10 | 3 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 2 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 17 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 25 | 4 | 5 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 20 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 2 | 14 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 0 | 6 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 12 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 23 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 23 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.2 (rules cover 7.x).
- **No matching code.** The rules for `date-fns`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@floating-ui/react-dom`, `@tailwindcss/postcss`, `@types/bcrypt`, `@types/jsonwebtoken`, `@types/node`, `@types/react`, `@types/react-dom`, `bcrypt`, `date-fns-tz`, `framer-motion`, `lucide-react`, `prisma`, `recharts`, `sonner`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/kcaakash49/accounts_app_nextjs.git
cd accounts_app_nextjs
git checkout 92b499b803883fa8f18835e4dfce4e03ad8089ae
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
