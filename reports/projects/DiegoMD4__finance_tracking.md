# DiegoMD4/finance_tracking

The scan reported 4 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [DiegoMD4/finance_tracking](https://github.com/DiegoMD4/finance_tracking), "A modern, high-performance, and responsive Fullstack web application to take control of personal finances. Track income, expenses, categories, and visualize spending trends with interactive charts. Bu" |
| Commit | [`8fc8608`](https://github.com/DiegoMD4/finance_tracking/tree/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 204 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,156 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 4 | Code Assist found that the code breaks the rule |
| Passed | 1,120 | The code follows the rule |
| Open | 37 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 995 | The rule does not concern this place or the installed version |
| **Total** | **2,156** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DiegoMD4__finance_tracking.csv](DiegoMD4__finance_tracking.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `DRIZZLE-019`, 4 places

| | |
|---|---|
| Rule | `DRIZZLE-019` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.2 |
| Review | Not reviewed |

**Problem.** update() and delete() without a .where() clause mutate every row in the table.

**Fix.** Chain .where(...) to scope the mutation, for example db.delete(users).where(eq(users.id, id)).

<details>
<summary>All 4 places</summary>

- [db/seeds/clean.ts:24](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/db/seeds/clean.ts#L24)
- [db/seeds/clean.ts:30](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/db/seeds/clean.ts#L30)
- [db/seeds/clean.ts:34](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/db/seeds/clean.ts#L34)
- [db/seeds/clean.ts:44](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/db/seeds/clean.ts#L44)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 18 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 17 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 1 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **37** | |

<details>
<summary>All 37 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [components/ui/date-picker-cell.tsx:40](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/components/ui/date-picker-cell.tsx#L40) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [components/ui/datepicker.tsx:42](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/components/ui/datepicker.tsx#L42) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [components/ui/datepicker.tsx:63](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/components/ui/datepicker.tsx#L63) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-009` | [components/ui/date-picker-cell.tsx:28](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/components/ui/date-picker-cell.tsx#L28) | Unresolved argument of date-fns#parseISO |
| 5 | `DATEFNS-009` | [components/ui/date-picker-cell.tsx:40](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/components/ui/date-picker-cell.tsx#L40) | Unresolved argument of date-fns#parseISO |
| 6 | `DRIZZLE-018` | [db/seeds/seed-demo.ts:467](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/db/seeds/seed-demo.ts#L467) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 7 | `DRIZZLE-018` | [db/seeds/seed-demo.ts:511](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/db/seeds/seed-demo.ts#L511) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 8 | `DRIZZLE-018` | [server/transactions/actions.ts:819](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/server/transactions/actions.ts#L819) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 9 | `DRIZZLE-018` | [tests/integration/transactions/dedupe.spec.ts:341](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/tests/integration/transactions/dedupe.spec.ts#L341) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 10 | `DRIZZLE-018` | [tests/integration/transactions/dedupe.spec.ts:357](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/tests/integration/transactions/dedupe.spec.ts#L357) | Unresolved argument of drizzle-orm/mysql2#drizzle |
| 11 | `MYSQL2-002` | [db/index.ts:11](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/db/index.ts#L11) | Cannot verify mysql2/promise#default.createPool ssl |
| 12 | `MYSQL2-003` | [db/index.ts:11](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/db/index.ts#L11) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 13 | `MYSQL2-003` | [db/seeds/clean.ts:13](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/db/seeds/clean.ts#L13) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 14 | `MYSQL2-003` | [db/seeds/seed-demo.ts:13](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/db/seeds/seed-demo.ts#L13) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 15 | `MYSQL2-003` | [db/seeds/seeds.ts:7](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/db/seeds/seeds.ts#L7) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 16 | `NEXT-FETCH-001` | [app/(app)/bank-accounts/\[name\]/page.tsx:1](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/%28app%29/bank-accounts/%5Bname%5D/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-FETCH-001` | [app/(app)/bank-accounts/page.tsx:1](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/%28app%29/bank-accounts/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-FETCH-001` | [app/(app)/categories/category-detail/page.tsx:1](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/%28app%29/categories/category-detail/page.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-FETCH-001` | [app/(app)/categories/page.tsx:1](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/%28app%29/categories/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-FETCH-001` | [app/(app)/dashboard/page.tsx:1](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/%28app%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-FETCH-001` | [app/(app)/transactions/new-transaction/page.tsx:1](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/%28app%29/transactions/new-transaction/page.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-FETCH-001` | [app/(app)/transactions/page.tsx:1](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/%28app%29/transactions/page.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-FETCH-001` | [app/(app)/transactions/transaction-detail/page.tsx:1](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/%28app%29/transactions/transaction-detail/page.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/layout.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-HANDLER-001` | [app/api/session/clear/route.ts:4](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/api/session/clear/route.ts#L4) | Unresolved result flow for GET |
| 26 | `NEXT-ISR-001` | [app/api/session/clear/route.ts:4](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/api/session/clear/route.ts#L4) | Unresolved invocation target |
| 27 | `NEXT-LINK-001` | [components/app-sidebar.tsx:95](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/components/app-sidebar.tsx#L95) | Cannot verify next/link#default href, as |
| 28 | `NEXT-LINK-001` | [components/ui/pagination.tsx:55](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/components/ui/pagination.tsx#L55) | Cannot verify next/link#default href, as |
| 29 | `NEXT-RSC-001` | [app/(app)/bank-accounts/\[name\]/page.tsx:1](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/%28app%29/bank-accounts/%5Bname%5D/page.tsx#L1) | Unresolved nested view calls |
| 30 | `NEXT-RSC-001` | [app/(app)/bank-accounts/page.tsx:1](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/%28app%29/bank-accounts/page.tsx#L1) | Unresolved nested view calls |
| 31 | `NEXT-RSC-001` | [app/(app)/categories/category-detail/page.tsx:1](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/%28app%29/categories/category-detail/page.tsx#L1) | Unresolved nested view calls |
| 32 | `NEXT-RSC-001` | [app/(app)/categories/page.tsx:1](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/%28app%29/categories/page.tsx#L1) | Unresolved nested view calls |
| 33 | `NEXT-RSC-001` | [app/(app)/dashboard/page.tsx:1](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/%28app%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 34 | `NEXT-RSC-001` | [app/(app)/transactions/new-transaction/page.tsx:1](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/%28app%29/transactions/new-transaction/page.tsx#L1) | Unresolved nested view calls |
| 35 | `NEXT-RSC-001` | [app/(app)/transactions/page.tsx:1](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/%28app%29/transactions/page.tsx#L1) | Unresolved nested view calls |
| 36 | `NEXT-RSC-001` | [app/(app)/transactions/transaction-detail/page.tsx:1](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/%28app%29/transactions/transaction-detail/page.tsx#L1) | Unresolved nested view calls |
| 37 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/DiegoMD4/finance_tracking/blob/8fc8608b5bad090eb8455bbb7128fe7c7ebf1910/app/layout.tsx#L1) | Unresolved nested view calls |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.7 | 0 | 134 | 22 | 803 |
| `drizzle-orm` | 0.45.2 | 4 | 339 | 5 | 4 |
| `@testing-library/react` | 16.3.3 | 0 | 249 | 0 | 53 |
| `@testing-library/user-event` | 14.6.7 | 0 | 239 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 134 |
| `react` | 19.2.4 | 0 | 79 | 0 | 0 |
| `zod` | 4.4.3 | 0 | 62 | 0 | 0 |
| `mysql2` | 3.22.3 | 0 | 6 | 5 | 0 |
| `date-fns` | 4.4.0 | 0 | 2 | 5 | 0 |
| `@vitejs/plugin-react` | 6.1.2 | 0 | 5 | 0 | 1 |
| `jose` | 6.2.12 | 0 | 5 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **4** | **1,120** | **37** | **995** |

<details>
<summary>Results by rule (84 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 2 | 3 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 2 | 0 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 6 | 0 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 0 | 4 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 263 | 0 | 0 |
| [`DRIZZLE-016`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 7 | 0 | 0 |
| [`DRIZZLE-017`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/db.ts#L480-L488) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 46 | 5 | 0 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 4 | 9 | 0 | 0 |
| [`DRIZZLE-021`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/query-builders/insert.ts#L273-L279) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-023`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-024`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 1 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 2 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 2 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 3 | 1 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 4 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 3 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 21 | 0 | 349 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 16 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 370 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 6 | 0 | 30 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 6 | 9 | 3 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 14 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 1 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 14 | 2 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 2 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 18 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 36 | 9 | 3 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 1 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 19 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 17 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 15 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 7 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 15 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 33 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 53 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 53 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 53 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 49 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 22 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 19 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 53 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 55 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 51 | 0 | 0 |
| [`TLUE-015`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 4 | 0 | 0 |
| [`TLUE-024`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 4 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 35 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 35 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 51 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 7 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 38 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 23 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 61 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 5 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 12 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 11 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 35 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@google/genai`, `@playwright/test`, `@tailwindcss/postcss`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/node`, `@types/papaparse`, `@types/react`, `@types/react-dom`, `@types/xlsx`, `@vitest/coverage-v8`, `bcryptjs`, `class-variance-authority`, `clsx`, `cn`, `drizzle-kit`, `eslint`, `eslint-config-next`, `jsdom`, `lucide-react`, `next-themes`, `papaparse`, `pdfjs-dist`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `radix-ui`, `react-day-picker`, `react-icons`, `recharts`, `shadcn`, `sonner`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`, `vite-tsconfig-paths`, `xlsx`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DiegoMD4/finance_tracking.git
cd finance_tracking
git checkout 8fc8608b5bad090eb8455bbb7128fe7c7ebf1910
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
