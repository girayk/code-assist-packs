# BearStudio/start-ui-native

The scan reported 7 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [BearStudio/start-ui-native](https://github.com/BearStudio/start-ui-native) |
| Commit | [`1a9160a`](https://github.com/BearStudio/start-ui-native/tree/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 198 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 186 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 7 | Code Assist found that the code breaks the rule |
| Passed | 115 | The code follows the rule |
| Open | 44 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 20 | The rule does not concern this place or the installed version |
| **Total** | **186** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [BearStudio__start-ui-native.csv](BearStudio__start-ui-native.csv).

## Findings

### 1. Warning: `TQ-QUERY-008`, 4 places

| | |
|---|---|
| Rule | `TQ-QUERY-008` ([source](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377)) |
| Severity | Warning |
| Library | `@tanstack/react-query` 5.90.21 |
| Review | Not reviewed |

**Problem.** @tanstack/react-query#infiniteQueryOptions requires getNextPageParam.

**Fix.** Supply a callback that returns the next page parameter or null or undefined at the end.

<details>
<summary>All 4 places</summary>

- [src/lib/hey-api/generated/@tanstack/react-query.gen.ts:116](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/lib/hey-api/generated/%40tanstack/react-query.gen.ts#L116)
- [src/lib/hey-api/generated/@tanstack/react-query.gen.ts:212](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/lib/hey-api/generated/%40tanstack/react-query.gen.ts#L212)
- [src/lib/hey-api/generated/@tanstack/react-query.gen.ts:251](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/lib/hey-api/generated/%40tanstack/react-query.gen.ts#L251)
- [src/lib/hey-api/generated/@tanstack/react-query.gen.ts:347](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/lib/hey-api/generated/%40tanstack/react-query.gen.ts#L347)

</details>

### 2. Warning: `TQ-FORM-014`, 3 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.28.4 |
| Review | Not reviewed |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>All 3 places</summary>

- [src/components/form/field-otp.tsx:21](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/components/form/field-otp.tsx#L21)
- [src/components/form/field-text.tsx:17](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/components/form/field-text.tsx#L17)
- [src/lib/tanstack-form/components/form-field-error.tsx:14](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/lib/tanstack-form/components/form-field-error.tsx#L14)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 44 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **44** | |

<details>
<summary>All 44 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TQ-FORM-006` | [src/lib/tanstack-form/config.tsx:20](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/lib/tanstack-form/config.tsx#L20) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 2 | `TQ-QUERY-001` | [src/features/books/view-book.tsx:19](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/books/view-book.tsx#L19) | Unresolved argument of @tanstack/react-query#useQuery |
| 3 | `TQ-QUERY-001` | [src/features/devtools/login-hint.tsx:20](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/devtools/login-hint.tsx#L20) | Unresolved argument of @tanstack/react-query#useQuery |
| 4 | `TQ-QUERY-001` | [src/features/devtools/login-hint.tsx:50](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/devtools/login-hint.tsx#L50) | Unresolved argument of @tanstack/react-query#useQuery |
| 5 | `TQ-QUERY-006` | [src/features/books/view-book.tsx:19](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/books/view-book.tsx#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 6 | `TQ-QUERY-006` | [src/features/books/view-books.tsx:30](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/books/view-books.tsx#L30) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 7 | `TQ-QUERY-006` | [src/features/devtools/login-hint.tsx:20](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/devtools/login-hint.tsx#L20) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 8 | `TQ-QUERY-006` | [src/features/devtools/login-hint.tsx:50](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/devtools/login-hint.tsx#L50) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 9 | `TQ-QUERY-006` | [src/lib/hey-api/generated/@tanstack/react-query.gen.ts:72](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/lib/hey-api/generated/%40tanstack/react-query.gen.ts#L72) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 10 | `TQ-QUERY-006` | [src/lib/hey-api/generated/@tanstack/react-query.gen.ts:116](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/lib/hey-api/generated/%40tanstack/react-query.gen.ts#L116) | Cannot verify @tanstack/react-query#infiniteQueryOptions queryKey |
| 11 | `TQ-QUERY-006` | [src/lib/hey-api/generated/@tanstack/react-query.gen.ts:168](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/lib/hey-api/generated/%40tanstack/react-query.gen.ts#L168) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 12 | `TQ-QUERY-006` | [src/lib/hey-api/generated/@tanstack/react-query.gen.ts:197](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/lib/hey-api/generated/%40tanstack/react-query.gen.ts#L197) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 13 | `TQ-QUERY-006` | [src/lib/hey-api/generated/@tanstack/react-query.gen.ts:212](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/lib/hey-api/generated/%40tanstack/react-query.gen.ts#L212) | Cannot verify @tanstack/react-query#infiniteQueryOptions queryKey |
| 14 | `TQ-QUERY-006` | [src/lib/hey-api/generated/@tanstack/react-query.gen.ts:236](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/lib/hey-api/generated/%40tanstack/react-query.gen.ts#L236) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 15 | `TQ-QUERY-006` | [src/lib/hey-api/generated/@tanstack/react-query.gen.ts:251](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/lib/hey-api/generated/%40tanstack/react-query.gen.ts#L251) | Cannot verify @tanstack/react-query#infiniteQueryOptions queryKey |
| 16 | `TQ-QUERY-006` | [src/lib/hey-api/generated/@tanstack/react-query.gen.ts:303](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/lib/hey-api/generated/%40tanstack/react-query.gen.ts#L303) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 17 | `TQ-QUERY-006` | [src/lib/hey-api/generated/@tanstack/react-query.gen.ts:332](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/lib/hey-api/generated/%40tanstack/react-query.gen.ts#L332) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 18 | `TQ-QUERY-006` | [src/lib/hey-api/generated/@tanstack/react-query.gen.ts:347](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/lib/hey-api/generated/%40tanstack/react-query.gen.ts#L347) | Cannot verify @tanstack/react-query#infiniteQueryOptions queryKey |
| 19 | `TQ-QUERY-006` | [src/lib/hey-api/generated/@tanstack/react-query.gen.ts:399](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/lib/hey-api/generated/%40tanstack/react-query.gen.ts#L399) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 20 | `TQ-QUERY-006` | [src/lib/hey-api/generated/@tanstack/react-query.gen.ts:414](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/lib/hey-api/generated/%40tanstack/react-query.gen.ts#L414) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 21 | `TQ-QUERY-012` | [src/features/books/view-book.tsx:19](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/books/view-book.tsx#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 22 | `TQ-QUERY-012` | [src/features/books/view-books.tsx:30](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/books/view-books.tsx#L30) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 23 | `TQ-QUERY-012` | [src/features/devtools/login-hint.tsx:20](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/devtools/login-hint.tsx#L20) | Cannot verify @tanstack/react-query#useQuery enabled |
| 24 | `TQ-QUERY-012` | [src/features/devtools/login-hint.tsx:50](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/devtools/login-hint.tsx#L50) | Cannot verify @tanstack/react-query#useQuery enabled |
| 25 | `TQ-QUERY-014` | [src/features/books/view-book.tsx:19](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/books/view-book.tsx#L19) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 26 | `TQ-QUERY-014` | [src/features/books/view-books.tsx:30](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/books/view-books.tsx#L30) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 27 | `TQ-QUERY-014` | [src/features/devtools/login-hint.tsx:20](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/devtools/login-hint.tsx#L20) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 28 | `TQ-QUERY-014` | [src/features/devtools/login-hint.tsx:50](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/devtools/login-hint.tsx#L50) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 29 | `TQ-QUERY-015` | [src/features/books/view-book.tsx:19](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/books/view-book.tsx#L19) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 30 | `TQ-QUERY-015` | [src/features/books/view-books.tsx:30](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/books/view-books.tsx#L30) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 31 | `TQ-QUERY-015` | [src/features/devtools/login-hint.tsx:20](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/devtools/login-hint.tsx#L20) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 32 | `TQ-QUERY-015` | [src/features/devtools/login-hint.tsx:50](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/devtools/login-hint.tsx#L50) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 33 | `TQ-QUERY-016` | [src/features/books/view-book.tsx:19](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/books/view-book.tsx#L19) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 34 | `TQ-QUERY-016` | [src/features/books/view-books.tsx:30](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/books/view-books.tsx#L30) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 35 | `TQ-QUERY-016` | [src/features/devtools/login-hint.tsx:20](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/devtools/login-hint.tsx#L20) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 36 | `TQ-QUERY-016` | [src/features/devtools/login-hint.tsx:50](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/devtools/login-hint.tsx#L50) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 37 | `TQ-QUERY-017` | [src/features/books/view-book.tsx:19](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/books/view-book.tsx#L19) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 38 | `TQ-QUERY-017` | [src/features/books/view-books.tsx:30](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/books/view-books.tsx#L30) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 39 | `TQ-QUERY-017` | [src/features/devtools/login-hint.tsx:20](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/devtools/login-hint.tsx#L20) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 40 | `TQ-QUERY-017` | [src/features/devtools/login-hint.tsx:50](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/devtools/login-hint.tsx#L50) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 41 | `TQ-QUERY-019` | [src/features/books/view-book.tsx:19](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/books/view-book.tsx#L19) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 42 | `TQ-QUERY-019` | [src/features/books/view-books.tsx:30](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/books/view-books.tsx#L30) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 43 | `TQ-QUERY-019` | [src/features/devtools/login-hint.tsx:20](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/devtools/login-hint.tsx#L20) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 44 | `TQ-QUERY-019` | [src/features/devtools/login-hint.tsx:50](https://github.com/BearStudio/start-ui-native/blob/1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8/src/features/devtools/login-hint.tsx#L50) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.90.21 | 4 | 69 | 43 | 0 |
| `react` | 19.3.0 | 0 | 31 | 0 | 0 |
| `react-i18next` | 16.5.8 | 0 | 0 | 0 | 17 |
| `zod` | 4.3.6 | 0 | 10 | 0 | 0 |
| `@tanstack/react-form` | 1.28.4 | 3 | 2 | 1 | 0 |
| `i18next` | 25.8.18 | 0 | 0 | 0 | 3 |
| `zustand` | 5.0.11 | 0 | 3 | 0 | 0 |
| `better-auth` | 1.5.5 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **7** | **115** | **44** | **20** |

<details>
<summary>Results by rule (34 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 0 | 0 | 1 |
| [`I18NEXT-016`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24) | 0 | 0 | 0 | 1 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 2 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 7 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 17 | 0 | 0 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 16 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 3 | 0 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 3 | 3 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 12 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 16 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 4 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 4 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 4 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 4 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 4 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 4 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 12 | 4 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 4 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `i18next` 25.8.18 (rules cover 27.x), `react-i18next` 16.5.8 (rules cover 18.x).
- **No matching code.** The rules for `better-auth`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 74 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@bearstudio/ui-state`, `@better-auth/expo`, `@dev-plugins/async-storage`, `@dev-plugins/react-navigation`, `@dev-plugins/react-query`, `@expo/dom-webview`, `@expo/metro-runtime`, `@expo/ui`, `@gorhom/bottom-sheet`, `@hey-api/openapi-ts`, `@react-native-async-storage/async-storage`, `@react-native-community/datetimepicker`, `@react-native-community/slider`, `@rn-primitives/avatar`, `@rn-primitives/slot`, `@shopify/flash-list`, `@storybook/addon-ondevice-actions`, `@storybook/addon-ondevice-controls`, `@storybook/react-native`, `@svgr/cli`, `@t3-oss/env-core`, `@tanstack/eslint-plugin-query`, `@types/node`, `@types/react`, `class-variance-authority`, `clsx`, `dayjs`, `dotenv-cli`, `eslint-plugin-simple-import-sort`, `eslint-plugin-sonarjs`, `eslint-plugin-storybook`, `expo`, `expo-application`, `expo-constants`, `expo-crypto`, `expo-dev-client`, `expo-device`, `expo-device-hub`, `expo-font`, `expo-haptics`, `expo-image`, `expo-keep-awake`, `expo-linking`, `expo-localization`, `expo-navigation-bar`, `expo-network`, `expo-router`, `expo-secure-store`, `expo-splash-screen`, `expo-status-bar`, `expo-symbols`, `expo-system-ui`, `expo-updates`, `expo-web-browser`, `lefthook`, `lucide-react-native`, `npm-run-all`, `oxfmt`, `oxlint`, `react-native`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-svg`, `react-native-web`, `react-native-worklets`, `sonner-native`, `storybook`, `tailwind-merge`, `ts-plugin-sort-import-suggestions`, `typescript`, `uniwind`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/BearStudio/start-ui-native.git
cd start-ui-native
git checkout 1a9160a2f2d29ceaa11a42d0ee4d6507a17a42f8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
