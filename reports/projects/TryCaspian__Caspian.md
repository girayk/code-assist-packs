# TryCaspian/Caspian

The scan reported no problems. 54 of the 1,495 checks stayed open.

| | |
|---|---|
| Project | [TryCaspian/Caspian](https://github.com/TryCaspian/Caspian), "AI-powered development environment" |
| Commit | [`a254c97`](https://github.com/TryCaspian/Caspian/tree/a254c973df4c450d4f9807f1b38ba03b89c526b6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 677 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,495 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,434 | The code follows the rule |
| Open | 54 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **1,495** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [TryCaspian__Caspian.csv](TryCaspian__Caspian.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 47 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **54** | |

<details>
<summary>All 54 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-015` | [src/renderer/components/NewNodeModal/components/ExistingWorktreesList/components/WorktreesSection.tsx:58](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/renderer/components/NewNodeModal/components/ExistingWorktreesList/components/WorktreesSection.tsx#L58) | Unresolved argument of date-fns#formatDistanceToNow |
| 2 | `DATEFNS-015` | [src/renderer/screens/main/components/NodeSidebar/components/NodeHoverCard.tsx:108](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/renderer/screens/main/components/NodeSidebar/components/NodeHoverCard.tsx#L108) | A condition decides whether date-fns#formatDistanceToNow runs |
| 3 | `DRIZZLE-006` | [src/lib/trpc/routers/nodes/procedures/create.ts:521](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/procedures/create.ts#L521) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 4 | `DRIZZLE-006` | [src/lib/trpc/routers/nodes/procedures/git-status.ts:100](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/procedures/git-status.ts#L100) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 5 | `DRIZZLE-006` | [src/lib/trpc/routers/nodes/procedures/git-status.ts:116](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/procedures/git-status.ts#L116) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 6 | `DRIZZLE-006` | [src/lib/trpc/routers/nodes/procedures/query.ts:70](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/procedures/query.ts#L70) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 7 | `DRIZZLE-006` | [src/lib/trpc/routers/nodes/procedures/query.ts:77](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/procedures/query.ts#L77) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 8 | `DRIZZLE-006` | [src/lib/trpc/routers/nodes/procedures/query.ts:84](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/procedures/query.ts#L84) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 9 | `DRIZZLE-006` | [src/lib/trpc/routers/nodes/utils/node-init.ts:105](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/utils/node-init.ts#L105) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 10 | `DRIZZLE-006` | [src/lib/trpc/routers/nodes/utils/node-init.ts:142](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/utils/node-init.ts#L142) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 11 | `DRIZZLE-006` | [src/lib/trpc/routers/nodes/utils/node-init.ts:156](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/utils/node-init.ts#L156) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 12 | `DRIZZLE-006` | [src/lib/trpc/routers/repositories/repositories.ts:67](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/repositories/repositories.ts#L67) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 13 | `DRIZZLE-006` | [src/lib/trpc/routers/repositories/repositories.ts:142](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/repositories/repositories.ts#L142) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 14 | `DRIZZLE-006` | [src/lib/trpc/routers/repositories/repositories.ts:408](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/repositories/repositories.ts#L408) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 15 | `DRIZZLE-006` | [src/lib/trpc/routers/repositories/repositories.ts:624](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/repositories/repositories.ts#L624) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 16 | `DRIZZLE-006` | [src/lib/trpc/routers/repositories/repositories.ts:803](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/repositories/repositories.ts#L803) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 17 | `DRIZZLE-006` | [src/lib/trpc/routers/repositories/repositories.ts:875](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/repositories/repositories.ts#L875) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 18 | `DRIZZLE-006` | [src/lib/trpc/routers/repositories/repositories.ts:984](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/repositories/repositories.ts#L984) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 19 | `DRIZZLE-018` | [src/lib/trpc/routers/settings/index.ts:25](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/settings/index.ts#L25) | A condition decides whether drizzle-orm/better-sqlite3#drizzle runs |
| 20 | `RHF-001` | [src/ui/components/ui/form.tsx:38](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/ui/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller render |
| 21 | `RHF-010` | [src/ui/components/ui/form.tsx:38](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/ui/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller name |
| 22 | `TQ-QUERY-002` | [src/renderer/providers/ElectronTRPCProvider/ElectronTRPCProvider.tsx:26](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/renderer/providers/ElectronTRPCProvider/ElectronTRPCProvider.tsx#L26) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 23 | `TQ-ROUTER-004` | [src/renderer/index.tsx:20](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/renderer/index.tsx#L20) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 24 | `TQ-ROUTER-005` | [src/renderer/index.tsx:60](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/renderer/index.tsx#L60) | Cannot verify @tanstack/react-router#RouterProvider router |
| 25 | `TQ-ROUTER-009` | [src/renderer/routes/\_authenticated/\_dashboard/node/$nodeId/page.tsx:41](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/renderer/routes/_authenticated/_dashboard/node/%24nodeId/page.tsx#L41) | A condition decides whether @tanstack/react-router#notFound runs |
| 26 | `TQ-ROUTER-009` | [src/renderer/routes/\_authenticated/\_dashboard/project/$projectId/page.tsx:38](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/renderer/routes/_authenticated/_dashboard/project/%24projectId/page.tsx#L38) | A condition decides whether @tanstack/react-router#notFound runs |
| 27 | `TRPC-008` | [src/lib/trpc/index.ts:10](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/index.ts#L10) | Cannot verify @trpc/server#initTRPC.create transformer |
| 28 | `TRPC-010` | [src/lib/trpc/routers/nodes/procedures/create.ts:290](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/procedures/create.ts#L290) | A condition decides whether @trpc/server#TRPCError runs |
| 29 | `TRPC-010` | [src/lib/trpc/routers/nodes/procedures/query.ts:44](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/procedures/query.ts#L44) | A condition decides whether @trpc/server#TRPCError runs |
| 30 | `TRPC-010` | [src/lib/trpc/routers/nodes/utils/usability.ts:67](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/utils/usability.ts#L67) | A condition decides whether @trpc/server#TRPCError runs |
| 31 | `TRPC-010` | [src/lib/trpc/routers/nodes/utils/usability.ts:73](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/utils/usability.ts#L73) | A condition decides whether @trpc/server#TRPCError runs |
| 32 | `TRPC-010` | [src/lib/trpc/routers/repositories/repositories.ts:240](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/repositories/repositories.ts#L240) | A condition decides whether @trpc/server#TRPCError runs |
| 33 | `TRPC-010` | [src/lib/trpc/routers/repositories/repositories.ts:900](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/repositories/repositories.ts#L900) | A condition decides whether @trpc/server#TRPCError runs |
| 34 | `TRPC-010` | [src/lib/trpc/routers/repositories/repositories.ts:953](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/repositories/repositories.ts#L953) | A condition decides whether @trpc/server#TRPCError runs |
| 35 | `TRPC-010` | [src/lib/trpc/routers/settings/index.ts:91](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/settings/index.ts#L91) | A condition decides whether @trpc/server#TRPCError runs |
| 36 | `TRPC-010` | [src/lib/trpc/routers/terminal/terminal.ts:151](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/terminal/terminal.ts#L151) | A condition decides whether @trpc/server#TRPCError runs |
| 37 | `TRPC-011` | [src/lib/trpc/routers/nodes/procedures/create.ts:290](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/procedures/create.ts#L290) | A condition decides whether @trpc/server#TRPCError runs |
| 38 | `TRPC-011` | [src/lib/trpc/routers/nodes/procedures/query.ts:44](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/procedures/query.ts#L44) | A condition decides whether @trpc/server#TRPCError runs |
| 39 | `TRPC-011` | [src/lib/trpc/routers/nodes/utils/usability.ts:67](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/utils/usability.ts#L67) | A condition decides whether @trpc/server#TRPCError runs |
| 40 | `TRPC-011` | [src/lib/trpc/routers/nodes/utils/usability.ts:73](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/utils/usability.ts#L73) | A condition decides whether @trpc/server#TRPCError runs |
| 41 | `TRPC-011` | [src/lib/trpc/routers/repositories/repositories.ts:240](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/repositories/repositories.ts#L240) | A condition decides whether @trpc/server#TRPCError runs |
| 42 | `TRPC-011` | [src/lib/trpc/routers/repositories/repositories.ts:900](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/repositories/repositories.ts#L900) | A condition decides whether @trpc/server#TRPCError runs |
| 43 | `TRPC-011` | [src/lib/trpc/routers/repositories/repositories.ts:953](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/repositories/repositories.ts#L953) | A condition decides whether @trpc/server#TRPCError runs |
| 44 | `TRPC-011` | [src/lib/trpc/routers/settings/index.ts:91](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/settings/index.ts#L91) | A condition decides whether @trpc/server#TRPCError runs |
| 45 | `TRPC-011` | [src/lib/trpc/routers/terminal/terminal.ts:151](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/terminal/terminal.ts#L151) | A condition decides whether @trpc/server#TRPCError runs |
| 46 | `TRPC-012` | [src/lib/trpc/routers/nodes/procedures/create.ts:290](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/procedures/create.ts#L290) | A condition decides whether @trpc/server#TRPCError runs |
| 47 | `TRPC-012` | [src/lib/trpc/routers/nodes/procedures/query.ts:44](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/procedures/query.ts#L44) | A condition decides whether @trpc/server#TRPCError runs |
| 48 | `TRPC-012` | [src/lib/trpc/routers/nodes/utils/usability.ts:67](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/utils/usability.ts#L67) | A condition decides whether @trpc/server#TRPCError runs |
| 49 | `TRPC-012` | [src/lib/trpc/routers/nodes/utils/usability.ts:73](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/nodes/utils/usability.ts#L73) | A condition decides whether @trpc/server#TRPCError runs |
| 50 | `TRPC-012` | [src/lib/trpc/routers/repositories/repositories.ts:240](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/repositories/repositories.ts#L240) | A condition decides whether @trpc/server#TRPCError runs |
| 51 | `TRPC-012` | [src/lib/trpc/routers/repositories/repositories.ts:900](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/repositories/repositories.ts#L900) | A condition decides whether @trpc/server#TRPCError runs |
| 52 | `TRPC-012` | [src/lib/trpc/routers/repositories/repositories.ts:953](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/repositories/repositories.ts#L953) | A condition decides whether @trpc/server#TRPCError runs |
| 53 | `TRPC-012` | [src/lib/trpc/routers/settings/index.ts:91](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/settings/index.ts#L91) | A condition decides whether @trpc/server#TRPCError runs |
| 54 | `TRPC-012` | [src/lib/trpc/routers/terminal/terminal.ts:151](https://github.com/TryCaspian/Caspian/blob/a254c973df4c450d4f9807f1b38ba03b89c526b6/src/lib/trpc/routers/terminal/terminal.ts#L151) | A condition decides whether @trpc/server#TRPCError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.3.6 | 0 | 544 | 0 | 0 |
| `react` | 19.2.4 | 0 | 465 | 0 | 0 |
| `drizzle-orm` | 0.45.1 | 0 | 342 | 17 | 0 |
| `@trpc/server` | 11.9.0 | 0 | 23 | 28 | 0 |
| `zustand` | 5.0.11 | 0 | 34 | 0 | 0 |
| `@tanstack/react-router` | 1.158.0 | 0 | 16 | 4 | 0 |
| `express` | 5.2.1 | 0 | 7 | 0 | 1 |
| `@vitejs/plugin-react` | 5.1.3 | 0 | 0 | 0 | 6 |
| `@tanstack/react-query` | 5.90.20 | 0 | 2 | 1 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 2 | 0 |
| `react-hook-form` | 7.71.1 | 0 | 0 | 2 | 0 |
| `react-dom` | 19.2.4 | 0 | 1 | 0 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 0 |
| `better-auth` | 1.4.18 | 0 | 0 | 0 | 0 |
| `jose` | 6.1.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,434** | **54** | **7** |

<details>
<summary>Results by rule (52 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 2 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 8 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 19 | 16 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 278 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 22 | 1 | 0 |
| [`DRIZZLE-022`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/query-builders/insert.ts#L348-L366) | 0 | 12 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 3 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 2 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 2 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 7 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 86 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 63 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 307 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 12 | 0 | 0 |
| [`TRPC-004`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L35-L55) | 0 | 1 | 0 | 0 |
| [`TRPC-006`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-008`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 7 | 9 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 7 | 9 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 7 | 9 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 10 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 143 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 24 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 19 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 346 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 17 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 17 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `@vitejs/plugin-react` 5.1.3 (rules cover 6.x), `vite` 7.3.1 (rules cover 8.x).
- **No matching code.** The rules for `better-auth`, `jose`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 170 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@better-auth/stripe`, `@biomejs/biome`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@electric-sql/client`, `@headless-tree/core`, `@headless-tree/react`, `@hookform/resolvers`, `@monaco-editor/react`, `@playwright/test`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@sentry/electron`, `@sentry/vite-plugin`, `@t3-oss/env-core`, `@tailwindcss/postcss`, `@tailwindcss/vite`, `@tanstack/db`, `@tanstack/electric-db-collection`, `@tanstack/react-db`, `@tanstack/react-virtual`, `@tanstack/router-cli`, `@tanstack/router-plugin`, `@tiptap/core`, `@tiptap/extension-blockquote`, `@tiptap/extension-bold`, `@tiptap/extension-bubble-menu`, `@tiptap/extension-bullet-list`, `@tiptap/extension-code`, `@tiptap/extension-code-block`, `@tiptap/extension-code-block-lowlight`, `@tiptap/extension-document`, `@tiptap/extension-hard-break`, `@tiptap/extension-heading`, `@tiptap/extension-history`, `@tiptap/extension-horizontal-rule`, `@tiptap/extension-image`, `@tiptap/extension-italic`, `@tiptap/extension-link`, `@tiptap/extension-list-item`, `@tiptap/extension-ordered-list`, `@tiptap/extension-paragraph`, `@tiptap/extension-placeholder`, `@tiptap/extension-strike`, `@tiptap/extension-task-item`, `@tiptap/extension-task-list`, `@tiptap/extension-text`, `@tiptap/extension-underline`, `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/suggestion`, `@trpc/client`, `@trpc/react-query`, `@types/better-sqlite3`, `@types/culori`, `@types/express`, `@types/http-proxy`, `@types/lodash`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-syntax-highlighter`, `@types/semver`, `@types/shell-quote`, `@types/uuid`, `@vercel/blob`, `@xterm/addon-clipboard`, `@xterm/addon-fit`, `@xterm/addon-image`, `@xterm/addon-ligatures`, `@xterm/addon-search`, `@xterm/addon-serialize`, `@xterm/addon-unicode11`, `@xterm/addon-webgl`, `@xterm/headless`, `@xterm/xterm`, `better-sqlite3`, `bindings`, `bun-types`, `class-variance-authority`, `clsx`, `cmdk`, `code-inspector-plugin`, `cross-env`, `culori`, `default-shell`, `dnd-core`, `dotenv`, `drizzle-kit`, `electron`, `electron-builder`, `electron-extension-installer`, `electron-updater`, `electron-vite`, `execa`, `fast-glob`, `file-uri-to-path`, `framer-motion`, `friendly-words`, `fuse.js`, `highlight.js`, `http-proxy`, `idb`, `idb-keyval`, `line-column-path`, `lodash`, `lowdb`, `lowlight`, `lucide-react`, `monaco-editor`, `nanoid`, `next-themes`, `node-addon-api`, `node-pty`, `os-locale`, `pidtree`, `posthog-js`, `posthog-node`, `react-dnd`, `react-dnd-html5-backend`, `react-icons`, `react-markdown`, `react-mosaic-component`, `react-resizable-panels`, `react-syntax-highlighter`, `rehype-raw`, `rehype-sanitize`, `remark-gfm`, `rimraf`, `rollup-plugin-inject-process-env`, `semver`, `shell-quote`, `simple-git`, `sonner`, `strip-ansi`, `stripe-gradient`, `superjson`, `tailwind-merge`, `tippy.js`, `tiptap-markdown`, `tree-kill`, `trpc-electron`, `tsx`, `tw-animate-css`, `typescript`, `use-resize-observer`, `uuid`, `vaul`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/TryCaspian/Caspian.git
cd Caspian
git checkout a254c973df4c450d4f9807f1b38ba03b89c526b6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
