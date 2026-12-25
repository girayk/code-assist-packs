# HuesTarun/geo-guesser

The scan reported no problems. 47 of the 417 checks stayed open.

| | |
|---|---|
| Project | [HuesTarun/geo-guesser](https://github.com/HuesTarun/geo-guesser) |
| Commit | [`9090ced`](https://github.com/HuesTarun/geo-guesser/tree/9090ced4e5796020190fc5030a1d7e35a4f53ab2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 125 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 417 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 364 | The code follows the rule |
| Open | 47 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **417** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [HuesTarun__geo-guesser.csv](HuesTarun__geo-guesser.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 43 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **47** | |

<details>
<summary>All 47 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `RHF-001` | [src/components/ui/form.tsx:40](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 2 | `RHF-010` | [src/components/ui/form.tsx:40](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 3 | `SOCKETIO-001` | [api/socket-server.ts:70](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/socket-server.ts#L70) | A condition decides whether socket.io#Server runs |
| 4 | `SOCKETIO-001` | [api/socket-server.ts:132](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/socket-server.ts#L132) | A condition decides whether socket.io#Server runs |
| 5 | `SOCKETIO-001` | [api/socket-server.ts:277](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/socket-server.ts#L277) | A condition decides whether socket.io#Server runs |
| 6 | `SOCKETIO-001` | [api/socket-server.ts:288](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/socket-server.ts#L288) | A condition decides whether socket.io#Server runs |
| 7 | `SOCKETIO-001` | [api/socket-server.ts:298](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/socket-server.ts#L298) | A condition decides whether socket.io#Server runs |
| 8 | `SOCKETIO-001` | [api/socket-server.ts:469](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/socket-server.ts#L469) | A condition decides whether socket.io#Server runs |
| 9 | `SOCKETIO-002` | [api/socket-server.ts:113](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/socket-server.ts#L113) | A condition decides whether socket.io#Server runs |
| 10 | `SOCKETIO-002` | [api/socket-server.ts:126](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/socket-server.ts#L126) | A condition decides whether socket.io#Server runs |
| 11 | `SOCKETIO-002` | [api/socket-server.ts:127](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/socket-server.ts#L127) | A condition decides whether socket.io#Server runs |
| 12 | `SOCKETIO-002` | [api/socket-server.ts:152](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/socket-server.ts#L152) | A condition decides whether socket.io#Server runs |
| 13 | `SOCKETIO-002` | [api/socket-server.ts:310](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/socket-server.ts#L310) | A condition decides whether socket.io#Server runs |
| 14 | `SOCKETIO-002` | [api/socket-server.ts:321](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/socket-server.ts#L321) | A condition decides whether socket.io#Server runs |
| 15 | `SOCKETIO-002` | [api/socket-server.ts:453](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/socket-server.ts#L453) | A condition decides whether socket.io#Server runs |
| 16 | `SOCKETIO-004` | [api/socket-server.ts:41](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/socket-server.ts#L41) | Unresolved argument of socket.io#Server |
| 17 | `TRPC-009` | [api/middleware.ts:6](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/middleware.ts#L6) | Cannot verify @trpc/server#initTRPC.context transformer |
| 18 | `TRPC-010` | [api/local-auth-router.ts:52](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/local-auth-router.ts#L52) | A condition decides whether @trpc/server#TRPCError runs |
| 19 | `TRPC-010` | [api/local-auth-router.ts:65](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/local-auth-router.ts#L65) | A condition decides whether @trpc/server#TRPCError runs |
| 20 | `TRPC-010` | [api/local-auth-router.ts:107](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/local-auth-router.ts#L107) | A condition decides whether @trpc/server#TRPCError runs |
| 21 | `TRPC-010` | [api/local-auth-router.ts:116](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/local-auth-router.ts#L116) | A condition decides whether @trpc/server#TRPCError runs |
| 22 | `TRPC-010` | [api/local-auth-router.ts:124](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/local-auth-router.ts#L124) | A condition decides whether @trpc/server#TRPCError runs |
| 23 | `TRPC-010` | [api/routers/challenge.ts:50](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/routers/challenge.ts#L50) | A condition decides whether @trpc/server#TRPCError runs |
| 24 | `TRPC-010` | [api/routers/challenge.ts:79](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/routers/challenge.ts#L79) | A condition decides whether @trpc/server#TRPCError runs |
| 25 | `TRPC-010` | [api/routers/challenge.ts:116](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/routers/challenge.ts#L116) | A condition decides whether @trpc/server#TRPCError runs |
| 26 | `TRPC-010` | [api/routers/game.ts:398](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/routers/game.ts#L398) | A condition decides whether @trpc/server#TRPCError runs |
| 27 | `TRPC-010` | [api/routers/user.ts:145](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/routers/user.ts#L145) | A condition decides whether @trpc/server#TRPCError runs |
| 28 | `TRPC-011` | [api/local-auth-router.ts:52](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/local-auth-router.ts#L52) | A condition decides whether @trpc/server#TRPCError runs |
| 29 | `TRPC-011` | [api/local-auth-router.ts:65](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/local-auth-router.ts#L65) | A condition decides whether @trpc/server#TRPCError runs |
| 30 | `TRPC-011` | [api/local-auth-router.ts:107](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/local-auth-router.ts#L107) | A condition decides whether @trpc/server#TRPCError runs |
| 31 | `TRPC-011` | [api/local-auth-router.ts:116](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/local-auth-router.ts#L116) | A condition decides whether @trpc/server#TRPCError runs |
| 32 | `TRPC-011` | [api/local-auth-router.ts:124](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/local-auth-router.ts#L124) | A condition decides whether @trpc/server#TRPCError runs |
| 33 | `TRPC-011` | [api/routers/challenge.ts:50](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/routers/challenge.ts#L50) | A condition decides whether @trpc/server#TRPCError runs |
| 34 | `TRPC-011` | [api/routers/challenge.ts:79](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/routers/challenge.ts#L79) | A condition decides whether @trpc/server#TRPCError runs |
| 35 | `TRPC-011` | [api/routers/challenge.ts:116](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/routers/challenge.ts#L116) | A condition decides whether @trpc/server#TRPCError runs |
| 36 | `TRPC-011` | [api/routers/game.ts:398](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/routers/game.ts#L398) | A condition decides whether @trpc/server#TRPCError runs |
| 37 | `TRPC-011` | [api/routers/user.ts:145](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/routers/user.ts#L145) | A condition decides whether @trpc/server#TRPCError runs |
| 38 | `TRPC-012` | [api/local-auth-router.ts:52](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/local-auth-router.ts#L52) | A condition decides whether @trpc/server#TRPCError runs |
| 39 | `TRPC-012` | [api/local-auth-router.ts:65](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/local-auth-router.ts#L65) | A condition decides whether @trpc/server#TRPCError runs |
| 40 | `TRPC-012` | [api/local-auth-router.ts:107](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/local-auth-router.ts#L107) | A condition decides whether @trpc/server#TRPCError runs |
| 41 | `TRPC-012` | [api/local-auth-router.ts:116](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/local-auth-router.ts#L116) | A condition decides whether @trpc/server#TRPCError runs |
| 42 | `TRPC-012` | [api/local-auth-router.ts:124](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/local-auth-router.ts#L124) | A condition decides whether @trpc/server#TRPCError runs |
| 43 | `TRPC-012` | [api/routers/challenge.ts:50](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/routers/challenge.ts#L50) | A condition decides whether @trpc/server#TRPCError runs |
| 44 | `TRPC-012` | [api/routers/challenge.ts:79](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/routers/challenge.ts#L79) | A condition decides whether @trpc/server#TRPCError runs |
| 45 | `TRPC-012` | [api/routers/challenge.ts:116](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/routers/challenge.ts#L116) | A condition decides whether @trpc/server#TRPCError runs |
| 46 | `TRPC-012` | [api/routers/game.ts:398](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/routers/game.ts#L398) | A condition decides whether @trpc/server#TRPCError runs |
| 47 | `TRPC-012` | [api/routers/user.ts:145](https://github.com/HuesTarun/geo-guesser/blob/9090ced4e5796020190fc5030a1d7e35a4f53ab2/api/routers/user.ts#L145) | A condition decides whether @trpc/server#TRPCError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.3.5 | 0 | 140 | 0 | 0 |
| `react` | 19.2.3 | 0 | 104 | 0 | 0 |
| `@trpc/server` | 11.17.0 | 0 | 68 | 31 | 0 |
| `socket.io` | 4.8.3 | 0 | 15 | 14 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 26 | 0 | 0 |
| `@vitejs/plugin-react` | 5.1.2 | 0 | 0 | 0 | 6 |
| `zustand` | 5.0.14 | 0 | 4 | 0 | 0 |
| `@tanstack/react-query` | 5.101.0 | 0 | 3 | 0 | 0 |
| `jose` | 6.1.3 | 0 | 3 | 0 | 0 |
| `react-hook-form` | 7.70.0 | 0 | 0 | 2 | 0 |
| `react-dom` | 19.2.3 | 0 | 1 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1060.0 | 0 | 0 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 0 | 0 |
| `hono` | 4.12.23 | 0 | 0 | 0 | 0 |
| `react-router` | 7.16.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.0 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **364** | **47** | **6** |

<details>
<summary>Results by rule (37 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 13 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 13 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 7 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 13 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 27 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 51 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 10 | 6 | 0 |
| [`SOCKETIO-002`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket.ts#L235-L245) | 0 | 5 | 7 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 22 | 10 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 22 | 10 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 22 | 10 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 43 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 15 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 81 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.1.2 (rules cover 6.x), `hono` 4.12.23 (rules cover 5.x), `react-router` 7.16.0 (rules cover 8.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 7.3.0 (rules cover 8.x), `vitest` 4.1.8 (rules cover 5.x).
- **No matching code.** The rules for `@aws-sdk/client-s3`, `date-fns` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 78 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@eslint/js`, `@hono/node-server`, `@hono/vite-dev-server`, `@hookform/resolvers`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@trpc/client`, `@trpc/react-query`, `@types/bcryptjs`, `@types/better-sqlite3`, `@types/leaflet`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/uuid`, `autoprefixer`, `bcryptjs`, `better-sqlite3`, `class-variance-authority`, `clsx`, `cmdk`, `cookie`, `dotenv`, `drizzle-kit`, `embla-carousel-react`, `esbuild`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `input-otp`, `leaflet`, `lucide-react`, `mapillary-js`, `nanoid`, `next-themes`, `postcss`, `postgres`, `prettier`, `react-day-picker`, `react-leaflet`, `react-resizable-panels`, `recharts`, `socket.io-client`, `sonner`, `superjson`, `tailwind-merge`, `tailwindcss-animate`, `tw-animate-css`, `typescript`, `typescript-eslint`, `uuid`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HuesTarun/geo-guesser.git
cd geo-guesser
git checkout 9090ced4e5796020190fc5030a1d7e35a4f53ab2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
