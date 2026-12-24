# CarlosZiegler/fullstack-start-template

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [CarlosZiegler/fullstack-start-template](https://github.com/CarlosZiegler/fullstack-start-template) |
| Commit | [`6bc1749`](https://github.com/CarlosZiegler/fullstack-start-template/tree/6bc17495b6619bc784f87dcf890623cf940357ec) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 184 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 480 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 367 | The code follows the rule |
| Open | 40 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 72 | The rule does not concern this place or the installed version |
| **Total** | **480** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CarlosZiegler__fullstack-start-template.csv](CarlosZiegler__fullstack-start-template.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `BETTER-AUTH-002`, 1 place

| | |
|---|---|
| Rule | `BETTER-AUTH-002` ([source](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L479-L481)) |
| Severity | Warning, because this version of the library was not reviewed for the rule |
| Library | `better-auth` 1.3.28 |
| Review | Not reviewed |

**Problem.** The in-core mcp plugin moved from better-auth to @better-auth/mcp in 1.7 (absent from src/plugins/index.ts).

**Fix.** Install @better-auth/mcp and import the MCP helpers from @better-auth/mcp alongside @better-auth/oauth-provider.

<details>
<summary>The place</summary>

- [src/lib/auth/auth.ts:106](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/lib/auth/auth.ts#L106)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 40 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **40** | |

<details>
<summary>All 40 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [src/lib/auth/auth.ts:19](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/lib/auth/auth.ts#L19) | Cannot verify better-auth#betterAuth secret |
| 2 | `DATEFNS-008` | [src/features/admin/user-details-drawer.tsx:533](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/features/admin/user-details-drawer.tsx#L533) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [src/features/user/admin.tsx:324](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/features/user/admin.tsx#L324) | Unresolved argument of date-fns#format |
| 4 | `RESEND-004` | [src/lib/resend.ts:7](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/lib/resend.ts#L7) | Unresolved argument of resend#Resend |
| 5 | `RHF-001` | [src/components/ui/form.tsx:40](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 6 | `RHF-010` | [src/components/ui/form.tsx:40](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 7 | `TQ-QUERY-001` | [src/features/files/file-upload.tsx:19](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/features/files/file-upload.tsx#L19) | Unresolved argument of @tanstack/react-query#useMutation |
| 8 | `TQ-QUERY-001` | [src/routes/dashboard/index.tsx:28](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/index.tsx#L28) | Unresolved argument of @tanstack/react-query#useQuery |
| 9 | `TQ-QUERY-001` | [src/routes/dashboard/index.tsx:29](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/index.tsx#L29) | Unresolved argument of @tanstack/react-query#useMutation |
| 10 | `TQ-QUERY-001` | [src/routes/dashboard/index.tsx:37](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/index.tsx#L37) | Unresolved argument of @tanstack/react-query#useMutation |
| 11 | `TQ-QUERY-001` | [src/routes/dashboard/index.tsx:42](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/index.tsx#L42) | Unresolved argument of @tanstack/react-query#useMutation |
| 12 | `TQ-QUERY-001` | [src/routes/dashboard/tanstack-db-example.tsx:53](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/tanstack-db-example.tsx#L53) | Unresolved argument of @tanstack/react-query#useMutation |
| 13 | `TQ-QUERY-001` | [src/routes/dashboard/tanstack-db-example.tsx:62](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/tanstack-db-example.tsx#L62) | Unresolved argument of @tanstack/react-query#useMutation |
| 14 | `TQ-QUERY-001` | [src/routes/dashboard/tanstack-db-example.tsx:70](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/tanstack-db-example.tsx#L70) | Unresolved argument of @tanstack/react-query#useMutation |
| 15 | `TQ-QUERY-006` | [src/features/organization/organization-hooks.ts:25](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/features/organization/organization-hooks.ts#L25) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 16 | `TQ-QUERY-006` | [src/routes/dashboard/index.tsx:28](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/index.tsx#L28) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 17 | `TQ-QUERY-006` | [src/routes/dashboard/tanstack-db-example.tsx:37](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/tanstack-db-example.tsx#L37) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 18 | `TQ-QUERY-012` | [src/routes/dashboard/index.tsx:28](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/index.tsx#L28) | Cannot verify @tanstack/react-query#useQuery enabled |
| 19 | `TQ-QUERY-014` | [src/routes/dashboard/index.tsx:28](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/index.tsx#L28) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 20 | `TQ-QUERY-014` | [src/routes/dashboard/tanstack-db-example.tsx:37](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/tanstack-db-example.tsx#L37) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 21 | `TQ-QUERY-015` | [src/features/files/file-upload.tsx:19](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/features/files/file-upload.tsx#L19) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 22 | `TQ-QUERY-015` | [src/routes/dashboard/index.tsx:28](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/index.tsx#L28) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 23 | `TQ-QUERY-015` | [src/routes/dashboard/index.tsx:29](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/index.tsx#L29) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 24 | `TQ-QUERY-015` | [src/routes/dashboard/index.tsx:37](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/index.tsx#L37) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 25 | `TQ-QUERY-015` | [src/routes/dashboard/index.tsx:42](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/index.tsx#L42) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 26 | `TQ-QUERY-015` | [src/routes/dashboard/tanstack-db-example.tsx:37](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/tanstack-db-example.tsx#L37) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 27 | `TQ-QUERY-015` | [src/routes/dashboard/tanstack-db-example.tsx:53](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/tanstack-db-example.tsx#L53) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 28 | `TQ-QUERY-015` | [src/routes/dashboard/tanstack-db-example.tsx:62](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/tanstack-db-example.tsx#L62) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 29 | `TQ-QUERY-015` | [src/routes/dashboard/tanstack-db-example.tsx:70](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/tanstack-db-example.tsx#L70) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 30 | `TQ-QUERY-016` | [src/routes/dashboard/index.tsx:28](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/index.tsx#L28) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 31 | `TQ-QUERY-016` | [src/routes/dashboard/tanstack-db-example.tsx:37](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/tanstack-db-example.tsx#L37) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 32 | `TQ-QUERY-017` | [src/routes/dashboard/index.tsx:28](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/index.tsx#L28) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 33 | `TQ-QUERY-017` | [src/routes/dashboard/tanstack-db-example.tsx:37](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/tanstack-db-example.tsx#L37) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 34 | `TQ-QUERY-019` | [src/routes/dashboard/index.tsx:28](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/index.tsx#L28) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 35 | `TQ-QUERY-019` | [src/routes/dashboard/tanstack-db-example.tsx:37](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/routes/dashboard/tanstack-db-example.tsx#L37) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 36 | `TQ-ROUTER-004` | [src/router.tsx:19](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/router.tsx#L19) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 37 | `TRPC-009` | [src/lib/trpc/init.ts:23](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/lib/trpc/init.ts#L23) | Cannot verify @trpc/server#initTRPC.context transformer |
| 38 | `TRPC-010` | [src/server/routes/resources.ts:28](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/server/routes/resources.ts#L28) | Cannot verify @trpc/server/unstable-core-do-not-import#TRPCError code |
| 39 | `TRPC-011` | [src/server/routes/resources.ts:28](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/server/routes/resources.ts#L28) | Cannot verify @trpc/server/unstable-core-do-not-import#TRPCError code |
| 40 | `TRPC-012` | [src/server/routes/resources.ts:28](https://github.com/CarlosZiegler/fullstack-start-template/blob/6bc17495b6619bc784f87dcf890623cf940357ec/src/server/routes/resources.ts#L28) | Unresolved argument of @trpc/server/unstable-core-do-not-import#TRPCError |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.90.5 | 0 | 130 | 29 | 0 |
| `zod` | 4.1.12 | 0 | 77 | 0 | 0 |
| `react-hook-form` | 7.65.0 | 0 | 65 | 2 | 0 |
| `react` | 19.2.0 | 0 | 64 | 0 | 0 |
| `drizzle-orm` | 0.44.6 | 0 | 0 | 0 | 39 |
| `@tanstack/react-router` | 1.133.15 | 0 | 19 | 1 | 0 |
| `ai` | 5.0.76 | 0 | 0 | 0 | 14 |
| `@trpc/server` | 11.6.0 | 0 | 5 | 4 | 0 |
| `react-i18next` | 16.1.0 | 0 | 0 | 0 | 8 |
| `@vitejs/plugin-react` | 5.0.4 | 0 | 0 | 0 | 6 |
| `@tanstack/react-form` | 1.23.7 | 0 | 4 | 0 | 0 |
| `better-auth` | 1.3.28 | 1 | 1 | 1 | 1 |
| `i18next` | 25.6.0 | 0 | 0 | 0 | 4 |
| `resend` | 6.2.0 | 0 | 2 | 1 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 2 | 0 |
| `@sentry/node` | 10.20.0 | 0 | 0 | 0 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 0 |
| `@testing-library/react` | 16.3.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.16.3 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.14 | 0 | 0 | 0 | 0 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **367** | **40** | **72** |

<details>
<summary>Results by rule (67 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-002`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/23-migration-guide-7-0.mdx#L172-L198) | 0 | 0 | 0 | 1 |
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 6 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 0 | 0 | 3 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 4 |
| [`BETTER-AUTH-002`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/docs/content/docs/guides/1-7-upgrade-guide.mdx#L479-L481) | 1 | 0 | 0 | 0 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 2 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 15 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 16 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 3 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 0 | 0 | 2 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`I18NEXT-008`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L520-L534) | 0 | 0 | 0 | 2 |
| [`I18NEXT-016`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 7 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 17 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 29 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 7 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 13 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 13 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 13 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 13 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 13 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 2 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 50 | 8 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 4 | 3 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 6 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 2 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 49 | 9 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 2 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 2 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 2 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 16 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 1 | 1 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 1 | 1 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 1 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 24 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 51 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sentry/node` 10.20.0 (rules cover 11.x), `@tanstack/react-table` 8.21.3 (rules cover 9.x), `@vitejs/plugin-react` 5.0.4 (rules cover 6.x), `ai` 5.0.76 (rules cover 7.x), `drizzle-orm` 0.44.6 (rules cover 0.x), `i18next` 25.6.0 (rules cover 27.x), `react-i18next` 16.1.0 (rules cover 18.x), `vitest` 3.2.4 (rules cover 5.x).
- **No matching code.** The rules for `@testing-library/react`, `pg`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 115 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/anthropic`, `@ai-sdk/google`, `@ai-sdk/openai`, `@ai-sdk/react`, `@ai-sdk/vercel`, `@biomejs/biome`, `@faker-js/faker`, `@hookform/resolvers`, `@langchain/community`, `@langchain/textsplitters`, `@modelcontextprotocol/sdk`, `@neondatabase/serverless`, `@neondatabase/vite-plugin-postgres`, `@openai/agents`, `@openai/agents-extensions`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@react-email/components`, `@react-email/preview-server`, `@sentry/tanstackstart-react`, `@sentry/vite-plugin`, `@t3-oss/env-core`, `@tailwindcss/vite`, `@tanstack/devtools-vite`, `@tanstack/eslint-config`, `@tanstack/match-sorter-utils`, `@tanstack/nitro-v2-vite-plugin`, `@tanstack/query-db-collection`, `@tanstack/react-db`, `@tanstack/react-devtools`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/react-router-ssr-query`, `@tanstack/react-router-with-query`, `@tanstack/react-start`, `@tanstack/react-store`, `@tanstack/store`, `@testing-library/dom`, `@trpc/client`, `@trpc/tanstack-react-query`, `@types/bun`, `@types/pg`, `@types/react`, `@types/react-dom`, `@vercel/mcp-adapter`, `class-variance-authority`, `clsx`, `cmdk`, `dotenv`, `drizzle-kit`, `drizzle-zod`, `embla-carousel-react`, `framer-motion`, `highlight.js`, `i18next-browser-languagedetector`, `i18next-resources-to-backend`, `input-otp`, `install`, `jsdom`, `lucide-react`, `motion`, `nanoid`, `next-themes`, `pdf-parse`, `pdfjs`, `prettier`, `radix-ui`, `react-day-picker`, `react-email`, `react-markdown`, `react-qr-code`, `react-resizable-panels`, `react-use-measure`, `recharts`, `rehype-highlight`, `rehype-raw`, `rehype-sanitize`, `remark-gfm`, `shiki`, `sonner`, `superjson`, `tailwind-merge`, `tailwindcss-animate`, `typescript`, `ua-parser-js`, `ultracite`, `uuid`, `vaul`, `vite-tsconfig-paths`, `web-vitals`, `zod-form-data`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CarlosZiegler/fullstack-start-template.git
cd fullstack-start-template
git checkout 6bc17495b6619bc784f87dcf890623cf940357ec
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
