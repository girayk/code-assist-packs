# bperel/socket-call

The scan reported no problems. 75 of the 100 checks stayed open.

| | |
|---|---|
| Project | [bperel/socket-call](https://github.com/bperel/socket-call) |
| Commit | [`b5a1530`](https://github.com/bperel/socket-call/tree/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 12 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 100 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 25 | The code follows the rule |
| Open | 75 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **100** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bperel__socket-call.csv](bperel__socket-call.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 75 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **75** | |

<details>
<summary>All 75 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [server/valibot.ts:122](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/valibot.ts#L122) | Cannot verify valibot#safeParse ~run |
| 2 | `VALIBOT-007` | [demo/server/user.ts:37](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/demo/server/user.ts#L37) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-007` | [demo/server/user.ts:38](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/demo/server/user.ts#L38) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [server/tests/dispatcher.test.ts:115](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L115) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [server/tests/dispatcher.test.ts:116](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L116) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [server/tests/dispatcher.test.ts:129](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L129) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [server/tests/dispatcher.test.ts:130](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L130) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [server/tests/dispatcher.test.ts:146](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L146) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [server/tests/dispatcher.test.ts:156](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L156) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [server/tests/dispatcher.test.ts:230](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L230) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [server/tests/dispatcher.test.ts:244](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L244) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [server/tests/dispatcher.test.ts:263](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L263) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [server/tests/dispatcher.test.ts:264](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L264) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-007` | [server/tests/dispatcher.test.ts:279](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L279) | Cannot verify valibot#pipe ~run |
| 15 | `VALIBOT-007` | [server/tests/dispatcher.test.ts:291](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L291) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [server/tests/dispatcher.test.ts:303](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L303) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [server/tests/dispatcher.test.ts:314](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L314) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-007` | [server/tests/dispatcher.test.ts:315](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L315) | Cannot verify valibot#pipe ~run |
| 19 | `VALIBOT-007` | [server/tests/dispatcher.test.ts:328](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L328) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-007` | [server/tests/dispatcher.test.ts:342](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L342) | Cannot verify valibot#pipe ~run |
| 21 | `VALIBOT-007` | [server/tests/types.test-d.ts:16](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L16) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-007` | [server/tests/types.test-d.ts:17](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L17) | Cannot verify valibot#pipe ~run |
| 23 | `VALIBOT-007` | [server/tests/types.test-d.ts:81](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L81) | Cannot verify valibot#pipe ~run |
| 24 | `VALIBOT-007` | [server/tests/types.test-d.ts:116](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L116) | Cannot verify valibot#pipe ~run |
| 25 | `VALIBOT-007` | [server/tests/types.test-d.ts:134](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L134) | Cannot verify valibot#pipe ~run |
| 26 | `VALIBOT-007` | [server/tests/types.test-d.ts:135](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L135) | Cannot verify valibot#pipe ~run |
| 27 | `VALIBOT-007` | [server/tests/types.test-d.ts:148](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L148) | Cannot verify valibot#pipe ~run |
| 28 | `VALIBOT-008` | [demo/server/user.ts:37](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/demo/server/user.ts#L37) | Unresolved argument of valibot#pipe |
| 29 | `VALIBOT-008` | [demo/server/user.ts:38](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/demo/server/user.ts#L38) | Unresolved argument of valibot#pipe |
| 30 | `VALIBOT-008` | [server/tests/dispatcher.test.ts:115](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L115) | Unresolved argument of valibot#pipe |
| 31 | `VALIBOT-008` | [server/tests/dispatcher.test.ts:116](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L116) | Unresolved argument of valibot#pipe |
| 32 | `VALIBOT-008` | [server/tests/dispatcher.test.ts:129](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L129) | Unresolved argument of valibot#pipe |
| 33 | `VALIBOT-008` | [server/tests/dispatcher.test.ts:130](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L130) | Unresolved argument of valibot#pipe |
| 34 | `VALIBOT-008` | [server/tests/dispatcher.test.ts:146](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L146) | Unresolved argument of valibot#pipe |
| 35 | `VALIBOT-008` | [server/tests/dispatcher.test.ts:156](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L156) | Unresolved argument of valibot#pipe |
| 36 | `VALIBOT-008` | [server/tests/dispatcher.test.ts:230](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L230) | Unresolved argument of valibot#pipe |
| 37 | `VALIBOT-008` | [server/tests/dispatcher.test.ts:244](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L244) | Unresolved argument of valibot#pipe |
| 38 | `VALIBOT-008` | [server/tests/dispatcher.test.ts:263](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L263) | Unresolved argument of valibot#pipe |
| 39 | `VALIBOT-008` | [server/tests/dispatcher.test.ts:264](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L264) | Unresolved argument of valibot#pipe |
| 40 | `VALIBOT-008` | [server/tests/dispatcher.test.ts:279](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L279) | Unresolved argument of valibot#pipe |
| 41 | `VALIBOT-008` | [server/tests/dispatcher.test.ts:291](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L291) | Unresolved argument of valibot#pipe |
| 42 | `VALIBOT-008` | [server/tests/dispatcher.test.ts:303](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L303) | Unresolved argument of valibot#pipe |
| 43 | `VALIBOT-008` | [server/tests/dispatcher.test.ts:314](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L314) | Unresolved argument of valibot#pipe |
| 44 | `VALIBOT-008` | [server/tests/dispatcher.test.ts:315](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L315) | Unresolved argument of valibot#pipe |
| 45 | `VALIBOT-008` | [server/tests/dispatcher.test.ts:328](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L328) | Unresolved argument of valibot#pipe |
| 46 | `VALIBOT-008` | [server/tests/dispatcher.test.ts:342](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L342) | Unresolved argument of valibot#pipe |
| 47 | `VALIBOT-008` | [server/tests/types.test-d.ts:16](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L16) | Unresolved argument of valibot#pipe |
| 48 | `VALIBOT-008` | [server/tests/types.test-d.ts:17](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L17) | Unresolved argument of valibot#pipe |
| 49 | `VALIBOT-008` | [server/tests/types.test-d.ts:81](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L81) | Unresolved argument of valibot#pipe |
| 50 | `VALIBOT-008` | [server/tests/types.test-d.ts:116](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L116) | Unresolved argument of valibot#pipe |
| 51 | `VALIBOT-008` | [server/tests/types.test-d.ts:134](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L134) | Unresolved argument of valibot#pipe |
| 52 | `VALIBOT-008` | [server/tests/types.test-d.ts:135](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L135) | Unresolved argument of valibot#pipe |
| 53 | `VALIBOT-008` | [server/tests/types.test-d.ts:148](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L148) | Unresolved argument of valibot#pipe |
| 54 | `VALIBOT-013` | [server/tests/dispatcher.test.ts:156](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L156) | Unresolved argument of valibot#transform |
| 55 | `VALIBOT-015` | [demo/server/user.ts:64](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/demo/server/user.ts#L64) | Cannot verify valibot#optional ~run |
| 56 | `VALIBOT-015` | [server/tests/dispatcher.test.ts:168](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L168) | Cannot verify valibot#optional ~run |
| 57 | `VALIBOT-015` | [server/tests/dispatcher.test.ts:179](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L179) | Cannot verify valibot#optional ~run |
| 58 | `VALIBOT-015` | [server/tests/dispatcher.test.ts:190](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L190) | Cannot verify valibot#optional ~run |
| 59 | `VALIBOT-015` | [server/tests/dispatcher.test.ts:191](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L191) | Cannot verify valibot#optional ~run |
| 60 | `VALIBOT-015` | [server/tests/dispatcher.test.ts:210](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/dispatcher.test.ts#L210) | Cannot verify valibot#optional ~run |
| 61 | `VALIBOT-015` | [server/tests/types.test-d.ts:161](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L161) | Cannot verify valibot#optional ~run |
| 62 | `VALIBOT-015` | [server/tests/types.test-d.ts:174](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L174) | Cannot verify valibot#optional ~run |
| 63 | `VALIBOT-015` | [server/tests/types.test-d.ts:186](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L186) | Cannot verify valibot#optional ~run |
| 64 | `VALIBOT-015` | [server/tests/types.test-d.ts:187](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L187) | Cannot verify valibot#optional ~run |
| 65 | `VALIBOT-015` | [server/tests/types.test-d.ts:197](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L197) | Cannot verify valibot#optional ~run |
| 66 | `VALIBOT-015` | [server/tests/types.test-d.ts:198](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L198) | Cannot verify valibot#optional ~run |
| 67 | `VALIBOT-015` | [server/tests/types.test-d.ts:208](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L208) | Cannot verify valibot#optional ~run |
| 68 | `VALIBOT-015` | [server/tests/types.test-d.ts:210](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L210) | Cannot verify valibot#optional ~run |
| 69 | `VALIBOT-015` | [server/tests/types.test-d.ts:211](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L211) | Cannot verify valibot#optional ~run |
| 70 | `VALIBOT-015` | [server/tests/types.test-d.ts:225](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L225) | Cannot verify valibot#optional ~run |
| 71 | `VALIBOT-015` | [server/tests/types.test-d.ts:226](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L226) | Cannot verify valibot#optional ~run |
| 72 | `VALIBOT-015` | [server/tests/types.test-d.ts:240](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L240) | Cannot verify valibot#nullish ~run |
| 73 | `VALIBOT-015` | [server/tests/types.test-d.ts:250](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L250) | Cannot verify valibot#optional ~run |
| 74 | `VALIBOT-015` | [server/tests/types.test-d.ts:259](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L259) | Cannot verify valibot#optional ~run |
| 75 | `VALIBOT-015` | [server/tests/types.test-d.ts:263](https://github.com/bperel/socket-call/blob/b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32/server/tests/types.test-d.ts#L263) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.5.0 | 0 | 21 | 75 | 0 |
| `socket.io` | 4.8.3 | 0 | 4 | 0 | 0 |
| `vite` | 8.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **25** | **75** | **0** |

<details>
<summary>Results by rule (11 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-005`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-008`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/engine.io/lib/server.ts#L971-L981) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 26 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 26 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 19 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 0 | 1 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 21 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 6 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/bun`, `concurrently`, `prettier`, `socket.io-client`, `typescript`, `unstorage`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bperel/socket-call.git
cd socket-call
git checkout b5a1530fb08b41e8fc68d2c8c375fa4b4fec6e32
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
