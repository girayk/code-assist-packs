# seedypod/core

The scan reported no problems. 143 of the 6,367 checks stayed open.

| | |
|---|---|
| Project | [seedypod/core](https://github.com/seedypod/core), "seedypod core — local, cloud-free control for Gardyn hydroponic towers: Hono + tRPC + MCP server, React web UI, and the Rust hardware daemon (hal/)" |
| Commit | [`6d807af`](https://github.com/seedypod/core/tree/6d807af72c53d8f08c137ff2aa66a856ed890161) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 645 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6,367 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4,815 | The code follows the rule |
| Open | 143 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,409 | The rule does not concern this place or the installed version |
| **Total** | **6,367** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [seedypod__core.csv.gz](seedypod__core.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 129 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **143** | |

<details>
<summary>All 143 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-008` | [src/store/sqlite.ts:325](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/store/sqlite.ts#L325) | Unresolved argument of drizzle-orm#sql.raw |
| 2 | `REACT-005` | [src/components/ds/toast.tsx:61](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/components/ds/toast.tsx#L61) | Unresolved argument of react#useContext |
| 3 | `REACT-013` | [src/components/Cameras/timelapse.ts:106](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/components/Cameras/timelapse.ts#L106) | Unresolved argument of react#useSyncExternalStore |
| 4 | `REACT-013` | [src/components/Care/ChoreItem.tsx:103](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/components/Care/ChoreItem.tsx#L103) | Unresolved argument of react#useSyncExternalStore |
| 5 | `REACT-014` | [src/components/Cameras/timelapse.ts:106](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/components/Cameras/timelapse.ts#L106) | Unresolved argument of react#useSyncExternalStore |
| 6 | `REACT-014` | [src/components/Care/ChoreItem.tsx:103](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/components/Care/ChoreItem.tsx#L103) | Unresolved argument of react#useSyncExternalStore |
| 7 | `REACT-016` | [src/components/Water/WaterPage.tsx:755](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/components/Water/WaterPage.tsx#L755) | Unresolved argument of react#useEffect |
| 8 | `TQ-ROUTER-004` | [web/src/app.tsx:7](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/web/src/app.tsx#L7) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 9 | `TQ-ROUTER-005` | [web/src/app.tsx:20](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/web/src/app.tsx#L20) | Cannot verify @tanstack/react-router#RouterProvider router |
| 10 | `TRPC-009` | [src/server/trpc.ts:7](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/trpc.ts#L7) | Cannot verify @trpc/server#initTRPC.context.meta transformer |
| 11 | `TRPC-010` | [src/server/routers/actuators.ts:17](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/actuators.ts#L17) | A condition decides whether @trpc/server#TRPCError runs |
| 12 | `TRPC-010` | [src/server/routers/actuators.ts:30](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/actuators.ts#L30) | A condition decides whether @trpc/server#TRPCError runs |
| 13 | `TRPC-010` | [src/server/routers/actuators.ts:53](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/actuators.ts#L53) | A condition decides whether @trpc/server#TRPCError runs |
| 14 | `TRPC-010` | [src/server/routers/actuators.ts:66](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/actuators.ts#L66) | A condition decides whether @trpc/server#TRPCError runs |
| 15 | `TRPC-010` | [src/server/routers/actuators.ts:115](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/actuators.ts#L115) | A condition decides whether @trpc/server#TRPCError runs |
| 16 | `TRPC-010` | [src/server/routers/actuators.ts:135](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/actuators.ts#L135) | A condition decides whether @trpc/server#TRPCError runs |
| 17 | `TRPC-010` | [src/server/routers/backup.ts:57](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/backup.ts#L57) | Cannot verify @trpc/server#TRPCError code |
| 18 | `TRPC-010` | [src/server/routers/camera.ts:21](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/camera.ts#L21) | A condition decides whether @trpc/server#TRPCError runs |
| 19 | `TRPC-010` | [src/server/routers/devices.ts:24](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/devices.ts#L24) | A condition decides whether @trpc/server#TRPCError runs |
| 20 | `TRPC-010` | [src/server/routers/devices.ts:34](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/devices.ts#L34) | A condition decides whether @trpc/server#TRPCError runs |
| 21 | `TRPC-010` | [src/server/routers/externalSources.ts:42](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/externalSources.ts#L42) | A condition decides whether @trpc/server#TRPCError runs |
| 22 | `TRPC-010` | [src/server/routers/externalSources.ts:49](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/externalSources.ts#L49) | A condition decides whether @trpc/server#TRPCError runs |
| 23 | `TRPC-010` | [src/server/routers/grow.ts:35](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/grow.ts#L35) | A condition decides whether @trpc/server#TRPCError runs |
| 24 | `TRPC-010` | [src/server/routers/grow.ts:37](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/grow.ts#L37) | A condition decides whether @trpc/server#TRPCError runs |
| 25 | `TRPC-010` | [src/server/routers/grow.ts:79](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/grow.ts#L79) | A condition decides whether @trpc/server#TRPCError runs |
| 26 | `TRPC-010` | [src/server/routers/grow.ts:98](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/grow.ts#L98) | A condition decides whether @trpc/server#TRPCError runs |
| 27 | `TRPC-010` | [src/server/routers/grow.ts:173](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/grow.ts#L173) | A condition decides whether @trpc/server#TRPCError runs |
| 28 | `TRPC-010` | [src/server/routers/models.ts:42](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/models.ts#L42) | A condition decides whether @trpc/server#TRPCError runs |
| 29 | `TRPC-010` | [src/server/routers/notifications.ts:59](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/notifications.ts#L59) | A condition decides whether @trpc/server#TRPCError runs |
| 30 | `TRPC-010` | [src/server/routers/notifications.ts:92](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/notifications.ts#L92) | A condition decides whether @trpc/server#TRPCError runs |
| 31 | `TRPC-010` | [src/server/routers/nursery.ts:88](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L88) | A condition decides whether @trpc/server#TRPCError runs |
| 32 | `TRPC-010` | [src/server/routers/nursery.ts:116](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L116) | A condition decides whether @trpc/server#TRPCError runs |
| 33 | `TRPC-010` | [src/server/routers/nursery.ts:133](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L133) | A condition decides whether @trpc/server#TRPCError runs |
| 34 | `TRPC-010` | [src/server/routers/nursery.ts:134](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L134) | A condition decides whether @trpc/server#TRPCError runs |
| 35 | `TRPC-010` | [src/server/routers/nursery.ts:136](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L136) | A condition decides whether @trpc/server#TRPCError runs |
| 36 | `TRPC-010` | [src/server/routers/nursery.ts:138](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L138) | A condition decides whether @trpc/server#TRPCError runs |
| 37 | `TRPC-010` | [src/server/routers/nursery.ts:139](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L139) | A condition decides whether @trpc/server#TRPCError runs |
| 38 | `TRPC-010` | [src/server/routers/planner.ts:151](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L151) | A condition decides whether @trpc/server#TRPCError runs |
| 39 | `TRPC-010` | [src/server/routers/planner.ts:262](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L262) | A condition decides whether @trpc/server#TRPCError runs |
| 40 | `TRPC-010` | [src/server/routers/planner.ts:317](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L317) | A condition decides whether @trpc/server#TRPCError runs |
| 41 | `TRPC-010` | [src/server/routers/planner.ts:331](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L331) | A condition decides whether @trpc/server#TRPCError runs |
| 42 | `TRPC-010` | [src/server/routers/planner.ts:347](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L347) | A condition decides whether @trpc/server#TRPCError runs |
| 43 | `TRPC-010` | [src/server/routers/planner.ts:375](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L375) | A condition decides whether @trpc/server#TRPCError runs |
| 44 | `TRPC-010` | [src/server/routers/planner.ts:377](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L377) | A condition decides whether @trpc/server#TRPCError runs |
| 45 | `TRPC-010` | [src/server/routers/protocol.ts:57](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/protocol.ts#L57) | A condition decides whether @trpc/server#TRPCError runs |
| 46 | `TRPC-010` | [src/server/routers/schedules.ts:48](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/schedules.ts#L48) | A condition decides whether @trpc/server#TRPCError runs |
| 47 | `TRPC-010` | [src/server/routers/schedules.ts:112](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/schedules.ts#L112) | A condition decides whether @trpc/server#TRPCError runs |
| 48 | `TRPC-010` | [src/server/routers/sensors.ts:28](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/sensors.ts#L28) | A condition decides whether @trpc/server#TRPCError runs |
| 49 | `TRPC-010` | [src/server/routers/tank.ts:45](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/tank.ts#L45) | A condition decides whether @trpc/server#TRPCError runs |
| 50 | `TRPC-010` | [src/server/routers/update.ts:41](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/update.ts#L41) | Cannot verify @trpc/server#TRPCError code |
| 51 | `TRPC-010` | [src/server/routers/vision.ts:144](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/vision.ts#L144) | A condition decides whether @trpc/server#TRPCError runs |
| 52 | `TRPC-010` | [src/server/routers/vision.ts:158](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/vision.ts#L158) | A condition decides whether @trpc/server#TRPCError runs |
| 53 | `TRPC-010` | [src/server/routers/vision.ts:201](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/vision.ts#L201) | A condition decides whether @trpc/server#TRPCError runs |
| 54 | `TRPC-010` | [src/server/routers/vision.ts:284](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/vision.ts#L284) | A condition decides whether @trpc/server#TRPCError runs |
| 55 | `TRPC-010` | [src/server/routers/vision.ts:503](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/vision.ts#L503) | A condition decides whether @trpc/server#TRPCError runs |
| 56 | `TRPC-011` | [src/server/routers/actuators.ts:17](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/actuators.ts#L17) | A condition decides whether @trpc/server#TRPCError runs |
| 57 | `TRPC-011` | [src/server/routers/actuators.ts:30](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/actuators.ts#L30) | A condition decides whether @trpc/server#TRPCError runs |
| 58 | `TRPC-011` | [src/server/routers/actuators.ts:53](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/actuators.ts#L53) | A condition decides whether @trpc/server#TRPCError runs |
| 59 | `TRPC-011` | [src/server/routers/actuators.ts:66](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/actuators.ts#L66) | A condition decides whether @trpc/server#TRPCError runs |
| 60 | `TRPC-011` | [src/server/routers/actuators.ts:115](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/actuators.ts#L115) | A condition decides whether @trpc/server#TRPCError runs |
| 61 | `TRPC-011` | [src/server/routers/actuators.ts:135](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/actuators.ts#L135) | A condition decides whether @trpc/server#TRPCError runs |
| 62 | `TRPC-011` | [src/server/routers/camera.ts:21](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/camera.ts#L21) | A condition decides whether @trpc/server#TRPCError runs |
| 63 | `TRPC-011` | [src/server/routers/devices.ts:24](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/devices.ts#L24) | A condition decides whether @trpc/server#TRPCError runs |
| 64 | `TRPC-011` | [src/server/routers/devices.ts:34](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/devices.ts#L34) | A condition decides whether @trpc/server#TRPCError runs |
| 65 | `TRPC-011` | [src/server/routers/externalSources.ts:42](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/externalSources.ts#L42) | A condition decides whether @trpc/server#TRPCError runs |
| 66 | `TRPC-011` | [src/server/routers/externalSources.ts:49](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/externalSources.ts#L49) | A condition decides whether @trpc/server#TRPCError runs |
| 67 | `TRPC-011` | [src/server/routers/grow.ts:35](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/grow.ts#L35) | A condition decides whether @trpc/server#TRPCError runs |
| 68 | `TRPC-011` | [src/server/routers/grow.ts:37](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/grow.ts#L37) | A condition decides whether @trpc/server#TRPCError runs |
| 69 | `TRPC-011` | [src/server/routers/grow.ts:79](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/grow.ts#L79) | A condition decides whether @trpc/server#TRPCError runs |
| 70 | `TRPC-011` | [src/server/routers/grow.ts:98](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/grow.ts#L98) | A condition decides whether @trpc/server#TRPCError runs |
| 71 | `TRPC-011` | [src/server/routers/grow.ts:173](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/grow.ts#L173) | A condition decides whether @trpc/server#TRPCError runs |
| 72 | `TRPC-011` | [src/server/routers/models.ts:42](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/models.ts#L42) | A condition decides whether @trpc/server#TRPCError runs |
| 73 | `TRPC-011` | [src/server/routers/notifications.ts:59](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/notifications.ts#L59) | A condition decides whether @trpc/server#TRPCError runs |
| 74 | `TRPC-011` | [src/server/routers/notifications.ts:92](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/notifications.ts#L92) | A condition decides whether @trpc/server#TRPCError runs |
| 75 | `TRPC-011` | [src/server/routers/nursery.ts:88](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L88) | A condition decides whether @trpc/server#TRPCError runs |
| 76 | `TRPC-011` | [src/server/routers/nursery.ts:116](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L116) | A condition decides whether @trpc/server#TRPCError runs |
| 77 | `TRPC-011` | [src/server/routers/nursery.ts:133](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L133) | A condition decides whether @trpc/server#TRPCError runs |
| 78 | `TRPC-011` | [src/server/routers/nursery.ts:134](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L134) | A condition decides whether @trpc/server#TRPCError runs |
| 79 | `TRPC-011` | [src/server/routers/nursery.ts:136](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L136) | A condition decides whether @trpc/server#TRPCError runs |
| 80 | `TRPC-011` | [src/server/routers/nursery.ts:138](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L138) | A condition decides whether @trpc/server#TRPCError runs |
| 81 | `TRPC-011` | [src/server/routers/nursery.ts:139](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L139) | A condition decides whether @trpc/server#TRPCError runs |
| 82 | `TRPC-011` | [src/server/routers/planner.ts:151](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L151) | A condition decides whether @trpc/server#TRPCError runs |
| 83 | `TRPC-011` | [src/server/routers/planner.ts:262](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L262) | A condition decides whether @trpc/server#TRPCError runs |
| 84 | `TRPC-011` | [src/server/routers/planner.ts:317](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L317) | A condition decides whether @trpc/server#TRPCError runs |
| 85 | `TRPC-011` | [src/server/routers/planner.ts:331](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L331) | A condition decides whether @trpc/server#TRPCError runs |
| 86 | `TRPC-011` | [src/server/routers/planner.ts:347](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L347) | A condition decides whether @trpc/server#TRPCError runs |
| 87 | `TRPC-011` | [src/server/routers/planner.ts:375](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L375) | A condition decides whether @trpc/server#TRPCError runs |
| 88 | `TRPC-011` | [src/server/routers/planner.ts:377](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L377) | A condition decides whether @trpc/server#TRPCError runs |
| 89 | `TRPC-011` | [src/server/routers/protocol.ts:57](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/protocol.ts#L57) | A condition decides whether @trpc/server#TRPCError runs |
| 90 | `TRPC-011` | [src/server/routers/schedules.ts:48](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/schedules.ts#L48) | A condition decides whether @trpc/server#TRPCError runs |
| 91 | `TRPC-011` | [src/server/routers/schedules.ts:112](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/schedules.ts#L112) | A condition decides whether @trpc/server#TRPCError runs |
| 92 | `TRPC-011` | [src/server/routers/sensors.ts:28](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/sensors.ts#L28) | A condition decides whether @trpc/server#TRPCError runs |
| 93 | `TRPC-011` | [src/server/routers/tank.ts:45](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/tank.ts#L45) | A condition decides whether @trpc/server#TRPCError runs |
| 94 | `TRPC-011` | [src/server/routers/vision.ts:144](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/vision.ts#L144) | A condition decides whether @trpc/server#TRPCError runs |
| 95 | `TRPC-011` | [src/server/routers/vision.ts:158](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/vision.ts#L158) | A condition decides whether @trpc/server#TRPCError runs |
| 96 | `TRPC-011` | [src/server/routers/vision.ts:201](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/vision.ts#L201) | A condition decides whether @trpc/server#TRPCError runs |
| 97 | `TRPC-011` | [src/server/routers/vision.ts:284](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/vision.ts#L284) | A condition decides whether @trpc/server#TRPCError runs |
| 98 | `TRPC-011` | [src/server/routers/vision.ts:503](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/vision.ts#L503) | A condition decides whether @trpc/server#TRPCError runs |
| 99 | `TRPC-012` | [src/server/routers/actuators.ts:17](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/actuators.ts#L17) | A condition decides whether @trpc/server#TRPCError runs |
| 100 | `TRPC-012` | [src/server/routers/actuators.ts:30](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/actuators.ts#L30) | A condition decides whether @trpc/server#TRPCError runs |
| 101 | `TRPC-012` | [src/server/routers/actuators.ts:53](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/actuators.ts#L53) | A condition decides whether @trpc/server#TRPCError runs |
| 102 | `TRPC-012` | [src/server/routers/actuators.ts:66](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/actuators.ts#L66) | A condition decides whether @trpc/server#TRPCError runs |
| 103 | `TRPC-012` | [src/server/routers/actuators.ts:115](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/actuators.ts#L115) | A condition decides whether @trpc/server#TRPCError runs |
| 104 | `TRPC-012` | [src/server/routers/actuators.ts:135](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/actuators.ts#L135) | A condition decides whether @trpc/server#TRPCError runs |
| 105 | `TRPC-012` | [src/server/routers/camera.ts:21](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/camera.ts#L21) | A condition decides whether @trpc/server#TRPCError runs |
| 106 | `TRPC-012` | [src/server/routers/devices.ts:24](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/devices.ts#L24) | A condition decides whether @trpc/server#TRPCError runs |
| 107 | `TRPC-012` | [src/server/routers/devices.ts:34](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/devices.ts#L34) | A condition decides whether @trpc/server#TRPCError runs |
| 108 | `TRPC-012` | [src/server/routers/externalSources.ts:42](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/externalSources.ts#L42) | A condition decides whether @trpc/server#TRPCError runs |
| 109 | `TRPC-012` | [src/server/routers/externalSources.ts:49](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/externalSources.ts#L49) | A condition decides whether @trpc/server#TRPCError runs |
| 110 | `TRPC-012` | [src/server/routers/grow.ts:35](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/grow.ts#L35) | A condition decides whether @trpc/server#TRPCError runs |
| 111 | `TRPC-012` | [src/server/routers/grow.ts:37](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/grow.ts#L37) | A condition decides whether @trpc/server#TRPCError runs |
| 112 | `TRPC-012` | [src/server/routers/grow.ts:79](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/grow.ts#L79) | A condition decides whether @trpc/server#TRPCError runs |
| 113 | `TRPC-012` | [src/server/routers/grow.ts:98](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/grow.ts#L98) | A condition decides whether @trpc/server#TRPCError runs |
| 114 | `TRPC-012` | [src/server/routers/grow.ts:173](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/grow.ts#L173) | A condition decides whether @trpc/server#TRPCError runs |
| 115 | `TRPC-012` | [src/server/routers/models.ts:42](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/models.ts#L42) | A condition decides whether @trpc/server#TRPCError runs |
| 116 | `TRPC-012` | [src/server/routers/notifications.ts:59](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/notifications.ts#L59) | A condition decides whether @trpc/server#TRPCError runs |
| 117 | `TRPC-012` | [src/server/routers/notifications.ts:92](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/notifications.ts#L92) | A condition decides whether @trpc/server#TRPCError runs |
| 118 | `TRPC-012` | [src/server/routers/nursery.ts:88](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L88) | A condition decides whether @trpc/server#TRPCError runs |
| 119 | `TRPC-012` | [src/server/routers/nursery.ts:116](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L116) | A condition decides whether @trpc/server#TRPCError runs |
| 120 | `TRPC-012` | [src/server/routers/nursery.ts:133](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L133) | A condition decides whether @trpc/server#TRPCError runs |
| 121 | `TRPC-012` | [src/server/routers/nursery.ts:134](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L134) | A condition decides whether @trpc/server#TRPCError runs |
| 122 | `TRPC-012` | [src/server/routers/nursery.ts:136](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L136) | A condition decides whether @trpc/server#TRPCError runs |
| 123 | `TRPC-012` | [src/server/routers/nursery.ts:138](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L138) | A condition decides whether @trpc/server#TRPCError runs |
| 124 | `TRPC-012` | [src/server/routers/nursery.ts:139](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/nursery.ts#L139) | A condition decides whether @trpc/server#TRPCError runs |
| 125 | `TRPC-012` | [src/server/routers/planner.ts:151](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L151) | A condition decides whether @trpc/server#TRPCError runs |
| 126 | `TRPC-012` | [src/server/routers/planner.ts:262](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L262) | A condition decides whether @trpc/server#TRPCError runs |
| 127 | `TRPC-012` | [src/server/routers/planner.ts:317](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L317) | A condition decides whether @trpc/server#TRPCError runs |
| 128 | `TRPC-012` | [src/server/routers/planner.ts:331](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L331) | A condition decides whether @trpc/server#TRPCError runs |
| 129 | `TRPC-012` | [src/server/routers/planner.ts:347](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L347) | A condition decides whether @trpc/server#TRPCError runs |
| 130 | `TRPC-012` | [src/server/routers/planner.ts:375](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L375) | A condition decides whether @trpc/server#TRPCError runs |
| 131 | `TRPC-012` | [src/server/routers/planner.ts:377](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/planner.ts#L377) | A condition decides whether @trpc/server#TRPCError runs |
| 132 | `TRPC-012` | [src/server/routers/protocol.ts:57](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/protocol.ts#L57) | A condition decides whether @trpc/server#TRPCError runs |
| 133 | `TRPC-012` | [src/server/routers/schedules.ts:48](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/schedules.ts#L48) | A condition decides whether @trpc/server#TRPCError runs |
| 134 | `TRPC-012` | [src/server/routers/schedules.ts:112](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/schedules.ts#L112) | A condition decides whether @trpc/server#TRPCError runs |
| 135 | `TRPC-012` | [src/server/routers/sensors.ts:28](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/sensors.ts#L28) | A condition decides whether @trpc/server#TRPCError runs |
| 136 | `TRPC-012` | [src/server/routers/tank.ts:45](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/tank.ts#L45) | A condition decides whether @trpc/server#TRPCError runs |
| 137 | `TRPC-012` | [src/server/routers/vision.ts:144](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/vision.ts#L144) | A condition decides whether @trpc/server#TRPCError runs |
| 138 | `TRPC-012` | [src/server/routers/vision.ts:158](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/vision.ts#L158) | A condition decides whether @trpc/server#TRPCError runs |
| 139 | `TRPC-012` | [src/server/routers/vision.ts:201](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/vision.ts#L201) | A condition decides whether @trpc/server#TRPCError runs |
| 140 | `TRPC-012` | [src/server/routers/vision.ts:284](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/vision.ts#L284) | A condition decides whether @trpc/server#TRPCError runs |
| 141 | `TRPC-012` | [src/server/routers/vision.ts:503](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/vision.ts#L503) | A condition decides whether @trpc/server#TRPCError runs |
| 142 | `ZOD-027` | [src/server/routers/vision.ts:147](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/vision.ts#L147) | Unresolved argument of zod#z.object |
| 143 | `ZOD-027` | [src/server/routers/vision.ts:148](https://github.com/seedypod/core/blob/6d807af72c53d8f08c137ff2aa66a856ed890161/src/server/routers/vision.ts#L148) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 2,583 | 0 | 831 |
| `zod` | 4.6.7 | 0 | 1,925 | 2 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 569 |
| `@trpc/server` | 11.22.1 | 0 | 102 | 132 | 0 |
| `react` | 19.3.1 | 0 | 135 | 6 | 0 |
| `@tanstack/react-router` | 1.170.46 | 0 | 34 | 2 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 27 | 1 | 0 |
| `@tanstack/react-query` | 5.105.0 | 0 | 7 | 0 | 0 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 7 |
| `react-dom` | 19.3.1 | 0 | 2 | 0 | 0 |
| `hono` | 4.13.14 | 0 | 0 | 0 | 1 |
| `vite` | 7.3.7 | 0 | 0 | 0 | 1 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **4,815** | **143** | **1,409** |

<details>
<summary>Results by rule (64 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 27 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 1 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 1 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 2 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 46 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 16 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 67 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 801 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 32 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 801 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 32 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 801 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 2 | 0 | 30 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 66 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 15 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 801 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 32 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 3 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 30 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 32 | 45 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 34 | 43 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 34 | 43 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 76 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 261 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 64 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 112 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 55 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 9 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 5 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 8 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 4 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 368 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 153 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 178 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 1,194 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `hono` 4.13.14 (rules cover 5.x), `vite` 7.3.7 (rules cover 8.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 60 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@eslint/js`, `@fontsource-variable/hanken-grotesk`, `@fontsource/ibm-plex-mono`, `@homebridge/ciao`, `@hono/node-server`, `@hono/node-ws`, `@hono/trpc-server`, `@modelcontextprotocol/sdk`, `@playwright/test`, `@semantic-release/commit-analyzer`, `@semantic-release/github`, `@semantic-release/release-notes-generator`, `@stryker-mutator/core`, `@stryker-mutator/typescript-checker`, `@stryker-mutator/vitest-runner`, `@stylistic/eslint-plugin`, `@tailwindcss/vite`, `@tanstack/router-plugin`, `@trpc/client`, `@trpc/react-query`, `@types/better-sqlite3`, `@types/node`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@types/three`, `@vitest/coverage-v8`, `aedes`, `aws4fetch`, `better-sqlite3`, `class-variance-authority`, `clsx`, `concurrently`, `conventional-changelog-conventionalcommits`, `cron-parser`, `drizzle-kit`, `esbuild`, `eslint`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `fake-indexeddb`, `globals`, `hap-nodejs`, `jpeg-js`, `jsdom`, `lint-staged`, `lucide-react`, `mqtt`, `qrcode`, `semantic-release`, `shadcn`, `superjson`, `tailwind-merge`, `three`, `trpc-to-openapi`, `tsx`, `tw-animate-css`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/seedypod/core.git
cd core
git checkout 6d807af72c53d8f08c137ff2aa66a856ed890161
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
