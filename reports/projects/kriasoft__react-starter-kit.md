# kriasoft/react-starter-kit

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit) |
| Commit | [`6993bca`](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 136 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 230 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 167 | The code follows the rule |
| Open | 57 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **230** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [kriasoft__react-starter-kit.csv](kriasoft__react-starter-kit.csv).

## Findings

### 1. Warning: `PG-006`, 1 place

| | |
|---|---|
| Rule | `PG-006` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698)) |
| Severity | Warning |
| Library | `pg` 8.23.1 |
| Review | Not reviewed |

**Problem.** Query text is sent verbatim, so interpolating runtime values into it bypasses parameter binding.

**Fix.** Use parameters instead: client.query('SELECT * FROM t WHERE id = $1', [id]) or a { text, values } config object.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 57 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **57** | |

<details>
<summary>All 57 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [apps/api/lib/auth.ts:407](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/api/lib/auth.ts#L407) | Cannot verify better-auth#betterAuth secret |
| 2 | `PG-004` | [packages/db/scripts/ensure-database.ts:35](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/packages/db/scripts/ensure-database.ts#L35) | Unresolved condition argument of pg#Client |
| 3 | `PG-007` | [packages/db/scripts/ensure-database.ts:35](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/packages/db/scripts/ensure-database.ts#L35) | Unresolved argument of pg#escapeIdentifier |
| 4 | `PG-008` | [packages/db/scripts/ensure-database.ts:35](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/packages/db/scripts/ensure-database.ts#L35) | Cannot verify pg#Client text |
| 5 | `PG-010` | [packages/db/scripts/ensure-database.ts:35](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/packages/db/scripts/ensure-database.ts#L35) | Unresolved condition argument of pg#Client |
| 6 | `PG-011` | [packages/db/scripts/ensure-database.ts:15](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/packages/db/scripts/ensure-database.ts#L15) | Cannot verify pg#Client sslnegotiation |
| 7 | `PG-011` | [packages/db/scripts/ensure-database.ts:32](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/packages/db/scripts/ensure-database.ts#L32) | Cannot verify pg#Client sslnegotiation |
| 8 | `PG-011` | [packages/db/scripts/guard-push.ts:30](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/packages/db/scripts/guard-push.ts#L30) | Cannot verify pg#Client sslnegotiation |
| 9 | `PG-011` | [packages/db/scripts/local-database.ts:16](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/packages/db/scripts/local-database.ts#L16) | Cannot verify pg#Client sslnegotiation |
| 10 | `PG-014` | [packages/db/scripts/ensure-database.ts:15](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/packages/db/scripts/ensure-database.ts#L15) | Cannot verify pg#Client ssl |
| 11 | `PG-014` | [packages/db/scripts/ensure-database.ts:32](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/packages/db/scripts/ensure-database.ts#L32) | Cannot verify pg#Client ssl |
| 12 | `PG-014` | [packages/db/scripts/guard-push.ts:30](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/packages/db/scripts/guard-push.ts#L30) | Cannot verify pg#Client ssl |
| 13 | `PG-014` | [packages/db/scripts/local-database.ts:16](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/packages/db/scripts/local-database.ts#L16) | Cannot verify pg#Client ssl |
| 14 | `RESEND-004` | [apps/api/lib/email.ts:47](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/api/lib/email.ts#L47) | Unresolved argument of resend#Resend |
| 15 | `STRIPE-002` | [apps/api/lib/auth.ts:128](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/api/lib/auth.ts#L128) | Unresolved argument of stripe#default |
| 16 | `TQ-QUERY-001` | [apps/app/lib/queries/billing.ts:28](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/billing.ts#L28) | Unresolved argument of @tanstack/react-query#useQuery |
| 17 | `TQ-QUERY-001` | [apps/app/lib/queries/config.ts:20](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/config.ts#L20) | Unresolved argument of @tanstack/react-query#useQuery |
| 18 | `TQ-QUERY-001` | [apps/app/lib/queries/session.ts:50](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/session.ts#L50) | Unresolved argument of @tanstack/react-query#useQuery |
| 19 | `TQ-QUERY-006` | [apps/app/lib/queries/billing.ts:28](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/billing.ts#L28) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 20 | `TQ-QUERY-006` | [apps/app/lib/queries/config.ts:8](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/config.ts#L8) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 21 | `TQ-QUERY-006` | [apps/app/lib/queries/config.ts:20](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/config.ts#L20) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 22 | `TQ-QUERY-006` | [apps/app/lib/queries/organization.ts:42](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/organization.ts#L42) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 23 | `TQ-QUERY-006` | [apps/app/lib/queries/session.ts:29](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/session.ts#L29) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 24 | `TQ-QUERY-006` | [apps/app/lib/queries/session.ts:50](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/session.ts#L50) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 25 | `TQ-QUERY-012` | [apps/app/lib/queries/billing.ts:28](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/billing.ts#L28) | Cannot verify @tanstack/react-query#useQuery enabled |
| 26 | `TQ-QUERY-012` | [apps/app/lib/queries/config.ts:20](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/config.ts#L20) | Cannot verify @tanstack/react-query#useQuery enabled |
| 27 | `TQ-QUERY-012` | [apps/app/lib/queries/session.ts:50](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/session.ts#L50) | Cannot verify @tanstack/react-query#useQuery enabled |
| 28 | `TQ-QUERY-014` | [apps/app/lib/queries/billing.ts:28](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/billing.ts#L28) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 29 | `TQ-QUERY-014` | [apps/app/lib/queries/config.ts:20](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/config.ts#L20) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 30 | `TQ-QUERY-014` | [apps/app/lib/queries/session.ts:50](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/session.ts#L50) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 31 | `TQ-QUERY-015` | [apps/app/lib/queries/billing.ts:28](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/billing.ts#L28) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 32 | `TQ-QUERY-015` | [apps/app/lib/queries/config.ts:20](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/config.ts#L20) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 33 | `TQ-QUERY-015` | [apps/app/lib/queries/session.ts:50](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/session.ts#L50) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 34 | `TQ-QUERY-016` | [apps/app/lib/queries/billing.ts:28](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/billing.ts#L28) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 35 | `TQ-QUERY-016` | [apps/app/lib/queries/config.ts:20](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/config.ts#L20) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 36 | `TQ-QUERY-016` | [apps/app/lib/queries/session.ts:50](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/session.ts#L50) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 37 | `TQ-QUERY-017` | [apps/app/lib/queries/billing.ts:28](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/billing.ts#L28) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 38 | `TQ-QUERY-017` | [apps/app/lib/queries/config.ts:20](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/config.ts#L20) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 39 | `TQ-QUERY-017` | [apps/app/lib/queries/session.ts:50](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/session.ts#L50) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 40 | `TQ-QUERY-019` | [apps/app/lib/queries/billing.ts:28](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/billing.ts#L28) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 41 | `TQ-QUERY-019` | [apps/app/lib/queries/config.ts:20](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/config.ts#L20) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 42 | `TQ-QUERY-019` | [apps/app/lib/queries/session.ts:50](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/lib/queries/session.ts#L50) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 43 | `TQ-ROUTER-004` | [apps/app/index.tsx:14](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/index.tsx#L14) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 44 | `TQ-ROUTER-005` | [apps/app/index.tsx:30](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/index.tsx#L30) | Cannot verify @tanstack/react-router#RouterProvider router |
| 45 | `TQ-ROUTER-008` | [apps/app/routes/(app)/route.tsx:32](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/routes/%28app%29/route.tsx#L32) | Unresolved argument of @tanstack/react-router#redirect |
| 46 | `TQ-ROUTER-008` | [apps/app/routes/(auth)/login.tsx:46](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/routes/%28auth%29/login.tsx#L46) | Unresolved argument of @tanstack/react-router#redirect |
| 47 | `TQ-ROUTER-008` | [apps/app/routes/(auth)/signup.tsx:46](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/routes/%28auth%29/signup.tsx#L46) | Unresolved argument of @tanstack/react-router#redirect |
| 48 | `VITE-007` | [apps/app/vite.config.ts:29](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/vite.config.ts#L29) | Unresolved argument of vite#loadEnv |
| 49 | `VITE-007` | [apps/site/astro.config.mjs:7](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/site/astro.config.mjs#L7) | Unresolved argument of vite#loadEnv |
| 50 | `VITEST-002` | [apps/api/lib/auth-email-limit.test.ts:44](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/api/lib/auth-email-limit.test.ts#L44) | Unresolved argument of vitest#afterAll |
| 51 | `VITEST-002` | [apps/api/lib/auth.test.ts:9](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/api/lib/auth.test.ts#L9) | Unresolved argument of vitest#afterAll |
| 52 | `VITEST-002` | [apps/api/lib/auth.test.ts:10](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/api/lib/auth.test.ts#L10) | Unresolved argument of vitest#beforeEach |
| 53 | `VITEST-002` | [apps/api/routers/billing.test.ts:13](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/api/routers/billing.test.ts#L13) | Unresolved argument of vitest#afterAll |
| 54 | `VITEST-002` | [apps/api/routers/billing.test.ts:14](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/api/routers/billing.test.ts#L14) | Unresolved argument of vitest#beforeEach |
| 55 | `VITEST-002` | [apps/app/vitest.setup.ts:16](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/apps/app/vitest.setup.ts#L16) | Unresolved argument of vitest#afterEach |
| 56 | `VITEST-002` | [packages/db/schema/index.test.ts:27](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/packages/db/schema/index.test.ts#L27) | Unresolved argument of vitest#afterAll |
| 57 | `VITEST-002` | [packages/db/schema/index.test.ts:28](https://github.com/kriasoft/react-starter-kit/blob/6993bca04a6f8a89e86f7d4f7384a99c42e745f9/packages/db/schema/index.test.ts#L28) | Unresolved argument of vitest#beforeEach |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.108.9 | 0 | 35 | 27 | 0 |
| `vitest` | 5.1.2 | 0 | 28 | 8 | 1 |
| `zod` | 4.6.7 | 0 | 23 | 0 | 0 |
| `pg` | 8.23.1 | 1 | 7 | 12 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 18 | 0 | 0 |
| `@tanstack/react-router` | 1.171.0 | 0 | 8 | 5 | 0 |
| `react` | 19.3.1 | 0 | 13 | 0 | 0 |
| `@trpc/server` | 11.37.2 | 0 | 12 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 8 | 0 | 1 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 5 | 0 | 1 |
| `stripe` | 23.4.0 | 0 | 3 | 1 | 1 |
| `vite` | 8.4.4 | 0 | 2 | 2 | 0 |
| `better-auth` | 1.7.31 | 0 | 1 | 1 | 1 |
| `resend` | 6.50.0 | 0 | 2 | 1 | 0 |
| `astro` | 7.5.2 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `@testing-library/user-event` | 14.6.15 | 0 | 0 | 0 | 0 |
| `hono` | 5.0.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **167** | **57** | **5** |

<details>
<summary>Results by rule (82 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 10 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 6 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 2 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 1 | 0 | 0 | 0 |
| [`PG-007`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/utils.js#L179-L181) | 0 | 0 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 1 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 4 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 4 | 0 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 2 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 7 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 1 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 1 | 0 | 0 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 5 | 3 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 6 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 1 | 3 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 3 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 3 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 3 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 3 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 3 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 0 | 3 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 5 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 1 | 0 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 3 | 0 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 3 | 0 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 3 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 2 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 2 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 10 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 13 | 8 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 4 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 6 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 15 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@testing-library/user-event`, `hono`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 48 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/react`, `@astrojs/ts-content-mapper`, `@better-auth/passkey`, `@better-auth/stripe`, `@cloudflare/workers-types`, `@electric-sql/pglite`, `@react-email/ui`, `@tailwindcss/vite`, `@tanstack/react-devtools`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/router-plugin`, `@testing-library/jest-dom`, `@trpc/client`, `@types/bun`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `@ws-kit/bun`, `@ws-kit/memory`, `@ws-kit/pubsub`, `@ws-kit/zod`, `class-variance-authority`, `clsx`, `dotenv`, `drizzle-kit`, `gh-pages`, `happy-dom`, `husky`, `jotai`, `json5`, `lint-staged`, `lucide-react`, `mermaid`, `nanoid`, `oxfmt`, `oxlint`, `radix-ui`, `react-email`, `react-error-boundary`, `tailwind-merge`, `tw-animate-css`, `typescript`, `vitepress`, `vitepress-plugin-llms`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/kriasoft/react-starter-kit.git
cd react-starter-kit
git checkout 6993bca04a6f8a89e86f7d4f7384a99c42e745f9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
