# context-labs/HALO

The scan reported no problems. 46 of the 762 checks stayed open.

| | |
|---|---|
| Project | [context-labs/HALO](https://github.com/context-labs/HALO) |
| Commit | [`fab5549`](https://github.com/context-labs/HALO/tree/fab5549807c2ced3ea20b6da082530714c0f46dc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 238 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 762 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 711 | The code follows the rule |
| Open | 46 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **762** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [context-labs__HALO.csv](context-labs__HALO.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 44 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **46** | |

<details>
<summary>All 46 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [app/src/mainview/lib/ui/components/ui/DateTimePicker.tsx:855](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/mainview/lib/ui/components/ui/DateTimePicker.tsx#L855) | A condition decides whether date-fns#format runs |
| 2 | `TQ-QUERY-002` | [app/src/routes/\_\_root.tsx:119](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/routes/__root.tsx#L119) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 3 | `TQ-ROUTER-004` | [app/src/router.tsx:10](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/router.tsx#L10) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 4 | `TQ-ROUTER-008` | [app/src/routes/analysis.tsx:13](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/routes/analysis.tsx#L13) | A condition decides whether @tanstack/react-router#redirect runs |
| 5 | `TRPC-003` | [app/src/server/router.ts:237](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L237) | Unresolved argument of @trpc/server#initTRPC.context |
| 6 | `TRPC-003` | [app/src/server/router.ts:238](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L238) | Unresolved argument of @trpc/server#initTRPC.context |
| 7 | `TRPC-003` | [app/src/server/router.ts:250](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L250) | Unresolved argument of @trpc/server#initTRPC.context |
| 8 | `TRPC-003` | [app/src/server/router.ts:256](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L256) | Unresolved argument of @trpc/server#initTRPC.context |
| 9 | `TRPC-003` | [app/src/server/router.ts:312](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L312) | Unresolved argument of @trpc/server#initTRPC.context |
| 10 | `TRPC-003` | [app/src/server/router.ts:313](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L313) | Unresolved argument of @trpc/server#initTRPC.context |
| 11 | `TRPC-003` | [app/src/server/router.ts:320](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L320) | Unresolved argument of @trpc/server#initTRPC.context |
| 12 | `TRPC-003` | [app/src/server/router.ts:357](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L357) | Unresolved argument of @trpc/server#initTRPC.context |
| 13 | `TRPC-003` | [app/src/server/router.ts:505](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L505) | Unresolved argument of @trpc/server#initTRPC.context |
| 14 | `TRPC-003` | [app/src/server/router.ts:506](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L506) | Unresolved argument of @trpc/server#initTRPC.context |
| 15 | `TRPC-003` | [app/src/server/router.ts:589](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L589) | Unresolved argument of @trpc/server#initTRPC.context |
| 16 | `TRPC-003` | [app/src/server/router.ts:676](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L676) | Unresolved argument of @trpc/server#initTRPC.context |
| 17 | `TRPC-003` | [app/src/server/router.ts:677](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L677) | Unresolved argument of @trpc/server#initTRPC.context |
| 18 | `TRPC-003` | [app/src/server/router.ts:753](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L753) | Unresolved argument of @trpc/server#initTRPC.context |
| 19 | `TRPC-003` | [app/src/server/router.ts:849](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L849) | Unresolved argument of @trpc/server#initTRPC.context |
| 20 | `TRPC-003` | [app/src/server/router.ts:857](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L857) | Unresolved argument of @trpc/server#initTRPC.context |
| 21 | `TRPC-003` | [app/src/server/router.ts:858](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L858) | Unresolved argument of @trpc/server#initTRPC.context |
| 22 | `TRPC-003` | [app/src/server/router.ts:988](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L988) | Unresolved argument of @trpc/server#initTRPC.context |
| 23 | `TRPC-003` | [app/src/server/router.ts:1069](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L1069) | Unresolved argument of @trpc/server#initTRPC.context |
| 24 | `TRPC-003` | [app/src/server/router.ts:1165](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L1165) | Unresolved argument of @trpc/server#initTRPC.context |
| 25 | `TRPC-014` | [app/src/server/router.ts:237](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L237) | Unresolved argument of @trpc/server#initTRPC.context |
| 26 | `TRPC-014` | [app/src/server/router.ts:238](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L238) | Unresolved argument of @trpc/server#initTRPC.context |
| 27 | `TRPC-014` | [app/src/server/router.ts:250](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L250) | Unresolved argument of @trpc/server#initTRPC.context |
| 28 | `TRPC-014` | [app/src/server/router.ts:256](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L256) | Unresolved argument of @trpc/server#initTRPC.context |
| 29 | `TRPC-014` | [app/src/server/router.ts:312](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L312) | Unresolved argument of @trpc/server#initTRPC.context |
| 30 | `TRPC-014` | [app/src/server/router.ts:313](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L313) | Unresolved argument of @trpc/server#initTRPC.context |
| 31 | `TRPC-014` | [app/src/server/router.ts:320](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L320) | Unresolved argument of @trpc/server#initTRPC.context |
| 32 | `TRPC-014` | [app/src/server/router.ts:357](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L357) | Unresolved argument of @trpc/server#initTRPC.context |
| 33 | `TRPC-014` | [app/src/server/router.ts:505](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L505) | Unresolved argument of @trpc/server#initTRPC.context |
| 34 | `TRPC-014` | [app/src/server/router.ts:506](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L506) | Unresolved argument of @trpc/server#initTRPC.context |
| 35 | `TRPC-014` | [app/src/server/router.ts:589](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L589) | Unresolved argument of @trpc/server#initTRPC.context |
| 36 | `TRPC-014` | [app/src/server/router.ts:676](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L676) | Unresolved argument of @trpc/server#initTRPC.context |
| 37 | `TRPC-014` | [app/src/server/router.ts:677](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L677) | Unresolved argument of @trpc/server#initTRPC.context |
| 38 | `TRPC-014` | [app/src/server/router.ts:753](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L753) | Unresolved argument of @trpc/server#initTRPC.context |
| 39 | `TRPC-014` | [app/src/server/router.ts:849](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L849) | Unresolved argument of @trpc/server#initTRPC.context |
| 40 | `TRPC-014` | [app/src/server/router.ts:857](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L857) | Unresolved argument of @trpc/server#initTRPC.context |
| 41 | `TRPC-014` | [app/src/server/router.ts:858](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L858) | Unresolved argument of @trpc/server#initTRPC.context |
| 42 | `TRPC-014` | [app/src/server/router.ts:988](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L988) | Unresolved argument of @trpc/server#initTRPC.context |
| 43 | `TRPC-014` | [app/src/server/router.ts:1069](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L1069) | Unresolved argument of @trpc/server#initTRPC.context |
| 44 | `TRPC-014` | [app/src/server/router.ts:1165](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L1165) | Unresolved argument of @trpc/server#initTRPC.context |
| 45 | `TRPC-016` | [app/src/server/router.ts:1278](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L1278) | Unresolved argument of @trpc/server#tracked |
| 46 | `TRPC-016` | [app/src/server/router.ts:1291](https://github.com/context-labs/HALO/blob/fab5549807c2ced3ea20b6da082530714c0f46dc/app/src/server/router.ts#L1291) | Unresolved argument of @trpc/server#tracked |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.6 | 0 | 383 | 0 | 0 |
| `zod` | 4.4.3 | 0 | 171 | 0 | 0 |
| `@trpc/server` | 11.17.0 | 0 | 122 | 42 | 1 |
| `drizzle-orm` | 0.45.2 | 0 | 16 | 0 | 0 |
| `@tanstack/react-router` | 1.170.7 | 0 | 12 | 2 | 0 |
| `@vitejs/plugin-react` | 6.0.2 | 0 | 4 | 0 | 2 |
| `@tanstack/react-query` | 5.100.11 | 0 | 2 | 1 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 2 |
| `date-fns` | 4.1.0 | 0 | 1 | 1 | 0 |
| `hono` | 4.12.21 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.6 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.0 | 0 | 0 | 0 | 0 |
| `vite` | 8.0.14 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **711** | **46** | **5** |

<details>
<summary>Results by rule (40 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 1 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 16 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 98 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 58 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 55 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 165 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 1 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 8 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 1 |
| [`TRPC-003`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 0 | 20 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 0 | 1 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 40 | 0 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 40 | 0 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 40 | 0 | 0 |
| [`TRPC-014`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/router.ts#L331-L342) | 0 | 0 | 20 | 0 |
| [`TRPC-016`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/stream/tracked.ts#L46-L66) | 0 | 0 | 2 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 55 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 11 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 13 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 91 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `hono` 4.12.21 (rules cover 5.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 48 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hono/trpc-server`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-radio-group`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-tooltip`, `@tailwindcss/vite`, `@tanstack/react-start`, `@trpc/client`, `@trpc/react-query`, `@types/bun`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-syntax-highlighter`, `@types/three`, `@types/ws`, `@uiw/react-json-view`, `better-sqlite3`, `bunqueue`, `class-variance-authority`, `clsx`, `drizzle-kit`, `electrobun`, `lucide-react`, `mermaid`, `react-day-picker`, `react-markdown`, `react-syntax-highlighter`, `recharts`, `remark-gfm`, `tailwind-merge`, `tw-animate-css`, `typescript`, `usehooks-ts`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/context-labs/HALO.git
cd HALO
git checkout fab5549807c2ced3ea20b6da082530714c0f46dc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
