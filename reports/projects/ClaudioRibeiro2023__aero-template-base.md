# ClaudioRibeiro2023/aero-template-base

The scan reported no problems. 53 of the 5,617 checks stayed open.

| | |
|---|---|
| Project | [ClaudioRibeiro2023/aero-template-base](https://github.com/ClaudioRibeiro2023/aero-template-base), "Template Platform v2.0 — Supabase-First Monorepo Starter" |
| Commit | [`4619584`](https://github.com/ClaudioRibeiro2023/aero-template-base/tree/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 870 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5,617 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 318 | The code follows the rule |
| Open | 53 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5,246 | The rule does not concern this place or the installed version |
| **Total** | **5,617** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ClaudioRibeiro2023__aero-template-base.csv.gz](ClaudioRibeiro2023__aero-template-base.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 53 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **53** | |

<details>
<summary>All 53 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SUPABASE-002` | [apps/web/app/lib/supabase-server.ts:16](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/app/lib/supabase-server.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 2 | `SUPABASE-002` | [apps/web/app/lib/supabase-server.ts:32](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/app/lib/supabase-server.ts#L32) | Unresolved argument of @supabase/supabase-js#createClient |
| 3 | `SUPABASE-002` | [packages/data/src/providers/supabase/SupabaseDbClient.ts:24](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/packages/data/src/providers/supabase/SupabaseDbClient.ts#L24) | Unresolved argument of @supabase/supabase-js#createClient |
| 4 | `SUPABASE-002` | [packages/shared/src/supabase/client.ts:61](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/packages/shared/src/supabase/client.ts#L61) | Unresolved argument of @supabase/supabase-js#createClient |
| 5 | `SUPABASE-003` | [apps/web/app/lib/supabase-server.ts:16](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/app/lib/supabase-server.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 6 | `SUPABASE-003` | [apps/web/app/lib/supabase-server.ts:32](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/app/lib/supabase-server.ts#L32) | Unresolved argument of @supabase/supabase-js#createClient |
| 7 | `SUPABASE-003` | [packages/data/src/providers/supabase/SupabaseDbClient.ts:24](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/packages/data/src/providers/supabase/SupabaseDbClient.ts#L24) | Unresolved argument of @supabase/supabase-js#createClient |
| 8 | `SUPABASE-003` | [packages/shared/src/supabase/client.ts:61](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/packages/shared/src/supabase/client.ts#L61) | Unresolved argument of @supabase/supabase-js#createClient |
| 9 | `TQ-QUERY-002` | [apps/web/app/providers.tsx:49](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/app/providers.tsx#L49) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 10 | `TQ-QUERY-006` | [apps/web/hooks/useAdminAgent.ts:217](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useAdminAgent.ts#L217) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 11 | `TQ-QUERY-006` | [apps/web/hooks/useAdminAgent.ts:225](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useAdminAgent.ts#L225) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 12 | `TQ-QUERY-006` | [apps/web/hooks/useAdminAgent.ts:236](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useAdminAgent.ts#L236) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 13 | `TQ-QUERY-006` | [apps/web/hooks/useAdminAgent.ts:245](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useAdminAgent.ts#L245) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 14 | `TQ-QUERY-006` | [apps/web/hooks/useAdminAgent.ts:256](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useAdminAgent.ts#L256) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 15 | `TQ-QUERY-006` | [apps/web/hooks/useAdminAgent.ts:275](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useAdminAgent.ts#L275) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 16 | `TQ-QUERY-006` | [apps/web/hooks/useAuditLogs.ts:29](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useAuditLogs.ts#L29) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 17 | `TQ-QUERY-006` | [apps/web/hooks/useFeatureFlagsAdmin.ts:23](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useFeatureFlagsAdmin.ts#L23) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 18 | `TQ-QUERY-006` | [apps/web/hooks/useNavigationConfig.ts:102](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useNavigationConfig.ts#L102) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 19 | `TQ-QUERY-006` | [apps/web/hooks/useOnboarding.ts:48](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useOnboarding.ts#L48) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 20 | `TQ-QUERY-006` | [apps/web/hooks/useQualityDiagnostic.ts:24](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useQualityDiagnostic.ts#L24) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 21 | `TQ-QUERY-006` | [apps/web/hooks/useQualityDiagnostic.ts:32](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useQualityDiagnostic.ts#L32) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 22 | `TQ-QUERY-006` | [apps/web/hooks/useQualityDiagnostic.ts:41](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useQualityDiagnostic.ts#L41) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 23 | `TQ-QUERY-006` | [apps/web/hooks/useRoles.ts:24](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useRoles.ts#L24) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 24 | `TQ-QUERY-006` | [apps/web/hooks/useRoles.ts:32](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useRoles.ts#L32) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 25 | `TQ-QUERY-006` | [apps/web/hooks/useSupportMessages.ts:16](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useSupportMessages.ts#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 26 | `TQ-QUERY-006` | [apps/web/hooks/useSupportTickets.ts:28](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useSupportTickets.ts#L28) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 27 | `TQ-QUERY-006` | [apps/web/hooks/useSupportTickets.ts:36](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useSupportTickets.ts#L36) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 28 | `TQ-QUERY-006` | [apps/web/hooks/useTasks.ts:32](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useTasks.ts#L32) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 29 | `TQ-QUERY-006` | [apps/web/hooks/useTasks.ts:41](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useTasks.ts#L41) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 30 | `TQ-QUERY-006` | [apps/web/hooks/useUsers.ts:42](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useUsers.ts#L42) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 31 | `TQ-QUERY-006` | [apps/web/hooks/useUsers.ts:51](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useUsers.ts#L51) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 32 | `TQ-QUERY-012` | [apps/web/app/(protected)/dashboard/DashboardClient.tsx:117](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/app/%28protected%29/dashboard/DashboardClient.tsx#L117) | Cannot verify @tanstack/react-query#useQuery enabled |
| 33 | `TQ-QUERY-012` | [apps/web/hooks/useAdminAgent.ts:236](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useAdminAgent.ts#L236) | Cannot verify @tanstack/react-query#useQuery enabled |
| 34 | `TQ-QUERY-012` | [apps/web/hooks/useGlobalSearch.ts:82](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useGlobalSearch.ts#L82) | Cannot verify @tanstack/react-query#useQuery enabled |
| 35 | `TQ-QUERY-012` | [apps/web/hooks/useOnboarding.ts:48](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useOnboarding.ts#L48) | Cannot verify @tanstack/react-query#useQuery enabled |
| 36 | `TQ-QUERY-012` | [apps/web/hooks/useOrganization.ts:49](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useOrganization.ts#L49) | Cannot verify @tanstack/react-query#useQuery enabled |
| 37 | `TQ-QUERY-012` | [apps/web/hooks/useQualityDiagnostic.ts:32](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useQualityDiagnostic.ts#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 38 | `TQ-QUERY-012` | [apps/web/hooks/useRoles.ts:32](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useRoles.ts#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 39 | `TQ-QUERY-012` | [apps/web/hooks/useSupportMessages.ts:16](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useSupportMessages.ts#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 40 | `TQ-QUERY-012` | [apps/web/hooks/useSupportTickets.ts:36](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useSupportTickets.ts#L36) | Cannot verify @tanstack/react-query#useQuery enabled |
| 41 | `TQ-QUERY-012` | [apps/web/hooks/useTasks.ts:41](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useTasks.ts#L41) | Cannot verify @tanstack/react-query#useQuery enabled |
| 42 | `TQ-QUERY-012` | [apps/web/hooks/useUsers.ts:42](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useUsers.ts#L42) | Cannot verify @tanstack/react-query#useQuery enabled |
| 43 | `TQ-QUERY-012` | [apps/web/hooks/useUsers.ts:51](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useUsers.ts#L51) | Cannot verify @tanstack/react-query#useQuery enabled |
| 44 | `TQ-QUERY-014` | [apps/web/hooks/useUsers.ts:42](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useUsers.ts#L42) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 45 | `TQ-QUERY-014` | [apps/web/hooks/useUsers.ts:51](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useUsers.ts#L51) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 46 | `TQ-QUERY-015` | [apps/web/hooks/useUsers.ts:42](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useUsers.ts#L42) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 47 | `TQ-QUERY-015` | [apps/web/hooks/useUsers.ts:51](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useUsers.ts#L51) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 48 | `TQ-QUERY-016` | [apps/web/hooks/useUsers.ts:42](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useUsers.ts#L42) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 49 | `TQ-QUERY-016` | [apps/web/hooks/useUsers.ts:51](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useUsers.ts#L51) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 50 | `TQ-QUERY-017` | [apps/web/hooks/useUsers.ts:42](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useUsers.ts#L42) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 51 | `TQ-QUERY-017` | [apps/web/hooks/useUsers.ts:51](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useUsers.ts#L51) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 52 | `TQ-QUERY-019` | [apps/web/hooks/useUsers.ts:42](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useUsers.ts#L42) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 53 | `TQ-QUERY-019` | [apps/web/hooks/useUsers.ts:51](https://github.com/ClaudioRibeiro2023/aero-template-base/blob/4619584e2d56bfcbac632ffd1ca7008ec4a7ec72/apps/web/hooks/useUsers.ts#L51) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 14.2.35 | 0 | 0 | 0 | 2,857 |
| `@testing-library/react` | 14.3.1 | 0 | 0 | 0 | 1,628 |
| `react` | 18.3.1 | 0 | 0 | 0 | 442 |
| `@tanstack/react-query` | 5.90.12 | 0 | 289 | 45 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 167 |
| `vitest` | 2.1.9, 4.0.15 | 0 | 0 | 0 | 135 |
| `react-hook-form` | 7.72.0 | 0 | 25 | 0 | 0 |
| `@supabase/supabase-js` | 2.100.1 | 0 | 4 | 8 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 12 |
| `openai` | 4.104.0 | 0 | 0 | 0 | 5 |
| `@testing-library/user-event` | 14.6.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.18 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **318** | **53** | **5,246** |

<details>
<summary>Results by rule (82 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 940 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 0 | 96 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 940 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 100 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 0 | 50 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 3 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 0 | 39 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 0 | 72 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 5 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 0 | 0 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 72 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 0 | 1 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 0 | 0 | 52 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 0 | 27 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 0 | 50 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 0 | 179 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 72 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 99 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 49 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 1 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 1 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 3 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 0 | 0 | 13 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 0 | 0 | 4 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 13 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 0 | 0 | 2 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 12 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 93 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 38 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 266 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 5 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 5 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 5 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 5 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 5 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 4 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 4 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 4 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 421 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 0 | 0 | 114 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 0 | 421 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 0 | 114 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 0 | 0 | 23 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 421 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 0 | 0 | 114 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 62 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 11 | 22 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 21 | 12 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 10 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 31 | 2 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 60 | 2 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 31 | 2 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 31 | 2 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 31 | 2 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 9 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 63 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 60 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 3 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 5 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 38 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 16 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 5 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 103 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@testing-library/react` 14.3.1 (rules cover 16.x), `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `next` 14.2.35 (rules cover 16.x), `openai` 4.104.0 (rules cover 7.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.18 (rules cover 4.x), `vitest` 2.1.9, 4.0.15 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `@testing-library/user-event` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 6 bundled or binary files were left out.
- **No rule pack.** 45 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@docusaurus/core`, `@docusaurus/module-type-aliases`, `@docusaurus/preset-classic`, `@docusaurus/types`, `@eslint/js`, `@hookform/resolvers`, `@mdx-js/react`, `@playwright/test`, `@storybook/addon-a11y`, `@storybook/addon-essentials`, `@storybook/addon-links`, `@storybook/blocks`, `@storybook/react`, `@storybook/react-vite`, `@supabase/ssr`, `@testing-library/jest-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/coverage-v8`, `autoprefixer`, `clsx`, `eslint`, `eslint-config-prettier`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react-hooks`, `globals`, `husky`, `jsdom`, `lint-staged`, `lucide-react`, `next-intl`, `postcss`, `prettier`, `prism-react-renderer`, `radix-ui`, `rimraf`, `storybook`, `tailwind-merge`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ClaudioRibeiro2023/aero-template-base.git
cd aero-template-base
git checkout 4619584e2d56bfcbac632ffd1ca7008ec4a7ec72
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
