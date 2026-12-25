# AInohogosya/Clio-Skills-Bot

The scan reported no problems. 27 of the 322 checks stayed open.

| | |
|---|---|
| Project | [AInohogosya/Clio-Skills-Bot](https://github.com/AInohogosya/Clio-Skills-Bot) |
| Commit | [`83b3e49`](https://github.com/AInohogosya/Clio-Skills-Bot/tree/83b3e491a285bfe9c00465245306ec8140af9bd4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 112 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 322 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 266 | The code follows the rule |
| Open | 27 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 29 | The rule does not concern this place or the installed version |
| **Total** | **322** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AInohogosya__Clio-Skills-Bot.csv](AInohogosya__Clio-Skills-Bot.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 22 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **27** | |

<details>
<summary>All 27 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [client/src/pages/ComponentShowcase.tsx:485](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/client/src/pages/ComponentShowcase.tsx#L485) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [client/src/pages/ComponentShowcase.tsx:508](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/client/src/pages/ComponentShowcase.tsx#L508) | A condition decides whether date-fns#format runs |
| 3 | `DATEFNS-008` | [client/src/pages/ComponentShowcase.tsx:530](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/client/src/pages/ComponentShowcase.tsx#L530) | A condition decides whether date-fns#format runs |
| 4 | `DRIZZLE-011` | [server/db.ts:12](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/db.ts#L12) | A condition decides whether drizzle-orm/mysql2#drizzle runs |
| 5 | `RHF-001` | [client/src/components/ui/form.tsx:40](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/client/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 6 | `RHF-010` | [client/src/components/ui/form.tsx:40](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/client/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 7 | `TRPC-009` | [server/\_core/trpc.ts:6](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/trpc.ts#L6) | Cannot verify @trpc/server#initTRPC.context transformer |
| 8 | `TRPC-010` | [server/\_core/heartbeat.ts:47](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/heartbeat.ts#L47) | A condition decides whether @trpc/server#TRPCError runs |
| 9 | `TRPC-010` | [server/\_core/heartbeat.ts:53](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/heartbeat.ts#L53) | A condition decides whether @trpc/server#TRPCError runs |
| 10 | `TRPC-010` | [server/\_core/heartbeat.ts:115](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/heartbeat.ts#L115) | Cannot verify @trpc/server#TRPCError code |
| 11 | `TRPC-010` | [server/\_core/notification.ts:44](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/notification.ts#L44) | A condition decides whether @trpc/server#TRPCError runs |
| 12 | `TRPC-010` | [server/\_core/notification.ts:51](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/notification.ts#L51) | A condition decides whether @trpc/server#TRPCError runs |
| 13 | `TRPC-010` | [server/\_core/notification.ts:72](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/notification.ts#L72) | A condition decides whether @trpc/server#TRPCError runs |
| 14 | `TRPC-010` | [server/\_core/notification.ts:79](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/notification.ts#L79) | A condition decides whether @trpc/server#TRPCError runs |
| 15 | `TRPC-011` | [server/\_core/heartbeat.ts:47](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/heartbeat.ts#L47) | A condition decides whether @trpc/server#TRPCError runs |
| 16 | `TRPC-011` | [server/\_core/heartbeat.ts:53](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/heartbeat.ts#L53) | A condition decides whether @trpc/server#TRPCError runs |
| 17 | `TRPC-011` | [server/\_core/heartbeat.ts:115](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/heartbeat.ts#L115) | Cannot verify @trpc/server#TRPCError code |
| 18 | `TRPC-011` | [server/\_core/notification.ts:44](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/notification.ts#L44) | A condition decides whether @trpc/server#TRPCError runs |
| 19 | `TRPC-011` | [server/\_core/notification.ts:51](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/notification.ts#L51) | A condition decides whether @trpc/server#TRPCError runs |
| 20 | `TRPC-011` | [server/\_core/notification.ts:72](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/notification.ts#L72) | A condition decides whether @trpc/server#TRPCError runs |
| 21 | `TRPC-011` | [server/\_core/notification.ts:79](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/notification.ts#L79) | A condition decides whether @trpc/server#TRPCError runs |
| 22 | `TRPC-012` | [server/\_core/heartbeat.ts:47](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/heartbeat.ts#L47) | A condition decides whether @trpc/server#TRPCError runs |
| 23 | `TRPC-012` | [server/\_core/heartbeat.ts:53](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/heartbeat.ts#L53) | A condition decides whether @trpc/server#TRPCError runs |
| 24 | `TRPC-012` | [server/\_core/notification.ts:44](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/notification.ts#L44) | A condition decides whether @trpc/server#TRPCError runs |
| 25 | `TRPC-012` | [server/\_core/notification.ts:51](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/notification.ts#L51) | A condition decides whether @trpc/server#TRPCError runs |
| 26 | `TRPC-012` | [server/\_core/notification.ts:72](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/notification.ts#L72) | A condition decides whether @trpc/server#TRPCError runs |
| 27 | `TRPC-012` | [server/\_core/notification.ts:79](https://github.com/AInohogosya/Clio-Skills-Bot/blob/83b3e491a285bfe9c00465245306ec8140af9bd4/server/_core/notification.ts#L79) | A condition decides whether @trpc/server#TRPCError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/user-event` | 14.6.13 | 0 | 89 | 0 | 0 |
| `react` | 19.2.1 | 0 | 79 | 0 | 0 |
| `@trpc/server` | 11.29.5 | 0 | 27 | 21 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 23 | 0 | 3 |
| `zod` | 4.6.7 | 0 | 23 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 16 | 1 | 0 |
| `express` | 4.22.3 | 0 | 0 | 0 | 10 |
| `vitest` | 2.1.9 | 0 | 0 | 0 | 9 |
| `@vitejs/plugin-react` | 5.0.4 | 0 | 0 | 0 | 6 |
| `@tanstack/react-query` | 5.90.2 | 0 | 3 | 0 | 0 |
| `axios` | 1.21.1 | 0 | 2 | 0 | 1 |
| `date-fns` | 4.1.0 | 0 | 0 | 3 | 0 |
| `jose` | 6.2.18 | 0 | 3 | 0 | 0 |
| `react-hook-form` | 7.64.0 | 0 | 0 | 2 | 0 |
| `react-dom` | 19.2.1 | 0 | 1 | 0 | 0 |
| `mysql2` | 3.24.6 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.14 | 0 | 0 | 0 | 0 |
| `vite` | 7.1.9 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **266** | **27** | **29** |

<details>
<summary>Results by rule (60 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 3 | 0 |
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 8 | 0 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-023`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-024`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 4 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 4 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 1 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 10 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 15 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 14 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 40 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 3 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 3 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 3 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 8 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 6 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 3 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 21 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 15 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 6 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 6 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 10 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 10 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 6 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 15 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 8 | 7 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 8 | 7 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 9 | 6 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 7 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 9 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 12 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.0.4 (rules cover 6.x), `express` 4.22.3 (rules cover 5.x), `vite` 7.1.9 (rules cover 8.x), `vitest` 2.1.9 (rules cover 5.x).
- **No matching code.** The rules for `mysql2`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 69 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@builder.io/vite-plugin-jsx-loc`, `@hookform/resolvers`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@trpc/client`, `@trpc/react-query`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `add`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `cookie`, `cross-env`, `dotenv`, `drizzle-kit`, `embla-carousel-react`, `esbuild`, `framer-motion`, `input-otp`, `lucide-react`, `nanoid`, `nerdamer`, `next-themes`, `pnpm`, `postcss`, `prettier`, `react-day-picker`, `react-resizable-panels`, `recharts`, `sonner`, `streamdown`, `superjson`, `tailwind-merge`, `tailwindcss-animate`, `tsx`, `tw-animate-css`, `typescript`, `vaul`, `wouter`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AInohogosya/Clio-Skills-Bot.git
cd Clio-Skills-Bot
git checkout 83b3e491a285bfe9c00465245306ec8140af9bd4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
