# khadka27/commix

The scan reported 10 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [khadka27/commix](https://github.com/khadka27/commix) |
| Commit | [`5c89942`](https://github.com/khadka27/commix/tree/5c899420fdaf533d77a5f19f000c26fcca0111b9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 101 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 981 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 10 | Code Assist found that the code breaks the rule |
| Passed | 409 | The code follows the rule |
| Open | 49 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 513 | The rule does not concern this place or the installed version |
| **Total** | **981** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [khadka27__commix.csv](khadka27__commix.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `PRISMA-011`, 10 places

| | |
|---|---|
| Rule | `PRISMA-011` ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266)) |
| Severity | Warning, because this version of the library was not reviewed for the rule |
| Library | `@prisma/client` 7.0.0 |
| Review | Confirmed by reading the code |

**Problem.** new PrismaClient() requires exactly one of adapter or accelerateUrl; providing neither or both throws.

**Fix.** Pass a driver adapter, for example new PrismaClient({ adapter }), or an Accelerate URL, new PrismaClient({ accelerateUrl }).

<details>
<summary>All 10 places</summary>

- [check-current-state.js:2](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/check-current-state.js#L2)
- [check-db.js:2](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/check-db.js#L2)
- [check\_db.ts:3](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/check_db.ts#L3)
- [delete-all-sales.js:2](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/delete-all-sales.js#L2)
- [fix-user-names.js:2](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/fix-user-names.js#L2)
- [generate-commissions.js:2](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/generate-commissions.js#L2)
- [generate-missing-commissions.js:2](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/generate-missing-commissions.js#L2)
- [setup-ecom-commissions.js:2](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/setup-ecom-commissions.js#L2)
- [test-commission-calculation.js:2](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/test-commission-calculation.js#L2)
- [update-commission-defaults.js:2](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/update-commission-defaults.js#L2)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 15 | Another function builds it. |
| The rendered output cannot be read | 14 | It comes from other components or from a condition. |
| The call cannot be followed | 11 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **49** | |

<details>
<summary>All 49 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/app/commissions/commissions-client.tsx:248](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/commissions/commissions-client.tsx#L248) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [src/app/commissions/commissions-client.tsx:268](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/commissions/commissions-client.tsx#L268) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [src/app/commissions/commissions-client.tsx:561](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/commissions/commissions-client.tsx#L561) | A condition decides whether date-fns#format runs |
| 4 | `DATEFNS-008` | [src/app/commissions/commissions-client.tsx:574](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/commissions/commissions-client.tsx#L574) | A condition decides whether date-fns#format runs |
| 5 | `DATEFNS-008` | [src/app/commissions/commissions-client.tsx:664](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/commissions/commissions-client.tsx#L664) | Unresolved argument of date-fns#format |
| 6 | `DATEFNS-008` | [src/app/commissions/search/page.tsx:434](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/commissions/search/page.tsx#L434) | Unresolved argument of date-fns#format |
| 7 | `DATEFNS-008` | [src/app/sales/page.tsx:78](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/sales/page.tsx#L78) | Unresolved argument of date-fns#format |
| 8 | `NEXT-FETCH-001` | [src/app/admin/page.tsx:1](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/admin/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [src/app/articles/page.tsx:1](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/articles/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [src/app/commissions/page.tsx:1](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/commissions/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [src/app/employees/page.tsx:1](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/employees/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [src/app/products/page.tsx:1](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/products/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [src/app/sales/page.tsx:1](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/sales/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [src/app/sites/page.tsx:1](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/sites/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:3](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/auth/%5B...nextauth%5D/route.ts#L3) | Unresolved entry GET |
| 16 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:3](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/auth/%5B...nextauth%5D/route.ts#L3) | Unresolved entry POST |
| 17 | `NEXT-HANDLER-001` | [src/app/api/auth/change-password/route.ts:7](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/auth/change-password/route.ts#L7) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [src/app/api/commission-prices/route.ts:25](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/commission-prices/route.ts#L25) | Unresolved result flow for GET |
| 19 | `NEXT-HANDLER-001` | [src/app/api/commission-prices/route.ts:45](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/commission-prices/route.ts#L45) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [src/app/api/commissions/\[id\]/route.ts:8](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/commissions/%5Bid%5D/route.ts#L8) | Unresolved result flow for PUT |
| 21 | `NEXT-HANDLER-001` | [src/app/api/commissions/role/\[role\]/route.ts:6](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/commissions/role/%5Brole%5D/route.ts#L6) | Unresolved result flow for GET |
| 22 | `NEXT-HANDLER-001` | [src/app/api/commissions/route.ts:7](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/commissions/route.ts#L7) | Unresolved result flow for GET |
| 23 | `NEXT-HANDLER-001` | [src/app/api/custom-fields/route.ts:12](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/custom-fields/route.ts#L12) | Unresolved result flow for GET |
| 24 | `NEXT-HANDLER-001` | [src/app/api/custom-fields/route.ts:24](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/custom-fields/route.ts#L24) | Unresolved result flow for POST |
| 25 | `NEXT-HANDLER-001` | [src/app/api/employees/route.ts:6](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/employees/route.ts#L6) | Unresolved result flow for GET |
| 26 | `NEXT-HANDLER-001` | [src/app/api/sales/\[id\]/route.ts:7](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/sales/%5Bid%5D/route.ts#L7) | Unresolved result flow for PUT |
| 27 | `NEXT-HANDLER-001` | [src/app/api/sales/route.ts:6](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/sales/route.ts#L6) | Unresolved result flow for GET |
| 28 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:3](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/auth/%5B...nextauth%5D/route.ts#L3) | Unresolved entry GET |
| 29 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:3](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/auth/%5B...nextauth%5D/route.ts#L3) | Unresolved entry POST |
| 30 | `NEXT-ISR-001` | [src/app/api/auth/change-password/route.ts:7](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/auth/change-password/route.ts#L7) | Unsupported invocation path |
| 31 | `NEXT-ISR-001` | [src/app/api/commission-prices/route.ts:25](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/commission-prices/route.ts#L25) | Unresolved invocation target |
| 32 | `NEXT-ISR-001` | [src/app/api/commission-prices/route.ts:45](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/commission-prices/route.ts#L45) | Unresolved invocation target |
| 33 | `NEXT-ISR-001` | [src/app/api/commissions/\[id\]/route.ts:8](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/commissions/%5Bid%5D/route.ts#L8) | Unsupported invocation path |
| 34 | `NEXT-ISR-001` | [src/app/api/commissions/role/\[role\]/route.ts:6](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/commissions/role/%5Brole%5D/route.ts#L6) | Unsupported invocation path |
| 35 | `NEXT-ISR-001` | [src/app/api/commissions/route.ts:7](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/commissions/route.ts#L7) | Unsupported invocation path |
| 36 | `NEXT-ISR-001` | [src/app/api/custom-fields/route.ts:12](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/custom-fields/route.ts#L12) | Unresolved invocation target |
| 37 | `NEXT-ISR-001` | [src/app/api/custom-fields/route.ts:24](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/custom-fields/route.ts#L24) | Unresolved invocation target |
| 38 | `NEXT-ISR-001` | [src/app/api/employees/route.ts:6](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/employees/route.ts#L6) | Unsupported invocation path |
| 39 | `NEXT-ISR-001` | [src/app/api/sales/\[id\]/route.ts:7](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/sales/%5Bid%5D/route.ts#L7) | Unsupported invocation path |
| 40 | `NEXT-ISR-001` | [src/app/api/sales/route.ts:6](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/api/sales/route.ts#L6) | Unsupported invocation path |
| 41 | `NEXT-LINK-001` | [src/components/navbar.tsx:85](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/components/navbar.tsx#L85) | Cannot verify next/link#default href, as |
| 42 | `NEXT-RSC-001` | [src/app/admin/page.tsx:1](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/admin/page.tsx#L1) | Unresolved nested view calls |
| 43 | `NEXT-RSC-001` | [src/app/articles/page.tsx:1](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/articles/page.tsx#L1) | Unresolved nested view calls |
| 44 | `NEXT-RSC-001` | [src/app/commissions/page.tsx:1](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/commissions/page.tsx#L1) | Unresolved nested view calls |
| 45 | `NEXT-RSC-001` | [src/app/employees/page.tsx:1](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/employees/page.tsx#L1) | Unresolved nested view calls |
| 46 | `NEXT-RSC-001` | [src/app/products/page.tsx:1](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/products/page.tsx#L1) | Unresolved nested view calls |
| 47 | `NEXT-RSC-001` | [src/app/sales/page.tsx:1](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/sales/page.tsx#L1) | Unresolved nested view calls |
| 48 | `NEXT-RSC-001` | [src/app/sites/page.tsx:1](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/app/sites/page.tsx#L1) | Unresolved nested view calls |
| 49 | `REACT-DOM-003` | [src/components/ui/combobox.tsx:140](https://github.com/khadka27/commix/blob/5c899420fdaf533d77a5f19f000c26fcca0111b9/src/components/ui/combobox.tsx#L140) | A condition decides whether react-dom#createPortal runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.0.7 | 0 | 194 | 41 | 491 |
| `react` | 19.2.0 | 0 | 93 | 0 | 0 |
| `@prisma/client` | 7.0.0 | 10 | 74 | 0 | 0 |
| `axios` | 1.13.2 | 0 | 16 | 0 | 16 |
| `react-hook-form` | 7.66.1 | 0 | 17 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 4 | 7 | 0 |
| `zod` | 4.1.13 | 0 | 11 | 0 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 5 |
| `next-auth` | 5.0.0-beta.30 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.2.0 | 0 | 0 | 1 | 0 |
| `pg` | 8.16.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.16 | 0 | 0 | 0 | 0 |
| **Total** | | **10** | **409** | **49** | **513** |

<details>
<summary>Results by rule (57 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 8 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 5 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 3 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 5 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 5 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 4 | 7 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 48 | 0 | 167 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 29 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 215 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 6 | 0 | 34 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 10 | 7 | 3 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 16 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 13 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 13 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 19 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 20 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 42 | 7 | 3 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 13 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 30 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 18 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 10 | 2 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 12 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 12 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 12 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 12 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 12 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 12 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 48 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 7 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 14 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 24 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 6 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 1 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 1 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 1 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 1 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 1 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 6 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 4 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 10 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `next-auth` 5.0.0-beta.30 (rules cover 4.x).
- **No matching code.** The rules for `pg`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@auth/prisma-adapter`, `@hookform/resolvers`, `@prisma/adapter-pg`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@tailwindcss/postcss`, `@types/bcryptjs`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `babel-plugin-react-compiler`, `bcryptjs`, `class-variance-authority`, `clsx`, `dotenv`, `eslint`, `eslint-config-next`, `googleapis`, `lucide-react`, `prisma`, `tailwind-merge`, `tsx`, `typescript`, `xlsx`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/khadka27/commix.git
cd commix
git checkout 5c899420fdaf533d77a5f19f000c26fcca0111b9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
