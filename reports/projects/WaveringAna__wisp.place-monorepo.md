# WaveringAna/wisp.place-monorepo

The scan reported no problems. 56 of the 339 checks stayed open.

| | |
|---|---|
| Project | [WaveringAna/wisp.place-monorepo](https://github.com/WaveringAna/wisp.place-monorepo) |
| Commit | [`4e57652`](https://github.com/WaveringAna/wisp.place-monorepo/tree/4e57652b16a3532a0696a040170bdb15111e75b5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 677 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 339 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 264 | The code follows the rule |
| Open | 56 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 19 | The rule does not concern this place or the installed version |
| **Total** | **339** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [WaveringAna__wisp.place-monorepo.csv](WaveringAna__wisp.place-monorepo.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 55 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **56** | |

<details>
<summary>All 56 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ELYSIA-003` | [apps/main-app/src/lib/read-your-writes.pg.test.ts:214](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/src/lib/read-your-writes.pg.test.ts#L214) | Unresolved argument of elysia/utils#signCookie |
| 2 | `ELYSIA-003` | [apps/main-app/src/routes/domain-ownership.test.ts:48](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/src/routes/domain-ownership.test.ts#L48) | Unresolved argument of elysia/utils#signCookie |
| 3 | `ELYSIA-003` | [apps/main-app/src/routes/error-responses.test.ts:113](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/src/routes/error-responses.test.ts#L113) | Unresolved argument of elysia/utils#signCookie |
| 4 | `ELYSIA-003` | [apps/main-app/src/routes/previews.test.ts:12](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/src/routes/previews.test.ts#L12) | Unresolved argument of elysia/utils#signCookie |
| 5 | `ELYSIA-003` | [apps/main-app/src/routes/site-address.test.ts:11](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/src/routes/site-address.test.ts#L11) | Unresolved argument of elysia/utils#signCookie |
| 6 | `ELYSIA-003` | [apps/main-app/src/routes/user.test.ts:15](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/src/routes/user.test.ts#L15) | Unresolved argument of elysia/utils#signCookie |
| 7 | `ELYSIA-004` | [apps/main-app/src/index.ts:199](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/src/index.ts#L199) | Cannot verify elysia#Elysia cookie.secrets |
| 8 | `ELYSIA-004` | [apps/main-app/src/routes/auth.ts:38](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/src/routes/auth.ts#L38) | Cannot verify elysia#Elysia cookie.secrets |
| 9 | `ELYSIA-004` | [apps/main-app/src/routes/domain.ts:138](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/src/routes/domain.ts#L138) | Cannot verify elysia#Elysia cookie.secrets |
| 10 | `ELYSIA-004` | [apps/main-app/src/routes/previews.ts:210](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/src/routes/previews.ts#L210) | Cannot verify elysia#Elysia cookie.secrets |
| 11 | `ELYSIA-004` | [apps/main-app/src/routes/private-redeem.ts:102](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/src/routes/private-redeem.ts#L102) | Cannot verify elysia#Elysia cookie.secrets |
| 12 | `ELYSIA-004` | [apps/main-app/src/routes/private-site-api.ts:49](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/src/routes/private-site-api.ts#L49) | Cannot verify elysia#Elysia cookie.secrets |
| 13 | `ELYSIA-004` | [apps/main-app/src/routes/secret.ts:28](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/src/routes/secret.ts#L28) | Cannot verify elysia#Elysia cookie.secrets |
| 14 | `ELYSIA-004` | [apps/main-app/src/routes/site.ts:17](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/src/routes/site.ts#L17) | Cannot verify elysia#Elysia cookie.secrets |
| 15 | `ELYSIA-004` | [apps/main-app/src/routes/user.ts:49](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/src/routes/user.ts#L49) | Cannot verify elysia#Elysia cookie.secrets |
| 16 | `ELYSIA-004` | [apps/main-app/src/routes/webhook.ts:61](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/src/routes/webhook.ts#L61) | Cannot verify elysia#Elysia cookie.secrets |
| 17 | `ELYSIA-004` | [apps/main-app/src/routes/wisp.ts:177](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/src/routes/wisp.ts#L177) | Cannot verify elysia#Elysia cookie.secrets |
| 18 | `REACT-013` | [apps/dashboard/src/store.ts:32](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/dashboard/src/store.ts#L32) | Unresolved argument of react#useSyncExternalStore |
| 19 | `REACT-013` | [apps/main-app/public/editor/store.ts:25](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/store.ts#L25) | Unresolved argument of react#useSyncExternalStore |
| 20 | `REACT-014` | [apps/dashboard/src/store.ts:32](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/dashboard/src/store.ts#L32) | Unresolved argument of react#useSyncExternalStore |
| 21 | `REACT-014` | [apps/main-app/public/editor/store.ts:25](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/store.ts#L25) | Unresolved argument of react#useSyncExternalStore |
| 22 | `REACT-022` | [apps/main-app/public/editor/upload-progress.ts:120](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/upload-progress.ts#L120) | Unresolved argument of react#useEffectEvent |
| 23 | `REACT-DOM-001` | [apps/labeler/src/ui/app.tsx:684](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/labeler/src/ui/app.tsx#L684) | A condition decides whether react-dom/client#createRoot runs |
| 24 | `TQ-QUERY-001` | [apps/main-app/public/editor/queries.ts:109](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/queries.ts#L109) | Unresolved argument of @tanstack/react-query#useQuery |
| 25 | `TQ-QUERY-002` | [apps/dashboard/src/app.tsx:104](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/dashboard/src/app.tsx#L104) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 26 | `TQ-QUERY-006` | [apps/dashboard/src/data/account.ts:36](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/dashboard/src/data/account.ts#L36) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 27 | `TQ-QUERY-006` | [apps/dashboard/src/data/shares.ts:13](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/dashboard/src/data/shares.ts#L13) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 28 | `TQ-QUERY-006` | [apps/dashboard/src/data/site-config.ts:26](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/dashboard/src/data/site-config.ts#L26) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 29 | `TQ-QUERY-006` | [apps/dashboard/src/views/domains.tsx:529](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/dashboard/src/views/domains.tsx#L529) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 30 | `TQ-QUERY-006` | [apps/dashboard/src/views/marque-setup.tsx:25](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/dashboard/src/views/marque-setup.tsx#L25) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 31 | `TQ-QUERY-006` | [apps/main-app/public/editor/queries.ts:33](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/queries.ts#L33) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 32 | `TQ-QUERY-006` | [apps/main-app/public/editor/queries.ts:96](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/queries.ts#L96) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 33 | `TQ-QUERY-006` | [apps/main-app/public/editor/queries.ts:109](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/queries.ts#L109) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 34 | `TQ-QUERY-006` | [apps/main-app/public/editor/queries.ts:112](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/queries.ts#L112) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 35 | `TQ-QUERY-006` | [apps/main-app/public/editor/queries.ts:121](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/queries.ts#L121) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 36 | `TQ-QUERY-006` | [apps/main-app/public/editor/queries.ts:124](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/queries.ts#L124) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 37 | `TQ-QUERY-006` | [apps/main-app/public/editor/queries.ts:132](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/queries.ts#L132) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 38 | `TQ-QUERY-006` | [apps/main-app/public/editor/queries.ts:134](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/queries.ts#L134) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 39 | `TQ-QUERY-006` | [apps/main-app/public/editor/queries.ts:137](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/queries.ts#L137) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 40 | `TQ-QUERY-006` | [apps/main-app/public/editor/queries.ts:140](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/queries.ts#L140) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 41 | `TQ-QUERY-006` | [apps/main-app/public/editor/views/domains.tsx:350](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/views/domains.tsx#L350) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 42 | `TQ-QUERY-006` | [apps/main-app/public/editor/views/domains.tsx:482](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/views/domains.tsx#L482) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 43 | `TQ-QUERY-007` | [apps/dashboard/src/data/account.ts:42](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/dashboard/src/data/account.ts#L42) | Cannot verify @tanstack/react-query#useQueries queries |
| 44 | `TQ-QUERY-007` | [apps/dashboard/src/data/across.ts:32](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/dashboard/src/data/across.ts#L32) | Cannot verify @tanstack/react-query#useQueries queries |
| 45 | `TQ-QUERY-007` | [apps/dashboard/src/data/sites.ts:130](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/dashboard/src/data/sites.ts#L130) | Cannot verify @tanstack/react-query#useQueries queries |
| 46 | `TQ-QUERY-010` | [apps/dashboard/src/views/deliveries.tsx:53](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/dashboard/src/views/deliveries.tsx#L53) | Unresolved argument of @tanstack/react-query#useIsFetching |
| 47 | `TQ-QUERY-012` | [apps/dashboard/src/views/domains.tsx:529](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/dashboard/src/views/domains.tsx#L529) | Cannot verify @tanstack/react-query#useQuery enabled |
| 48 | `TQ-QUERY-012` | [apps/dashboard/src/views/marque-setup.tsx:25](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/dashboard/src/views/marque-setup.tsx#L25) | Cannot verify @tanstack/react-query#useQuery enabled |
| 49 | `TQ-QUERY-012` | [apps/main-app/public/editor/queries.ts:109](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/queries.ts#L109) | Cannot verify @tanstack/react-query#useQuery enabled |
| 50 | `TQ-QUERY-012` | [apps/main-app/public/editor/views/domains.tsx:350](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/views/domains.tsx#L350) | Cannot verify @tanstack/react-query#useQuery enabled |
| 51 | `TQ-QUERY-012` | [apps/main-app/public/editor/views/domains.tsx:482](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/views/domains.tsx#L482) | Cannot verify @tanstack/react-query#useQuery enabled |
| 52 | `TQ-QUERY-014` | [apps/main-app/public/editor/queries.ts:109](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/queries.ts#L109) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 53 | `TQ-QUERY-015` | [apps/main-app/public/editor/queries.ts:109](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/queries.ts#L109) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 54 | `TQ-QUERY-016` | [apps/main-app/public/editor/queries.ts:109](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/queries.ts#L109) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 55 | `TQ-QUERY-017` | [apps/main-app/public/editor/queries.ts:109](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/queries.ts#L109) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 56 | `TQ-QUERY-019` | [apps/main-app/public/editor/queries.ts:109](https://github.com/WaveringAna/wisp.place-monorepo/blob/4e57652b16a3532a0696a040170bdb15111e75b5/apps/main-app/public/editor/queries.ts#L109) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.101.2 | 0 | 118 | 33 | 0 |
| `react` | 19.2.7 | 0 | 104 | 5 | 0 |
| `playwright` | 1.61.1 | 0 | 34 | 0 | 0 |
| `elysia` | 1.4.29 | 0 | 1 | 17 | 7 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 12 |
| `astro` | 7.0.9, 7.2.0 | 0 | 4 | 0 | 0 |
| `react-dom` | 19.2.7 | 0 | 3 | 1 | 0 |
| `hono` | 4.12.30 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **264** | **56** | **19** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 2 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ELYSIA-003`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L704-L710) | 0 | 0 | 6 | 0 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 1 | 11 | 7 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 2 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 2 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 2 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 2 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 5 | 0 | 0 |
| [`PLAYWRIGHT-006`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L181-L182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 5 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 5 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 18 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 3 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 2 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 36 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 52 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 2 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 3 | 1 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 17 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 17 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-010`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L23-L26) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 11 | 5 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 16 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 17 | 1 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 16 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 16 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 16 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.12.30 (rules cover 5.x), `ioredis` 5.11.1 (rules cover 6.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@aws-sdk/client-s3`, `hono`, so their rules did not run.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 68 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/starlight`, `@atcute/atproto`, `@atcute/client`, `@atcute/crypto`, `@atcute/identity`, `@atcute/identity-resolver`, `@atcute/lex-cli`, `@atcute/lexicons`, `@atcute/oauth-browser-client`, `@atcute/xrpc-server`, `@atproto-labs/did-resolver`, `@atproto-labs/handle-resolver`, `@atproto/api`, `@atproto/common-web`, `@atproto/crypto`, `@atproto/did`, `@atproto/identity`, `@atproto/jwk-jose`, `@atproto/lex-cbor`, `@atproto/lex-cli`, `@atproto/lex-data`, `@atproto/lexicon`, `@atproto/oauth-client-node`, `@atproto/repo`, `@atproto/sync`, `@atproto/syntax`, `@atproto/xrpc-server`, `@aws-sdk/lib-storage`, `@biomejs/biome`, `@elysiajs/cors`, `@elysiajs/openapi`, `@elysiajs/static`, `@hono/node-server`, `@opentelemetry/api`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/exporter-metrics-otlp-proto`, `@opentelemetry/otlp-exporter-base`, `@opentelemetry/resources`, `@opentelemetry/sdk-metrics`, `@opentelemetry/semantic-conventions`, `@oven/bun-darwin-aarch64`, `@oven/bun-linux-x64`, `@tailwindcss/cli`, `@types/bun`, `@types/mime-types`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript/native-preview`, `bun-types`, `dns-packet`, `esbuild`, `file-type`, `ignore`, `iron-session`, `lru-cache`, `mime-types`, `multiformats`, `node-html-parser`, `pele`, `postgres`, `react-doctor`, `sharp`, `tiny-lru`, `tsx`, `typescript`, `wispctl`, `zlib`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/WaveringAna/wisp.place-monorepo.git
cd wisp.place-monorepo
git checkout 4e57652b16a3532a0696a040170bdb15111e75b5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
