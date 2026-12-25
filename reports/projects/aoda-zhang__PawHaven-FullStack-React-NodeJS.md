# aoda-zhang/PawHaven-FullStack-React-NodeJS

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [aoda-zhang/PawHaven-FullStack-React-NodeJS](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS), "PawHaven: An enterprise-level fullstack project built with React and NestJS." |
| Commit | [`241177e`](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/tree/241177e0b83ab0615e03d6ff7e3fde08ed6edece) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 525 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,435 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 1,148 | The code follows the rule |
| Open | 74 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 212 | The rule does not concern this place or the installed version |
| **Total** | **1,435** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aoda-zhang__PawHaven-FullStack-React-NodeJS.csv](aoda-zhang__PawHaven-FullStack-React-NodeJS.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 1 place

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by reading the code |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The place</summary>

- [packages/backend-core/modules/http-client/httpInterceptor.ts:8](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/packages/backend-core/modules/http-client/httpInterceptor.ts#L8)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 73 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **74** | |

<details>
<summary>All 74 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [packages/backend-core/modules/internal-jwt/sign.ts:19](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/packages/backend-core/modules/internal-jwt/sign.ts#L19) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-003` | [packages/backend-core/modules/internal-jwt/verify.ts:75](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/packages/backend-core/modules/internal-jwt/verify.ts#L75) | Unresolved argument of jsonwebtoken#default.verify |
| 3 | `NEST-ASYNC-CONTEXT-001` | [packages/backend-core/infrastructure/observability/tracing/traceContext.ts:58](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/packages/backend-core/infrastructure/observability/tracing/traceContext.ts#L58) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 4 | `NEST-INT-001` | [apps/backend/document-service/src/modules/files/files.controller.ts:26](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/backend/document-service/src/modules/files/files.controller.ts#L26) | Unresolved callable member intercept |
| 5 | `NEST-JWT-001` | [apps/backend/gateway/src/identity/identity.resolver.test.ts:80](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/backend/gateway/src/identity/identity.resolver.test.ts#L80) | Unresolved payload or options |
| 6 | `NEST-REFLECTOR-001` | [packages/backend-core/modules/internal-jwt/internalJwt.guard.ts:75](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/packages/backend-core/modules/internal-jwt/internalJwt.guard.ts#L75) | Unresolved argument of @nestjs/core#Reflector |
| 7 | `NEST-REFLECTOR-001` | [packages/backend-core/modules/internal-jwt/internalJwt.guard.ts:79](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/packages/backend-core/modules/internal-jwt/internalJwt.guard.ts#L79) | Unresolved argument of @nestjs/core#Reflector |
| 8 | `REACT-001` | [apps/backend/document-service/src/modules/pdf/engine/pdfBuilder.ts:53](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/backend/document-service/src/modules/pdf/engine/pdfBuilder.ts#L53) | Unresolved argument of react#createElement |
| 9 | `REACT-001` | [apps/backend/document-service/src/modules/pdf/engine/pdfBuilder.ts:56](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/backend/document-service/src/modules/pdf/engine/pdfBuilder.ts#L56) | Unresolved argument of react#createElement |
| 10 | `RHF-010` | [packages/ui/src/components/form/form-check-box/FormCheckBox.tsx:29](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/packages/ui/src/components/form/form-check-box/FormCheckBox.tsx#L29) | Cannot verify react-hook-form#Controller name |
| 11 | `RHF-010` | [packages/ui/src/components/form/form-date-ranger/FormDateRanger.tsx:31](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/packages/ui/src/components/form/form-date-ranger/FormDateRanger.tsx#L31) | Cannot verify react-hook-form#Controller name |
| 12 | `RHF-010` | [packages/ui/src/components/form/form-input/FormInput.tsx:58](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/packages/ui/src/components/form/form-input/FormInput.tsx#L58) | Cannot verify react-hook-form#Controller name |
| 13 | `RHF-010` | [packages/ui/src/components/form/form-phone-input/FormPhoneInput.tsx:28](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/packages/ui/src/components/form/form-phone-input/FormPhoneInput.tsx#L28) | Cannot verify react-hook-form#Controller name |
| 14 | `RHF-010` | [packages/ui/src/components/form/form-radio/FormRadio.tsx:35](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/packages/ui/src/components/form/form-radio/FormRadio.tsx#L35) | Cannot verify react-hook-form#Controller name |
| 15 | `RHF-010` | [packages/ui/src/components/form/form-select/FormSelect.tsx:33](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/packages/ui/src/components/form/form-select/FormSelect.tsx#L33) | Cannot verify react-hook-form#Controller name |
| 16 | `RHF-010` | [packages/ui/src/components/form/form-text-area/FormTextArea.tsx:54](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/packages/ui/src/components/form/form-text-area/FormTextArea.tsx#L54) | Cannot verify react-hook-form#Controller name |
| 17 | `RTK-001` | [apps/frontend/portal/src/app/store/reduxStore.ts:11](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/app/store/reduxStore.ts#L11) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 18 | `RTK-008` | [apps/frontend/portal/src/app/store/globalReducer.ts:15](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/app/store/globalReducer.ts#L15) | Cannot verify @reduxjs/toolkit#createSlice name |
| 19 | `RTK-009` | [apps/frontend/portal/src/app/store/globalReducer.ts:15](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/app/store/globalReducer.ts#L15) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 20 | `RTK-015` | [apps/frontend/portal/src/app/store/reduxStore.ts:11](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/app/store/reduxStore.ts#L11) | Cannot verify @reduxjs/toolkit#configureStore devTools |
| 21 | `TQ-QUERY-001` | [apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts:24](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts#L24) | Unresolved argument of @tanstack/react-query#useQuery |
| 22 | `TQ-QUERY-002` | [apps/frontend/portal/src/pages/auth/tests/auth.mutations.test.tsx:28](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/auth/tests/auth.mutations.test.tsx#L28) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 23 | `TQ-QUERY-002` | [apps/frontend/portal/src/pages/home/tests/Home.test.tsx:109](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/home/tests/Home.test.tsx#L109) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 24 | `TQ-QUERY-002` | [apps/frontend/portal/src/pages/home/tests/Home.test.tsx:163](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/home/tests/Home.test.tsx#L163) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 25 | `TQ-QUERY-002` | [apps/frontend/portal/src/pages/rescue-cases/tests/RescueCasesPage.test.tsx:72](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-cases/tests/RescueCasesPage.test.tsx#L72) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 26 | `TQ-QUERY-002` | [apps/frontend/portal/src/pages/rescue-detail/tests/animalFollow.mutations.test.tsx:39](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-detail/tests/animalFollow.mutations.test.tsx#L39) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 27 | `TQ-QUERY-003` | [apps/frontend/portal/src/pages/auth/route.tsx:18](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/auth/route.tsx#L18) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 28 | `TQ-QUERY-003` | [apps/frontend/portal/src/pages/home/index.tsx:17](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/home/index.tsx#L17) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 29 | `TQ-QUERY-003` | [apps/frontend/portal/src/pages/rescue-cases/index.tsx:32](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-cases/index.tsx#L32) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 30 | `TQ-QUERY-003` | [apps/frontend/portal/src/pages/rescue-detail/index.tsx:9](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-detail/index.tsx#L9) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 31 | `TQ-QUERY-006` | [apps/frontend/portal/src/app/init/bootstrap.queries.ts:17](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/app/init/bootstrap.queries.ts#L17) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 32 | `TQ-QUERY-006` | [apps/frontend/portal/src/app/init/bootstrap.queries.ts:43](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/app/init/bootstrap.queries.ts#L43) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 33 | `TQ-QUERY-006` | [apps/frontend/portal/src/app/init/bootstrap.queries.ts:70](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/app/init/bootstrap.queries.ts#L70) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 34 | `TQ-QUERY-006` | [apps/frontend/portal/src/pages/auth/route.tsx:18](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/auth/route.tsx#L18) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 35 | `TQ-QUERY-006` | [apps/frontend/portal/src/pages/home/index.tsx:17](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/home/index.tsx#L17) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 36 | `TQ-QUERY-006` | [apps/frontend/portal/src/pages/rescue-cases/index.tsx:32](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-cases/index.tsx#L32) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 37 | `TQ-QUERY-006` | [apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts:7](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts#L7) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 38 | `TQ-QUERY-006` | [apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts:13](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts#L13) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 39 | `TQ-QUERY-006` | [apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts:24](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts#L24) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 40 | `TQ-QUERY-006` | [apps/frontend/portal/src/pages/rescue-detail/index.tsx:9](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-detail/index.tsx#L9) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 41 | `TQ-QUERY-012` | [apps/frontend/portal/src/app/init/bootstrap.queries.ts:43](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/app/init/bootstrap.queries.ts#L43) | Cannot verify @tanstack/react-query#useQuery enabled |
| 42 | `TQ-QUERY-012` | [apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts:24](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts#L24) | Cannot verify @tanstack/react-query#useQuery enabled |
| 43 | `TQ-QUERY-013` | [apps/frontend/portal/src/app/providers/QueryProvider.tsx:26](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/app/providers/QueryProvider.tsx#L26) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 44 | `TQ-QUERY-013` | [apps/frontend/portal/src/pages/report-animal/tests/ReportAnimal.submit.test.tsx:86](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/report-animal/tests/ReportAnimal.submit.test.tsx#L86) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 45 | `TQ-QUERY-014` | [apps/frontend/portal/src/app/init/bootstrap.queries.ts:43](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/app/init/bootstrap.queries.ts#L43) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 46 | `TQ-QUERY-014` | [apps/frontend/portal/src/app/init/bootstrap.queries.ts:70](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/app/init/bootstrap.queries.ts#L70) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 47 | `TQ-QUERY-014` | [apps/frontend/portal/src/pages/auth/route.tsx:18](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/auth/route.tsx#L18) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 48 | `TQ-QUERY-014` | [apps/frontend/portal/src/pages/home/index.tsx:17](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/home/index.tsx#L17) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 49 | `TQ-QUERY-014` | [apps/frontend/portal/src/pages/rescue-cases/index.tsx:32](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-cases/index.tsx#L32) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 50 | `TQ-QUERY-014` | [apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts:24](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts#L24) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 51 | `TQ-QUERY-014` | [apps/frontend/portal/src/pages/rescue-detail/index.tsx:9](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-detail/index.tsx#L9) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 52 | `TQ-QUERY-015` | [apps/frontend/portal/src/app/init/bootstrap.queries.ts:43](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/app/init/bootstrap.queries.ts#L43) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 53 | `TQ-QUERY-015` | [apps/frontend/portal/src/app/init/bootstrap.queries.ts:70](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/app/init/bootstrap.queries.ts#L70) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 54 | `TQ-QUERY-015` | [apps/frontend/portal/src/pages/auth/route.tsx:18](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/auth/route.tsx#L18) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 55 | `TQ-QUERY-015` | [apps/frontend/portal/src/pages/home/index.tsx:17](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/home/index.tsx#L17) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 56 | `TQ-QUERY-015` | [apps/frontend/portal/src/pages/rescue-cases/index.tsx:32](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-cases/index.tsx#L32) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 57 | `TQ-QUERY-015` | [apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts:24](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts#L24) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 58 | `TQ-QUERY-015` | [apps/frontend/portal/src/pages/rescue-detail/index.tsx:9](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-detail/index.tsx#L9) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 59 | `TQ-QUERY-016` | [apps/frontend/portal/src/app/init/bootstrap.queries.ts:43](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/app/init/bootstrap.queries.ts#L43) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 60 | `TQ-QUERY-016` | [apps/frontend/portal/src/app/init/bootstrap.queries.ts:70](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/app/init/bootstrap.queries.ts#L70) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 61 | `TQ-QUERY-016` | [apps/frontend/portal/src/pages/auth/route.tsx:18](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/auth/route.tsx#L18) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 62 | `TQ-QUERY-016` | [apps/frontend/portal/src/pages/home/index.tsx:17](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/home/index.tsx#L17) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 63 | `TQ-QUERY-016` | [apps/frontend/portal/src/pages/rescue-cases/index.tsx:32](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-cases/index.tsx#L32) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 64 | `TQ-QUERY-016` | [apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts:24](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts#L24) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 65 | `TQ-QUERY-016` | [apps/frontend/portal/src/pages/rescue-detail/index.tsx:9](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-detail/index.tsx#L9) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 66 | `TQ-QUERY-017` | [apps/frontend/portal/src/app/init/bootstrap.queries.ts:43](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/app/init/bootstrap.queries.ts#L43) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 67 | `TQ-QUERY-017` | [apps/frontend/portal/src/app/init/bootstrap.queries.ts:70](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/app/init/bootstrap.queries.ts#L70) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 68 | `TQ-QUERY-017` | [apps/frontend/portal/src/pages/auth/route.tsx:18](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/auth/route.tsx#L18) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 69 | `TQ-QUERY-017` | [apps/frontend/portal/src/pages/home/index.tsx:17](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/home/index.tsx#L17) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 70 | `TQ-QUERY-017` | [apps/frontend/portal/src/pages/rescue-cases/index.tsx:32](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-cases/index.tsx#L32) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 71 | `TQ-QUERY-017` | [apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts:24](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts#L24) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 72 | `TQ-QUERY-017` | [apps/frontend/portal/src/pages/rescue-detail/index.tsx:9](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-detail/index.tsx#L9) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 73 | `TQ-QUERY-019` | [apps/frontend/portal/src/app/init/bootstrap.queries.ts:43](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/app/init/bootstrap.queries.ts#L43) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 74 | `TQ-QUERY-019` | [apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts:24](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/blob/241177e0b83ab0615e03d6ff7e3fde08ed6edece/apps/frontend/portal/src/pages/rescue-detail/api/rescueDetail.queries.ts#L24) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 426 | 0 | 113 |
| `zod` | 4.6.7 | 0 | 307 | 0 | 0 |
| `@tanstack/react-query` | 5.108.4 | 0 | 55 | 54 | 0 |
| `supertest` | 7.3.2 | 0 | 109 | 0 | 0 |
| `react-hook-form` | 7.92.0 | 0 | 96 | 7 | 0 |
| `@testing-library/user-event` | 14.6.13 | 0 | 54 | 0 | 0 |
| `react-i18next` | 16.6.6 | 0 | 0 | 0 | 50 |
| `react` | 19.2.8 | 0 | 37 | 2 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 12 | 2 | 2 |
| `nodemailer` | 7.0.13 | 0 | 0 | 0 | 15 |
| `@nestjs/core` | 12.6.3 | 0 | 9 | 4 | 0 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 12 |
| `@reduxjs/toolkit` | 2.15.0 | 0 | 5 | 4 | 0 |
| `axios` | 1.21.1 | 0 | 8 | 0 | 1 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 7 |
| `@nestjs/jwt` | 12.0.5 | 0 | 4 | 1 | 1 |
| `@nestjs/testing` | 12.6.3 | 0 | 6 | 0 | 0 |
| `express` | 5.2.1 | 0 | 5 | 0 | 0 |
| `i18next` | 26.7.2 | 0 | 0 | 0 | 5 |
| `@nestjs/cli` | 12.0.15 | 0 | 4 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 2 | 0 | 1 |
| `cookie-parser` | 1.4.7 | 0 | 3 | 0 | 0 |
| `mongoose` | 8.24.11 | 0 | 0 | 0 | 3 |
| `@prisma/client` | 6.19.3 | 0 | 0 | 0 | 2 |
| `rxjs` | 7.8.2 | 1 | 1 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 1 | 0 | 0 |
| `@nestjs/axios` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.2.0 | 0 | 0 | 0 | 0 |
| `playwright` | 1.65.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.6 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **1,148** | **74** | **212** |

<details>
<summary>Results by rule (140 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 6 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 3 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 2 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 0 | 0 | 1 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 0 | 0 | 1 |
| [`I18NEXT-016`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24) | 0 | 0 | 0 | 2 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 1 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 1 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 1 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 1 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 0 | 0 | 3 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 4 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 3 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 1 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 2 | 0 | 0 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 2 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 4 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 2 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 2 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 6 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 2 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 2 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 2 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 18 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 47 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 7 | 0 | 0 |
| [`RHF-002`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 2 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 17 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 17 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 17 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 17 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 17 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 7 | 0 |
| [`RHF-012`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 2 | 0 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 0 | 1 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 1 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 0 | 1 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 1 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 1 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 0 | 1 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 1 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 33 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 41 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 33 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 111 | 0 | 2 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 6 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 113 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 6 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 2 | 0 | 111 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 6 | 0 | 0 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 34 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 29 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 113 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 6 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 2 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 2 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 6 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 2 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 4 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 4 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 14 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 14 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 4 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 6 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 2 | 5 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 1 | 4 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 2 | 10 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 7 | 2 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 7 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 7 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 7 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 7 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 7 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 2 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 4 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 4 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 59 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 16 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 25 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 199 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.3 (rules cover 7.x), `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `i18next` 26.7.2 (rules cover 27.x), `mongoose` 8.24.11 (rules cover 9.x), `nodemailer` 7.0.13 (rules cover 10.x), `react-i18next` 16.6.6 (rules cover 18.x), `vite` 7.3.6 (rules cover 8.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/axios`, `@nestjs/microservices`, `@nestjs/passport`, `@nestjs/terminus`, `playwright`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/mongoose`, `vitest`, so their rules did not run.
- **No rule pack.** 117 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@axe-core/playwright`, `@commitlint/cli`, `@commitlint/config-conventional`, `@fontsource/noto-sans-sc`, `@grpc/proto-loader`, `@hookform/resolvers`, `@modyfi/vite-plugin-yaml`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@playwright/test`, `@radix-ui/react-dialog`, `@radix-ui/react-slot`, `@react-email/components`, `@rspack/cli`, `@rspack/core`, `@sparticuz/chromium`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/addon-vitest`, `@storybook/react-vite`, `@swc/core`, `@tailwindcss/cli`, `@tailwindcss/vite`, `@tanstack/eslint-plugin-query`, `@tanstack/query-async-storage-persister`, `@tanstack/react-query-devtools`, `@tanstack/react-query-persist-client`, `@testing-library/jest-dom`, `@types/bcrypt`, `@types/cookie-parser`, `@types/crypto-js`, `@types/express`, `@types/jest`, `@types/js-yaml`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/passport-jwt`, `@types/passport-local`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vercel/blob`, `@vitest/browser`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `add`, `autoprefixer`, `babel-plugin-react-compiler`, `bcrypt`, `browser-image-compression`, `class-transformer`, `class-validator`, `class-variance-authority`, `clsx`, `cross-env`, `crypto-js`, `csurf`, `dayjs`, `dotenv`, `embla-carousel-autoplay`, `embla-carousel-react`, `eslint`, `eslint-config-airbnb-base`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-check-file`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-node`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint-plugin-storybook`, `eslint-plugin-tailwindcss`, `http-proxy-middleware`, `husky`, `i18next-browser-languagedetector`, `i18next-resources-to-backend`, `js-yaml`, `jsdom`, `lint-staged`, `lottie-react`, `lucide-react`, `passport-jwt`, `passport-local`, `prettier`, `prettier-plugin-tailwindcss`, `prisma`, `puppeteer`, `react-devtools-cdt-mcp`, `react-error-boundary`, `react-phone-number-input`, `react-redux`, `react-router-dom`, `redux-persist`, `reflect-metadata`, `sharp`, `source-map-support`, `storybook`, `swagger-ui-express`, `tailwind-merge`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tsconfig-paths-webpack-plugin`, `turbo`, `typescript`, `unplugin-swc`, `uuid`, `vite-tsconfig-paths`, `webpack-node-externals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS.git
cd PawHaven-FullStack-React-NodeJS
git checkout 241177e0b83ab0615e03d6ff7e3fde08ed6edece
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
