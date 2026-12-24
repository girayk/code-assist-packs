# GELLIFY/acme-app

The scan reported 2 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [GELLIFY/acme-app](https://github.com/GELLIFY/acme-app) |
| Commit | [`c0dda1d`](https://github.com/GELLIFY/acme-app/tree/c0dda1d27a7ac96fee8e1b6413223540ff6b259f) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 207 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,573 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 521 | The code follows the rule |
| Open | 138 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 912 | The rule does not concern this place or the installed version |
| **Total** | **1,573** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [GELLIFY__acme-app.csv](GELLIFY__acme-app.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `PG-006`, 2 places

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
| A value cannot be read with certainty | 96 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 19 | Another function builds it. |
| The rendered output cannot be read | 16 | It comes from other components or from a condition. |
| The code may not run | 4 | It depends on a condition that the source does not settle. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **138** | |

<details>
<summary>All 138 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/components/auth/account/api-key-management.tsx:298](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/account/api-key-management.tsx#L298) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [src/components/auth/admin/columns.tsx:118](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/admin/columns.tsx#L118) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-015` | [src/components/auth/account/api-key-management.tsx:305](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/account/api-key-management.tsx#L305) | Unresolved argument of date-fns#formatDistanceToNow |
| 4 | `NEXT-ACTION-001` | [src/shared/locales/en.ts:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/shared/locales/en.ts#L1) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [src/shared/locales/it.ts:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/shared/locales/it.ts#L1) | Conditional module reachability |
| 6 | `NEXT-CACHE-001` | [src/shared/locales/en.ts:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/shared/locales/en.ts#L1) | Conditional module reachability |
| 7 | `NEXT-CACHE-001` | [src/shared/locales/it.ts:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/shared/locales/it.ts#L1) | Conditional module reachability |
| 8 | `NEXT-FETCH-001` | [src/app/\[locale\]/(app)/account/page.tsx:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28app%29/account/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [src/app/\[locale\]/(app)/organization/page.tsx:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28app%29/organization/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [src/app/\[locale\]/(app)/todo/page.tsx:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28app%29/todo/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [src/app/\[locale\]/(public)/(auth)/2fa/page.tsx:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28public%29/%28auth%29/2fa/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [src/app/\[locale\]/(public)/(auth)/forgot-password/page.tsx:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28public%29/%28auth%29/forgot-password/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [src/app/\[locale\]/(public)/(auth)/reset-password/page.tsx:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28public%29/%28auth%29/reset-password/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [src/app/\[locale\]/(public)/(auth)/sign-in/\[\[...sign-in\]\]/page.tsx:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28public%29/%28auth%29/sign-in/%5B%5B...sign-in%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [src/app/\[locale\]/(public)/(auth)/sign-up/\[\[...sign-up\]\]/page.tsx:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28public%29/%28auth%29/sign-up/%5B%5B...sign-up%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:4](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry GET |
| 17 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:4](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry POST |
| 18 | `NEXT-HANDLER-001` | [src/app/api/health/route.ts:6](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/health/route.ts#L6) | Unresolved result flow for GET |
| 19 | `NEXT-HANDLER-001` | [src/app/api/logs/route.ts:9](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/logs/route.ts#L9) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [src/app/api/rest/\[...rest\]/route.ts:11](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/rest/%5B...rest%5D/route.ts#L11) | Unresolved entry GET |
| 21 | `NEXT-HANDLER-001` | [src/app/api/rest/\[...rest\]/route.ts:12](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/rest/%5B...rest%5D/route.ts#L12) | Unresolved entry POST |
| 22 | `NEXT-HANDLER-001` | [src/app/api/rest/\[...rest\]/route.ts:13](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/rest/%5B...rest%5D/route.ts#L13) | Unresolved entry DELETE |
| 23 | `NEXT-HANDLER-001` | [src/app/api/rest/\[...rest\]/route.ts:14](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/rest/%5B...rest%5D/route.ts#L14) | Unresolved entry PATCH |
| 24 | `NEXT-HANDLER-001` | [src/app/api/rest/\[...rest\]/route.ts:15](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/rest/%5B...rest%5D/route.ts#L15) | Unresolved entry PUT |
| 25 | `NEXT-HANDLER-001` | [src/app/api/rum/errors/route.ts:6](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/rum/errors/route.ts#L6) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [src/app/api/trpc/\[trpc\]/route.ts:20](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/trpc/%5Btrpc%5D/route.ts#L20) | Unresolved result for GET |
| 27 | `NEXT-HANDLER-001` | [src/app/api/trpc/\[trpc\]/route.ts:20](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/trpc/%5Btrpc%5D/route.ts#L20) | Unresolved result for POST |
| 28 | `NEXT-IMAGE-001` | [src/components/auth/sign-up-form.tsx:213](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/sign-up-form.tsx#L213) | Cannot verify next/image#default width, height |
| 29 | `NEXT-ISR-001` | [src/app/api/auth/\[...all\]/route.ts:4](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry GET |
| 30 | `NEXT-ISR-001` | [src/app/api/auth/\[...all\]/route.ts:4](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry POST |
| 31 | `NEXT-ISR-001` | [src/app/api/health/route.ts:6](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/health/route.ts#L6) | Unsupported invocation path |
| 32 | `NEXT-ISR-001` | [src/app/api/logs/route.ts:9](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/logs/route.ts#L9) | Unsupported invocation path |
| 33 | `NEXT-ISR-001` | [src/app/api/rest/\[...rest\]/route.ts:11](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/rest/%5B...rest%5D/route.ts#L11) | Unresolved entry GET |
| 34 | `NEXT-ISR-001` | [src/app/api/rest/\[...rest\]/route.ts:12](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/rest/%5B...rest%5D/route.ts#L12) | Unresolved entry POST |
| 35 | `NEXT-ISR-001` | [src/app/api/rest/\[...rest\]/route.ts:13](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/rest/%5B...rest%5D/route.ts#L13) | Unresolved entry DELETE |
| 36 | `NEXT-ISR-001` | [src/app/api/rest/\[...rest\]/route.ts:14](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/rest/%5B...rest%5D/route.ts#L14) | Unresolved entry PATCH |
| 37 | `NEXT-ISR-001` | [src/app/api/rest/\[...rest\]/route.ts:15](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/rest/%5B...rest%5D/route.ts#L15) | Unresolved entry PUT |
| 38 | `NEXT-ISR-001` | [src/app/api/rum/errors/route.ts:6](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/api/rum/errors/route.ts#L6) | Unsupported invocation path |
| 39 | `NEXT-RSC-001` | [src/app/\[locale\]/(app)/account/page.tsx:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28app%29/account/page.tsx#L1) | Unresolved nested view calls |
| 40 | `NEXT-RSC-001` | [src/app/\[locale\]/(app)/organization/page.tsx:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28app%29/organization/page.tsx#L1) | Unresolved nested view calls |
| 41 | `NEXT-RSC-001` | [src/app/\[locale\]/(app)/todo/page.tsx:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28app%29/todo/page.tsx#L1) | Unresolved nested view calls |
| 42 | `NEXT-RSC-001` | [src/app/\[locale\]/(public)/(auth)/2fa/page.tsx:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28public%29/%28auth%29/2fa/page.tsx#L1) | Unresolved nested view calls |
| 43 | `NEXT-RSC-001` | [src/app/\[locale\]/(public)/(auth)/forgot-password/page.tsx:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28public%29/%28auth%29/forgot-password/page.tsx#L1) | Unresolved nested view calls |
| 44 | `NEXT-RSC-001` | [src/app/\[locale\]/(public)/(auth)/reset-password/page.tsx:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28public%29/%28auth%29/reset-password/page.tsx#L1) | Unresolved nested view calls |
| 45 | `NEXT-RSC-001` | [src/app/\[locale\]/(public)/(auth)/sign-in/\[\[...sign-in\]\]/page.tsx:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28public%29/%28auth%29/sign-in/%5B%5B...sign-in%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 46 | `NEXT-RSC-001` | [src/app/\[locale\]/(public)/(auth)/sign-up/\[\[...sign-up\]\]/page.tsx:1](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28public%29/%28auth%29/sign-up/%5B%5B...sign-up%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 47 | `PG-008` | [scripts/provision-db.ts:40](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/scripts/provision-db.ts#L40) | Cannot verify pg#Pool text |
| 48 | `PG-008` | [scripts/provision-db.ts:53](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/scripts/provision-db.ts#L53) | Cannot verify pg#Pool text |
| 49 | `PG-010` | [scripts/provision-db.ts:40](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/scripts/provision-db.ts#L40) | Unresolved condition argument of pg#Pool |
| 50 | `PG-010` | [scripts/provision-db.ts:53](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/scripts/provision-db.ts#L53) | Unresolved condition argument of pg#Pool |
| 51 | `PINO-011` | [src/libs/logger/pino-logger.ts:78](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/libs/logger/pino-logger.ts#L78) | Cannot verify pino#default redact.paths |
| 52 | `RESEND-004` | [src/libs/resend/index.ts:6](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/libs/resend/index.ts#L6) | Unresolved argument of resend#Resend |
| 53 | `TLR-005` | [src/tests/test-utils.tsx:58](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/tests/test-utils.tsx#L58) | Cannot verify @testing-library/react#render onUncaughtError |
| 54 | `TLR-007` | [src/tests/test-utils.tsx:58](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/tests/test-utils.tsx#L58) | Cannot verify @testing-library/react#render legacyRoot |
| 55 | `TLR-014` | [src/tests/test-utils.tsx:58](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/tests/test-utils.tsx#L58) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 56 | `TQ-QUERY-001` | [src/app/\[locale\]/(public)/(home)/page.tsx:13](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28public%29/%28home%29/page.tsx#L13) | Unresolved argument of @tanstack/react-query#useQuery |
| 57 | `TQ-QUERY-001` | [src/components/auth/account/delete-account.tsx:38](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/account/delete-account.tsx#L38) | Unresolved argument of @tanstack/react-query#useMutation |
| 58 | `TQ-QUERY-001` | [src/components/auth/account/two-factor.tsx:315](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/account/two-factor.tsx#L315) | Unresolved argument of @tanstack/react-query#useQuery |
| 59 | `TQ-QUERY-001` | [src/components/auth/account/update-password.tsx:48](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/account/update-password.tsx#L48) | Unresolved argument of @tanstack/react-query#useMutation |
| 60 | `TQ-QUERY-001` | [src/components/auth/account/user-avatar.tsx:31](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/account/user-avatar.tsx#L31) | Unresolved argument of @tanstack/react-query#useMutation |
| 61 | `TQ-QUERY-001` | [src/components/auth/organization/members/organization-invites.tsx:76](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/members/organization-invites.tsx#L76) | Unresolved argument of @tanstack/react-query#useQuery |
| 62 | `TQ-QUERY-001` | [src/components/auth/organization/members/organization-members.tsx:25](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/members/organization-members.tsx#L25) | Unresolved argument of @tanstack/react-query#useQuery |
| 63 | `TQ-QUERY-001` | [src/components/auth/organization/organization-switcher.tsx:54](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/organization-switcher.tsx#L54) | Unresolved argument of @tanstack/react-query#useQuery |
| 64 | `TQ-QUERY-001` | [src/components/auth/organization/organization-switcher.tsx:57](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/organization-switcher.tsx#L57) | Unresolved argument of @tanstack/react-query#useQuery |
| 65 | `TQ-QUERY-001` | [src/components/todo/create-todo-form.tsx:39](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/todo/create-todo-form.tsx#L39) | Unresolved argument of @tanstack/react-query#useMutation |
| 66 | `TQ-QUERY-001` | [src/components/todo/todo-list.tsx:84](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/todo/todo-list.tsx#L84) | Unresolved argument of @tanstack/react-query#useMutation |
| 67 | `TQ-QUERY-001` | [src/components/todo/todo-list.tsx:95](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/todo/todo-list.tsx#L95) | Unresolved argument of @tanstack/react-query#useMutation |
| 68 | `TQ-QUERY-002` | [src/libs/trpc/client.tsx:70](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/libs/trpc/client.tsx#L70) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 69 | `TQ-QUERY-003` | [src/components/todo/todo-list.tsx:25](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/todo/todo-list.tsx#L25) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 70 | `TQ-QUERY-003` | [src/hooks/use-organization.ts:8](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/hooks/use-organization.ts#L8) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 71 | `TQ-QUERY-003` | [src/hooks/use-user.ts:8](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/hooks/use-user.ts#L8) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 72 | `TQ-QUERY-006` | [src/app/\[locale\]/(public)/(home)/page.tsx:13](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28public%29/%28home%29/page.tsx#L13) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 73 | `TQ-QUERY-006` | [src/components/auth/account/two-factor.tsx:315](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/account/two-factor.tsx#L315) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 74 | `TQ-QUERY-006` | [src/components/auth/organization/members/organization-invites.tsx:76](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/members/organization-invites.tsx#L76) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 75 | `TQ-QUERY-006` | [src/components/auth/organization/members/organization-members.tsx:25](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/members/organization-members.tsx#L25) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 76 | `TQ-QUERY-006` | [src/components/auth/organization/organization-switcher.tsx:54](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/organization-switcher.tsx#L54) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 77 | `TQ-QUERY-006` | [src/components/auth/organization/organization-switcher.tsx:57](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/organization-switcher.tsx#L57) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 78 | `TQ-QUERY-006` | [src/components/todo/todo-list.tsx:25](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/todo/todo-list.tsx#L25) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 79 | `TQ-QUERY-006` | [src/hooks/use-organization.ts:8](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/hooks/use-organization.ts#L8) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 80 | `TQ-QUERY-006` | [src/hooks/use-user.ts:8](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/hooks/use-user.ts#L8) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 81 | `TQ-QUERY-012` | [src/app/\[locale\]/(public)/(home)/page.tsx:13](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28public%29/%28home%29/page.tsx#L13) | Cannot verify @tanstack/react-query#useQuery enabled |
| 82 | `TQ-QUERY-012` | [src/components/auth/account/two-factor.tsx:315](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/account/two-factor.tsx#L315) | Cannot verify @tanstack/react-query#useQuery enabled |
| 83 | `TQ-QUERY-012` | [src/components/auth/organization/members/organization-invites.tsx:76](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/members/organization-invites.tsx#L76) | Cannot verify @tanstack/react-query#useQuery enabled |
| 84 | `TQ-QUERY-012` | [src/components/auth/organization/members/organization-members.tsx:25](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/members/organization-members.tsx#L25) | Cannot verify @tanstack/react-query#useQuery enabled |
| 85 | `TQ-QUERY-012` | [src/components/auth/organization/organization-switcher.tsx:54](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/organization-switcher.tsx#L54) | Cannot verify @tanstack/react-query#useQuery enabled |
| 86 | `TQ-QUERY-012` | [src/components/auth/organization/organization-switcher.tsx:57](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/organization-switcher.tsx#L57) | Cannot verify @tanstack/react-query#useQuery enabled |
| 87 | `TQ-QUERY-014` | [src/app/\[locale\]/(public)/(home)/page.tsx:13](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28public%29/%28home%29/page.tsx#L13) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 88 | `TQ-QUERY-014` | [src/components/auth/account/two-factor.tsx:315](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/account/two-factor.tsx#L315) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 89 | `TQ-QUERY-014` | [src/components/auth/organization/members/organization-invites.tsx:76](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/members/organization-invites.tsx#L76) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 90 | `TQ-QUERY-014` | [src/components/auth/organization/members/organization-members.tsx:25](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/members/organization-members.tsx#L25) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 91 | `TQ-QUERY-014` | [src/components/auth/organization/organization-switcher.tsx:54](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/organization-switcher.tsx#L54) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 92 | `TQ-QUERY-014` | [src/components/auth/organization/organization-switcher.tsx:57](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/organization-switcher.tsx#L57) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 93 | `TQ-QUERY-014` | [src/components/todo/todo-list.tsx:25](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/todo/todo-list.tsx#L25) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 94 | `TQ-QUERY-014` | [src/hooks/use-organization.ts:8](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/hooks/use-organization.ts#L8) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 95 | `TQ-QUERY-014` | [src/hooks/use-user.ts:8](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/hooks/use-user.ts#L8) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 96 | `TQ-QUERY-015` | [src/app/\[locale\]/(public)/(home)/page.tsx:13](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28public%29/%28home%29/page.tsx#L13) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 97 | `TQ-QUERY-015` | [src/components/auth/account/delete-account.tsx:38](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/account/delete-account.tsx#L38) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 98 | `TQ-QUERY-015` | [src/components/auth/account/two-factor.tsx:315](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/account/two-factor.tsx#L315) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 99 | `TQ-QUERY-015` | [src/components/auth/account/update-password.tsx:48](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/account/update-password.tsx#L48) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 100 | `TQ-QUERY-015` | [src/components/auth/account/user-avatar.tsx:31](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/account/user-avatar.tsx#L31) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 101 | `TQ-QUERY-015` | [src/components/auth/organization/members/organization-invites.tsx:76](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/members/organization-invites.tsx#L76) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 102 | `TQ-QUERY-015` | [src/components/auth/organization/members/organization-members.tsx:25](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/members/organization-members.tsx#L25) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 103 | `TQ-QUERY-015` | [src/components/auth/organization/organization-switcher.tsx:54](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/organization-switcher.tsx#L54) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 104 | `TQ-QUERY-015` | [src/components/auth/organization/organization-switcher.tsx:57](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/organization-switcher.tsx#L57) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 105 | `TQ-QUERY-015` | [src/components/todo/create-todo-form.tsx:39](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/todo/create-todo-form.tsx#L39) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 106 | `TQ-QUERY-015` | [src/components/todo/todo-list.tsx:25](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/todo/todo-list.tsx#L25) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 107 | `TQ-QUERY-015` | [src/components/todo/todo-list.tsx:84](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/todo/todo-list.tsx#L84) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 108 | `TQ-QUERY-015` | [src/components/todo/todo-list.tsx:95](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/todo/todo-list.tsx#L95) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 109 | `TQ-QUERY-015` | [src/hooks/use-organization.ts:8](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/hooks/use-organization.ts#L8) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 110 | `TQ-QUERY-015` | [src/hooks/use-user.ts:8](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/hooks/use-user.ts#L8) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 111 | `TQ-QUERY-016` | [src/app/\[locale\]/(public)/(home)/page.tsx:13](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28public%29/%28home%29/page.tsx#L13) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 112 | `TQ-QUERY-016` | [src/components/auth/account/two-factor.tsx:315](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/account/two-factor.tsx#L315) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 113 | `TQ-QUERY-016` | [src/components/auth/organization/members/organization-invites.tsx:76](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/members/organization-invites.tsx#L76) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 114 | `TQ-QUERY-016` | [src/components/auth/organization/members/organization-members.tsx:25](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/members/organization-members.tsx#L25) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 115 | `TQ-QUERY-016` | [src/components/auth/organization/organization-switcher.tsx:54](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/organization-switcher.tsx#L54) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 116 | `TQ-QUERY-016` | [src/components/auth/organization/organization-switcher.tsx:57](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/organization-switcher.tsx#L57) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 117 | `TQ-QUERY-016` | [src/components/todo/todo-list.tsx:25](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/todo/todo-list.tsx#L25) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 118 | `TQ-QUERY-016` | [src/hooks/use-organization.ts:8](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/hooks/use-organization.ts#L8) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 119 | `TQ-QUERY-016` | [src/hooks/use-user.ts:8](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/hooks/use-user.ts#L8) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 120 | `TQ-QUERY-017` | [src/app/\[locale\]/(public)/(home)/page.tsx:13](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28public%29/%28home%29/page.tsx#L13) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 121 | `TQ-QUERY-017` | [src/components/auth/account/two-factor.tsx:315](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/account/two-factor.tsx#L315) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 122 | `TQ-QUERY-017` | [src/components/auth/organization/members/organization-invites.tsx:76](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/members/organization-invites.tsx#L76) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 123 | `TQ-QUERY-017` | [src/components/auth/organization/members/organization-members.tsx:25](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/members/organization-members.tsx#L25) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 124 | `TQ-QUERY-017` | [src/components/auth/organization/organization-switcher.tsx:54](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/organization-switcher.tsx#L54) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 125 | `TQ-QUERY-017` | [src/components/auth/organization/organization-switcher.tsx:57](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/organization-switcher.tsx#L57) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 126 | `TQ-QUERY-017` | [src/components/todo/todo-list.tsx:25](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/todo/todo-list.tsx#L25) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 127 | `TQ-QUERY-017` | [src/hooks/use-organization.ts:8](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/hooks/use-organization.ts#L8) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 128 | `TQ-QUERY-017` | [src/hooks/use-user.ts:8](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/hooks/use-user.ts#L8) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 129 | `TQ-QUERY-019` | [src/app/\[locale\]/(public)/(home)/page.tsx:13](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/app/%5Blocale%5D/%28public%29/%28home%29/page.tsx#L13) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 130 | `TQ-QUERY-019` | [src/components/auth/account/two-factor.tsx:315](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/account/two-factor.tsx#L315) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 131 | `TQ-QUERY-019` | [src/components/auth/organization/members/organization-invites.tsx:76](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/members/organization-invites.tsx#L76) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 132 | `TQ-QUERY-019` | [src/components/auth/organization/members/organization-members.tsx:25](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/members/organization-members.tsx#L25) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 133 | `TQ-QUERY-019` | [src/components/auth/organization/organization-switcher.tsx:54](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/organization-switcher.tsx#L54) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 134 | `TQ-QUERY-019` | [src/components/auth/organization/organization-switcher.tsx:57](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/organization-switcher.tsx#L57) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 135 | `TQ-TABLE-002` | [src/components/auth/admin/data-table.tsx:32](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/admin/data-table.tsx#L32) | Cannot verify @tanstack/react-table#useTable features |
| 136 | `TQ-TABLE-002` | [src/components/auth/organization/members/data-table.tsx:35](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/members/data-table.tsx#L35) | Cannot verify @tanstack/react-table#useTable features |
| 137 | `TRPC-009` | [src/server/api/trpc/init.ts:51](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/server/api/trpc/init.ts#L51) | Cannot verify @trpc/server#initTRPC.context transformer |
| 138 | `ZOD-056` | [src/components/auth/organization/create-organization-form.tsx:204](https://github.com/GELLIFY/acme-app/blob/c0dda1d27a7ac96fee8e1b6413223540ff6b259f/src/components/auth/organization/create-organization-form.tsx#L204) | Cannot verify zod#string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.3 | 0 | 151 | 43 | 902 |
| `react-hook-form` | 7.94.0 | 0 | 161 | 0 | 0 |
| `@tanstack/react-query` | 5.108.9 | 0 | 30 | 79 | 0 |
| `zod` | 4.6.7 | 0 | 72 | 1 | 0 |
| `pg` | 8.23.1 | 2 | 22 | 4 | 1 |
| `@trpc/server` | 11.37.2 | 0 | 19 | 1 | 4 |
| `drizzle-orm` | 0.45.4 | 0 | 23 | 0 | 0 |
| `react` | 19.3.1 | 0 | 21 | 0 | 0 |
| `@tanstack/react-table` | 9.3.7 | 0 | 11 | 2 | 0 |
| `pino` | 10.4.0 | 0 | 3 | 1 | 3 |
| `@testing-library/react` | 16.3.3 | 0 | 1 | 3 | 1 |
| `@testing-library/user-event` | 14.6.15 | 0 | 3 | 0 | 0 |
| `better-auth` | 1.7.31 | 0 | 2 | 0 | 1 |
| `date-fns` | 4.4.0 | 0 | 0 | 3 | 0 |
| `resend` | 6.51.1 | 0 | 1 | 1 | 0 |
| `hono` | 5.0.5 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **521** | **138** | **912** |

<details>
<summary>Results by rule (109 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 2 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 9 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 8 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 5 | 0 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 2 | 407 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 16 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 2 | 407 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 30 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 7 | 8 | 1 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 12 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 0 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 2 | 10 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 20 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 16 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 82 | 8 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 12 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 22 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 15 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 1 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 3 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 3 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 2 | 1 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 1 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 3 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 1 | 2 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 3 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 3 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 1 | 0 | 0 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 6 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 8 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 35 | 0 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 18 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 18 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 18 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 18 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 18 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 35 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 1 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 1 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 1 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 8 | 12 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 2 | 9 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 2 | 6 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 9 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 8 | 15 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 9 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 9 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 6 | 0 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 2 | 0 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 2 | 0 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 2 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 2 | 0 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 2 | 0 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 2 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 5 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 5 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 4 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 3 | 0 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 3 | 0 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 3 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 18 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 5 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 44 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 62 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@better-auth/api-key`, `@better-auth/drizzle-adapter`, `@better-auth/passkey`, `@biomejs/biome`, `@electric-sql/pglite`, `@happy-dom/global-registrator`, `@hono/vercel`, `@hono/zod-openapi`, `@hookform/resolvers`, `@kubiks/otel-drizzle`, `@kubiks/otel-resend`, `@opentelemetry/api`, `@opentelemetry/api-logs`, `@opentelemetry/exporter-logs-otlp-http`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/resources`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-metrics`, `@opentelemetry/semantic-conventions`, `@scalar/hono-api-reference`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@tanstack/react-hotkeys`, `@tanstack/react-query-devtools`, `@testing-library/dom`, `@testing-library/jest-dom`, `@trpc/client`, `@trpc/tanstack-react-query`, `@types/bun`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@vercel/otel`, `babel-plugin-react-compiler`, `better-all`, `class-variance-authority`, `clsx`, `dotenv`, `drizzle-kit`, `drizzle-seed`, `flat`, `hono-rate-limiter`, `input-otp`, `lucide-react`, `next-international`, `next-themes`, `nuqs`, `pino-opentelemetry-transport`, `pino-pretty`, `postcss`, `react-email`, `react-error-boundary`, `react-qr-code`, `shadcn`, `sonner`, `superjson`, `tailwind-merge`, `tw-animate-css`, `typescript`, `ua-parser-js`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/GELLIFY/acme-app.git
cd acme-app
git checkout c0dda1d27a7ac96fee8e1b6413223540ff6b259f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
