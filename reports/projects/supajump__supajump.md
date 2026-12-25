# supajump/supajump

The scan reported no problems. 67 of the 1,272 checks stayed open.

| | |
|---|---|
| Project | [supajump/supajump](https://github.com/supajump/supajump), "Multi-tenant SaaS Starter Kit Monorepo" |
| Commit | [`ddb938f`](https://github.com/supajump/supajump/tree/ddb938fda59d6dbdf47c2ce495061804fa80968a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 164 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,272 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 273 | The code follows the rule |
| Open | 67 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 932 | The rule does not concern this place or the installed version |
| **Total** | **1,272** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [supajump__supajump.csv](supajump__supajump.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 40 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 22 | It comes from other components or from a condition. |
| An export or result cannot be read | 5 | Another function builds it. |
| **Total** | **67** | |

<details>
<summary>All 67 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [apps/app/src/app/app/\[org\_id\]/\[team\_id\]/posts/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/%5Bteam_id%5D/posts/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [apps/app/src/app/app/\[org\_id\]/\[team\_id\]/settings/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/%5Bteam_id%5D/settings/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [apps/app/src/app/app/\[org\_id\]/invitations/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/invitations/page.tsx#L1) | Unsupported view flow |
| 4 | `NEXT-FETCH-001` | [apps/app/src/app/app/\[org\_id\]/layout.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/layout.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [apps/app/src/app/app/\[org\_id\]/members/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/members/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [apps/app/src/app/app/\[org\_id\]/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [apps/app/src/app/app/\[org\_id\]/roles/\[role\_id\]/edit/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/roles/%5Brole_id%5D/edit/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [apps/app/src/app/app/\[org\_id\]/roles/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/roles/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [apps/app/src/app/app/\[org\_id\]/settings/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/settings/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [apps/app/src/app/app/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-HANDLER-001` | [apps/app/src/app/api/delete-account/route.ts:4](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/api/delete-account/route.ts#L4) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [apps/app/src/app/api/invitations/create/route.ts:25](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/api/invitations/create/route.ts#L25) | Unresolved result flow for POST |
| 13 | `NEXT-HANDLER-001` | [apps/app/src/app/api/revalidate-tag/route.ts:4](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/api/revalidate-tag/route.ts#L4) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [apps/app/src/app/api/webhooks/stripe/route.ts:24](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/api/webhooks/stripe/route.ts#L24) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [apps/app/src/app/auth/confirm/route.ts:6](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/auth/confirm/route.ts#L6) | Unresolved result flow for GET |
| 16 | `NEXT-LINK-001` | [apps/app/src/components/breadcrumbs.tsx:53](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/components/breadcrumbs.tsx#L53) | Cannot verify next/link#default href, as |
| 17 | `NEXT-RSC-001` | [apps/app/src/app/app/\[org\_id\]/\[team\_id\]/posts/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/%5Bteam_id%5D/posts/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-RSC-001` | [apps/app/src/app/app/\[org\_id\]/\[team\_id\]/settings/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/%5Bteam_id%5D/settings/page.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-RSC-001` | [apps/app/src/app/app/\[org\_id\]/invitations/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/invitations/page.tsx#L1) | Unsupported view flow |
| 20 | `NEXT-RSC-001` | [apps/app/src/app/app/\[org\_id\]/layout.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/layout.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-RSC-001` | [apps/app/src/app/app/\[org\_id\]/members/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/members/page.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-RSC-001` | [apps/app/src/app/app/\[org\_id\]/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/page.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-RSC-001` | [apps/app/src/app/app/\[org\_id\]/roles/\[role\_id\]/edit/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/roles/%5Brole_id%5D/edit/page.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-RSC-001` | [apps/app/src/app/app/\[org\_id\]/roles/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/roles/page.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXT-RSC-001` | [apps/app/src/app/app/\[org\_id\]/settings/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/settings/page.tsx#L1) | Unresolved nested view calls |
| 26 | `NEXT-RSC-001` | [apps/app/src/app/app/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/page.tsx#L1) | Unresolved nested view calls |
| 27 | `NEXT-SCRIPT-001` | [apps/app/src/app/app/\[org\_id\]/invitations/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/invitations/page.tsx#L1) | Unsupported view flow |
| 28 | `NEXT-SCRIPT-001` | [apps/app/src/app/app/\[org\_id\]/members/page.tsx:1](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/app/app/%5Borg_id%5D/members/page.tsx#L1) | Unsupported view flow |
| 29 | `RESEND-004` | [apps/app/src/lib/email/service.ts:41](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/lib/email/service.ts#L41) | Unresolved argument of resend#Resend |
| 30 | `RESEND-005` | [apps/app/src/lib/email/service.ts:42](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/lib/email/service.ts#L42) | Cannot verify resend#Resend idempotencyKey |
| 31 | `RHF-001` | [apps/app/src/components/ui/form.tsx:40](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 32 | `RHF-010` | [apps/app/src/components/ui/form.tsx:40](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 33 | `SUPABASE-002` | [apps/app/src/lib/supabase/admin.ts:16](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/lib/supabase/admin.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 34 | `SUPABASE-003` | [apps/app/src/lib/supabase/admin.ts:16](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/lib/supabase/admin.ts#L16) | Unresolved argument of @supabase/supabase-js#createClient |
| 35 | `TQ-QUERY-001` | [apps/app/src/queries/organizations.ts:10](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/organizations.ts#L10) | Unresolved argument of @tanstack/react-query#useQuery |
| 36 | `TQ-QUERY-001` | [apps/app/src/queries/organizations.ts:18](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/organizations.ts#L18) | Unresolved argument of @tanstack/react-query#useQuery |
| 37 | `TQ-QUERY-001` | [apps/app/src/queries/teams.ts:9](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/teams.ts#L9) | Unresolved argument of @tanstack/react-query#useQuery |
| 38 | `TQ-QUERY-002` | [apps/app/src/components/providers/query-provider.tsx:14](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/components/providers/query-provider.tsx#L14) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 39 | `TQ-QUERY-006` | [apps/app/src/features/posts/hooks/use-posts.ts:10](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/features/posts/hooks/use-posts.ts#L10) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 40 | `TQ-QUERY-006` | [apps/app/src/features/roles/hooks/use-role-permissions.ts:12](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/features/roles/hooks/use-role-permissions.ts#L12) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 41 | `TQ-QUERY-006` | [apps/app/src/hooks/use-invitations.ts:10](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/hooks/use-invitations.ts#L10) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 42 | `TQ-QUERY-006` | [apps/app/src/hooks/use-members.ts:10](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/hooks/use-members.ts#L10) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 43 | `TQ-QUERY-006` | [apps/app/src/hooks/use-organization.ts:10](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/hooks/use-organization.ts#L10) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 44 | `TQ-QUERY-006` | [apps/app/src/hooks/use-roles.ts:10](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/hooks/use-roles.ts#L10) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 45 | `TQ-QUERY-006` | [apps/app/src/hooks/use-teams.ts:10](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/hooks/use-teams.ts#L10) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 46 | `TQ-QUERY-006` | [apps/app/src/hooks/use-teams.ts:19](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/hooks/use-teams.ts#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 47 | `TQ-QUERY-006` | [apps/app/src/queries/organizations.ts:10](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/organizations.ts#L10) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 48 | `TQ-QUERY-006` | [apps/app/src/queries/organizations.ts:18](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/organizations.ts#L18) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 49 | `TQ-QUERY-006` | [apps/app/src/queries/teams.ts:9](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/teams.ts#L9) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 50 | `TQ-QUERY-012` | [apps/app/src/queries/organizations.ts:10](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/organizations.ts#L10) | Cannot verify @tanstack/react-query#useQuery enabled |
| 51 | `TQ-QUERY-012` | [apps/app/src/queries/organizations.ts:18](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/organizations.ts#L18) | Cannot verify @tanstack/react-query#useQuery enabled |
| 52 | `TQ-QUERY-012` | [apps/app/src/queries/teams.ts:9](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/teams.ts#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 53 | `TQ-QUERY-014` | [apps/app/src/queries/organizations.ts:10](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/organizations.ts#L10) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 54 | `TQ-QUERY-014` | [apps/app/src/queries/organizations.ts:18](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/organizations.ts#L18) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 55 | `TQ-QUERY-014` | [apps/app/src/queries/teams.ts:9](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/teams.ts#L9) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 56 | `TQ-QUERY-015` | [apps/app/src/queries/organizations.ts:10](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/organizations.ts#L10) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 57 | `TQ-QUERY-015` | [apps/app/src/queries/organizations.ts:18](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/organizations.ts#L18) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 58 | `TQ-QUERY-015` | [apps/app/src/queries/teams.ts:9](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/teams.ts#L9) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 59 | `TQ-QUERY-016` | [apps/app/src/queries/organizations.ts:10](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/organizations.ts#L10) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 60 | `TQ-QUERY-016` | [apps/app/src/queries/organizations.ts:18](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/organizations.ts#L18) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 61 | `TQ-QUERY-016` | [apps/app/src/queries/teams.ts:9](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/teams.ts#L9) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 62 | `TQ-QUERY-017` | [apps/app/src/queries/organizations.ts:10](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/organizations.ts#L10) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 63 | `TQ-QUERY-017` | [apps/app/src/queries/organizations.ts:18](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/organizations.ts#L18) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 64 | `TQ-QUERY-017` | [apps/app/src/queries/teams.ts:9](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/teams.ts#L9) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 65 | `TQ-QUERY-019` | [apps/app/src/queries/organizations.ts:10](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/organizations.ts#L10) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 66 | `TQ-QUERY-019` | [apps/app/src/queries/organizations.ts:18](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/organizations.ts#L18) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 67 | `TQ-QUERY-019` | [apps/app/src/queries/teams.ts:9](https://github.com/supajump/supajump/blob/ddb938fda59d6dbdf47c2ce495061804fa80968a/apps/app/src/queries/teams.ts#L9) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.1.11 | 0 | 123 | 28 | 886 |
| `@tanstack/react-query` | 5.83.0 | 0 | 94 | 33 | 0 |
| `react-hook-form` | 7.57.0 | 0 | 54 | 2 | 0 |
| `zod` | 3.25.64 | 0 | 0 | 0 | 23 |
| `stripe` | 18.4.0 | 0 | 0 | 0 | 12 |
| `nodemailer` | 7.0.5 | 0 | 0 | 0 | 9 |
| `@supabase/supabase-js` | 2.49.8 | 0 | 1 | 2 | 0 |
| `resend` | 6.0.1 | 0 | 1 | 2 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 2 |
| `date-fns` | 4.1.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **273** | **67** | **932** |

<details>
<summary>Results by rule (78 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 388 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 25 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 388 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 42 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 11 | 10 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 9 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 5 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 5 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 11 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 22 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-REVALIDATE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 42 | 10 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 5 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 27 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 2 | 19 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 0 | 1 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 2 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 10 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 10 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 10 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 10 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 10 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 2 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 0 | 1 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 0 | 1 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 0 | 1 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 3 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 1 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 17 | 3 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 3 | 11 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 10 | 3 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 3 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 17 | 3 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 3 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 3 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 3 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 4 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 5 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 12 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `nodemailer` 7.0.5 (rules cover 10.x), `stripe` 18.4.0 (rules cover 23.x), `zod` 3.25.64 (rules cover 4.x).
- **No matching code.** The rules for `date-fns`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `react`, `react-dom`, so their rules did not run.
- **No rule pack.** 80 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-sesv2`, `@clack/prompts`, `@eslint/eslintrc`, `@hookform/resolvers`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-icons`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@stripe/stripe-js`, `@supabase/ssr`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@tanstack/eslint-plugin-query`, `@tanstack/react-query-devtools`, `@tiptap/core`, `@tiptap/extension-placeholder`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@types/fs-extra`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `@typescript-eslint/parser`, `autoprefixer`, `chalk`, `class-variance-authority`, `clsx`, `cmdk`, `commander`, `degit`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `execa`, `fast-json-stable-stringify`, `fs-extra`, `input-otp`, `lucide-react`, `nanoid`, `next-themes`, `novel`, `postcss`, `prettier`, `prettier-plugin-organize-imports`, `react-day-picker`, `react-resizable-panels`, `recharts`, `sonner`, `supabase`, `tailwind-merge`, `tsup`, `turbo`, `tw-animate-css`, `typescript`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/supajump/supajump.git
cd supajump
git checkout ddb938fda59d6dbdf47c2ce495061804fa80968a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
