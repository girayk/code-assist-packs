# cauvang32/tennisranking

The scan reported no problems. 233 of the 481 checks stayed open.

| | |
|---|---|
| Project | [cauvang32/tennisranking](https://github.com/cauvang32/tennisranking) |
| Commit | [`8522fda`](https://github.com/cauvang32/tennisranking/tree/8522fda1c44bbe9dabeca1b44b24915819965882) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 103 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 481 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 212 | The code follows the rule |
| Open | 233 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 36 | The rule does not concern this place or the installed version |
| **Total** | **481** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cauvang32__tennisranking.csv](cauvang32__tennisranking.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 188 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 45 | It is added in a way that the source does not show completely. |
| **Total** | **233** | |

<details>
<summary>All 233 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-003` | [lib/notification-queue.ts:67](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/notification-queue.ts#L67) | A condition decides whether bullmq#Worker runs |
| 2 | `BULLMQ-003` | [lib/notification-queue.ts:113](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/notification-queue.ts#L113) | A condition decides whether bullmq#Worker runs |
| 3 | `BULLMQ-005` | [lib/notification-queue.ts:86](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/notification-queue.ts#L86) | A condition decides whether bullmq#Queue runs |
| 4 | `BULLMQ-006` | [lib/notification-queue.ts:86](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/notification-queue.ts#L86) | A condition decides whether bullmq#Queue runs |
| 5 | `BULLMQ-007` | [lib/notification-queue.ts:86](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/notification-queue.ts#L86) | A condition decides whether bullmq#Queue runs |
| 6 | `BULLMQ-008` | [lib/notification-queue.ts:86](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/notification-queue.ts#L86) | A condition decides whether bullmq#Queue runs |
| 7 | `BULLMQ-016` | [lib/notification-queue.ts:86](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/notification-queue.ts#L86) | A condition decides whether bullmq#Queue runs |
| 8 | `BULLMQ-017` | [lib/notification-queue.ts:86](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/notification-queue.ts#L86) | A condition decides whether bullmq#Queue runs |
| 9 | `CORS-002` | [server.ts:311](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L311) | Cannot verify cors#default origin |
| 10 | `EXPRESS-001` | [server.ts:348](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L348) | A condition decides whether express#default.static runs |
| 11 | `EXPRESS-001` | [server.ts:375](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L375) | A condition decides whether express#default.static runs |
| 12 | `EXPRESS-001` | [server.ts:394](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L394) | A condition decides whether express#default.static runs |
| 13 | `EXPRESS-005` | [server.ts:336](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L336) | Unresolved condition argument of express#default |
| 14 | `EXPRESS-005` | [server.ts:337](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L337) | Unresolved condition argument of express#default |
| 15 | `EXPRESS-005` | [server.ts:341](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L341) | Unresolved condition argument of express#default |
| 16 | `EXPRESS-005` | [server.ts:348](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L348) | A condition decides whether express#default runs |
| 17 | `EXPRESS-005` | [server.ts:374](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L374) | A condition decides whether express#default runs |
| 18 | `EXPRESS-005` | [server.ts:375](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L375) | A condition decides whether express#default runs |
| 19 | `EXPRESS-005` | [server.ts:393](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L393) | A condition decides whether express#default runs |
| 20 | `EXPRESS-005` | [server.ts:394](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L394) | A condition decides whether express#default runs |
| 21 | `EXPRESS-005` | [server.ts:415](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L415) | A condition decides whether express#default runs |
| 22 | `EXPRESS-005` | [server.ts:512](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L512) | Unresolved condition argument of express#default |
| 23 | `EXPRESS-005` | [server.ts:513](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L513) | Unresolved condition argument of express#default |
| 24 | `EXPRESS-005` | [server.ts:514](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L514) | Unresolved condition argument of express#default |
| 25 | `EXPRESS-005` | [server.ts:515](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L515) | Unresolved condition argument of express#default |
| 26 | `EXPRESS-005` | [server.ts:516](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L516) | Unresolved condition argument of express#default |
| 27 | `EXPRESS-005` | [server.ts:517](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L517) | Unresolved condition argument of express#default |
| 28 | `EXPRESS-005` | [server.ts:518](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L518) | Unresolved condition argument of express#default |
| 29 | `EXPRESS-005` | [server.ts:519](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L519) | Unresolved condition argument of express#default |
| 30 | `EXPRESS-005` | [server.ts:520](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L520) | Unresolved condition argument of express#default |
| 31 | `EXPRESS-005` | [server.ts:523](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L523) | Unresolved condition argument of express#default |
| 32 | `EXPRESS-005` | [server.ts:524](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L524) | Unresolved condition argument of express#default |
| 33 | `EXPRESS-005` | [server.ts:525](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L525) | Unresolved condition argument of express#default |
| 34 | `EXPRESS-005` | [server.ts:527](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L527) | Unresolved condition argument of express#default |
| 35 | `EXPRESS-005` | [tests/unit/cups-route.test.ts:38](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/tests/unit/cups-route.test.ts#L38) | Unresolved condition argument of express#default |
| 36 | `EXPRESS-005` | [tests/unit/upload-access-control.test.ts:112](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/tests/unit/upload-access-control.test.ts#L112) | Unresolved condition argument of express#default |
| 37 | `EXPRESS-005` | [tests/unit/upload-access-control.test.ts:113](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/tests/unit/upload-access-control.test.ts#L113) | Unresolved condition argument of express#default |
| 38 | `EXPRESS-007` | [routes/health.ts:44](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/health.ts#L44) | A condition decides whether express#Router runs |
| 39 | `EXPRESS-007` | [routes/health.ts:66](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/health.ts#L66) | Unresolved argument of express#Router |
| 40 | `EXPRESS-007` | [routes/health.ts:80](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/health.ts#L80) | Unresolved argument of express#Router |
| 41 | `EXPRESS-007` | [routes/health.ts:164](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/health.ts#L164) | Unresolved argument of express#Router |
| 42 | `EXPRESS-007` | [routes/system.ts:146](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L146) | A condition decides whether express#Router runs |
| 43 | `EXPRESS-007` | [routes/system.ts:149](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L149) | A condition decides whether express#Router runs |
| 44 | `EXPRESS-007` | [routes/system.ts:200](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L200) | A condition decides whether express#Router runs |
| 45 | `EXPRESS-007` | [server.ts:586](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L586) | A condition decides whether express#default runs |
| 46 | `EXPRESS-010` | [server.ts:237](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L237) | Unresolved argument of express#default |
| 47 | `EXPRESS-010` | [server.ts:240](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L240) | Unresolved argument of express#default |
| 48 | `EXPRESS-011` | [server.ts:237](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L237) | Unresolved argument of express#default |
| 49 | `EXPRESS-011` | [server.ts:240](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L240) | Unresolved argument of express#default |
| 50 | `EXPRESS-013` | [routes/health.ts:252](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/health.ts#L252) | Unresolved argument of express#Router |
| 51 | `EXPRESS-013` | [routes/system.ts:114](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L114) | Unresolved argument of express#Router |
| 52 | `EXPRESS-014` | [server.ts:570](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L570) | A condition decides whether express#default runs |
| 53 | `EXPRESS-014` | [server.ts:575](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L575) | A condition decides whether express#default runs |
| 54 | `EXPRESS-015` | [routes/admin.ts:130](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/admin.ts#L130) | Unresolved argument of express#Router |
| 55 | `EXPRESS-015` | [routes/system.ts:216](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L216) | Unresolved argument of express#Router |
| 56 | `EXPRESS-015` | [routes/system.ts:219](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L219) | Unresolved argument of express#Router |
| 57 | `EXPRESS-015` | [routes/system.ts:219](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L219) | Unresolved argument of express#Router |
| 58 | `EXPRESS-015` | [routes/system.ts:220](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L220) | Unresolved argument of express#Router |
| 59 | `EXPRESS-015` | [routes/system.ts:220](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L220) | Unresolved argument of express#Router |
| 60 | `EXPRESS-015` | [routes/system.ts:221](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L221) | Unresolved argument of express#Router |
| 61 | `EXPRESS-015` | [routes/system.ts:221](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L221) | Unresolved argument of express#Router |
| 62 | `EXPRESS-015` | [routes/system.ts:225](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L225) | Unresolved argument of express#Router |
| 63 | `EXPRESS-015` | [routes/system.ts:226](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L226) | Unresolved argument of express#Router |
| 64 | `EXPRESS-015` | [routes/system.ts:227](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L227) | Unresolved argument of express#Router |
| 65 | `EXPRESS-019` | [server.ts:348](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L348) | A condition decides whether express#default.static runs |
| 66 | `EXPRESS-019` | [server.ts:375](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L375) | A condition decides whether express#default.static runs |
| 67 | `EXPRESS-019` | [server.ts:394](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L394) | A condition decides whether express#default.static runs |
| 68 | `EXPRESS-021` | [server.ts:570](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L570) | A condition decides whether express#default runs |
| 69 | `EXPRESS-021` | [server.ts:575](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L575) | A condition decides whether express#default runs |
| 70 | `EXPRESS-022` | [routes/admin.ts:33](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/admin.ts#L33) | Unresolved argument of express#Router |
| 71 | `EXPRESS-022` | [routes/admin.ts:50](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/admin.ts#L50) | Unresolved argument of express#Router |
| 72 | `EXPRESS-022` | [routes/admin.ts:81](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/admin.ts#L81) | Unresolved argument of express#Router |
| 73 | `EXPRESS-022` | [routes/admin.ts:119](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/admin.ts#L119) | Unresolved argument of express#Router |
| 74 | `EXPRESS-022` | [routes/admin.ts:143](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/admin.ts#L143) | Unresolved argument of express#Router |
| 75 | `EXPRESS-022` | [routes/admin.ts:184](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/admin.ts#L184) | Unresolved argument of express#Router |
| 76 | `EXPRESS-022` | [routes/admin.ts:211](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/admin.ts#L211) | Unresolved argument of express#Router |
| 77 | `EXPRESS-022` | [routes/admin.ts:226](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/admin.ts#L226) | Unresolved argument of express#Router |
| 78 | `EXPRESS-022` | [routes/admin.ts:241](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/admin.ts#L241) | Unresolved argument of express#Router |
| 79 | `EXPRESS-022` | [routes/auth-inline.ts:48](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/auth-inline.ts#L48) | Unresolved argument of express#Router |
| 80 | `EXPRESS-022` | [routes/auth-inline.ts:56](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/auth-inline.ts#L56) | Unresolved argument of express#Router |
| 81 | `EXPRESS-022` | [routes/auth-inline.ts:169](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/auth-inline.ts#L169) | Unresolved argument of express#Router |
| 82 | `EXPRESS-022` | [routes/auth-inline.ts:200](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/auth-inline.ts#L200) | Unresolved argument of express#Router |
| 83 | `EXPRESS-022` | [routes/auth-inline.ts:209](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/auth-inline.ts#L209) | Unresolved argument of express#Router |
| 84 | `EXPRESS-022` | [routes/backup.ts:297](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/backup.ts#L297) | Unresolved argument of express#Router |
| 85 | `EXPRESS-022` | [routes/backup.ts:325](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/backup.ts#L325) | Unresolved argument of express#Router |
| 86 | `EXPRESS-022` | [routes/backup.ts:365](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/backup.ts#L365) | Unresolved argument of express#Router |
| 87 | `EXPRESS-022` | [routes/backup.ts:384](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/backup.ts#L384) | Unresolved argument of express#Router |
| 88 | `EXPRESS-022` | [routes/backup.ts:573](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/backup.ts#L573) | Unresolved argument of express#Router |
| 89 | `EXPRESS-022` | [routes/backup.ts:605](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/backup.ts#L605) | Unresolved argument of express#Router |
| 90 | `EXPRESS-022` | [routes/backup.ts:628](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/backup.ts#L628) | Unresolved argument of express#Router |
| 91 | `EXPRESS-022` | [routes/cups.ts:71](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L71) | Unresolved argument of express#Router |
| 92 | `EXPRESS-022` | [routes/cups.ts:79](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L79) | Unresolved argument of express#Router |
| 93 | `EXPRESS-022` | [routes/cups.ts:88](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L88) | Unresolved argument of express#Router |
| 94 | `EXPRESS-022` | [routes/cups.ts:98](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L98) | Unresolved argument of express#Router |
| 95 | `EXPRESS-022` | [routes/cups.ts:115](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L115) | Unresolved argument of express#Router |
| 96 | `EXPRESS-022` | [routes/cups.ts:131](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L131) | Unresolved argument of express#Router |
| 97 | `EXPRESS-022` | [routes/cups.ts:183](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L183) | Unresolved argument of express#Router |
| 98 | `EXPRESS-022` | [routes/cups.ts:239](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L239) | Unresolved argument of express#Router |
| 99 | `EXPRESS-022` | [routes/cups.ts:259](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L259) | Unresolved argument of express#Router |
| 100 | `EXPRESS-022` | [routes/cups.ts:303](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L303) | Unresolved argument of express#Router |
| 101 | `EXPRESS-022` | [routes/cups.ts:317](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L317) | Unresolved argument of express#Router |
| 102 | `EXPRESS-022` | [routes/cups.ts:359](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L359) | Unresolved argument of express#Router |
| 103 | `EXPRESS-022` | [routes/cups.ts:386](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L386) | Unresolved argument of express#Router |
| 104 | `EXPRESS-022` | [routes/cups.ts:415](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L415) | Unresolved argument of express#Router |
| 105 | `EXPRESS-022` | [routes/cups.ts:447](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L447) | Unresolved argument of express#Router |
| 106 | `EXPRESS-022` | [routes/cups.ts:478](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L478) | Unresolved argument of express#Router |
| 107 | `EXPRESS-022` | [routes/cups.ts:531](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L531) | Unresolved argument of express#Router |
| 108 | `EXPRESS-022` | [routes/cups.ts:566](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L566) | Unresolved argument of express#Router |
| 109 | `EXPRESS-022` | [routes/cups.ts:611](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L611) | Unresolved argument of express#Router |
| 110 | `EXPRESS-022` | [routes/cups.ts:671](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L671) | Unresolved argument of express#Router |
| 111 | `EXPRESS-022` | [routes/cups.ts:699](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L699) | Unresolved argument of express#Router |
| 112 | `EXPRESS-022` | [routes/cups.ts:730](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L730) | Unresolved argument of express#Router |
| 113 | `EXPRESS-022` | [routes/cups.ts:767](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L767) | Unresolved argument of express#Router |
| 114 | `EXPRESS-022` | [routes/devices.ts:23](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/devices.ts#L23) | Unresolved argument of express#Router |
| 115 | `EXPRESS-022` | [routes/export.ts:40](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/export.ts#L40) | Unresolved argument of express#Router |
| 116 | `EXPRESS-022` | [routes/export.ts:49](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/export.ts#L49) | Unresolved argument of express#Router |
| 117 | `EXPRESS-022` | [routes/export.ts:67](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/export.ts#L67) | Unresolved argument of express#Router |
| 118 | `EXPRESS-022` | [routes/export.ts:91](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/export.ts#L91) | Unresolved argument of express#Router |
| 119 | `EXPRESS-022` | [routes/health.ts:42](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/health.ts#L42) | Unresolved argument of express#Router |
| 120 | `EXPRESS-022` | [routes/health.ts:62](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/health.ts#L62) | Unresolved argument of express#Router |
| 121 | `EXPRESS-022` | [routes/health.ts:72](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/health.ts#L72) | Unresolved argument of express#Router |
| 122 | `EXPRESS-022` | [routes/health.ts:101](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/health.ts#L101) | Unresolved argument of express#Router |
| 123 | `EXPRESS-022` | [routes/health.ts:169](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/health.ts#L169) | Unresolved argument of express#Router |
| 124 | `EXPRESS-022` | [routes/health.ts:188](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/health.ts#L188) | Unresolved argument of express#Router |
| 125 | `EXPRESS-022` | [routes/health.ts:210](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/health.ts#L210) | Unresolved argument of express#Router |
| 126 | `EXPRESS-022` | [routes/images.ts:97](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L97) | Unresolved argument of express#Router |
| 127 | `EXPRESS-022` | [routes/images.ts:109](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L109) | Unresolved argument of express#Router |
| 128 | `EXPRESS-022` | [routes/images.ts:122](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L122) | Unresolved argument of express#Router |
| 129 | `EXPRESS-022` | [routes/images.ts:156](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L156) | Unresolved argument of express#Router |
| 130 | `EXPRESS-022` | [routes/images.ts:206](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L206) | Unresolved argument of express#Router |
| 131 | `EXPRESS-022` | [routes/images.ts:233](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L233) | Unresolved argument of express#Router |
| 132 | `EXPRESS-022` | [routes/images.ts:265](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L265) | Unresolved argument of express#Router |
| 133 | `EXPRESS-022` | [routes/images.ts:319](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L319) | Unresolved argument of express#Router |
| 134 | `EXPRESS-022` | [routes/images.ts:349](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L349) | Unresolved argument of express#Router |
| 135 | `EXPRESS-022` | [routes/images.ts:380](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L380) | Unresolved argument of express#Router |
| 136 | `EXPRESS-022` | [routes/matches.ts:25](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/matches.ts#L25) | Unresolved argument of express#Router |
| 137 | `EXPRESS-022` | [routes/matches.ts:78](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/matches.ts#L78) | Unresolved argument of express#Router |
| 138 | `EXPRESS-022` | [routes/matches.ts:91](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/matches.ts#L91) | Unresolved argument of express#Router |
| 139 | `EXPRESS-022` | [routes/matches.ts:104](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/matches.ts#L104) | Unresolved argument of express#Router |
| 140 | `EXPRESS-022` | [routes/matches.ts:197](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/matches.ts#L197) | Unresolved argument of express#Router |
| 141 | `EXPRESS-022` | [routes/matches.ts:255](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/matches.ts#L255) | Unresolved argument of express#Router |
| 142 | `EXPRESS-022` | [routes/matches.ts:322](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/matches.ts#L322) | Unresolved argument of express#Router |
| 143 | `EXPRESS-022` | [routes/matches.ts:343](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/matches.ts#L343) | Unresolved argument of express#Router |
| 144 | `EXPRESS-022` | [routes/matches.ts:353](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/matches.ts#L353) | Unresolved argument of express#Router |
| 145 | `EXPRESS-022` | [routes/matches.ts:368](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/matches.ts#L368) | Unresolved argument of express#Router |
| 146 | `EXPRESS-022` | [routes/matches.ts:489](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/matches.ts#L489) | Unresolved argument of express#Router |
| 147 | `EXPRESS-022` | [routes/players.ts:20](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/players.ts#L20) | Unresolved argument of express#Router |
| 148 | `EXPRESS-022` | [routes/players.ts:30](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/players.ts#L30) | Unresolved argument of express#Router |
| 149 | `EXPRESS-022` | [routes/players.ts:60](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/players.ts#L60) | Unresolved argument of express#Router |
| 150 | `EXPRESS-022` | [routes/rankings.ts:9](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/rankings.ts#L9) | Unresolved argument of express#Router |
| 151 | `EXPRESS-022` | [routes/rankings.ts:23](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/rankings.ts#L23) | Unresolved argument of express#Router |
| 152 | `EXPRESS-022` | [routes/rankings.ts:40](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/rankings.ts#L40) | Unresolved argument of express#Router |
| 153 | `EXPRESS-022` | [routes/seasons.ts:22](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/seasons.ts#L22) | Unresolved argument of express#Router |
| 154 | `EXPRESS-022` | [routes/seasons.ts:31](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/seasons.ts#L31) | Unresolved argument of express#Router |
| 155 | `EXPRESS-022` | [routes/seasons.ts:40](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/seasons.ts#L40) | Unresolved argument of express#Router |
| 156 | `EXPRESS-022` | [routes/seasons.ts:50](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/seasons.ts#L50) | Unresolved argument of express#Router |
| 157 | `EXPRESS-022` | [routes/seasons.ts:63](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/seasons.ts#L63) | Unresolved argument of express#Router |
| 158 | `EXPRESS-022` | [routes/seasons.ts:106](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/seasons.ts#L106) | Unresolved argument of express#Router |
| 159 | `EXPRESS-022` | [routes/seasons.ts:148](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/seasons.ts#L148) | Unresolved argument of express#Router |
| 160 | `EXPRESS-022` | [routes/seasons.ts:176](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/seasons.ts#L176) | Unresolved argument of express#Router |
| 161 | `EXPRESS-022` | [routes/seasons.ts:203](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/seasons.ts#L203) | Unresolved argument of express#Router |
| 162 | `EXPRESS-022` | [routes/seasons.ts:222](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/seasons.ts#L222) | Unresolved argument of express#Router |
| 163 | `EXPRESS-022` | [routes/seasons.ts:241](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/seasons.ts#L241) | Unresolved argument of express#Router |
| 164 | `EXPRESS-022` | [routes/seasons.ts:266](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/seasons.ts#L266) | Unresolved argument of express#Router |
| 165 | `EXPRESS-022` | [routes/seasons.ts:290](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/seasons.ts#L290) | Unresolved argument of express#Router |
| 166 | `EXPRESS-022` | [routes/seasons.ts:304](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/seasons.ts#L304) | Unresolved argument of express#Router |
| 167 | `EXPRESS-022` | [routes/system.ts:36](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L36) | Unresolved argument of express#Router |
| 168 | `EXPRESS-022` | [routes/system.ts:41](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L41) | Unresolved argument of express#Router |
| 169 | `EXPRESS-022` | [routes/system.ts:47](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L47) | Unresolved argument of express#Router |
| 170 | `EXPRESS-022` | [routes/system.ts:52](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L52) | Unresolved argument of express#Router |
| 171 | `EXPRESS-022` | [routes/system.ts:135](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L135) | Unresolved argument of express#Router |
| 172 | `EXPRESS-022` | [routes/system.ts:188](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L188) | Unresolved argument of express#Router |
| 173 | `EXPRESS-022` | [routes/system.ts:198](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/system.ts#L198) | Unresolved argument of express#Router |
| 174 | `EXPRESS-022` | [routes/users.ts:22](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/users.ts#L22) | Unresolved argument of express#Router |
| 175 | `EXPRESS-022` | [routes/users.ts:36](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/users.ts#L36) | Unresolved argument of express#Router |
| 176 | `EXPRESS-022` | [routes/users.ts:55](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/users.ts#L55) | Unresolved argument of express#Router |
| 177 | `EXPRESS-022` | [routes/users.ts:136](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/users.ts#L136) | Unresolved argument of express#Router |
| 178 | `EXPRESS-022` | [routes/users.ts:217](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/users.ts#L217) | Unresolved argument of express#Router |
| 179 | `EXPRESS-022` | [routes/users.ts:251](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/users.ts#L251) | Unresolved argument of express#Router |
| 180 | `EXPRESS-022` | [server.ts:541](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L541) | Unresolved argument of express#default |
| 181 | `EXPRESS-022` | [server.ts:548](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L548) | Unresolved argument of express#default |
| 182 | `EXPRESS-022` | [server.ts:558](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L558) | Unresolved argument of express#default |
| 183 | `EXPRESS-022` | [server.ts:568](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L568) | Unresolved argument of express#default |
| 184 | `EXPRESS-022` | [server.ts:573](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L573) | Unresolved argument of express#default |
| 185 | `EXPRESS-022` | [server.ts:581](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L581) | Unresolved argument of express#default |
| 186 | `EXPRESS-022` | [server.ts:586](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/server.ts#L586) | Unresolved argument of express#default |
| 187 | `IOREDIS-009` | [lib/redis-cache.ts:110](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/redis-cache.ts#L110) | Cannot verify ioredis#default protocol |
| 188 | `IOREDIS-009` | [middleware/rate-limiter.ts:49](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/middleware/rate-limiter.ts#L49) | Cannot verify ioredis#default protocol |
| 189 | `IOREDIS-010` | [lib/redis-cache.ts:110](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/redis-cache.ts#L110) | Cannot verify ioredis#default sentinels |
| 190 | `IOREDIS-010` | [middleware/rate-limiter.ts:49](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/middleware/rate-limiter.ts#L49) | Cannot verify ioredis#default sentinels |
| 191 | `IOREDIS-016` | [lib/redis-cache.ts:110](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/redis-cache.ts#L110) | Cannot verify ioredis#default retryStrategy |
| 192 | `IOREDIS-016` | [middleware/rate-limiter.ts:49](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/middleware/rate-limiter.ts#L49) | Cannot verify ioredis#default retryStrategy |
| 193 | `IOREDIS-017` | [lib/redis-cache.ts:110](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/redis-cache.ts#L110) | Cannot verify ioredis#default maxRetriesPerRequest |
| 194 | `IOREDIS-017` | [middleware/rate-limiter.ts:49](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/middleware/rate-limiter.ts#L49) | Cannot verify ioredis#default maxRetriesPerRequest |
| 195 | `IOREDIS-019` | [lib/redis-cache.ts:110](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/redis-cache.ts#L110) | Cannot verify ioredis#default himportFieldsets |
| 196 | `IOREDIS-019` | [middleware/rate-limiter.ts:49](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/middleware/rate-limiter.ts#L49) | Cannot verify ioredis#default himportFieldsets |
| 197 | `JWT-002` | [lib/jwt-encryption.ts:108](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L108) | Unresolved condition argument of jsonwebtoken#default.sign |
| 198 | `JWT-002` | [lib/jwt-encryption.ts:133](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L133) | Unresolved condition argument of jsonwebtoken#default.sign |
| 199 | `JWT-003` | [lib/jwt-encryption.ts:195](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L195) | A condition decides whether jsonwebtoken#default.verify runs |
| 200 | `JWT-003` | [lib/jwt-encryption.ts:199](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L199) | A condition decides whether jsonwebtoken#default.verify runs |
| 201 | `JWT-004` | [lib/jwt-encryption.ts:195](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L195) | A condition decides whether jsonwebtoken#default.verify runs |
| 202 | `JWT-004` | [lib/jwt-encryption.ts:199](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L199) | A condition decides whether jsonwebtoken#default.verify runs |
| 203 | `JWT-008` | [lib/jwt-encryption.ts:108](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L108) | Cannot verify jsonwebtoken#default.sign algorithm |
| 204 | `JWT-008` | [lib/jwt-encryption.ts:133](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L133) | Cannot verify jsonwebtoken#default.sign algorithm |
| 205 | `JWT-009` | [lib/jwt-encryption.ts:195](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L195) | A condition decides whether jsonwebtoken#default.verify runs |
| 206 | `JWT-009` | [lib/jwt-encryption.ts:199](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L199) | A condition decides whether jsonwebtoken#default.verify runs |
| 207 | `JWT-010` | [lib/jwt-encryption.ts:195](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L195) | A condition decides whether jsonwebtoken#default.verify runs |
| 208 | `JWT-010` | [lib/jwt-encryption.ts:199](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L199) | A condition decides whether jsonwebtoken#default.verify runs |
| 209 | `JWT-013` | [lib/jwt-encryption.ts:195](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L195) | A condition decides whether jsonwebtoken#default.verify runs |
| 210 | `JWT-013` | [lib/jwt-encryption.ts:199](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L199) | A condition decides whether jsonwebtoken#default.verify runs |
| 211 | `JWT-014` | [lib/jwt-encryption.ts:195](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L195) | A condition decides whether jsonwebtoken#default.verify runs |
| 212 | `JWT-014` | [lib/jwt-encryption.ts:199](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L199) | A condition decides whether jsonwebtoken#default.verify runs |
| 213 | `JWT-016` | [lib/jwt-encryption.ts:195](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L195) | A condition decides whether jsonwebtoken#default.verify runs |
| 214 | `JWT-016` | [lib/jwt-encryption.ts:199](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L199) | A condition decides whether jsonwebtoken#default.verify runs |
| 215 | `JWT-017` | [lib/jwt-encryption.ts:195](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L195) | A condition decides whether jsonwebtoken#default.verify runs |
| 216 | `JWT-017` | [lib/jwt-encryption.ts:199](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/lib/jwt-encryption.ts#L199) | A condition decides whether jsonwebtoken#default.verify runs |
| 217 | `MULTER-002` | [routes/images.ts:46](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L46) | Unresolved argument of multer#default |
| 218 | `MULTER-003` | [routes/images.ts:46](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L46) | Cannot verify multer#default streamHandler |
| 219 | `MULTER-003` | [routes/images.ts:47](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L47) | Cannot verify multer#default streamHandler |
| 220 | `MULTER-004` | [routes/backup.ts:600](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/backup.ts#L600) | Cannot verify multer#default limits.fileSize |
| 221 | `MULTER-004` | [routes/cups.ts:42](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/cups.ts#L42) | Cannot verify multer#default limits.fileSize |
| 222 | `MULTER-004` | [routes/images.ts:46](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L46) | Cannot verify multer#default limits.fileSize |
| 223 | `MULTER-004` | [routes/images.ts:47](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L47) | Cannot verify multer#default limits.fileSize |
| 224 | `MULTER-005` | [routes/images.ts:46](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L46) | Cannot verify multer#default limits.parts |
| 225 | `MULTER-005` | [routes/images.ts:47](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L47) | Cannot verify multer#default limits.parts |
| 226 | `MULTER-006` | [routes/images.ts:46](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L46) | Cannot verify multer#default limits.files |
| 227 | `MULTER-006` | [routes/images.ts:47](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L47) | Cannot verify multer#default limits.files |
| 228 | `MULTER-007` | [routes/images.ts:46](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L46) | Cannot verify multer#default limits.fields |
| 229 | `MULTER-007` | [routes/images.ts:47](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L47) | Cannot verify multer#default limits.fields |
| 230 | `MULTER-008` | [routes/images.ts:46](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L46) | Cannot verify multer#default limits |
| 231 | `MULTER-008` | [routes/images.ts:47](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L47) | Cannot verify multer#default limits |
| 232 | `MULTER-009` | [routes/images.ts:46](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L46) | Cannot verify multer#default fileFilter |
| 233 | `MULTER-009` | [routes/images.ts:47](https://github.com/cauvang32/tennisranking/blob/8522fda1c44bbe9dabeca1b44b24915819965882/routes/images.ts#L47) | Cannot verify multer#default fileFilter |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.3.0 | 0 | 45 | 177 | 5 |
| `@testing-library/react` | 16.3.2 | 0 | 48 | 0 | 9 |
| `react` | 19.3.1 | 0 | 56 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 12 | 20 | 0 |
| `multer` | 2.5.0 | 0 | 15 | 17 | 0 |
| `bullmq` | 6.7.13 | 0 | 4 | 8 | 4 |
| `helmet` | 8.3.1 | 0 | 0 | 0 | 14 |
| `vitest` | 5.1.2 | 0 | 14 | 0 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 10 | 0 | 2 |
| `ioredis` | 6.1.1 | 0 | 0 | 10 | 2 |
| `pg` | 8.23.1 | 0 | 6 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 1 | 1 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **212** | **233** | **36** |

<details>
<summary>Results by rule (90 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 2 | 0 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 2 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 1 | 1 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 1 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 1 | 1 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 1 | 1 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 1 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 1 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 3 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 17 | 25 | 2 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 22 | 8 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 2 | 0 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 2 | 0 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 2 | 0 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 2 | 0 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 0 | 11 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 6 | 0 | 3 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 3 | 0 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 2 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 117 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 2 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 2 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 2 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 2 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 2 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 2 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 2 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 2 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 2 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 2 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 2 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 2 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 3 | 1 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 2 | 2 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 4 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 2 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 2 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 2 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 2 | 2 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 2 | 2 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 1 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 1 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 1 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 1 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 1 | 0 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 11 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 31 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 9 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 9 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 9 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 7 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 14 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 9 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 14 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.1 (rules cover 9.x).
- **No matching code.** The rules for `cookie-parser`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 38 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@testing-library/jest-dom`, `@types/bcrypt`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/pg`, `@types/pg-cursor`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `bcrypt`, `compression`, `concurrently`, `csrf`, `dotenv`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `express-rate-limit`, `express-session`, `express-validator`, `firebase-admin`, `globals`, `jsdom`, `pg-cursor`, `pm2`, `rate-limit-redis`, `rollup-plugin-visualizer`, `rotating-file-stream`, `tsx`, `typescript`, `ua-parser-js`, `winston`, `write-excel-file`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cauvang32/tennisranking.git
cd tennisranking
git checkout 8522fda1c44bbe9dabeca1b44b24915819965882
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
