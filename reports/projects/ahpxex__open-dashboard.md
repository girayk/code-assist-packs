# ahpxex/open-dashboard

The scan reported no problems. 174 of the 1,515 checks stayed open.

| | |
|---|---|
| Project | [ahpxex/open-dashboard](https://github.com/ahpxex/open-dashboard) |
| Commit | [`aa9815f`](https://github.com/ahpxex/open-dashboard/tree/aa9815f426e9520841c4aa15a341bfd9f866091f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 545 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,515 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,169 | The code follows the rule |
| Open | 174 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 172 | The rule does not concern this place or the installed version |
| **Total** | **1,515** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ahpxex__open-dashboard.csv](ahpxex__open-dashboard.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 172 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **174** | |

<details>
<summary>All 174 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [.claude/skills/add-backend/templates/hono-drizzle-betterauth/src/auth.ts:13](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-backend/templates/hono-drizzle-betterauth/src/auth.ts#L13) | Cannot verify better-auth#betterAuth secret |
| 2 | `BETTER-AUTH-004` | [.claude/skills/add-backend/templates/hono-prisma-betterauth/src/auth.ts:13](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-backend/templates/hono-prisma-betterauth/src/auth.ts#L13) | Cannot verify better-auth#betterAuth secret |
| 3 | `BETTER-AUTH-004` | [.claude/skills/scaffold-dashboard/base/src/lib/auth.ts:48](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/scaffold-dashboard/base/src/lib/auth.ts#L48) | Cannot verify better-auth#betterAuth secret |
| 4 | `BETTER-AUTH-004` | [backends/hono-drizzle-betterauth/src/auth.ts:13](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/backends/hono-drizzle-betterauth/src/auth.ts#L13) | Cannot verify better-auth#betterAuth secret |
| 5 | `BETTER-AUTH-004` | [backends/hono-prisma-betterauth/src/auth.ts:13](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/backends/hono-prisma-betterauth/src/auth.ts#L13) | Cannot verify better-auth#betterAuth secret |
| 6 | `BETTER-AUTH-004` | [src/lib/auth.ts:48](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/lib/auth.ts#L48) | Cannot verify better-auth#betterAuth secret |
| 7 | `DRIZZLE-010` | [.claude/skills/scaffold-dashboard/base/src/db/index.ts:18](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/scaffold-dashboard/base/src/db/index.ts#L18) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 8 | `DRIZZLE-010` | [src/db/index.ts:18](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/db/index.ts#L18) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 9 | `TQ-QUERY-001` | [.claude/skills/add-component/templates/index.tsx:91](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/index.tsx#L91) | Unresolved argument of @tanstack/react-query#useQuery |
| 10 | `TQ-QUERY-001` | [.claude/skills/add-component/templates/index.tsx:92](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/index.tsx#L92) | Unresolved argument of @tanstack/react-query#useQuery |
| 11 | `TQ-QUERY-001` | [.claude/skills/add-component/templates/orders.$id.tsx:72](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/orders.%24id.tsx#L72) | Unresolved argument of @tanstack/react-query#useQuery |
| 12 | `TQ-QUERY-001` | [.claude/skills/add-component/templates/products\_.$id.tsx:44](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/products_.%24id.tsx#L44) | Unresolved argument of @tanstack/react-query#useQuery |
| 13 | `TQ-QUERY-001` | [src/routes/\_app/crm/companies\_.$id.tsx:43](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/companies_.%24id.tsx#L43) | Unresolved argument of @tanstack/react-query#useQuery |
| 14 | `TQ-QUERY-001` | [src/routes/\_app/crm/deals.tsx:38](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/deals.tsx#L38) | Unresolved argument of @tanstack/react-query#useQuery |
| 15 | `TQ-QUERY-001` | [src/routes/\_app/crm/index.tsx:40](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/index.tsx#L40) | Unresolved argument of @tanstack/react-query#useQuery |
| 16 | `TQ-QUERY-001` | [src/routes/\_app/customers\_.$id.tsx:48](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/customers_.%24id.tsx#L48) | Unresolved argument of @tanstack/react-query#useQuery |
| 17 | `TQ-QUERY-001` | [src/routes/\_app/index.tsx:91](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/index.tsx#L91) | Unresolved argument of @tanstack/react-query#useQuery |
| 18 | `TQ-QUERY-001` | [src/routes/\_app/index.tsx:92](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/index.tsx#L92) | Unresolved argument of @tanstack/react-query#useQuery |
| 19 | `TQ-QUERY-001` | [src/routes/\_app/orders.$id.tsx:72](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/orders.%24id.tsx#L72) | Unresolved argument of @tanstack/react-query#useQuery |
| 20 | `TQ-QUERY-001` | [src/routes/\_app/products\_.$id.tsx:44](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/products_.%24id.tsx#L44) | Unresolved argument of @tanstack/react-query#useQuery |
| 21 | `TQ-QUERY-006` | [.claude/skills/add-component/templates/index.tsx:91](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/index.tsx#L91) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 22 | `TQ-QUERY-006` | [.claude/skills/add-component/templates/index.tsx:92](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/index.tsx#L92) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 23 | `TQ-QUERY-006` | [.claude/skills/add-component/templates/orders.$id.tsx:72](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/orders.%24id.tsx#L72) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 24 | `TQ-QUERY-006` | [.claude/skills/add-component/templates/products\_.$id.tsx:44](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/products_.%24id.tsx#L44) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 25 | `TQ-QUERY-006` | [.claude/skills/add-component/templates/use-live-query.ts:68](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/use-live-query.ts#L68) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 26 | `TQ-QUERY-006` | [.claude/skills/scaffold-dashboard/base/src/infra/list/useResourceList.ts:37](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/scaffold-dashboard/base/src/infra/list/useResourceList.ts#L37) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 27 | `TQ-QUERY-006` | [src/features/companies/queries.ts:25](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/features/companies/queries.ts#L25) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 28 | `TQ-QUERY-006` | [src/features/companies/queries.ts:32](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/features/companies/queries.ts#L32) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 29 | `TQ-QUERY-006` | [src/features/contacts/queries.ts:23](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/features/contacts/queries.ts#L23) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 30 | `TQ-QUERY-006` | [src/features/customers/queries.ts:30](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/features/customers/queries.ts#L30) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 31 | `TQ-QUERY-006` | [src/features/customers/queries.ts:37](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/features/customers/queries.ts#L37) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 32 | `TQ-QUERY-006` | [src/features/deals/queries.ts:17](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/features/deals/queries.ts#L17) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 33 | `TQ-QUERY-006` | [src/features/orders/queries.ts:24](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/features/orders/queries.ts#L24) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 34 | `TQ-QUERY-006` | [src/features/orders/queries.ts:31](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/features/orders/queries.ts#L31) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 35 | `TQ-QUERY-006` | [src/features/posts/queries.ts:17](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/features/posts/queries.ts#L17) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 36 | `TQ-QUERY-006` | [src/features/products/queries.ts:26](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/features/products/queries.ts#L26) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 37 | `TQ-QUERY-006` | [src/features/products/queries.ts:33](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/features/products/queries.ts#L33) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 38 | `TQ-QUERY-006` | [src/features/refunds/queries.ts:22](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/features/refunds/queries.ts#L22) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 39 | `TQ-QUERY-006` | [src/infra/list/useResourceList.ts:37](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/infra/list/useResourceList.ts#L37) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 40 | `TQ-QUERY-006` | [src/lib/use-live-query.ts:68](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/lib/use-live-query.ts#L68) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 41 | `TQ-QUERY-006` | [src/routes/\_app/crm/companies\_.$id.tsx:43](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/companies_.%24id.tsx#L43) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 42 | `TQ-QUERY-006` | [src/routes/\_app/crm/contacts.tsx:36](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/contacts.tsx#L36) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 43 | `TQ-QUERY-006` | [src/routes/\_app/crm/deals.tsx:38](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/deals.tsx#L38) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 44 | `TQ-QUERY-006` | [src/routes/\_app/crm/index.tsx:40](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/index.tsx#L40) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 45 | `TQ-QUERY-006` | [src/routes/\_app/customers.tsx:42](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/customers.tsx#L42) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 46 | `TQ-QUERY-006` | [src/routes/\_app/customers\_.$id.tsx:48](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/customers_.%24id.tsx#L48) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 47 | `TQ-QUERY-006` | [src/routes/\_app/index.tsx:91](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/index.tsx#L91) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 48 | `TQ-QUERY-006` | [src/routes/\_app/index.tsx:92](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/index.tsx#L92) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 49 | `TQ-QUERY-006` | [src/routes/\_app/orders.$id.tsx:72](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/orders.%24id.tsx#L72) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 50 | `TQ-QUERY-006` | [src/routes/\_app/products.tsx:40](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/products.tsx#L40) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 51 | `TQ-QUERY-006` | [src/routes/\_app/products\_.$id.tsx:44](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/products_.%24id.tsx#L44) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 52 | `TQ-QUERY-006` | [src/routes/\_app/refunds.tsx:30](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/refunds.tsx#L30) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 53 | `TQ-QUERY-012` | [.claude/skills/add-component/templates/index.tsx:91](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/index.tsx#L91) | Cannot verify @tanstack/react-query#useQuery enabled |
| 54 | `TQ-QUERY-012` | [.claude/skills/add-component/templates/index.tsx:92](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/index.tsx#L92) | Cannot verify @tanstack/react-query#useQuery enabled |
| 55 | `TQ-QUERY-012` | [.claude/skills/add-component/templates/orders.$id.tsx:72](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/orders.%24id.tsx#L72) | Cannot verify @tanstack/react-query#useQuery enabled |
| 56 | `TQ-QUERY-012` | [.claude/skills/add-component/templates/products\_.$id.tsx:44](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/products_.%24id.tsx#L44) | Cannot verify @tanstack/react-query#useQuery enabled |
| 57 | `TQ-QUERY-012` | [.claude/skills/add-component/templates/use-live-query.ts:68](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/use-live-query.ts#L68) | Cannot verify @tanstack/react-query#useQuery enabled |
| 58 | `TQ-QUERY-012` | [.claude/skills/scaffold-dashboard/base/src/infra/list/useResourceList.ts:37](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/scaffold-dashboard/base/src/infra/list/useResourceList.ts#L37) | Cannot verify @tanstack/react-query#useQuery enabled |
| 59 | `TQ-QUERY-012` | [src/infra/list/useResourceList.ts:37](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/infra/list/useResourceList.ts#L37) | Cannot verify @tanstack/react-query#useQuery enabled |
| 60 | `TQ-QUERY-012` | [src/lib/use-live-query.ts:68](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/lib/use-live-query.ts#L68) | Cannot verify @tanstack/react-query#useQuery enabled |
| 61 | `TQ-QUERY-012` | [src/routes/\_app/crm/companies\_.$id.tsx:43](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/companies_.%24id.tsx#L43) | Cannot verify @tanstack/react-query#useQuery enabled |
| 62 | `TQ-QUERY-012` | [src/routes/\_app/crm/contacts.tsx:36](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/contacts.tsx#L36) | Cannot verify @tanstack/react-query#useQuery enabled |
| 63 | `TQ-QUERY-012` | [src/routes/\_app/crm/deals.tsx:38](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/deals.tsx#L38) | Cannot verify @tanstack/react-query#useQuery enabled |
| 64 | `TQ-QUERY-012` | [src/routes/\_app/crm/index.tsx:40](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/index.tsx#L40) | Cannot verify @tanstack/react-query#useQuery enabled |
| 65 | `TQ-QUERY-012` | [src/routes/\_app/customers.tsx:42](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/customers.tsx#L42) | Cannot verify @tanstack/react-query#useQuery enabled |
| 66 | `TQ-QUERY-012` | [src/routes/\_app/customers\_.$id.tsx:48](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/customers_.%24id.tsx#L48) | Cannot verify @tanstack/react-query#useQuery enabled |
| 67 | `TQ-QUERY-012` | [src/routes/\_app/index.tsx:91](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/index.tsx#L91) | Cannot verify @tanstack/react-query#useQuery enabled |
| 68 | `TQ-QUERY-012` | [src/routes/\_app/index.tsx:92](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/index.tsx#L92) | Cannot verify @tanstack/react-query#useQuery enabled |
| 69 | `TQ-QUERY-012` | [src/routes/\_app/orders.$id.tsx:72](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/orders.%24id.tsx#L72) | Cannot verify @tanstack/react-query#useQuery enabled |
| 70 | `TQ-QUERY-012` | [src/routes/\_app/products.tsx:40](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/products.tsx#L40) | Cannot verify @tanstack/react-query#useQuery enabled |
| 71 | `TQ-QUERY-012` | [src/routes/\_app/products\_.$id.tsx:44](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/products_.%24id.tsx#L44) | Cannot verify @tanstack/react-query#useQuery enabled |
| 72 | `TQ-QUERY-012` | [src/routes/\_app/refunds.tsx:30](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/refunds.tsx#L30) | Cannot verify @tanstack/react-query#useQuery enabled |
| 73 | `TQ-QUERY-014` | [.claude/skills/add-component/templates/index.tsx:91](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/index.tsx#L91) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 74 | `TQ-QUERY-014` | [.claude/skills/add-component/templates/index.tsx:92](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/index.tsx#L92) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 75 | `TQ-QUERY-014` | [.claude/skills/add-component/templates/orders.$id.tsx:72](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/orders.%24id.tsx#L72) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 76 | `TQ-QUERY-014` | [.claude/skills/add-component/templates/products\_.$id.tsx:44](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/products_.%24id.tsx#L44) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 77 | `TQ-QUERY-014` | [.claude/skills/add-component/templates/use-live-query.ts:68](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/use-live-query.ts#L68) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 78 | `TQ-QUERY-014` | [.claude/skills/scaffold-dashboard/base/src/infra/list/useResourceList.ts:37](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/scaffold-dashboard/base/src/infra/list/useResourceList.ts#L37) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 79 | `TQ-QUERY-014` | [src/infra/list/useResourceList.ts:37](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/infra/list/useResourceList.ts#L37) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 80 | `TQ-QUERY-014` | [src/lib/use-live-query.ts:68](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/lib/use-live-query.ts#L68) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 81 | `TQ-QUERY-014` | [src/routes/\_app/crm/companies\_.$id.tsx:43](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/companies_.%24id.tsx#L43) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 82 | `TQ-QUERY-014` | [src/routes/\_app/crm/contacts.tsx:36](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/contacts.tsx#L36) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 83 | `TQ-QUERY-014` | [src/routes/\_app/crm/deals.tsx:38](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/deals.tsx#L38) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 84 | `TQ-QUERY-014` | [src/routes/\_app/crm/index.tsx:40](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/index.tsx#L40) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 85 | `TQ-QUERY-014` | [src/routes/\_app/customers.tsx:42](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/customers.tsx#L42) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 86 | `TQ-QUERY-014` | [src/routes/\_app/customers\_.$id.tsx:48](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/customers_.%24id.tsx#L48) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 87 | `TQ-QUERY-014` | [src/routes/\_app/index.tsx:91](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/index.tsx#L91) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 88 | `TQ-QUERY-014` | [src/routes/\_app/index.tsx:92](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/index.tsx#L92) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 89 | `TQ-QUERY-014` | [src/routes/\_app/orders.$id.tsx:72](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/orders.%24id.tsx#L72) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 90 | `TQ-QUERY-014` | [src/routes/\_app/products.tsx:40](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/products.tsx#L40) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 91 | `TQ-QUERY-014` | [src/routes/\_app/products\_.$id.tsx:44](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/products_.%24id.tsx#L44) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 92 | `TQ-QUERY-014` | [src/routes/\_app/refunds.tsx:30](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/refunds.tsx#L30) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 93 | `TQ-QUERY-015` | [.claude/skills/add-component/templates/index.tsx:91](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/index.tsx#L91) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 94 | `TQ-QUERY-015` | [.claude/skills/add-component/templates/index.tsx:92](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/index.tsx#L92) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 95 | `TQ-QUERY-015` | [.claude/skills/add-component/templates/orders.$id.tsx:72](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/orders.%24id.tsx#L72) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 96 | `TQ-QUERY-015` | [.claude/skills/add-component/templates/products\_.$id.tsx:44](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/products_.%24id.tsx#L44) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 97 | `TQ-QUERY-015` | [.claude/skills/add-component/templates/use-live-query.ts:68](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/use-live-query.ts#L68) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 98 | `TQ-QUERY-015` | [.claude/skills/scaffold-dashboard/base/src/infra/list/useResourceList.ts:37](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/scaffold-dashboard/base/src/infra/list/useResourceList.ts#L37) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 99 | `TQ-QUERY-015` | [src/infra/list/useResourceList.ts:37](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/infra/list/useResourceList.ts#L37) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 100 | `TQ-QUERY-015` | [src/lib/use-live-query.ts:68](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/lib/use-live-query.ts#L68) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 101 | `TQ-QUERY-015` | [src/routes/\_app/crm/companies\_.$id.tsx:43](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/companies_.%24id.tsx#L43) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 102 | `TQ-QUERY-015` | [src/routes/\_app/crm/contacts.tsx:36](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/contacts.tsx#L36) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 103 | `TQ-QUERY-015` | [src/routes/\_app/crm/deals.tsx:38](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/deals.tsx#L38) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 104 | `TQ-QUERY-015` | [src/routes/\_app/crm/index.tsx:40](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/index.tsx#L40) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 105 | `TQ-QUERY-015` | [src/routes/\_app/customers.tsx:42](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/customers.tsx#L42) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 106 | `TQ-QUERY-015` | [src/routes/\_app/customers\_.$id.tsx:48](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/customers_.%24id.tsx#L48) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 107 | `TQ-QUERY-015` | [src/routes/\_app/index.tsx:91](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/index.tsx#L91) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 108 | `TQ-QUERY-015` | [src/routes/\_app/index.tsx:92](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/index.tsx#L92) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 109 | `TQ-QUERY-015` | [src/routes/\_app/orders.$id.tsx:72](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/orders.%24id.tsx#L72) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 110 | `TQ-QUERY-015` | [src/routes/\_app/products.tsx:40](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/products.tsx#L40) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 111 | `TQ-QUERY-015` | [src/routes/\_app/products\_.$id.tsx:44](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/products_.%24id.tsx#L44) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 112 | `TQ-QUERY-015` | [src/routes/\_app/refunds.tsx:30](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/refunds.tsx#L30) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 113 | `TQ-QUERY-016` | [.claude/skills/add-component/templates/index.tsx:91](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/index.tsx#L91) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 114 | `TQ-QUERY-016` | [.claude/skills/add-component/templates/index.tsx:92](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/index.tsx#L92) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 115 | `TQ-QUERY-016` | [.claude/skills/add-component/templates/orders.$id.tsx:72](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/orders.%24id.tsx#L72) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 116 | `TQ-QUERY-016` | [.claude/skills/add-component/templates/products\_.$id.tsx:44](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/products_.%24id.tsx#L44) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 117 | `TQ-QUERY-016` | [.claude/skills/add-component/templates/use-live-query.ts:68](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/use-live-query.ts#L68) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 118 | `TQ-QUERY-016` | [.claude/skills/scaffold-dashboard/base/src/infra/list/useResourceList.ts:37](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/scaffold-dashboard/base/src/infra/list/useResourceList.ts#L37) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 119 | `TQ-QUERY-016` | [src/infra/list/useResourceList.ts:37](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/infra/list/useResourceList.ts#L37) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 120 | `TQ-QUERY-016` | [src/lib/use-live-query.ts:68](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/lib/use-live-query.ts#L68) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 121 | `TQ-QUERY-016` | [src/routes/\_app/crm/companies\_.$id.tsx:43](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/companies_.%24id.tsx#L43) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 122 | `TQ-QUERY-016` | [src/routes/\_app/crm/contacts.tsx:36](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/contacts.tsx#L36) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 123 | `TQ-QUERY-016` | [src/routes/\_app/crm/deals.tsx:38](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/deals.tsx#L38) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 124 | `TQ-QUERY-016` | [src/routes/\_app/crm/index.tsx:40](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/index.tsx#L40) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 125 | `TQ-QUERY-016` | [src/routes/\_app/customers.tsx:42](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/customers.tsx#L42) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 126 | `TQ-QUERY-016` | [src/routes/\_app/customers\_.$id.tsx:48](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/customers_.%24id.tsx#L48) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 127 | `TQ-QUERY-016` | [src/routes/\_app/index.tsx:91](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/index.tsx#L91) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 128 | `TQ-QUERY-016` | [src/routes/\_app/index.tsx:92](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/index.tsx#L92) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 129 | `TQ-QUERY-016` | [src/routes/\_app/orders.$id.tsx:72](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/orders.%24id.tsx#L72) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 130 | `TQ-QUERY-016` | [src/routes/\_app/products.tsx:40](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/products.tsx#L40) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 131 | `TQ-QUERY-016` | [src/routes/\_app/products\_.$id.tsx:44](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/products_.%24id.tsx#L44) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 132 | `TQ-QUERY-016` | [src/routes/\_app/refunds.tsx:30](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/refunds.tsx#L30) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 133 | `TQ-QUERY-017` | [.claude/skills/add-component/templates/index.tsx:91](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/index.tsx#L91) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 134 | `TQ-QUERY-017` | [.claude/skills/add-component/templates/index.tsx:92](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/index.tsx#L92) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 135 | `TQ-QUERY-017` | [.claude/skills/add-component/templates/orders.$id.tsx:72](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/orders.%24id.tsx#L72) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 136 | `TQ-QUERY-017` | [.claude/skills/add-component/templates/products\_.$id.tsx:44](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/products_.%24id.tsx#L44) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 137 | `TQ-QUERY-017` | [.claude/skills/add-component/templates/use-live-query.ts:68](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/use-live-query.ts#L68) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 138 | `TQ-QUERY-017` | [.claude/skills/scaffold-dashboard/base/src/infra/list/useResourceList.ts:37](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/scaffold-dashboard/base/src/infra/list/useResourceList.ts#L37) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 139 | `TQ-QUERY-017` | [src/infra/list/useResourceList.ts:37](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/infra/list/useResourceList.ts#L37) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 140 | `TQ-QUERY-017` | [src/lib/use-live-query.ts:68](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/lib/use-live-query.ts#L68) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 141 | `TQ-QUERY-017` | [src/routes/\_app/crm/companies\_.$id.tsx:43](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/companies_.%24id.tsx#L43) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 142 | `TQ-QUERY-017` | [src/routes/\_app/crm/contacts.tsx:36](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/contacts.tsx#L36) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 143 | `TQ-QUERY-017` | [src/routes/\_app/crm/deals.tsx:38](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/deals.tsx#L38) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 144 | `TQ-QUERY-017` | [src/routes/\_app/crm/index.tsx:40](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/index.tsx#L40) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 145 | `TQ-QUERY-017` | [src/routes/\_app/customers.tsx:42](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/customers.tsx#L42) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 146 | `TQ-QUERY-017` | [src/routes/\_app/customers\_.$id.tsx:48](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/customers_.%24id.tsx#L48) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 147 | `TQ-QUERY-017` | [src/routes/\_app/index.tsx:91](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/index.tsx#L91) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 148 | `TQ-QUERY-017` | [src/routes/\_app/index.tsx:92](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/index.tsx#L92) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 149 | `TQ-QUERY-017` | [src/routes/\_app/orders.$id.tsx:72](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/orders.%24id.tsx#L72) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 150 | `TQ-QUERY-017` | [src/routes/\_app/products.tsx:40](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/products.tsx#L40) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 151 | `TQ-QUERY-017` | [src/routes/\_app/products\_.$id.tsx:44](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/products_.%24id.tsx#L44) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 152 | `TQ-QUERY-017` | [src/routes/\_app/refunds.tsx:30](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/refunds.tsx#L30) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 153 | `TQ-QUERY-019` | [.claude/skills/add-component/templates/index.tsx:91](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/index.tsx#L91) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 154 | `TQ-QUERY-019` | [.claude/skills/add-component/templates/index.tsx:92](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/index.tsx#L92) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 155 | `TQ-QUERY-019` | [.claude/skills/add-component/templates/orders.$id.tsx:72](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/orders.%24id.tsx#L72) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 156 | `TQ-QUERY-019` | [.claude/skills/add-component/templates/products\_.$id.tsx:44](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/products_.%24id.tsx#L44) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 157 | `TQ-QUERY-019` | [.claude/skills/add-component/templates/use-live-query.ts:68](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/add-component/templates/use-live-query.ts#L68) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 158 | `TQ-QUERY-019` | [.claude/skills/scaffold-dashboard/base/src/infra/list/useResourceList.ts:37](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/scaffold-dashboard/base/src/infra/list/useResourceList.ts#L37) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 159 | `TQ-QUERY-019` | [src/infra/list/useResourceList.ts:37](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/infra/list/useResourceList.ts#L37) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 160 | `TQ-QUERY-019` | [src/lib/use-live-query.ts:68](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/lib/use-live-query.ts#L68) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 161 | `TQ-QUERY-019` | [src/routes/\_app/crm/companies\_.$id.tsx:43](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/companies_.%24id.tsx#L43) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 162 | `TQ-QUERY-019` | [src/routes/\_app/crm/contacts.tsx:36](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/contacts.tsx#L36) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 163 | `TQ-QUERY-019` | [src/routes/\_app/crm/deals.tsx:38](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/deals.tsx#L38) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 164 | `TQ-QUERY-019` | [src/routes/\_app/crm/index.tsx:40](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/crm/index.tsx#L40) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 165 | `TQ-QUERY-019` | [src/routes/\_app/customers.tsx:42](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/customers.tsx#L42) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 166 | `TQ-QUERY-019` | [src/routes/\_app/customers\_.$id.tsx:48](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/customers_.%24id.tsx#L48) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 167 | `TQ-QUERY-019` | [src/routes/\_app/index.tsx:91](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/index.tsx#L91) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 168 | `TQ-QUERY-019` | [src/routes/\_app/index.tsx:92](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/index.tsx#L92) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 169 | `TQ-QUERY-019` | [src/routes/\_app/orders.$id.tsx:72](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/orders.%24id.tsx#L72) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 170 | `TQ-QUERY-019` | [src/routes/\_app/products.tsx:40](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/products.tsx#L40) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 171 | `TQ-QUERY-019` | [src/routes/\_app/products\_.$id.tsx:44](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/products_.%24id.tsx#L44) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 172 | `TQ-QUERY-019` | [src/routes/\_app/refunds.tsx:30](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/routes/_app/refunds.tsx#L30) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 173 | `TQ-ROUTER-004` | [.claude/skills/scaffold-dashboard/base/src/router.tsx:16](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/.claude/skills/scaffold-dashboard/base/src/router.tsx#L16) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 174 | `TQ-ROUTER-004` | [src/router.tsx:16](https://github.com/ahpxex/open-dashboard/blob/aa9815f426e9520841c4aa15a341bfd9f866091f/src/router.tsx#L16) | Cannot verify @tanstack/react-router#createRouter routeTree |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.4.3 | 0 | 356 | 0 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 234 | 0 | 68 |
| `@tanstack/react-query` | 5.101.0 | 0 | 122 | 164 | 0 |
| `react` | 19.2.7 | 0 | 172 | 0 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 126 | 0 | 0 |
| `@tanstack/react-router` | 1.170.16 | 0 | 59 | 2 | 0 |
| `@tanstack/react-form` | 1.33.0 | 0 | 46 | 0 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 44 | 2 | 0 |
| `vitest` | 4.1.9 | 0 | 0 | 0 | 34 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 30 |
| `@prisma/client` | 6.19.3 | 0 | 0 | 0 | 26 |
| `better-auth` | 1.6.19, 1.6.20 | 0 | 6 | 6 | 6 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 8 |
| `zustand` | 5.0.14 | 0 | 4 | 0 | 0 |
| `hono` | 4.12.26 | 0 | 0 | 0 | 0 |
| `pg` | 8.13.1, 8.21.0, 8.22.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.7 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.1 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,169** | **174** | **172** |

<details>
<summary>Results by rule (79 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 6 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 6 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 6 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 30 | 0 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 14 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 0 | 2 | 0 |
| [`PRISMA-002`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L719-L735) | 0 | 0 | 0 | 4 |
| [`PRISMA-007`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L719-L735) | 0 | 0 | 0 | 4 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 2 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 2 |
| [`PRISMA-014`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/core/request/createPrismaPromise.ts#L24-L74) | 0 | 0 | 0 | 4 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 2 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 2 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 2 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 2 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 2 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 6 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 28 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 44 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 94 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 48 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 22 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 48 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 22 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 48 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 2 | 0 | 20 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 16 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 6 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 48 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 22 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 32 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 14 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 10 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 6 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 10 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 14 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 14 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 10 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 14 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 2 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 23 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 23 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 34 | 12 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 12 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 32 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 20 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 20 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 26 | 20 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 20 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 20 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 20 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-007`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/link.tsx#L810-L827) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 5 | 0 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 40 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 2 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 4 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 5 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 5 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 5 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 5 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 5 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 5 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 22 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 4 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 4 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 2 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 62 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 54 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 237 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.3 (rules cover 7.x), `@tanstack/react-table` 8.21.3 (rules cover 9.x), `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `hono` 4.12.26 (rules cover 5.x), `vite` 7.3.5 (rules cover 8.x), `vitest` 4.1.9 (rules cover 5.x).
- **No matching code.** The rules for `pg`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 43 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@auth/core`, `@base-ui/react`, `@biomejs/biome`, `@cloudflare/vite-plugin`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@faker-js/faker`, `@hono/auth-js`, `@phosphor-icons/react`, `@tailwindcss/vite`, `@tanstack/nitro-v2-vite-plugin`, `@tanstack/react-devtools`, `@tanstack/react-router-devtools`, `@tanstack/react-router-ssr-query`, `@tanstack/react-start`, `@tanstack/router-cli`, `@tanstack/router-plugin`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/bun`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `bcryptjs`, `class-variance-authority`, `clsx`, `cmdk`, `dotenv`, `drizzle-kit`, `jsdom`, `next-themes`, `prisma`, `recharts`, `shadcn`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`, `vite-plugin-devtools-json`, `vite-tsconfig-paths`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ahpxex/open-dashboard.git
cd open-dashboard
git checkout aa9815f426e9520841c4aa15a341bfd9f866091f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
