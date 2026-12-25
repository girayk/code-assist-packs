# RidhuanDEV/modular-react

The scan reported no problems. 80 of the 265 checks stayed open.

| | |
|---|---|
| Project | [RidhuanDEV/modular-react](https://github.com/RidhuanDEV/modular-react) |
| Commit | [`f2aa450`](https://github.com/RidhuanDEV/modular-react/tree/f2aa450c2d23ecc33034446899320062e8b3a192) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 59 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 265 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 182 | The code follows the rule |
| Open | 80 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **265** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [RidhuanDEV__modular-react.csv](RidhuanDEV__modular-react.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 78 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **80** | |

<details>
<summary>All 80 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-013` | [src/components/ui/feedback.tsx:47](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/components/ui/feedback.tsx#L47) | Unresolved argument of react#useSyncExternalStore |
| 2 | `REACT-014` | [src/components/ui/feedback.tsx:47](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/components/ui/feedback.tsx#L47) | Unresolved argument of react#useSyncExternalStore |
| 3 | `TQ-FORM-006` | [src/components/ui/form.tsx:135](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/components/ui/form.tsx#L135) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 4 | `TQ-QUERY-001` | [src/features/permissions/permissions-page.tsx:22](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/permissions/permissions-page.tsx#L22) | Unresolved argument of @tanstack/react-query#useQuery |
| 5 | `TQ-QUERY-001` | [src/features/roles/grants-dialog.tsx:18](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/roles/grants-dialog.tsx#L18) | Unresolved argument of @tanstack/react-query#useQuery |
| 6 | `TQ-QUERY-001` | [src/features/roles/roles-page.tsx:25](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/roles/roles-page.tsx#L25) | Unresolved argument of @tanstack/react-query#useQuery |
| 7 | `TQ-QUERY-001` | [src/features/users/user-dialogs.tsx:20](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/user-dialogs.tsx#L20) | Unresolved argument of @tanstack/react-query#useQuery |
| 8 | `TQ-QUERY-002` | [src/app/router.tsx:24](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/app/router.tsx#L24) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 9 | `TQ-QUERY-002` | [src/components/file-upload.test.tsx:25](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/components/file-upload.test.tsx#L25) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 10 | `TQ-QUERY-003` | [src/app/queries.ts:20](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/app/queries.ts#L20) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 11 | `TQ-QUERY-005` | [src/app/queries.ts:14](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/app/queries.ts#L14) | Unresolved argument of @tanstack/react-query#queryOptions |
| 12 | `TQ-QUERY-006` | [src/app/queries.ts:14](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/app/queries.ts#L14) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 13 | `TQ-QUERY-006` | [src/app/queries.ts:20](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/app/queries.ts#L20) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 14 | `TQ-QUERY-006` | [src/features/notifications/use-inbox.ts:11](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/notifications/use-inbox.ts#L11) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 15 | `TQ-QUERY-006` | [src/features/permissions/permissions-page.tsx:22](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/permissions/permissions-page.tsx#L22) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 16 | `TQ-QUERY-006` | [src/features/roles/grants-dialog.tsx:18](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/roles/grants-dialog.tsx#L18) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 17 | `TQ-QUERY-006` | [src/features/roles/roles-page.tsx:25](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/roles/roles-page.tsx#L25) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 18 | `TQ-QUERY-006` | [src/features/users/user-dialogs.tsx:20](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/user-dialogs.tsx#L20) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 19 | `TQ-QUERY-006` | [src/features/users/user-dialogs.tsx:86](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/user-dialogs.tsx#L86) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 20 | `TQ-QUERY-006` | [src/features/users/users-page.tsx:40](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/users-page.tsx#L40) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 21 | `TQ-QUERY-012` | [src/features/notifications/use-inbox.ts:11](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/notifications/use-inbox.ts#L11) | Cannot verify @tanstack/react-query#useQuery enabled |
| 22 | `TQ-QUERY-012` | [src/features/permissions/permissions-page.tsx:22](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/permissions/permissions-page.tsx#L22) | Cannot verify @tanstack/react-query#useQuery enabled |
| 23 | `TQ-QUERY-012` | [src/features/roles/grants-dialog.tsx:18](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/roles/grants-dialog.tsx#L18) | Cannot verify @tanstack/react-query#useQuery enabled |
| 24 | `TQ-QUERY-012` | [src/features/roles/roles-page.tsx:25](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/roles/roles-page.tsx#L25) | Cannot verify @tanstack/react-query#useQuery enabled |
| 25 | `TQ-QUERY-012` | [src/features/users/user-dialogs.tsx:20](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/user-dialogs.tsx#L20) | Cannot verify @tanstack/react-query#useQuery enabled |
| 26 | `TQ-QUERY-012` | [src/features/users/user-dialogs.tsx:86](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/user-dialogs.tsx#L86) | Cannot verify @tanstack/react-query#useQuery enabled |
| 27 | `TQ-QUERY-012` | [src/features/users/users-page.tsx:40](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/users-page.tsx#L40) | Cannot verify @tanstack/react-query#useQuery enabled |
| 28 | `TQ-QUERY-014` | [src/app/queries.ts:14](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/app/queries.ts#L14) | Cannot verify @tanstack/react-query#queryOptions onSuccess, onError, onSettled |
| 29 | `TQ-QUERY-014` | [src/app/queries.ts:20](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/app/queries.ts#L20) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 30 | `TQ-QUERY-014` | [src/features/notifications/use-inbox.ts:11](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/notifications/use-inbox.ts#L11) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 31 | `TQ-QUERY-014` | [src/features/permissions/permissions-page.tsx:22](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/permissions/permissions-page.tsx#L22) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 32 | `TQ-QUERY-014` | [src/features/roles/grants-dialog.tsx:18](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/roles/grants-dialog.tsx#L18) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 33 | `TQ-QUERY-014` | [src/features/roles/roles-page.tsx:25](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/roles/roles-page.tsx#L25) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 34 | `TQ-QUERY-014` | [src/features/users/user-dialogs.tsx:20](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/user-dialogs.tsx#L20) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 35 | `TQ-QUERY-014` | [src/features/users/user-dialogs.tsx:86](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/user-dialogs.tsx#L86) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 36 | `TQ-QUERY-014` | [src/features/users/users-page.tsx:40](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/users-page.tsx#L40) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 37 | `TQ-QUERY-015` | [src/app/queries.ts:20](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/app/queries.ts#L20) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 38 | `TQ-QUERY-015` | [src/features/notifications/use-inbox.ts:11](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/notifications/use-inbox.ts#L11) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 39 | `TQ-QUERY-015` | [src/features/permissions/permissions-page.tsx:22](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/permissions/permissions-page.tsx#L22) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 40 | `TQ-QUERY-015` | [src/features/roles/grants-dialog.tsx:18](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/roles/grants-dialog.tsx#L18) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 41 | `TQ-QUERY-015` | [src/features/roles/roles-page.tsx:25](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/roles/roles-page.tsx#L25) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 42 | `TQ-QUERY-015` | [src/features/users/user-dialogs.tsx:20](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/user-dialogs.tsx#L20) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 43 | `TQ-QUERY-015` | [src/features/users/user-dialogs.tsx:86](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/user-dialogs.tsx#L86) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 44 | `TQ-QUERY-015` | [src/features/users/users-page.tsx:40](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/users-page.tsx#L40) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 45 | `TQ-QUERY-016` | [src/app/queries.ts:14](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/app/queries.ts#L14) | Cannot verify @tanstack/react-query#queryOptions cacheTime |
| 46 | `TQ-QUERY-016` | [src/app/queries.ts:20](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/app/queries.ts#L20) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 47 | `TQ-QUERY-016` | [src/features/notifications/use-inbox.ts:11](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/notifications/use-inbox.ts#L11) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 48 | `TQ-QUERY-016` | [src/features/permissions/permissions-page.tsx:22](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/permissions/permissions-page.tsx#L22) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 49 | `TQ-QUERY-016` | [src/features/roles/grants-dialog.tsx:18](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/roles/grants-dialog.tsx#L18) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 50 | `TQ-QUERY-016` | [src/features/roles/roles-page.tsx:25](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/roles/roles-page.tsx#L25) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 51 | `TQ-QUERY-016` | [src/features/users/user-dialogs.tsx:20](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/user-dialogs.tsx#L20) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 52 | `TQ-QUERY-016` | [src/features/users/user-dialogs.tsx:86](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/user-dialogs.tsx#L86) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 53 | `TQ-QUERY-016` | [src/features/users/users-page.tsx:40](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/users-page.tsx#L40) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 54 | `TQ-QUERY-017` | [src/app/queries.ts:14](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/app/queries.ts#L14) | Cannot verify @tanstack/react-query#queryOptions keepPreviousData |
| 55 | `TQ-QUERY-017` | [src/app/queries.ts:20](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/app/queries.ts#L20) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 56 | `TQ-QUERY-017` | [src/features/notifications/use-inbox.ts:11](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/notifications/use-inbox.ts#L11) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 57 | `TQ-QUERY-017` | [src/features/permissions/permissions-page.tsx:22](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/permissions/permissions-page.tsx#L22) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 58 | `TQ-QUERY-017` | [src/features/roles/grants-dialog.tsx:18](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/roles/grants-dialog.tsx#L18) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 59 | `TQ-QUERY-017` | [src/features/roles/roles-page.tsx:25](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/roles/roles-page.tsx#L25) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 60 | `TQ-QUERY-017` | [src/features/users/user-dialogs.tsx:20](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/user-dialogs.tsx#L20) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 61 | `TQ-QUERY-017` | [src/features/users/user-dialogs.tsx:86](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/user-dialogs.tsx#L86) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 62 | `TQ-QUERY-017` | [src/features/users/users-page.tsx:40](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/users-page.tsx#L40) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 63 | `TQ-QUERY-019` | [src/app/queries.ts:14](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/app/queries.ts#L14) | Cannot verify @tanstack/react-query#queryOptions isDataEqual |
| 64 | `TQ-QUERY-019` | [src/features/notifications/use-inbox.ts:11](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/notifications/use-inbox.ts#L11) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 65 | `TQ-QUERY-019` | [src/features/permissions/permissions-page.tsx:22](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/permissions/permissions-page.tsx#L22) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 66 | `TQ-QUERY-019` | [src/features/roles/grants-dialog.tsx:18](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/roles/grants-dialog.tsx#L18) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 67 | `TQ-QUERY-019` | [src/features/roles/roles-page.tsx:25](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/roles/roles-page.tsx#L25) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 68 | `TQ-QUERY-019` | [src/features/users/user-dialogs.tsx:20](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/user-dialogs.tsx#L20) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 69 | `TQ-QUERY-019` | [src/features/users/user-dialogs.tsx:86](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/user-dialogs.tsx#L86) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 70 | `TQ-QUERY-019` | [src/features/users/users-page.tsx:40](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/features/users/users-page.tsx#L40) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 71 | `TQ-ROUTER-004` | [src/app/router.tsx:9](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/app/router.tsx#L9) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 72 | `TQ-ROUTER-005` | [src/app/app.test.tsx:35](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/app/app.test.tsx#L35) | Cannot verify @tanstack/react-router#RouterProvider router |
| 73 | `TQ-ROUTER-005` | [src/main.tsx:17](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/main.tsx#L17) | Cannot verify @tanstack/react-router#RouterProvider router |
| 74 | `TQ-ROUTER-008` | [src/routes/\_app.tsx:9](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/routes/_app.tsx#L9) | A condition decides whether @tanstack/react-router#redirect runs |
| 75 | `TQ-ROUTER-008` | [src/routes/login.tsx:14](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/routes/login.tsx#L14) | A condition decides whether @tanstack/react-router#redirect runs |
| 76 | `TQ-TABLE-002` | [src/components/ui/data-table.tsx:64](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/components/ui/data-table.tsx#L64) | Cannot verify @tanstack/react-table#useTable features |
| 77 | `TQ-TABLE-011` | [src/components/ui/data-table.tsx:64](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/components/ui/data-table.tsx#L64) | Cannot verify @tanstack/react-table#useTable getRowId, getSubRows, getRowCanExpand, getIsRowExpanded |
| 78 | `VITE-007` | [vite.config.ts:8](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/vite.config.ts#L8) | Unresolved argument of vite#loadEnv |
| 79 | `VITEST-002` | [src/app/app.test.tsx:46](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/app/app.test.tsx#L46) | Unresolved argument of vitest#afterEach |
| 80 | `VITEST-002` | [src/components/file-upload.test.tsx:33](https://github.com/RidhuanDEV/modular-react/blob/f2aa450c2d23ecc33034446899320062e8b3a192/src/components/file-upload.test.tsx#L33) | Unresolved argument of vitest#afterEach |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.108.9 | 0 | 16 | 67 | 0 |
| `zod` | 4.6.7 | 0 | 55 | 0 | 0 |
| `@testing-library/user-event` | 14.6.15 | 0 | 41 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 23 | 0 | 2 |
| `@tanstack/react-router` | 1.171.0 | 0 | 10 | 5 | 0 |
| `react` | 19.3.1 | 0 | 13 | 2 | 0 |
| `vitest` | 5.1.2 | 0 | 6 | 2 | 0 |
| `@tanstack/react-table` | 9.3.1 | 0 | 5 | 2 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 6 | 0 | 1 |
| `@tanstack/react-form` | 1.33.6 | 0 | 4 | 1 | 0 |
| `vite` | 8.4.4 | 0 | 2 | 1 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **182** | **80** | **3** |

<details>
<summary>Results by rule (77 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 6 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 2 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 2 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 2 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 15 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 2 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 13 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 6 | 0 | 0 |
| [`TLUE-005`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 2 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 7 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 6 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 1 | 0 | 0 |
| [`TLUE-015`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 1 | 0 | 0 |
| [`TLUE-024`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30) | 0 | 1 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 1 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 1 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-010`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/ValidationLogic.ts#L46-L61) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-011`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/ValidationLogic.ts#L53-L60) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 8 | 4 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 9 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 7 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 9 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 8 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 9 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 9 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 8 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 1 | 2 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 6 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 1 | 0 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 0 | 1 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 1 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 3 | 2 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 2 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 15 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 7 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 27 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@tanstack/eslint-plugin-query`, `@tanstack/router-cli`, `@tanstack/router-plugin`, `@testing-library/jest-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `axe-core`, `eslint`, `eslint-plugin-react-hooks`, `jsdom`, `prettier`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/RidhuanDEV/modular-react.git
cd modular-react
git checkout f2aa450c2d23ecc33034446899320062e8b3a192
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
