# Academy-Diary/AcademyDiary_NEW

The scan reported no problems. 65 of the 1,692 checks stayed open.

| | |
|---|---|
| Project | [Academy-Diary/AcademyDiary_NEW](https://github.com/Academy-Diary/AcademyDiary_NEW) |
| Commit | [`bac964b`](https://github.com/Academy-Diary/AcademyDiary_NEW/tree/bac964b33061a2646199bd5781c07aa23a405616) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 369 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,692 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,461 | The code follows the rule |
| Open | 65 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 166 | The rule does not concern this place or the installed version |
| **Total** | **1,692** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Academy-Diary__AcademyDiary_NEW.csv](Academy-Diary__AcademyDiary_NEW.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 63 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **65** | |

<details>
<summary>All 65 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-005` | [apps/api/test/db.e2e-spec.ts:234](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/db.e2e-spec.ts#L234) | Unresolved argument of drizzle-orm#sql.join |
| 2 | `DRIZZLE-024` | [apps/api/src/db/schema/account.ts:50](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/db/schema/account.ts#L50) | Unresolved argument of drizzle-orm/mysql-core#mysqlEnum |
| 3 | `DRIZZLE-024` | [apps/api/src/db/schema/account.ts:51](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/db/schema/account.ts#L51) | Unresolved argument of drizzle-orm/mysql-core#mysqlEnum |
| 4 | `DRIZZLE-024` | [apps/api/src/db/schema/account.ts:93](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/db/schema/account.ts#L93) | Unresolved argument of drizzle-orm/mysql-core#mysqlEnum |
| 5 | `DRIZZLE-024` | [apps/api/src/db/schema/account.ts:158](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/db/schema/account.ts#L158) | Unresolved argument of drizzle-orm/mysql-core#mysqlEnum |
| 6 | `DRIZZLE-024` | [apps/api/src/db/schema/account.ts:159](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/db/schema/account.ts#L159) | Unresolved argument of drizzle-orm/mysql-core#mysqlEnum |
| 7 | `DRIZZLE-024` | [apps/api/src/db/schema/auth.ts:24](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/db/schema/auth.ts#L24) | Unresolved argument of drizzle-orm/mysql-core#mysqlEnum |
| 8 | `DRIZZLE-024` | [apps/api/src/db/schema/auth.ts:26](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/db/schema/auth.ts#L26) | Unresolved argument of drizzle-orm/mysql-core#mysqlEnum |
| 9 | `DRIZZLE-024` | [apps/api/src/db/schema/auth.ts:32](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/db/schema/auth.ts#L32) | Unresolved argument of drizzle-orm/mysql-core#mysqlEnum |
| 10 | `JOSE-011` | [apps/api/src/auth/tokens/access-token.service.spec.ts:45](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/auth/tokens/access-token.service.spec.ts#L45) | Unresolved argument of jose#SignJWT |
| 11 | `MYSQL2-002` | [apps/api/src/db/database.ts:165](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/db/database.ts#L165) | Cannot verify mysql2/promise#default.createPool ssl |
| 12 | `MYSQL2-003` | [apps/api/src/db/database.ts:165](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/db/database.ts#L165) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 13 | `MYSQL2-003` | [apps/api/test/db.e2e-spec.ts:287](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/db.e2e-spec.ts#L287) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 14 | `MYSQL2-003` | [apps/api/test/setup/global-setup.ts:71](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/setup/global-setup.ts#L71) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 15 | `NEST-ASYNC-CONTEXT-001` | [apps/api/src/common/request-context/request-context.ts:37](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/common/request-context/request-context.ts#L37) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 16 | `NEST-GUARD-001` | [apps/api/test/route-metadata.spec.ts:82](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/route-metadata.spec.ts#L82) | Unproven argument context |
| 17 | `NEST-GUARD-001` | [apps/api/test/route-metadata.spec.ts:87](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/route-metadata.spec.ts#L87) | Unproven argument context |
| 18 | `NEST-GUARD-001` | [apps/api/test/route-metadata.spec.ts:91](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/route-metadata.spec.ts#L91) | Unproven argument context |
| 19 | `NEST-GUARD-001` | [apps/api/test/route-metadata.spec.ts:99](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/route-metadata.spec.ts#L99) | Unproven argument context |
| 20 | `NEST-GUARD-001` | [apps/api/test/route-metadata.spec.ts:107](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/route-metadata.spec.ts#L107) | Unproven argument context |
| 21 | `NEST-GUARD-001` | [apps/api/test/route-metadata.spec.ts:118](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/route-metadata.spec.ts#L118) | Unproven argument context |
| 22 | `NEST-GUARD-001` | [apps/api/test/route-metadata.spec.ts:141](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/route-metadata.spec.ts#L141) | Unproven argument context |
| 23 | `NEST-GUARD-001` | [apps/api/test/route-metadata.spec.ts:146](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/route-metadata.spec.ts#L146) | Unproven argument context |
| 24 | `NEST-REFLECTOR-001` | [apps/api/src/auth/guards/academy.guard.ts:113](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/auth/guards/academy.guard.ts#L113) | Unresolved argument of @nestjs/core#Reflector |
| 25 | `NEST-REFLECTOR-001` | [apps/api/src/auth/guards/academy.guard.ts:114](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/auth/guards/academy.guard.ts#L114) | Unresolved argument of @nestjs/core#Reflector |
| 26 | `NEST-REFLECTOR-001` | [apps/api/src/auth/guards/admin.guard.ts:18](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/auth/guards/admin.guard.ts#L18) | Unresolved argument of @nestjs/core#Reflector |
| 27 | `NEST-REFLECTOR-001` | [apps/api/src/auth/guards/auth.guard.ts:51](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/auth/guards/auth.guard.ts#L51) | Unresolved argument of @nestjs/core#Reflector |
| 28 | `NEST-TEST-001` | [apps/api/src/app.controller.spec.ts:13](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/app.controller.spec.ts#L13) | Unresolved lookup lifetime |
| 29 | `NEST-TEST-001` | [apps/api/src/app.controller.spec.ts:13](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/app.controller.spec.ts#L13) | Unresolved lookup lifetime |
| 30 | `NEST-THROTTLE-005` | [apps/api/test/route-metadata.spec.ts:83](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/route-metadata.spec.ts#L83) | Unresolved argument of @nestjs/throttler#Throttle |
| 31 | `NEST-THROTTLE-005` | [apps/api/test/route-metadata.spec.ts:100](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/route-metadata.spec.ts#L100) | Unresolved argument of @nestjs/throttler#Throttle |
| 32 | `NEST-THROTTLE-005` | [apps/api/test/route-metadata.spec.ts:142](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/route-metadata.spec.ts#L142) | Unresolved argument of @nestjs/throttler#Throttle |
| 33 | `NEST-THROTTLE-006` | [apps/api/src/auth/auth.controller.ts:68](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/auth/auth.controller.ts#L68) | Cannot verify @nestjs/throttler#Throttle default |
| 34 | `NEST-THROTTLE-006` | [apps/api/test/route-metadata.spec.ts:83](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/route-metadata.spec.ts#L83) | Cannot verify @nestjs/throttler#Throttle default |
| 35 | `NEST-THROTTLE-006` | [apps/api/test/route-metadata.spec.ts:100](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/route-metadata.spec.ts#L100) | Cannot verify @nestjs/throttler#Throttle default |
| 36 | `NEST-THROTTLE-006` | [apps/api/test/route-metadata.spec.ts:142](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/route-metadata.spec.ts#L142) | Cannot verify @nestjs/throttler#Throttle default |
| 37 | `TLR-005` | [apps/mobile-web/src/test/render.tsx:15](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/mobile-web/src/test/render.tsx#L15) | Cannot verify @testing-library/react#render onUncaughtError |
| 38 | `TLR-007` | [apps/mobile-web/src/test/render.tsx:15](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/mobile-web/src/test/render.tsx#L15) | Cannot verify @testing-library/react#render legacyRoot |
| 39 | `TLR-014` | [apps/mobile-web/src/test/render.tsx:15](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/mobile-web/src/test/render.tsx#L15) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 40 | `TQ-QUERY-002` | [apps/mobile-web/src/app/App.tsx:9](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/mobile-web/src/app/App.tsx#L9) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 41 | `TQ-QUERY-002` | [apps/web/src/app/App.tsx:9](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/web/src/app/App.tsx#L9) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 42 | `TQ-QUERY-003` | [apps/mobile-web/src/hooks/useAppContext.ts:19](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/mobile-web/src/hooks/useAppContext.ts#L19) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 43 | `TQ-QUERY-003` | [apps/web/src/hooks/useAppContext.ts:19](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/web/src/hooks/useAppContext.ts#L19) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 44 | `TQ-QUERY-006` | [apps/mobile-web/src/hooks/useAppContext.ts:19](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/mobile-web/src/hooks/useAppContext.ts#L19) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 45 | `TQ-QUERY-006` | [apps/web/src/hooks/useAppContext.ts:19](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/web/src/hooks/useAppContext.ts#L19) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 46 | `TQ-QUERY-006` | [packages/app-core/src/query/pagination.ts:15](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/packages/app-core/src/query/pagination.ts#L15) | Cannot verify @tanstack/react-query#infiniteQueryOptions queryKey |
| 47 | `TQ-QUERY-014` | [apps/mobile-web/src/hooks/useAppContext.ts:19](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/mobile-web/src/hooks/useAppContext.ts#L19) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 48 | `TQ-QUERY-014` | [apps/web/src/hooks/useAppContext.ts:19](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/web/src/hooks/useAppContext.ts#L19) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 49 | `TQ-QUERY-015` | [apps/mobile-web/src/hooks/useAppContext.ts:19](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/mobile-web/src/hooks/useAppContext.ts#L19) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 50 | `TQ-QUERY-015` | [apps/web/src/hooks/useAppContext.ts:19](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/web/src/hooks/useAppContext.ts#L19) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 51 | `TQ-QUERY-016` | [apps/mobile-web/src/hooks/useAppContext.ts:19](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/mobile-web/src/hooks/useAppContext.ts#L19) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 52 | `TQ-QUERY-016` | [apps/web/src/hooks/useAppContext.ts:19](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/web/src/hooks/useAppContext.ts#L19) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 53 | `TQ-QUERY-017` | [apps/mobile-web/src/hooks/useAppContext.ts:19](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/mobile-web/src/hooks/useAppContext.ts#L19) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 54 | `TQ-QUERY-017` | [apps/web/src/hooks/useAppContext.ts:19](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/web/src/hooks/useAppContext.ts#L19) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 55 | `TQ-ROUTER-004` | [apps/mobile-web/src/router.tsx:12](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/mobile-web/src/router.tsx#L12) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 56 | `TQ-ROUTER-004` | [apps/mobile-web/src/states/RouteErrorState.test.tsx:36](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/mobile-web/src/states/RouteErrorState.test.tsx#L36) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 57 | `TQ-ROUTER-004` | [apps/web/src/router.tsx:15](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/web/src/router.tsx#L15) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 58 | `TQ-ROUTER-005` | [apps/mobile-web/src/app/App.tsx:11](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/mobile-web/src/app/App.tsx#L11) | Cannot verify @tanstack/react-router#RouterProvider router |
| 59 | `TQ-ROUTER-005` | [apps/mobile-web/src/states/RouteErrorState.test.tsx:42](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/mobile-web/src/states/RouteErrorState.test.tsx#L42) | Cannot verify @tanstack/react-router#RouterProvider router |
| 60 | `TQ-ROUTER-005` | [apps/web/src/app/App.tsx:11](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/web/src/app/App.tsx#L11) | Cannot verify @tanstack/react-router#RouterProvider router |
| 61 | `ZOD-027` | [apps/api/src/common/validation/issue-to-field-error.spec.ts:197](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/src/common/validation/issue-to-field-error.spec.ts#L197) | Unresolved argument of zod#z.object |
| 62 | `ZOD-027` | [apps/api/test/support/test-app.ts:103](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/support/test-app.ts#L103) | Unresolved argument of zod#z.object |
| 63 | `ZOD-056` | [apps/api/test/route-metadata.spec.ts:79](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/route-metadata.spec.ts#L79) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 64 | `ZOD-056` | [apps/api/test/support/test-app.ts:103](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/support/test-app.ts#L103) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 65 | `ZOD-056` | [apps/api/test/support/test-app.ts:118](https://github.com/Academy-Diary/AcademyDiary_NEW/blob/bac964b33061a2646199bd5781c07aa23a405616/apps/api/test/support/test-app.ts#L118) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 446 | 3 | 85 |
| `@testing-library/user-event` | 14.6.13 | 0 | 384 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 253 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 212 | 5 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 72 |
| `react` | 19.3.0 | 0 | 46 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 24 | 9 | 4 |
| `@tanstack/react-query` | 5.108.4 | 0 | 16 | 15 | 0 |
| `@tanstack/react-router` | 1.170.46 | 0 | 25 | 6 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 25 | 0 | 5 |
| `@nestjs/core` | 12.6.3 | 0 | 4 | 13 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 3 | 7 | 0 |
| `mysql2` | 3.24.6 | 0 | 6 | 4 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 6 | 2 | 0 |
| `jose` | 6.2.19 | 0 | 6 | 1 | 0 |
| `react-dom` | 19.3.0 | 0 | 2 | 0 | 0 |
| `zustand` | 5.1.0 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,461** | **65** | **166** |

<details>
<summary>Results by rule (102 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 6 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 0 | 4 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 8 | 0 | 0 |
| [`DRIZZLE-017`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/db.ts#L480-L488) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-023`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 8 | 0 | 0 |
| [`DRIZZLE-024`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 0 | 8 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 2 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 3 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 2 | 1 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 3 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 1 | 0 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 3 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 3 | 8 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 4 | 0 |
| [`NEST-SERIALIZE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/serializer/standard-schema-serializer.interceptor.ts) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 6 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 2 | 3 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 1 | 4 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 25 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 9 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 154 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 58 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 32 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 83 | 0 | 1 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 5 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 83 | 1 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 5 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 83 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 4 | 0 | 1 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 41 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 136 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 83 | 1 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 5 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 107 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 68 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 4 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 19 | 0 | 0 |
| [`TLUE-020`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6) | 0 | 1 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 4 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 37 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 37 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 4 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 88 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 15 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 3 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 2 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-001`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-002`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-003`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 3 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 3 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 11 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-011`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 5 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 15 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 41 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 16 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 3 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 3 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 11 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 11 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 54 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 20 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 16 | 0 | 0 |
| [`ZOD-039`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2079-L2088) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 90 | 3 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/drizzle`, `@nestjs/platform-express`, `@nestjs/schematics`, `@playwright/test`, `@react-aria/optimize-locales-plugin`, `@tanstack/router-plugin`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@vitest/coverage-v8`, `drizzle-kit`, `expo`, `expo-camera`, `expo-constants`, `expo-device`, `expo-location`, `expo-notifications`, `expo-secure-store`, `expo-status-bar`, `jsdom`, `lucide-react`, `msw`, `oxlint`, `oxlint-tsgolint`, `pretendard`, `prettier`, `react-aria-components`, `react-native`, `react-native-safe-area-context`, `react-native-webview`, `reflect-metadata`, `source-map-support`, `turbo`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Academy-Diary/AcademyDiary_NEW.git
cd AcademyDiary_NEW
git checkout bac964b33061a2646199bd5781c07aa23a405616
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
