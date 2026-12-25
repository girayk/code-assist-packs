# Mangu-Communications/alice_chains

The scan reported no problems. 78 of the 1,263 checks stayed open.

| | |
|---|---|
| Project | [Mangu-Communications/alice_chains](https://github.com/Mangu-Communications/alice_chains) |
| Commit | [`3c96b80`](https://github.com/Mangu-Communications/alice_chains/tree/3c96b8094539a3b6e8a51f894c000e92b775b482) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 272 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,263 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 314 | The code follows the rule |
| Open | 78 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 871 | The rule does not concern this place or the installed version |
| **Total** | **1,263** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Mangu-Communications__alice_chains.csv](Mangu-Communications__alice_chains.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 72 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **78** | |

<details>
<summary>All 78 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MYSQL2-002` | [api/queries/connection.ts:6](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/queries/connection.ts#L6) | Cannot verify mysql2/promise#default.createPool ssl |
| 2 | `MYSQL2-003` | [api/queries/connection.ts:6](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/queries/connection.ts#L6) | Cannot verify mysql2/promise#default.createPool maxPreparedStatements |
| 3 | `MYSQL2-004` | [scripts/verify-constraint-migration.mjs:150](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/scripts/verify-constraint-migration.mjs#L150) | Unresolved argument of mysql2/promise#default.createConnection |
| 4 | `SOCKETIO-004` | [api/socket.ts:137](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/socket.ts#L137) | Unresolved argument of socket.io#Server |
| 5 | `TQ-QUERY-002` | [src/providers/trpc.tsx:16](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/src/providers/trpc.tsx#L16) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 6 | `TRPC-009` | [api/middleware.ts:6](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/middleware.ts#L6) | Cannot verify @trpc/server#initTRPC.context transformer |
| 7 | `TRPC-010` | [api/admin-router.ts:120](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/admin-router.ts#L120) | A condition decides whether @trpc/server#TRPCError runs |
| 8 | `TRPC-010` | [api/attachment-router.ts:130](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/attachment-router.ts#L130) | A condition decides whether @trpc/server#TRPCError runs |
| 9 | `TRPC-010` | [api/attachment-router.ts:229](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/attachment-router.ts#L229) | A condition decides whether @trpc/server#TRPCError runs |
| 10 | `TRPC-010` | [api/attachment-router.ts:240](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/attachment-router.ts#L240) | A condition decides whether @trpc/server#TRPCError runs |
| 11 | `TRPC-010` | [api/attachment-router.ts:253](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/attachment-router.ts#L253) | A condition decides whether @trpc/server#TRPCError runs |
| 12 | `TRPC-010` | [api/conversation-router.ts:69](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/conversation-router.ts#L69) | A condition decides whether @trpc/server#TRPCError runs |
| 13 | `TRPC-010` | [api/conversation-router.ts:357](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/conversation-router.ts#L357) | A condition decides whether @trpc/server#TRPCError runs |
| 14 | `TRPC-010` | [api/conversation-router.ts:462](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/conversation-router.ts#L462) | A condition decides whether @trpc/server#TRPCError runs |
| 15 | `TRPC-010` | [api/conversation-router.ts:592](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/conversation-router.ts#L592) | A condition decides whether @trpc/server#TRPCError runs |
| 16 | `TRPC-010` | [api/lib/alice-admission.ts:68](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/lib/alice-admission.ts#L68) | A condition decides whether @trpc/server#TRPCError runs |
| 17 | `TRPC-010` | [api/lib/alice-admission.ts:74](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/lib/alice-admission.ts#L74) | A condition decides whether @trpc/server#TRPCError runs |
| 18 | `TRPC-010` | [api/lib/alice-admission.ts:98](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/lib/alice-admission.ts#L98) | A condition decides whether @trpc/server#TRPCError runs |
| 19 | `TRPC-010` | [api/lib/alice-participant.ts:82](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/lib/alice-participant.ts#L82) | A condition decides whether @trpc/server#TRPCError runs |
| 20 | `TRPC-010` | [api/lib/authz.ts:107](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/lib/authz.ts#L107) | A condition decides whether @trpc/server#TRPCError runs |
| 21 | `TRPC-010` | [api/lib/authz.ts:173](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/lib/authz.ts#L173) | A condition decides whether @trpc/server#TRPCError runs |
| 22 | `TRPC-010` | [api/message-router.ts:52](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/message-router.ts#L52) | A condition decides whether @trpc/server#TRPCError runs |
| 23 | `TRPC-010` | [api/message-router.ts:431](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/message-router.ts#L431) | A condition decides whether @trpc/server#TRPCError runs |
| 24 | `TRPC-010` | [api/message-router.ts:607](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/message-router.ts#L607) | A condition decides whether @trpc/server#TRPCError runs |
| 25 | `TRPC-010` | [api/message-router.ts:612](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/message-router.ts#L612) | A condition decides whether @trpc/server#TRPCError runs |
| 26 | `TRPC-010` | [api/middleware.ts:30](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/middleware.ts#L30) | A condition decides whether @trpc/server#TRPCError runs |
| 27 | `TRPC-010` | [api/queries/messages.ts:106](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/queries/messages.ts#L106) | A condition decides whether @trpc/server#TRPCError runs |
| 28 | `TRPC-010` | [api/user-router.ts:137](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/user-router.ts#L137) | A condition decides whether @trpc/server#TRPCError runs |
| 29 | `TRPC-010` | [api/user-router.ts:142](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/user-router.ts#L142) | A condition decides whether @trpc/server#TRPCError runs |
| 30 | `TRPC-010` | [api/user-router.ts:146](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/user-router.ts#L146) | A condition decides whether @trpc/server#TRPCError runs |
| 31 | `TRPC-011` | [api/admin-router.ts:120](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/admin-router.ts#L120) | A condition decides whether @trpc/server#TRPCError runs |
| 32 | `TRPC-011` | [api/attachment-router.ts:130](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/attachment-router.ts#L130) | A condition decides whether @trpc/server#TRPCError runs |
| 33 | `TRPC-011` | [api/attachment-router.ts:229](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/attachment-router.ts#L229) | A condition decides whether @trpc/server#TRPCError runs |
| 34 | `TRPC-011` | [api/attachment-router.ts:240](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/attachment-router.ts#L240) | A condition decides whether @trpc/server#TRPCError runs |
| 35 | `TRPC-011` | [api/attachment-router.ts:253](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/attachment-router.ts#L253) | A condition decides whether @trpc/server#TRPCError runs |
| 36 | `TRPC-011` | [api/conversation-router.ts:69](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/conversation-router.ts#L69) | A condition decides whether @trpc/server#TRPCError runs |
| 37 | `TRPC-011` | [api/conversation-router.ts:357](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/conversation-router.ts#L357) | A condition decides whether @trpc/server#TRPCError runs |
| 38 | `TRPC-011` | [api/conversation-router.ts:462](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/conversation-router.ts#L462) | A condition decides whether @trpc/server#TRPCError runs |
| 39 | `TRPC-011` | [api/conversation-router.ts:592](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/conversation-router.ts#L592) | A condition decides whether @trpc/server#TRPCError runs |
| 40 | `TRPC-011` | [api/lib/alice-admission.ts:68](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/lib/alice-admission.ts#L68) | A condition decides whether @trpc/server#TRPCError runs |
| 41 | `TRPC-011` | [api/lib/alice-admission.ts:74](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/lib/alice-admission.ts#L74) | A condition decides whether @trpc/server#TRPCError runs |
| 42 | `TRPC-011` | [api/lib/alice-admission.ts:98](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/lib/alice-admission.ts#L98) | A condition decides whether @trpc/server#TRPCError runs |
| 43 | `TRPC-011` | [api/lib/alice-participant.ts:82](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/lib/alice-participant.ts#L82) | A condition decides whether @trpc/server#TRPCError runs |
| 44 | `TRPC-011` | [api/lib/authz.ts:107](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/lib/authz.ts#L107) | A condition decides whether @trpc/server#TRPCError runs |
| 45 | `TRPC-011` | [api/lib/authz.ts:173](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/lib/authz.ts#L173) | A condition decides whether @trpc/server#TRPCError runs |
| 46 | `TRPC-011` | [api/message-router.ts:52](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/message-router.ts#L52) | A condition decides whether @trpc/server#TRPCError runs |
| 47 | `TRPC-011` | [api/message-router.ts:431](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/message-router.ts#L431) | A condition decides whether @trpc/server#TRPCError runs |
| 48 | `TRPC-011` | [api/message-router.ts:607](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/message-router.ts#L607) | A condition decides whether @trpc/server#TRPCError runs |
| 49 | `TRPC-011` | [api/message-router.ts:612](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/message-router.ts#L612) | A condition decides whether @trpc/server#TRPCError runs |
| 50 | `TRPC-011` | [api/middleware.ts:30](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/middleware.ts#L30) | A condition decides whether @trpc/server#TRPCError runs |
| 51 | `TRPC-011` | [api/queries/messages.ts:106](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/queries/messages.ts#L106) | A condition decides whether @trpc/server#TRPCError runs |
| 52 | `TRPC-011` | [api/user-router.ts:137](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/user-router.ts#L137) | A condition decides whether @trpc/server#TRPCError runs |
| 53 | `TRPC-011` | [api/user-router.ts:142](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/user-router.ts#L142) | A condition decides whether @trpc/server#TRPCError runs |
| 54 | `TRPC-011` | [api/user-router.ts:146](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/user-router.ts#L146) | A condition decides whether @trpc/server#TRPCError runs |
| 55 | `TRPC-012` | [api/admin-router.ts:120](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/admin-router.ts#L120) | A condition decides whether @trpc/server#TRPCError runs |
| 56 | `TRPC-012` | [api/attachment-router.ts:130](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/attachment-router.ts#L130) | A condition decides whether @trpc/server#TRPCError runs |
| 57 | `TRPC-012` | [api/attachment-router.ts:229](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/attachment-router.ts#L229) | A condition decides whether @trpc/server#TRPCError runs |
| 58 | `TRPC-012` | [api/attachment-router.ts:240](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/attachment-router.ts#L240) | A condition decides whether @trpc/server#TRPCError runs |
| 59 | `TRPC-012` | [api/attachment-router.ts:253](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/attachment-router.ts#L253) | A condition decides whether @trpc/server#TRPCError runs |
| 60 | `TRPC-012` | [api/conversation-router.ts:69](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/conversation-router.ts#L69) | A condition decides whether @trpc/server#TRPCError runs |
| 61 | `TRPC-012` | [api/conversation-router.ts:357](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/conversation-router.ts#L357) | A condition decides whether @trpc/server#TRPCError runs |
| 62 | `TRPC-012` | [api/conversation-router.ts:462](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/conversation-router.ts#L462) | A condition decides whether @trpc/server#TRPCError runs |
| 63 | `TRPC-012` | [api/conversation-router.ts:592](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/conversation-router.ts#L592) | A condition decides whether @trpc/server#TRPCError runs |
| 64 | `TRPC-012` | [api/lib/alice-admission.ts:68](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/lib/alice-admission.ts#L68) | A condition decides whether @trpc/server#TRPCError runs |
| 65 | `TRPC-012` | [api/lib/alice-admission.ts:74](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/lib/alice-admission.ts#L74) | A condition decides whether @trpc/server#TRPCError runs |
| 66 | `TRPC-012` | [api/lib/alice-admission.ts:98](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/lib/alice-admission.ts#L98) | A condition decides whether @trpc/server#TRPCError runs |
| 67 | `TRPC-012` | [api/lib/alice-participant.ts:82](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/lib/alice-participant.ts#L82) | A condition decides whether @trpc/server#TRPCError runs |
| 68 | `TRPC-012` | [api/lib/authz.ts:107](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/lib/authz.ts#L107) | A condition decides whether @trpc/server#TRPCError runs |
| 69 | `TRPC-012` | [api/lib/authz.ts:173](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/lib/authz.ts#L173) | A condition decides whether @trpc/server#TRPCError runs |
| 70 | `TRPC-012` | [api/message-router.ts:52](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/message-router.ts#L52) | A condition decides whether @trpc/server#TRPCError runs |
| 71 | `TRPC-012` | [api/message-router.ts:431](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/message-router.ts#L431) | A condition decides whether @trpc/server#TRPCError runs |
| 72 | `TRPC-012` | [api/message-router.ts:607](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/message-router.ts#L607) | A condition decides whether @trpc/server#TRPCError runs |
| 73 | `TRPC-012` | [api/message-router.ts:612](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/message-router.ts#L612) | A condition decides whether @trpc/server#TRPCError runs |
| 74 | `TRPC-012` | [api/middleware.ts:30](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/middleware.ts#L30) | A condition decides whether @trpc/server#TRPCError runs |
| 75 | `TRPC-012` | [api/queries/messages.ts:106](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/queries/messages.ts#L106) | A condition decides whether @trpc/server#TRPCError runs |
| 76 | `TRPC-012` | [api/user-router.ts:137](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/user-router.ts#L137) | A condition decides whether @trpc/server#TRPCError runs |
| 77 | `TRPC-012` | [api/user-router.ts:142](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/user-router.ts#L142) | A condition decides whether @trpc/server#TRPCError runs |
| 78 | `TRPC-012` | [api/user-router.ts:146](https://github.com/Mangu-Communications/alice_chains/blob/3c96b8094539a3b6e8a51f894c000e92b775b482/api/user-router.ts#L146) | A condition decides whether @trpc/server#TRPCError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.40.1 | 0 | 0 | 0 | 584 |
| `react` | 19.2.8 | 0 | 202 | 0 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 185 |
| `@trpc/server` | 11.18.0 | 0 | 65 | 73 | 0 |
| `vitest` | 3.2.7 | 0 | 0 | 0 | 92 |
| `mysql2` | 3.23.3 | 0 | 43 | 3 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 7 |
| `@tanstack/react-query` | 5.101.4 | 0 | 2 | 1 | 0 |
| `socket.io` | 4.8.3 | 0 | 1 | 1 | 0 |
| `hono` | 4.13.1 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.2.8 | 0 | 1 | 0 | 0 |
| `react-router` | 7.18.2 | 0 | 0 | 0 | 1 |
| `vite` | 6.4.3 | 0 | 0 | 0 | 1 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **314** | **78** | **871** |

<details>
<summary>Results by rule (53 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 0 | 0 | 14 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 0 | 0 | 5 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 453 |
| [`DRIZZLE-016`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 0 | 0 | 38 |
| [`DRIZZLE-017`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/db.ts#L480-L488) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 44 |
| [`DRIZZLE-021`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/query-builders/insert.ts#L273-L279) | 0 | 0 | 0 | 10 |
| [`DRIZZLE-023`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 0 | 0 | 9 |
| [`DRIZZLE-024`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 0 | 0 | 9 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 1 | 1 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 1 | 1 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 18 | 1 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 22 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 79 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 32 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 84 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 0 | 0 | 1 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 21 | 24 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 21 | 24 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 21 | 24 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 88 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 8 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 8 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 49 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 15 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 5 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 100 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `drizzle-orm` 0.40.1 (rules cover 0.x), `hono` 4.13.1 (rules cover 5.x), `react-router` 7.18.2 (rules cover 8.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 6.4.3 (rules cover 8.x), `vitest` 3.2.7 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `date-fns` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 51 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@hono/node-server`, `@radix-ui/react-accordion`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@trpc/client`, `@trpc/react-query`, `@types/node`, `@types/react`, `@types/react-dom`, `autoprefixer`, `class-variance-authority`, `clsx`, `concurrently`, `cookie`, `drizzle-kit`, `esbuild`, `eslint`, `eslint-plugin-react`, `globals`, `lucide-react`, `next-themes`, `postcss`, `prettier`, `react-resizable-panels`, `socket.io-client`, `sonner`, `superjson`, `tailwind-merge`, `tailwindcss-animate`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Mangu-Communications/alice_chains.git
cd alice_chains
git checkout 3c96b8094539a3b6e8a51f894c000e92b775b482
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
