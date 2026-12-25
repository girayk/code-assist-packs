# Kered13/wits-and-wagers

The scan reported no problems. 168 of the 248 checks stayed open.

| | |
|---|---|
| Project | [Kered13/wits-and-wagers](https://github.com/Kered13/wits-and-wagers), "Wits & Wagers multiplayer web game." |
| Commit | [`926ab11`](https://github.com/Kered13/wits-and-wagers/tree/926ab1148270b16aa20c40054f2708b41aa75d36) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 119 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 248 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 64 | The code follows the rule |
| Open | 168 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 16 | The rule does not concern this place or the installed version |
| **Total** | **248** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Kered13__wits-and-wagers.csv](Kered13__wits-and-wagers.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 162 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **168** | |

<details>
<summary>All 168 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `RXJS-006` | [client/routes/resolvers.ts:56](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/client/routes/resolvers.ts#L56) | A condition decides whether rxjs#firstValueFrom runs |
| 2 | `RXJS-006` | [client/routes/resolvers.ts:86](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/client/routes/resolvers.ts#L86) | A condition decides whether rxjs#firstValueFrom runs |
| 3 | `RXJS-006` | [client/routes/resolvers.ts:92](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/client/routes/resolvers.ts#L92) | A condition decides whether rxjs#firstValueFrom runs |
| 4 | `RXJS-008` | [client/utils/websocket.service.ts:61](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/client/utils/websocket.service.ts#L61) | A condition decides whether rxjs#throwError runs |
| 5 | `VALIBOT-006` | [client/game/game.service.ts:72](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/client/game/game.service.ts#L72) | Cannot verify valibot#safeParse ~run |
| 6 | `VALIBOT-006` | [client/home/home.component.ts:39](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/client/home/home.component.ts#L39) | A condition decides whether valibot#parse runs |
| 7 | `VALIBOT-006` | [client/lobby/lobby.service.ts:47](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/client/lobby/lobby.service.ts#L47) | Cannot verify valibot#assert ~run |
| 8 | `VALIBOT-006` | [client/lobby/lobby.service.ts:82](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/client/lobby/lobby.service.ts#L82) | Cannot verify valibot#safeParse ~run |
| 9 | `VALIBOT-006` | [client/routes/resolvers.ts:47](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/client/routes/resolvers.ts#L47) | A condition decides whether valibot#parse runs |
| 10 | `VALIBOT-006` | [client/routes/resolvers.ts:98](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/client/routes/resolvers.ts#L98) | Cannot verify valibot#parse ~run |
| 11 | `VALIBOT-006` | [client/routes/resolvers.ts:99](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/client/routes/resolvers.ts#L99) | Cannot verify valibot#parse ~run |
| 12 | `VALIBOT-006` | [server/game/betting-phase.test.ts:18](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/game/betting-phase.test.ts#L18) | Cannot verify valibot#parse ~run |
| 13 | `VALIBOT-006` | [server/game/game.test.ts:20](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/game/game.test.ts#L20) | Cannot verify valibot#parse ~run |
| 14 | `VALIBOT-006` | [server/game/game.test.ts:21](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/game/game.test.ts#L21) | Cannot verify valibot#parse ~run |
| 15 | `VALIBOT-006` | [server/game/game.test.ts:22](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/game/game.test.ts#L22) | Cannot verify valibot#parse ~run |
| 16 | `VALIBOT-006` | [server/game/game.test.ts:30](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/game/game.test.ts#L30) | Cannot verify valibot#parse ~run |
| 17 | `VALIBOT-006` | [server/game/game.test.ts:31](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/game/game.test.ts#L31) | Cannot verify valibot#parse ~run |
| 18 | `VALIBOT-006` | [server/game/game.test.ts:59](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/game/game.test.ts#L59) | Cannot verify valibot#parse ~run |
| 19 | `VALIBOT-006` | [server/game/game.test.ts:60](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/game/game.test.ts#L60) | Cannot verify valibot#parse ~run |
| 20 | `VALIBOT-006` | [server/game/question-phase.test.ts:18](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/game/question-phase.test.ts#L18) | Cannot verify valibot#parse ~run |
| 21 | `VALIBOT-006` | [server/lobby/app.ts:112](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/lobby/app.ts#L112) | Cannot verify valibot#assert ~run |
| 22 | `VALIBOT-006` | [server/lobby/lobby-factory.ts:32](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/lobby/lobby-factory.ts#L32) | Cannot verify valibot#parse ~run |
| 23 | `VALIBOT-006` | [server/lobby/lobby-factory.ts:37](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/lobby/lobby-factory.ts#L37) | Cannot verify valibot#parse ~run |
| 24 | `VALIBOT-006` | [server/lobby/lobby.ts:24](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/lobby/lobby.ts#L24) | Cannot verify valibot#parse ~run |
| 25 | `VALIBOT-006` | [server/player/player-id.ts:7](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/player/player-id.ts#L7) | Cannot verify valibot#parse ~run |
| 26 | `VALIBOT-006` | [server/player/player-id.ts:12](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/player/player-id.ts#L12) | Cannot verify valibot#parse ~run |
| 27 | `VALIBOT-006` | [server/questions/app.ts:24](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/questions/app.ts#L24) | Cannot verify valibot#assert ~run |
| 28 | `VALIBOT-006` | [server/questions/question-loading.ts:90](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/questions/question-loading.ts#L90) | Cannot verify valibot#parse ~run |
| 29 | `VALIBOT-006` | [server/questions/question-loading.ts:144](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/questions/question-loading.ts#L144) | Cannot verify valibot#parse ~run |
| 30 | `VALIBOT-006` | [server/questions/question-set-manager.ts:20](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/questions/question-set-manager.ts#L20) | Cannot verify valibot#parse ~run |
| 31 | `VALIBOT-006` | [server/utils/verifyrequest.ts:7](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/utils/verifyrequest.ts#L7) | Cannot verify valibot#safeParse ~run |
| 32 | `VALIBOT-006` | [server/utils/websocket.ts:100](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/utils/websocket.ts#L100) | Cannot verify valibot#is ~run |
| 33 | `VALIBOT-006` | [shared/color.ts:11](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/color.ts#L11) | Cannot verify valibot#parse ~run |
| 34 | `VALIBOT-006` | [shared/color.ts:12](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/color.ts#L12) | Cannot verify valibot#parse ~run |
| 35 | `VALIBOT-006` | [shared/color.ts:13](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/color.ts#L13) | Cannot verify valibot#parse ~run |
| 36 | `VALIBOT-006` | [shared/color.ts:14](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/color.ts#L14) | Cannot verify valibot#parse ~run |
| 37 | `VALIBOT-006` | [shared/color.ts:15](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/color.ts#L15) | Cannot verify valibot#parse ~run |
| 38 | `VALIBOT-006` | [shared/color.ts:16](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/color.ts#L16) | Cannot verify valibot#parse ~run |
| 39 | `VALIBOT-006` | [shared/color.ts:17](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/color.ts#L17) | Cannot verify valibot#parse ~run |
| 40 | `VALIBOT-006` | [shared/color.ts:18](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/color.ts#L18) | Cannot verify valibot#parse ~run |
| 41 | `VALIBOT-006` | [shared/color.ts:19](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/color.ts#L19) | Cannot verify valibot#parse ~run |
| 42 | `VALIBOT-006` | [shared/color.ts:20](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/color.ts#L20) | Cannot verify valibot#parse ~run |
| 43 | `VALIBOT-006` | [shared/color.ts:21](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/color.ts#L21) | Cannot verify valibot#parse ~run |
| 44 | `VALIBOT-007` | [shared/color.ts:4](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/color.ts#L4) | Cannot verify valibot#pipe ~run |
| 45 | `VALIBOT-007` | [shared/game/betting-phase.ts:32](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/betting-phase.ts#L32) | Cannot verify valibot#pipe ~run |
| 46 | `VALIBOT-007` | [shared/game/betting-phase.ts:41](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/betting-phase.ts#L41) | Cannot verify valibot#pipe ~run |
| 47 | `VALIBOT-007` | [shared/game/end-phase.ts:11](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/end-phase.ts#L11) | Cannot verify valibot#pipe ~run |
| 48 | `VALIBOT-007` | [shared/game/game.ts:14](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/game.ts#L14) | Cannot verify valibot#pipe ~run |
| 49 | `VALIBOT-007` | [shared/game/game.ts:21](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/game.ts#L21) | Cannot verify valibot#pipe ~run |
| 50 | `VALIBOT-007` | [shared/game/game.ts:23](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/game.ts#L23) | Cannot verify valibot#pipe ~run |
| 51 | `VALIBOT-007` | [shared/game/game.ts:46](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/game.ts#L46) | Cannot verify valibot#pipe ~run |
| 52 | `VALIBOT-007` | [shared/game/game.ts:54](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/game.ts#L54) | Cannot verify valibot#pipe ~run |
| 53 | `VALIBOT-007` | [shared/game/intermission-phase.ts:16](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/intermission-phase.ts#L16) | Cannot verify valibot#pipe ~run |
| 54 | `VALIBOT-007` | [shared/game/join-game.ts:12](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/join-game.ts#L12) | Cannot verify valibot#pipe ~run |
| 55 | `VALIBOT-007` | [shared/game/join-game.ts:17](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/join-game.ts#L17) | Cannot verify valibot#pipe ~run |
| 56 | `VALIBOT-007` | [shared/game/ping.ts:4](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/ping.ts#L4) | Cannot verify valibot#pipe ~run |
| 57 | `VALIBOT-007` | [shared/game/ping.ts:12](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/ping.ts#L12) | Cannot verify valibot#pipe ~run |
| 58 | `VALIBOT-007` | [shared/game/question-phase.ts:15](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/question-phase.ts#L15) | Cannot verify valibot#pipe ~run |
| 59 | `VALIBOT-007` | [shared/game/question.ts:6](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/question.ts#L6) | Cannot verify valibot#pipe ~run |
| 60 | `VALIBOT-007` | [shared/game/submit-bet.ts:14](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/submit-bet.ts#L14) | Cannot verify valibot#pipe ~run |
| 61 | `VALIBOT-007` | [shared/game/submit-bet.ts:19](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/submit-bet.ts#L19) | Cannot verify valibot#pipe ~run |
| 62 | `VALIBOT-007` | [shared/game/submit-guess.ts:11](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/submit-guess.ts#L11) | Cannot verify valibot#pipe ~run |
| 63 | `VALIBOT-007` | [shared/game/submit-guess.ts:16](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/submit-guess.ts#L16) | Cannot verify valibot#pipe ~run |
| 64 | `VALIBOT-007` | [shared/game/subscribe.ts:11](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/subscribe.ts#L11) | Cannot verify valibot#pipe ~run |
| 65 | `VALIBOT-007` | [shared/lobby/begin.ts:11](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/begin.ts#L11) | Cannot verify valibot#pipe ~run |
| 66 | `VALIBOT-007` | [shared/lobby/cancel.ts:11](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/cancel.ts#L11) | Cannot verify valibot#pipe ~run |
| 67 | `VALIBOT-007` | [shared/lobby/create.ts:13](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/create.ts#L13) | Cannot verify valibot#pipe ~run |
| 68 | `VALIBOT-007` | [shared/lobby/create.ts:15](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/create.ts#L15) | Cannot verify valibot#pipe ~run |
| 69 | `VALIBOT-007` | [shared/lobby/create.ts:17](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/create.ts#L17) | Cannot verify valibot#pipe ~run |
| 70 | `VALIBOT-007` | [shared/lobby/create.ts:19](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/create.ts#L19) | Cannot verify valibot#pipe ~run |
| 71 | `VALIBOT-007` | [shared/lobby/create.ts:33](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/create.ts#L33) | Cannot verify valibot#pipe ~run |
| 72 | `VALIBOT-007` | [shared/lobby/join-lobby.ts:12](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/join-lobby.ts#L12) | Cannot verify valibot#pipe ~run |
| 73 | `VALIBOT-007` | [shared/lobby/join-lobby.ts:19](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/join-lobby.ts#L19) | Cannot verify valibot#pipe ~run |
| 74 | `VALIBOT-007` | [shared/lobby/kick-player.ts:11](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/kick-player.ts#L11) | Cannot verify valibot#pipe ~run |
| 75 | `VALIBOT-007` | [shared/lobby/lobby.ts:11](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/lobby.ts#L11) | Cannot verify valibot#pipe ~run |
| 76 | `VALIBOT-007` | [shared/lobby/lobby.ts:19](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/lobby.ts#L19) | Cannot verify valibot#pipe ~run |
| 77 | `VALIBOT-007` | [shared/lobby/lobby.ts:28](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/lobby.ts#L28) | Cannot verify valibot#pipe ~run |
| 78 | `VALIBOT-007` | [shared/lobby/lobby.ts:38](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/lobby.ts#L38) | Cannot verify valibot#pipe ~run |
| 79 | `VALIBOT-007` | [shared/lobby/lobby.ts:47](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/lobby.ts#L47) | Cannot verify valibot#pipe ~run |
| 80 | `VALIBOT-007` | [shared/lobby/move-player.ts:11](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/move-player.ts#L11) | Cannot verify valibot#pipe ~run |
| 81 | `VALIBOT-007` | [shared/lobby/set-color.ts:12](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/set-color.ts#L12) | Cannot verify valibot#pipe ~run |
| 82 | `VALIBOT-007` | [shared/lobby/subscribe.ts:11](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/subscribe.ts#L11) | Cannot verify valibot#pipe ~run |
| 83 | `VALIBOT-007` | [shared/player.ts:4](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/player.ts#L4) | Cannot verify valibot#pipe ~run |
| 84 | `VALIBOT-007` | [shared/player.ts:8](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/player.ts#L8) | Cannot verify valibot#pipe ~run |
| 85 | `VALIBOT-007` | [shared/player.ts:15](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/player.ts#L15) | Cannot verify valibot#pipe ~run |
| 86 | `VALIBOT-007` | [shared/questions/get-question-sets.ts:18](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/questions/get-question-sets.ts#L18) | Cannot verify valibot#pipe ~run |
| 87 | `VALIBOT-007` | [shared/questions/questions.ts:6](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/questions/questions.ts#L6) | Cannot verify valibot#pipe ~run |
| 88 | `VALIBOT-007` | [shared/websocket.interface.ts:5](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/websocket.interface.ts#L5) | Cannot verify valibot#pipe ~run |
| 89 | `VALIBOT-007` | [shared/websocket.interface.ts:16](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/websocket.interface.ts#L16) | Cannot verify valibot#pipe ~run |
| 90 | `VALIBOT-007` | [shared/websocket.interface.ts:28](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/websocket.interface.ts#L28) | Cannot verify valibot#pipe ~run |
| 91 | `VALIBOT-008` | [shared/color.ts:4](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/color.ts#L4) | Unresolved argument of valibot#pipe |
| 92 | `VALIBOT-008` | [shared/game/betting-phase.ts:32](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/betting-phase.ts#L32) | Unresolved argument of valibot#pipe |
| 93 | `VALIBOT-008` | [shared/game/betting-phase.ts:41](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/betting-phase.ts#L41) | Unresolved argument of valibot#pipe |
| 94 | `VALIBOT-008` | [shared/game/end-phase.ts:11](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/end-phase.ts#L11) | Unresolved argument of valibot#pipe |
| 95 | `VALIBOT-008` | [shared/game/game.ts:14](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/game.ts#L14) | Unresolved argument of valibot#pipe |
| 96 | `VALIBOT-008` | [shared/game/game.ts:21](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/game.ts#L21) | Unresolved argument of valibot#pipe |
| 97 | `VALIBOT-008` | [shared/game/game.ts:23](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/game.ts#L23) | Unresolved argument of valibot#pipe |
| 98 | `VALIBOT-008` | [shared/game/game.ts:46](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/game.ts#L46) | Unresolved argument of valibot#pipe |
| 99 | `VALIBOT-008` | [shared/game/game.ts:54](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/game.ts#L54) | Unresolved argument of valibot#pipe |
| 100 | `VALIBOT-008` | [shared/game/intermission-phase.ts:16](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/intermission-phase.ts#L16) | Unresolved argument of valibot#pipe |
| 101 | `VALIBOT-008` | [shared/game/join-game.ts:12](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/join-game.ts#L12) | Unresolved argument of valibot#pipe |
| 102 | `VALIBOT-008` | [shared/game/join-game.ts:17](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/join-game.ts#L17) | Unresolved argument of valibot#pipe |
| 103 | `VALIBOT-008` | [shared/game/ping.ts:4](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/ping.ts#L4) | Unresolved argument of valibot#pipe |
| 104 | `VALIBOT-008` | [shared/game/ping.ts:12](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/ping.ts#L12) | Unresolved argument of valibot#pipe |
| 105 | `VALIBOT-008` | [shared/game/question-phase.ts:15](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/question-phase.ts#L15) | Unresolved argument of valibot#pipe |
| 106 | `VALIBOT-008` | [shared/game/question.ts:6](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/question.ts#L6) | Unresolved argument of valibot#pipe |
| 107 | `VALIBOT-008` | [shared/game/submit-bet.ts:14](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/submit-bet.ts#L14) | Unresolved argument of valibot#pipe |
| 108 | `VALIBOT-008` | [shared/game/submit-bet.ts:19](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/submit-bet.ts#L19) | Unresolved argument of valibot#pipe |
| 109 | `VALIBOT-008` | [shared/game/submit-guess.ts:11](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/submit-guess.ts#L11) | Unresolved argument of valibot#pipe |
| 110 | `VALIBOT-008` | [shared/game/submit-guess.ts:16](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/submit-guess.ts#L16) | Unresolved argument of valibot#pipe |
| 111 | `VALIBOT-008` | [shared/game/subscribe.ts:11](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/subscribe.ts#L11) | Unresolved argument of valibot#pipe |
| 112 | `VALIBOT-008` | [shared/lobby/begin.ts:11](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/begin.ts#L11) | Unresolved argument of valibot#pipe |
| 113 | `VALIBOT-008` | [shared/lobby/cancel.ts:11](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/cancel.ts#L11) | Unresolved argument of valibot#pipe |
| 114 | `VALIBOT-008` | [shared/lobby/create.ts:13](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/create.ts#L13) | Unresolved argument of valibot#pipe |
| 115 | `VALIBOT-008` | [shared/lobby/create.ts:15](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/create.ts#L15) | Unresolved argument of valibot#pipe |
| 116 | `VALIBOT-008` | [shared/lobby/create.ts:17](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/create.ts#L17) | Unresolved argument of valibot#pipe |
| 117 | `VALIBOT-008` | [shared/lobby/create.ts:19](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/create.ts#L19) | Unresolved argument of valibot#pipe |
| 118 | `VALIBOT-008` | [shared/lobby/create.ts:33](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/create.ts#L33) | Unresolved argument of valibot#pipe |
| 119 | `VALIBOT-008` | [shared/lobby/join-lobby.ts:12](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/join-lobby.ts#L12) | Unresolved argument of valibot#pipe |
| 120 | `VALIBOT-008` | [shared/lobby/join-lobby.ts:19](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/join-lobby.ts#L19) | Unresolved argument of valibot#pipe |
| 121 | `VALIBOT-008` | [shared/lobby/kick-player.ts:11](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/kick-player.ts#L11) | Unresolved argument of valibot#pipe |
| 122 | `VALIBOT-008` | [shared/lobby/lobby.ts:11](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/lobby.ts#L11) | Unresolved argument of valibot#pipe |
| 123 | `VALIBOT-008` | [shared/lobby/lobby.ts:19](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/lobby.ts#L19) | Unresolved argument of valibot#pipe |
| 124 | `VALIBOT-008` | [shared/lobby/lobby.ts:28](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/lobby.ts#L28) | Unresolved argument of valibot#pipe |
| 125 | `VALIBOT-008` | [shared/lobby/lobby.ts:38](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/lobby.ts#L38) | Unresolved argument of valibot#pipe |
| 126 | `VALIBOT-008` | [shared/lobby/lobby.ts:47](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/lobby.ts#L47) | Unresolved argument of valibot#pipe |
| 127 | `VALIBOT-008` | [shared/lobby/move-player.ts:11](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/move-player.ts#L11) | Unresolved argument of valibot#pipe |
| 128 | `VALIBOT-008` | [shared/lobby/set-color.ts:12](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/set-color.ts#L12) | Unresolved argument of valibot#pipe |
| 129 | `VALIBOT-008` | [shared/lobby/subscribe.ts:11](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/subscribe.ts#L11) | Unresolved argument of valibot#pipe |
| 130 | `VALIBOT-008` | [shared/player.ts:4](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/player.ts#L4) | Unresolved argument of valibot#pipe |
| 131 | `VALIBOT-008` | [shared/player.ts:8](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/player.ts#L8) | Unresolved argument of valibot#pipe |
| 132 | `VALIBOT-008` | [shared/player.ts:15](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/player.ts#L15) | Unresolved argument of valibot#pipe |
| 133 | `VALIBOT-008` | [shared/questions/get-question-sets.ts:18](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/questions/get-question-sets.ts#L18) | Unresolved argument of valibot#pipe |
| 134 | `VALIBOT-008` | [shared/questions/questions.ts:6](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/questions/questions.ts#L6) | Unresolved argument of valibot#pipe |
| 135 | `VALIBOT-008` | [shared/websocket.interface.ts:5](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/websocket.interface.ts#L5) | Unresolved argument of valibot#pipe |
| 136 | `VALIBOT-008` | [shared/websocket.interface.ts:16](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/websocket.interface.ts#L16) | Unresolved argument of valibot#pipe |
| 137 | `VALIBOT-008` | [shared/websocket.interface.ts:28](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/websocket.interface.ts#L28) | Unresolved argument of valibot#pipe |
| 138 | `VALIBOT-015` | [server/questions/question-loading.ts:90](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/questions/question-loading.ts#L90) | Cannot verify valibot#array ~run |
| 139 | `VALIBOT-015` | [server/questions/question-loading.ts:144](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/questions/question-loading.ts#L144) | Cannot verify valibot#array ~run |
| 140 | `VALIBOT-015` | [shared/game/betting-phase.ts:51](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/betting-phase.ts#L51) | Cannot verify valibot#array ~run |
| 141 | `VALIBOT-015` | [shared/game/betting-phase.ts:52](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/betting-phase.ts#L52) | Cannot verify valibot#optional ~run |
| 142 | `VALIBOT-015` | [shared/game/betting-phase.ts:54](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/betting-phase.ts#L54) | Cannot verify valibot#array ~run |
| 143 | `VALIBOT-015` | [shared/game/betting-phase.ts:56](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/betting-phase.ts#L56) | Cannot verify valibot#array ~run |
| 144 | `VALIBOT-015` | [shared/game/betting-phase.ts:58](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/betting-phase.ts#L58) | Cannot verify valibot#optional ~run |
| 145 | `VALIBOT-015` | [shared/game/betting-phase.ts:60](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/betting-phase.ts#L60) | Cannot verify valibot#optional ~run |
| 146 | `VALIBOT-015` | [shared/game/game.ts:50](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/game.ts#L50) | Cannot verify valibot#array ~run |
| 147 | `VALIBOT-015` | [shared/game/game.ts:52](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/game.ts#L52) | Cannot verify valibot#array ~run |
| 148 | `VALIBOT-015` | [shared/game/intermission-phase.ts:15](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/intermission-phase.ts#L15) | Cannot verify valibot#array ~run |
| 149 | `VALIBOT-015` | [shared/game/intermission-phase.ts:16](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/intermission-phase.ts#L16) | Cannot verify valibot#record ~run |
| 150 | `VALIBOT-015` | [shared/game/join-game.ts:23](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/join-game.ts#L23) | Cannot verify valibot#optional ~run |
| 151 | `VALIBOT-015` | [shared/game/question-phase.ts:15](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/question-phase.ts#L15) | Cannot verify valibot#record ~run |
| 152 | `VALIBOT-015` | [shared/game/question-phase.ts:17](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/question-phase.ts#L17) | Cannot verify valibot#optional ~run |
| 153 | `VALIBOT-015` | [shared/game/question-phase.ts:19](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/question-phase.ts#L19) | Cannot verify valibot#optional ~run |
| 154 | `VALIBOT-015` | [shared/game/question-phase.ts:21](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/question-phase.ts#L21) | Cannot verify valibot#optional ~run |
| 155 | `VALIBOT-015` | [shared/game/question.ts:8](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/question.ts#L8) | Cannot verify valibot#optional ~run |
| 156 | `VALIBOT-015` | [shared/game/question.ts:10](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/game/question.ts#L10) | Cannot verify valibot#optional ~run |
| 157 | `VALIBOT-015` | [shared/lobby/create.ts:17](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/create.ts#L17) | Cannot verify valibot#array ~run |
| 158 | `VALIBOT-015` | [shared/lobby/create.ts:19](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/create.ts#L19) | Cannot verify valibot#optional ~run |
| 159 | `VALIBOT-015` | [shared/lobby/create.ts:21](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/create.ts#L21) | Cannot verify valibot#optional ~run |
| 160 | `VALIBOT-015` | [shared/lobby/create.ts:23](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/create.ts#L23) | Cannot verify valibot#optional ~run |
| 161 | `VALIBOT-015` | [shared/lobby/create.ts:25](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/create.ts#L25) | Cannot verify valibot#optional ~run |
| 162 | `VALIBOT-015` | [shared/lobby/create.ts:27](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/create.ts#L27) | Cannot verify valibot#optional ~run |
| 163 | `VALIBOT-015` | [shared/lobby/join-lobby.ts:25](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/join-lobby.ts#L25) | Cannot verify valibot#optional ~run |
| 164 | `VALIBOT-015` | [shared/lobby/lobby.ts:42](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/lobby.ts#L42) | Cannot verify valibot#optional ~run |
| 165 | `VALIBOT-015` | [shared/lobby/lobby.ts:49](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/lobby.ts#L49) | Cannot verify valibot#array ~run |
| 166 | `VALIBOT-015` | [shared/lobby/lobby.ts:51](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/lobby/lobby.ts#L51) | Cannot verify valibot#array ~run |
| 167 | `VALIBOT-015` | [shared/questions/get-question-sets.ts:13](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/shared/questions/get-question-sets.ts#L13) | Cannot verify valibot#array ~run |
| 168 | `VALIBOT-017` | [server/utils/websocket.ts:88](https://github.com/Kered13/wits-and-wagers/blob/926ab1148270b16aa20c40054f2708b41aa75d36/server/utils/websocket.ts#L88) | Cannot verify valibot#getTitle ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.2.0 | 0 | 61 | 164 | 0 |
| `express` | 4.22.1 | 0 | 0 | 0 | 8 |
| `rxjs` | 7.8.2 | 0 | 3 | 4 | 0 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 6 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 2 |
| **Total** | | **0** | **64** | **168** | **16** |

<details>
<summary>Results by rule (18 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 2 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 3 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 2 | 3 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 1 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 39 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 47 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 47 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 6 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 2 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 30 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 53 | 0 | 0 |
| [`VALIBOT-017`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/partial/partial.ts#L280-L298) | 0 | 0 | 1 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 5 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.22.1 (rules cover 5.x), `vitest` 3.2.4 (rules cover 5.x).
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular-devkit/build-angular`, `@angular/animations`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/material`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/router`, `@types/cors`, `@types/csv-parse`, `@types/express`, `@types/express-ws`, `@types/jasmine`, `@types/multimap`, `complete-common`, `csv-parse`, `express-ws`, `jasmine-core`, `karma`, `karma-chrome-launcher`, `karma-coverage`, `karma-jasmine`, `karma-jasmine-html-reporter`, `multimap`, `ng2-fittext`, `ngx-mutation-observer`, `ngx-typed-router`, `random`, `source-map-explorer`, `tslib`, `tsx`, `typescript`, `uuid`, `ws`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Kered13/wits-and-wagers.git
cd wits-and-wagers
git checkout 926ab1148270b16aa20c40054f2708b41aa75d36
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
