# ligtas-labs/safety-first-web

The scan reported no problems. 36 of the 1,276 checks stayed open.

| | |
|---|---|
| Project | [ligtas-labs/safety-first-web](https://github.com/ligtas-labs/safety-first-web) |
| Commit | [`ddd2e3d`](https://github.com/ligtas-labs/safety-first-web/tree/ddd2e3da60dee9a73f844c3286404eb304e3b2a7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 157 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,276 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,193 | The code follows the rule |
| Open | 36 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 47 | The rule does not concern this place or the installed version |
| **Total** | **1,276** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ligtas-labs__safety-first-web.csv](ligtas-labs__safety-first-web.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 36 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **36** | |

<details>
<summary>All 36 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TQ-QUERY-002` | [src/contexts/query-provider.tsx:8](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/contexts/query-provider.tsx#L8) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 2 | `TQ-QUERY-006` | [src/features/account/hooks/use-account.ts:7](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/account/hooks/use-account.ts#L7) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 3 | `TQ-QUERY-006` | [src/features/classes/hooks/use-archived-classes.ts:7](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/classes/hooks/use-archived-classes.ts#L7) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 4 | `TQ-QUERY-006` | [src/features/classes/hooks/use-classes.ts:7](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/classes/hooks/use-classes.ts#L7) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 5 | `TQ-QUERY-006` | [src/features/courses/hooks/use-course-catalog.ts:32](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/courses/hooks/use-course-catalog.ts#L32) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 6 | `TQ-QUERY-006` | [src/features/courses/hooks/use-courses.ts:7](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/courses/hooks/use-courses.ts#L7) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 7 | `TQ-QUERY-006` | [src/features/organizations/hooks/use-organization-admin.ts:229](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/organizations/hooks/use-organization-admin.ts#L229) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 8 | `TQ-QUERY-006` | [src/features/organizations/hooks/use-organization-details.ts:7](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/organizations/hooks/use-organization-details.ts#L7) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 9 | `TQ-QUERY-006` | [src/features/organizations/hooks/use-organizations.ts:7](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/organizations/hooks/use-organizations.ts#L7) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 10 | `TQ-QUERY-006` | [src/features/organizations/hooks/use-teacher-courses.ts:20](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/organizations/hooks/use-teacher-courses.ts#L20) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 11 | `TQ-QUERY-012` | [src/features/account/hooks/use-account.ts:7](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/account/hooks/use-account.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 12 | `TQ-QUERY-012` | [src/features/classes/hooks/use-archived-classes.ts:7](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/classes/hooks/use-archived-classes.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 13 | `TQ-QUERY-012` | [src/features/classes/hooks/use-classes.ts:7](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/classes/hooks/use-classes.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 14 | `TQ-QUERY-012` | [src/features/courses/hooks/use-course-catalog.ts:32](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/courses/hooks/use-course-catalog.ts#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 15 | `TQ-QUERY-012` | [src/features/courses/hooks/use-courses.ts:7](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/courses/hooks/use-courses.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 16 | `TQ-QUERY-012` | [src/features/organizations/hooks/use-organization-details.ts:7](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/organizations/hooks/use-organization-details.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 17 | `TQ-QUERY-012` | [src/features/organizations/hooks/use-organizations.ts:7](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/organizations/hooks/use-organizations.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 18 | `TQ-QUERY-013` | [src/features/classes/forms/class-dialog.test.tsx:49](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/classes/forms/class-dialog.test.tsx#L49) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 19 | `TQ-QUERY-013` | [src/features/classes/forms/class-dialog.test.tsx:132](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/classes/forms/class-dialog.test.tsx#L132) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 20 | `TQ-QUERY-013` | [src/features/classes/pages/class-detail-page.test.tsx:43](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/classes/pages/class-detail-page.test.tsx#L43) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 21 | `TQ-QUERY-013` | [src/features/classes/pages/class-detail-page.test.tsx:102](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/classes/pages/class-detail-page.test.tsx#L102) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 22 | `TQ-QUERY-013` | [src/features/classes/pages/class-detail-page.test.tsx:217](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/classes/pages/class-detail-page.test.tsx#L217) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 23 | `TQ-QUERY-013` | [src/features/classes/pages/class-detail-page.test.tsx:265](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/classes/pages/class-detail-page.test.tsx#L265) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 24 | `TQ-QUERY-013` | [src/features/courses/forms/course-dialog.test.tsx:45](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/courses/forms/course-dialog.test.tsx#L45) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 25 | `TQ-QUERY-013` | [src/features/courses/pages/course-catalog-page.test.tsx:29](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/courses/pages/course-catalog-page.test.tsx#L29) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 26 | `TQ-QUERY-013` | [src/features/courses/pages/course-catalog-page.test.tsx:80](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/courses/pages/course-catalog-page.test.tsx#L80) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 27 | `TQ-QUERY-013` | [src/features/courses/pages/course-catalog-page.test.tsx:153](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/courses/pages/course-catalog-page.test.tsx#L153) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 28 | `TQ-QUERY-013` | [src/features/courses/pages/course-catalog-page.test.tsx:355](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/courses/pages/course-catalog-page.test.tsx#L355) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 29 | `TQ-QUERY-013` | [src/features/dashboard/components/classes-sheet.test.tsx:114](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/dashboard/components/classes-sheet.test.tsx#L114) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 30 | `TQ-QUERY-013` | [src/features/enrollment/components/class-roster.test.tsx:55](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/enrollment/components/class-roster.test.tsx#L55) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 31 | `TQ-QUERY-013` | [src/features/enrollment/components/class-roster.test.tsx:151](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/enrollment/components/class-roster.test.tsx#L151) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 32 | `TQ-QUERY-013` | [src/features/organizations/components/teacher-courses-dialog.test.tsx:46](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/organizations/components/teacher-courses-dialog.test.tsx#L46) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 33 | `TQ-QUERY-013` | [src/features/organizations/components/teacher-courses-dialog.test.tsx:100](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/organizations/components/teacher-courses-dialog.test.tsx#L100) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 34 | `TQ-QUERY-013` | [src/features/organizations/pages/organization-settings-page.test.tsx:65](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/features/organizations/pages/organization-settings-page.test.tsx#L65) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 35 | `VITEST-002` | [src/lib/forms/form-validation.test.tsx:7](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/lib/forms/form-validation.test.tsx#L7) | Unresolved argument of vitest#afterEach |
| 36 | `ZOD-027` | [src/lib/forms/form-validation.ts:138](https://github.com/ligtas-labs/safety-first-web/blob/ddd2e3da60dee9a73f844c3286404eb304e3b2a7/src/lib/forms/form-validation.ts#L138) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/user-event` | 14.6.13 | 0 | 600 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 291 | 0 | 46 |
| `@tanstack/react-query` | 5.105.0 | 0 | 195 | 34 | 0 |
| `react` | 19.3.1 | 0 | 47 | 0 | 0 |
| `vitest` | 5.1.1 | 0 | 36 | 1 | 0 |
| `zod` | 4.6.7 | 0 | 13 | 1 | 0 |
| `@vitejs/plugin-react` | 6.1.2 | 0 | 5 | 0 | 1 |
| `@tanstack/react-form` | 1.33.6 | 0 | 5 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `@tanstack/react-router` | 1.170.46 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,193** | **36** | **47** |

<details>
<summary>Results by rule (63 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 3 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 17 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 20 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 46 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 46 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 46 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 1 | 0 | 0 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 25 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 116 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 8 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 46 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 1 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 171 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 123 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 30 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 4 | 0 | 0 |
| [`TLUE-016`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L34-L55) | 0 | 3 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 10 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 30 | 0 | 0 |
| [`TLUE-025`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L37) | 0 | 3 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 32 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 32 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 30 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 127 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 3 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-010`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/ValidationLogic.ts#L46-L61) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-011`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/ValidationLogic.ts#L53-L60) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-016`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/types.ts#L162-L175) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 29 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 26 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 6 | 9 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 8 | 7 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 10 | 17 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 15 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 29 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 15 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 15 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 27 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 15 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 9 | 1 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 3 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 19 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 1 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 12 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@tanstack/react-router`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@biomejs/biome`, `@commitlint/cli`, `@commitlint/config-conventional`, `@fontsource-variable/inter`, `@neon/auth`, `@tailwindcss/vite`, `@testing-library/dom`, `@types/node`, `@types/react`, `@types/react-dom`, `@ui-sdk/core`, `@ui-sdk/react`, `class-variance-authority`, `cn`, `husky`, `input-otp`, `jsdom`, `lucide-react`, `shadcn`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ligtas-labs/safety-first-web.git
cd safety-first-web
git checkout ddd2e3da60dee9a73f844c3286404eb304e3b2a7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
