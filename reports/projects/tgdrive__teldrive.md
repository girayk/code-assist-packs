# tgdrive/teldrive

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [tgdrive/teldrive](https://github.com/tgdrive/teldrive) |
| Commit | [`9f47bb0`](https://github.com/tgdrive/teldrive/tree/9f47bb09dced008444350589dff4310079fb5818) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 136 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 498 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 406 | The code follows the rule |
| Open | 87 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **498** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [tgdrive__teldrive.csv](tgdrive__teldrive.csv).

## Findings

### 1. Warning: `TQ-FORM-014`, 2 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.33.5 |
| Review | Confirmed by a script |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>All 2 places</summary>

- [ui/src/routes/\_settings.settings.periodic-jobs.tsx:446](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/_settings.settings.periodic-jobs.tsx#L446)
- [ui/src/routes/\_settings.settings.periodic-jobs.tsx:447](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/_settings.settings.periodic-jobs.tsx#L447)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 84 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **87** | |

<details>
<summary>All 87 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ASTRO-003` | [docs/src/lib/source.ts:60](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/docs/src/lib/source.ts#L60) | Unresolved argument of astro:content#getCollection |
| 2 | `ASTRO-003` | [docs/src/lib/source.ts:73](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/docs/src/lib/source.ts#L73) | Unresolved argument of astro:content#getCollection |
| 3 | `OPENAPI-RQ-006` | [ui/src/routes/tasks.tsx:176](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/tasks.tsx#L176) | A condition decides whether openapi-react-query#default runs |
| 4 | `OPENAPI-RQ-008` | [ui/src/routes/tasks.tsx:176](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/tasks.tsx#L176) | A condition decides whether openapi-react-query#default runs |
| 5 | `REACT-013` | [ui/src/lib/preferences.ts:56](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/lib/preferences.ts#L56) | Unresolved argument of react#useSyncExternalStore |
| 6 | `REACT-DOM-001` | [ui/src/main.tsx:52](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/main.tsx#L52) | A condition decides whether react-dom/client#default.createRoot runs |
| 7 | `TQ-FORM-006` | [ui/src/forms/app-form.tsx:179](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/forms/app-form.tsx#L179) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 8 | `TQ-QUERY-001` | [ui/src/features/files/file-manager.tsx:108](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/file-manager.tsx#L108) | Unresolved argument of @tanstack/react-query#useQuery |
| 9 | `TQ-QUERY-001` | [ui/src/routes/\_\_root.tsx:87](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/__root.tsx#L87) | Unresolved argument of @tanstack/react-query#useQuery |
| 10 | `TQ-QUERY-001` | [ui/src/routes/\_settings.tsx:74](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/_settings.tsx#L74) | Unresolved argument of @tanstack/react-query#useQuery |
| 11 | `TQ-QUERY-002` | [ui/src/main.tsx:54](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/main.tsx#L54) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 12 | `TQ-QUERY-003` | [ui/src/auth/use-current-user.ts:5](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/auth/use-current-user.ts#L5) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 13 | `TQ-QUERY-006` | [ui/src/auth/queries.ts:8](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/auth/queries.ts#L8) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 14 | `TQ-QUERY-006` | [ui/src/auth/use-current-user.ts:5](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/auth/use-current-user.ts#L5) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 15 | `TQ-QUERY-006` | [ui/src/features/files/file-manager.tsx:108](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/file-manager.tsx#L108) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 16 | `TQ-QUERY-006` | [ui/src/features/files/queries.ts:137](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/queries.ts#L137) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 17 | `TQ-QUERY-006` | [ui/src/features/files/share-dialog.tsx:72](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L72) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 18 | `TQ-QUERY-006` | [ui/src/features/files/share-dialog.tsx:78](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L78) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 19 | `TQ-QUERY-006` | [ui/src/features/files/share-dialog.tsx:84](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L84) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 20 | `TQ-QUERY-006` | [ui/src/features/files/shared-file-browser.tsx:68](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L68) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 21 | `TQ-QUERY-006` | [ui/src/features/files/shared-file-browser.tsx:72](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L72) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 22 | `TQ-QUERY-006` | [ui/src/features/files/shared-file-browser.tsx:76](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L76) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 23 | `TQ-QUERY-006` | [ui/src/lib/preferences.ts:32](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/lib/preferences.ts#L32) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 24 | `TQ-QUERY-006` | [ui/src/routes/\_\_root.tsx:87](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/__root.tsx#L87) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 25 | `TQ-QUERY-006` | [ui/src/routes/\_settings.tsx:74](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/_settings.tsx#L74) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 26 | `TQ-QUERY-012` | [ui/src/features/files/file-manager.tsx:108](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/file-manager.tsx#L108) | Cannot verify @tanstack/react-query#useQuery enabled |
| 27 | `TQ-QUERY-012` | [ui/src/features/files/queries.ts:137](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/queries.ts#L137) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 28 | `TQ-QUERY-012` | [ui/src/features/files/share-dialog.tsx:72](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L72) | Cannot verify @tanstack/react-query#useQuery enabled |
| 29 | `TQ-QUERY-012` | [ui/src/features/files/share-dialog.tsx:78](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L78) | Cannot verify @tanstack/react-query#useQuery enabled |
| 30 | `TQ-QUERY-012` | [ui/src/features/files/share-dialog.tsx:84](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L84) | Cannot verify @tanstack/react-query#useQuery enabled |
| 31 | `TQ-QUERY-012` | [ui/src/features/files/shared-file-browser.tsx:68](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L68) | Cannot verify @tanstack/react-query#useQuery enabled |
| 32 | `TQ-QUERY-012` | [ui/src/features/files/shared-file-browser.tsx:72](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L72) | Cannot verify @tanstack/react-query#useQuery enabled |
| 33 | `TQ-QUERY-012` | [ui/src/features/files/shared-file-browser.tsx:76](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L76) | Cannot verify @tanstack/react-query#useQuery enabled |
| 34 | `TQ-QUERY-012` | [ui/src/routes/\_\_root.tsx:87](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/__root.tsx#L87) | Cannot verify @tanstack/react-query#useQuery enabled |
| 35 | `TQ-QUERY-012` | [ui/src/routes/\_settings.tsx:74](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/_settings.tsx#L74) | Cannot verify @tanstack/react-query#useQuery enabled |
| 36 | `TQ-QUERY-014` | [ui/src/auth/use-current-user.ts:5](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/auth/use-current-user.ts#L5) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 37 | `TQ-QUERY-014` | [ui/src/features/files/file-manager.tsx:108](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/file-manager.tsx#L108) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 38 | `TQ-QUERY-014` | [ui/src/features/files/share-dialog.tsx:72](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L72) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 39 | `TQ-QUERY-014` | [ui/src/features/files/share-dialog.tsx:78](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L78) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 40 | `TQ-QUERY-014` | [ui/src/features/files/share-dialog.tsx:84](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L84) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 41 | `TQ-QUERY-014` | [ui/src/features/files/shared-file-browser.tsx:68](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L68) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 42 | `TQ-QUERY-014` | [ui/src/features/files/shared-file-browser.tsx:72](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L72) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 43 | `TQ-QUERY-014` | [ui/src/features/files/shared-file-browser.tsx:76](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L76) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 44 | `TQ-QUERY-014` | [ui/src/routes/\_\_root.tsx:87](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/__root.tsx#L87) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 45 | `TQ-QUERY-014` | [ui/src/routes/\_settings.tsx:74](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/_settings.tsx#L74) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 46 | `TQ-QUERY-015` | [ui/src/auth/use-current-user.ts:5](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/auth/use-current-user.ts#L5) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 47 | `TQ-QUERY-015` | [ui/src/features/files/file-manager.tsx:108](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/file-manager.tsx#L108) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 48 | `TQ-QUERY-015` | [ui/src/features/files/share-dialog.tsx:72](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L72) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 49 | `TQ-QUERY-015` | [ui/src/features/files/share-dialog.tsx:78](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L78) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 50 | `TQ-QUERY-015` | [ui/src/features/files/share-dialog.tsx:84](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L84) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 51 | `TQ-QUERY-015` | [ui/src/features/files/shared-file-browser.tsx:68](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L68) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 52 | `TQ-QUERY-015` | [ui/src/features/files/shared-file-browser.tsx:72](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L72) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 53 | `TQ-QUERY-015` | [ui/src/features/files/shared-file-browser.tsx:76](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L76) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 54 | `TQ-QUERY-015` | [ui/src/routes/\_\_root.tsx:87](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/__root.tsx#L87) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 55 | `TQ-QUERY-015` | [ui/src/routes/\_settings.tsx:74](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/_settings.tsx#L74) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 56 | `TQ-QUERY-016` | [ui/src/auth/use-current-user.ts:5](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/auth/use-current-user.ts#L5) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 57 | `TQ-QUERY-016` | [ui/src/features/files/file-manager.tsx:108](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/file-manager.tsx#L108) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 58 | `TQ-QUERY-016` | [ui/src/features/files/share-dialog.tsx:72](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L72) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 59 | `TQ-QUERY-016` | [ui/src/features/files/share-dialog.tsx:78](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L78) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 60 | `TQ-QUERY-016` | [ui/src/features/files/share-dialog.tsx:84](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L84) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 61 | `TQ-QUERY-016` | [ui/src/features/files/shared-file-browser.tsx:68](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L68) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 62 | `TQ-QUERY-016` | [ui/src/features/files/shared-file-browser.tsx:72](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L72) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 63 | `TQ-QUERY-016` | [ui/src/features/files/shared-file-browser.tsx:76](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L76) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 64 | `TQ-QUERY-016` | [ui/src/routes/\_\_root.tsx:87](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/__root.tsx#L87) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 65 | `TQ-QUERY-016` | [ui/src/routes/\_settings.tsx:74](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/_settings.tsx#L74) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 66 | `TQ-QUERY-017` | [ui/src/auth/use-current-user.ts:5](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/auth/use-current-user.ts#L5) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 67 | `TQ-QUERY-017` | [ui/src/features/files/file-manager.tsx:108](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/file-manager.tsx#L108) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 68 | `TQ-QUERY-017` | [ui/src/features/files/share-dialog.tsx:72](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L72) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 69 | `TQ-QUERY-017` | [ui/src/features/files/share-dialog.tsx:78](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L78) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 70 | `TQ-QUERY-017` | [ui/src/features/files/share-dialog.tsx:84](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L84) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 71 | `TQ-QUERY-017` | [ui/src/features/files/shared-file-browser.tsx:68](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L68) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 72 | `TQ-QUERY-017` | [ui/src/features/files/shared-file-browser.tsx:72](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L72) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 73 | `TQ-QUERY-017` | [ui/src/features/files/shared-file-browser.tsx:76](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L76) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 74 | `TQ-QUERY-017` | [ui/src/routes/\_\_root.tsx:87](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/__root.tsx#L87) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 75 | `TQ-QUERY-017` | [ui/src/routes/\_settings.tsx:74](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/_settings.tsx#L74) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 76 | `TQ-QUERY-019` | [ui/src/features/files/file-manager.tsx:108](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/file-manager.tsx#L108) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 77 | `TQ-QUERY-019` | [ui/src/features/files/share-dialog.tsx:72](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L72) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 78 | `TQ-QUERY-019` | [ui/src/features/files/share-dialog.tsx:78](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L78) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 79 | `TQ-QUERY-019` | [ui/src/features/files/share-dialog.tsx:84](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/share-dialog.tsx#L84) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 80 | `TQ-QUERY-019` | [ui/src/features/files/shared-file-browser.tsx:68](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L68) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 81 | `TQ-QUERY-019` | [ui/src/features/files/shared-file-browser.tsx:72](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L72) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 82 | `TQ-QUERY-019` | [ui/src/features/files/shared-file-browser.tsx:76](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/features/files/shared-file-browser.tsx#L76) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 83 | `TQ-QUERY-019` | [ui/src/routes/\_\_root.tsx:87](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/__root.tsx#L87) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 84 | `TQ-QUERY-019` | [ui/src/routes/\_settings.tsx:74](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/routes/_settings.tsx#L74) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 85 | `TQ-ROUTER-004` | [ui/src/main.tsx:36](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/main.tsx#L36) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 86 | `TQ-ROUTER-005` | [ui/src/main.tsx:58](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/main.tsx#L58) | Cannot verify @tanstack/react-router#RouterProvider router |
| 87 | `TQ-ROUTER-017` | [ui/src/components/link-button.tsx:38](https://github.com/tgdrive/teldrive/blob/9f47bb09dced008444350589dff4310079fb5818/ui/src/components/link-button.tsx#L38) | Cannot verify @tanstack/react-router#Link preload |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `openapi-react-query` | 0.5.4 | 0 | 161 | 2 | 0 |
| `react` | 19.3.1 | 0 | 147 | 1 | 0 |
| `@tanstack/react-query` | 5.108.1 | 0 | 27 | 77 | 0 |
| `zod` | 4.6.7 | 0 | 24 | 0 | 0 |
| `openapi-fetch` | 0.17.0 | 0 | 19 | 0 | 2 |
| `@tanstack/react-router` | 1.170.46 | 0 | 12 | 3 | 0 |
| `astro` | 7.4.13 | 0 | 5 | 2 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 5 | 0 | 1 |
| `@tanstack/react-form` | 1.33.5 | 2 | 2 | 1 | 0 |
| `zustand` | 5.1.0 | 0 | 4 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 1 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **406** | **87** | **3** |

<details>
<summary>Results by rule (62 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 2 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 0 | 2 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 2 | 0 | 0 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 17 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`OPENAPI-RQ-001`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L191-L195) | 0 | 1 | 0 | 0 |
| [`OPENAPI-RQ-002`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L223-L224) | 0 | 3 | 0 | 0 |
| [`OPENAPI-RQ-003`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L225-L226) | 0 | 13 | 0 | 0 |
| [`OPENAPI-RQ-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L259-L260) | 0 | 43 | 0 | 0 |
| [`OPENAPI-RQ-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L211-L219) | 0 | 29 | 1 | 0 |
| [`OPENAPI-RQ-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L211-L219) | 0 | 29 | 1 | 0 |
| [`OPENAPI-RQ-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L259-L276) | 0 | 43 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 4 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 50 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 79 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 2 | 0 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 8 | 3 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 13 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 10 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 10 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 10 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 10 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 10 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 9 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-015`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/stripSearchParamsFunction.md#L8-L14) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 6 | 1 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 7 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 13 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 45 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/markdown-remark`, `@astrojs/mdx`, `@astrojs/react`, `@biomejs/biome`, `@heroui/react`, `@heroui/styles`, `@iconify-json/gravity-ui`, `@iconify-json/heroicons`, `@iconify-json/icon-park-outline`, `@iconify-json/ion`, `@iconify-json/material-symbols`, `@mediabunny/ac3`, `@playwright/test`, `@rolldown/plugin-babel`, `@scalar/api-reference`, `@svgr/core`, `@svgr/plugin-jsx`, `@tailwindcss/vite`, `@tanstack/router-plugin`, `@types/react`, `@types/react-dom`, `@typespec/compiler`, `@typespec/http`, `@typespec/openapi`, `@typespec/openapi3`, `@videojs/react`, `babel-plugin-react-compiler`, `fflate`, `foliate-js`, `fumadocs-core`, `fumadocs-ui`, `mediabunny`, `monaco-editor`, `openapi-typescript`, `pdfjs-dist`, `qrcode.react`, `react-aria`, `react-aria-components`, `sharp`, `sonner`, `takumi-js`, `tw-animate-css`, `typescript`, `unplugin-icons`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/tgdrive/teldrive.git
cd teldrive
git checkout 9f47bb09dced008444350589dff4310079fb5818
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
