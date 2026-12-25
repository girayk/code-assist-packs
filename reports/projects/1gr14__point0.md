# 1gr14/point0

The scan reported no problems. 217 of the 1,304 checks stayed open.

| | |
|---|---|
| Project | [1gr14/point0](https://github.com/1gr14/point0) |
| Commit | [`6c4e561`](https://github.com/1gr14/point0/tree/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 532 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,304 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,053 | The code follows the rule |
| Open | 217 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 34 | The rule does not concern this place or the installed version |
| **Total** | **1,304** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [1gr14__point0.csv](1gr14__point0.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 133 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 84 | It is added in a way that the source does not show completely. |
| **Total** | **217** | |

<details>
<summary>All 217 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [examples/better-auth/src/lib/auth/server.ts:19](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/examples/better-auth/src/lib/auth/server.ts#L19) | Cannot verify better-auth#betterAuth secret |
| 2 | `IOREDIS-009` | [packages/engine/tests/backplane-redis-clients.int.test.ts:135](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/tests/backplane-redis-clients.int.test.ts#L135) | Cannot verify ioredis#Redis protocol |
| 3 | `IOREDIS-009` | [packages/engine/tests/backplane-redis-clients.int.test.ts:136](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/tests/backplane-redis-clients.int.test.ts#L136) | Cannot verify ioredis#Redis protocol |
| 4 | `IOREDIS-010` | [packages/engine/tests/backplane-redis-clients.int.test.ts:135](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/tests/backplane-redis-clients.int.test.ts#L135) | Cannot verify ioredis#Redis sentinels |
| 5 | `IOREDIS-010` | [packages/engine/tests/backplane-redis-clients.int.test.ts:136](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/tests/backplane-redis-clients.int.test.ts#L136) | Cannot verify ioredis#Redis sentinels |
| 6 | `IOREDIS-011` | [packages/engine/tests/backplane-redis-clients.int.test.ts:135](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/tests/backplane-redis-clients.int.test.ts#L135) | Cannot verify ioredis#Redis name |
| 7 | `IOREDIS-011` | [packages/engine/tests/backplane-redis-clients.int.test.ts:136](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/tests/backplane-redis-clients.int.test.ts#L136) | Cannot verify ioredis#Redis name |
| 8 | `IOREDIS-016` | [packages/engine/tests/backplane-redis-clients.int.test.ts:135](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/tests/backplane-redis-clients.int.test.ts#L135) | Cannot verify ioredis#Redis retryStrategy |
| 9 | `IOREDIS-016` | [packages/engine/tests/backplane-redis-clients.int.test.ts:136](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/tests/backplane-redis-clients.int.test.ts#L136) | Cannot verify ioredis#Redis retryStrategy |
| 10 | `IOREDIS-017` | [packages/engine/tests/backplane-redis-clients.int.test.ts:135](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/tests/backplane-redis-clients.int.test.ts#L135) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 11 | `IOREDIS-017` | [packages/engine/tests/backplane-redis-clients.int.test.ts:136](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/tests/backplane-redis-clients.int.test.ts#L136) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 12 | `IOREDIS-019` | [packages/engine/tests/backplane-redis-clients.int.test.ts:135](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/tests/backplane-redis-clients.int.test.ts#L135) | Cannot verify ioredis#Redis himportFieldsets |
| 13 | `IOREDIS-019` | [packages/engine/tests/backplane-redis-clients.int.test.ts:136](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/tests/backplane-redis-clients.int.test.ts#L136) | Cannot verify ioredis#Redis himportFieldsets |
| 14 | `REACT-001` | [packages/core/src/point0.ts:824](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L824) | A condition decides whether react#createElement runs |
| 15 | `REACT-001` | [packages/core/src/point0.ts:20986](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L20986) | A condition decides whether react#createElement runs |
| 16 | `REACT-001` | [packages/core/src/point0.ts:21558](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21558) | A condition decides whether react#createElement runs |
| 17 | `REACT-001` | [packages/core/src/point0.ts:21575](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21575) | A condition decides whether react#createElement runs |
| 18 | `REACT-001` | [packages/core/src/point0.ts:21587](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21587) | A condition decides whether react#createElement runs |
| 19 | `REACT-001` | [packages/core/src/point0.ts:21591](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21591) | A condition decides whether react#createElement runs |
| 20 | `REACT-001` | [packages/core/src/point0.ts:21607](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21607) | A condition decides whether react#createElement runs |
| 21 | `REACT-001` | [packages/core/src/point0.ts:21625](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21625) | A condition decides whether react#createElement runs |
| 22 | `REACT-001` | [packages/core/src/point0.ts:21629](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21629) | A condition decides whether react#createElement runs |
| 23 | `REACT-001` | [packages/core/src/point0.ts:21645](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21645) | A condition decides whether react#createElement runs |
| 24 | `REACT-001` | [packages/core/src/point0.ts:21657](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21657) | A condition decides whether react#createElement runs |
| 25 | `REACT-001` | [packages/core/src/point0.ts:21661](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21661) | A condition decides whether react#createElement runs |
| 26 | `REACT-001` | [packages/core/src/point0.ts:21701](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21701) | A condition decides whether react#createElement runs |
| 27 | `REACT-001` | [packages/core/src/point0.ts:21729](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21729) | A condition decides whether react#createElement runs |
| 28 | `REACT-001` | [packages/core/src/point0.ts:21732](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21732) | A condition decides whether react#createElement runs |
| 29 | `REACT-001` | [packages/core/src/point0.ts:21752](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21752) | A condition decides whether react#createElement runs |
| 30 | `REACT-001` | [packages/core/src/point0.ts:21755](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21755) | A condition decides whether react#createElement runs |
| 31 | `REACT-001` | [packages/core/src/point0.ts:21780](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21780) | A condition decides whether react#createElement runs |
| 32 | `REACT-001` | [packages/core/src/point0.ts:21791](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21791) | A condition decides whether react#createElement runs |
| 33 | `REACT-001` | [packages/core/src/point0.ts:21794](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21794) | A condition decides whether react#createElement runs |
| 34 | `REACT-001` | [packages/core/src/point0.ts:21799](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21799) | A condition decides whether react#createElement runs |
| 35 | `REACT-001` | [packages/core/src/point0.ts:21832](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21832) | A condition decides whether react#createElement runs |
| 36 | `REACT-001` | [packages/core/src/point0.ts:21833](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21833) | A condition decides whether react#createElement runs |
| 37 | `REACT-001` | [packages/core/src/point0.ts:21837](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21837) | A condition decides whether react#createElement runs |
| 38 | `REACT-001` | [packages/core/src/point0.ts:21838](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21838) | A condition decides whether react#createElement runs |
| 39 | `REACT-001` | [packages/core/src/point0.ts:21877](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21877) | A condition decides whether react#createElement runs |
| 40 | `REACT-001` | [packages/core/src/point0.ts:21878](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21878) | A condition decides whether react#createElement runs |
| 41 | `REACT-001` | [packages/core/src/point0.ts:21882](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21882) | A condition decides whether react#createElement runs |
| 42 | `REACT-001` | [packages/core/src/point0.ts:21883](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21883) | A condition decides whether react#createElement runs |
| 43 | `REACT-001` | [packages/core/src/point0.ts:21985](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21985) | A condition decides whether react#createElement runs |
| 44 | `REACT-001` | [packages/core/src/point0.ts:21992](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21992) | A condition decides whether react#createElement runs |
| 45 | `REACT-001` | [packages/core/src/point0.ts:22000](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L22000) | A condition decides whether react#createElement runs |
| 46 | `REACT-001` | [packages/core/src/point0.ts:22008](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L22008) | A condition decides whether react#createElement runs |
| 47 | `REACT-001` | [packages/core/src/rsc.ts:595](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/rsc.ts#L595) | A condition decides whether react#createElement runs |
| 48 | `REACT-001` | [packages/core/src/rsc.ts:771](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/rsc.ts#L771) | A condition decides whether react#createElement runs |
| 49 | `REACT-001` | [packages/core/src/rsc.ts:1025](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/rsc.ts#L1025) | A condition decides whether react#createElement runs |
| 50 | `REACT-001` | [packages/core/src/rsc.ts:1028](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/rsc.ts#L1028) | A condition decides whether react#createElement runs |
| 51 | `REACT-001` | [packages/core/src/rsc.ts:1217](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/rsc.ts#L1217) | A condition decides whether react#createElement runs |
| 52 | `REACT-001` | [packages/core/src/unhead.ts:15](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/unhead.ts#L15) | A condition decides whether react#createElement runs |
| 53 | `REACT-001` | [packages/core/src/unhead.ts:18](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/unhead.ts#L18) | A condition decides whether react#createElement runs |
| 54 | `REACT-001` | [packages/engine/src/document.ts:438](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/src/document.ts#L438) | A condition decides whether react#createElement runs |
| 55 | `REACT-001` | [packages/engine/src/document.ts:441](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/src/document.ts#L441) | A condition decides whether react#createElement runs |
| 56 | `REACT-001` | [packages/engine/src/document.ts:456](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/src/document.ts#L456) | A condition decides whether react#createElement runs |
| 57 | `REACT-001` | [packages/engine/src/document.ts:459](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/src/document.ts#L459) | A condition decides whether react#createElement runs |
| 58 | `REACT-001` | [packages/engine/src/document.ts:576](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/src/document.ts#L576) | A condition decides whether react#createElement runs |
| 59 | `REACT-001` | [packages/engine/src/document.ts:580](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/src/document.ts#L580) | A condition decides whether react#createElement runs |
| 60 | `REACT-001` | [packages/engine/src/document.ts:580](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/src/document.ts#L580) | A condition decides whether react#createElement runs |
| 61 | `REACT-001` | [packages/engine/src/document.ts:585](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/src/document.ts#L585) | A condition decides whether react#createElement runs |
| 62 | `REACT-006` | [packages/engine/tests/rsc.int.test.tsx:1502](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/tests/rsc.int.test.tsx#L1502) | Unresolved argument of react#use |
| 63 | `REACT-006` | [packages/engine/tests/rsc.int.test.tsx:1558](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/tests/rsc.int.test.tsx#L1558) | Unresolved argument of react#use |
| 64 | `REACT-006` | [packages/engine/tests/rsc.int.test.tsx:1602](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/tests/rsc.int.test.tsx#L1602) | Unresolved argument of react#use |
| 65 | `REACT-007` | [packages/core/src/points-manager.ts:259](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/points-manager.ts#L259) | A condition decides whether react#lazy runs |
| 66 | `REACT-007` | [packages/core/src/points-manager.ts:265](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/points-manager.ts#L265) | A condition decides whether react#lazy runs |
| 67 | `REACT-007` | [packages/core/src/points-manager.ts:271](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/points-manager.ts#L271) | A condition decides whether react#lazy runs |
| 68 | `REACT-007` | [packages/core/src/points-manager.ts:277](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/points-manager.ts#L277) | A condition decides whether react#lazy runs |
| 69 | `REACT-013` | [packages/core/src/socket.ts:3247](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/socket.ts#L3247) | Unresolved argument of react#useSyncExternalStore |
| 70 | `REACT-013` | [packages/core/src/socket.ts:4893](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/socket.ts#L4893) | Unresolved argument of react#useSyncExternalStore |
| 71 | `REACT-013` | [packages/core/src/socket.ts:4923](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/socket.ts#L4923) | Unresolved argument of react#useSyncExternalStore |
| 72 | `REACT-013` | [packages/core/src/socket.ts:5337](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/socket.ts#L5337) | Unresolved argument of react#useSyncExternalStore |
| 73 | `REACT-013` | [packages/core/src/socket.ts:5410](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/socket.ts#L5410) | Unresolved argument of react#useSyncExternalStore |
| 74 | `REACT-013` | [packages/core/src/socket.ts:5581](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/socket.ts#L5581) | Unresolved argument of react#useSyncExternalStore |
| 75 | `REACT-014` | [packages/core/src/socket.ts:4893](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/socket.ts#L4893) | Unresolved argument of react#useSyncExternalStore |
| 76 | `REACT-014` | [packages/core/src/socket.ts:4923](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/socket.ts#L4923) | Unresolved argument of react#useSyncExternalStore |
| 77 | `REACT-014` | [packages/core/src/socket.ts:5410](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/socket.ts#L5410) | Unresolved argument of react#useSyncExternalStore |
| 78 | `REACT-016` | [packages/core/src/helpers.ts:68](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/helpers.ts#L68) | A condition decides whether react#useLayoutEffect runs |
| 79 | `REACT-016` | [packages/core/src/helpers.ts:86](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/helpers.ts#L86) | A condition decides whether react#useEffect runs |
| 80 | `REACT-017` | [packages/react-dom/src/router.tsx:1268](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/react-dom/src/router.tsx#L1268) | A condition decides whether react#useMemo runs |
| 81 | `REACT-018` | [packages/core/src/helpers.ts:68](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/helpers.ts#L68) | A condition decides whether react#useLayoutEffect runs |
| 82 | `REACT-018` | [packages/core/src/helpers.ts:86](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/helpers.ts#L86) | A condition decides whether react#useEffect runs |
| 83 | `REACT-018` | [packages/core/src/helpers.ts:109](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/helpers.ts#L109) | Unresolved argument of react#useEffect |
| 84 | `REACT-018` | [packages/core/src/point0.ts:21308](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21308) | A condition decides whether react#useCallback runs |
| 85 | `REACT-018` | [packages/core/src/point0.ts:21320](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L21320) | A condition decides whether react#useCallback runs |
| 86 | `REACT-018` | [packages/react-dom/src/router.tsx:1268](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/react-dom/src/router.tsx#L1268) | A condition decides whether react#useMemo runs |
| 87 | `REACT-DOM-001` | [packages/react-dom/src/mount.ts:113](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/react-dom/src/mount.ts#L113) | A condition decides whether react-dom/client#createRoot runs |
| 88 | `REACT-DOM-002` | [packages/react-dom/src/mount.ts:96](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/react-dom/src/mount.ts#L96) | A condition decides whether react-dom/client#hydrateRoot runs |
| 89 | `TQ-QUERY-001` | [packages/core/src/point0.ts:13338](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13338) | Unresolved argument of @tanstack/react-query#useQuery |
| 90 | `TQ-QUERY-001` | [packages/core/src/point0.ts:13366](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13366) | Unresolved argument of @tanstack/react-query#useInfiniteQuery |
| 91 | `TQ-QUERY-001` | [packages/core/src/point0.ts:13435](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13435) | A condition decides whether @tanstack/react-query#useQuery runs |
| 92 | `TQ-QUERY-001` | [packages/core/src/point0.ts:13435](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13435) | A condition decides whether @tanstack/react-query#useInfiniteQuery runs |
| 93 | `TQ-QUERY-001` | [packages/core/src/point0.ts:13547](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13547) | Unresolved argument of @tanstack/react-query#useMutation |
| 94 | `TQ-QUERY-001` | [packages/core/src/point0.ts:17171](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17171) | Unresolved argument of @tanstack/react-query#useQuery |
| 95 | `TQ-QUERY-001` | [packages/core/src/point0.ts:17184](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17184) | Unresolved argument of @tanstack/react-query#useQuery |
| 96 | `TQ-QUERY-001` | [packages/core/src/point0.ts:17306](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17306) | Unresolved argument of @tanstack/react-query#useInfiniteQuery |
| 97 | `TQ-QUERY-001` | [packages/core/src/point0.ts:17319](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17319) | Unresolved argument of @tanstack/react-query#useInfiniteQuery |
| 98 | `TQ-QUERY-001` | [packages/core/src/point0.ts:18764](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18764) | Unresolved argument of @tanstack/react-query#useQuery |
| 99 | `TQ-QUERY-001` | [packages/core/src/point0.ts:18786](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18786) | Unresolved argument of @tanstack/react-query#useQuery |
| 100 | `TQ-QUERY-001` | [packages/core/src/point0.ts:18823](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18823) | Unresolved argument of @tanstack/react-query#useInfiniteQuery |
| 101 | `TQ-QUERY-001` | [packages/core/src/point0.ts:18854](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18854) | Unresolved argument of @tanstack/react-query#useInfiniteQuery |
| 102 | `TQ-QUERY-001` | [packages/core/src/point0.ts:19178](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L19178) | Unresolved argument of @tanstack/react-query#useMutation |
| 103 | `TQ-QUERY-002` | [examples/basic/src/app.client.tsx:10](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/examples/basic/src/app.client.tsx#L10) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 104 | `TQ-QUERY-002` | [examples/better-auth/src/app.client.tsx:10](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/examples/better-auth/src/app.client.tsx#L10) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 105 | `TQ-QUERY-002` | [examples/socket/src/app.client.tsx:11](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/examples/socket/src/app.client.tsx#L11) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 106 | `TQ-QUERY-002` | [examples/vite/src/app.client.tsx:10](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/examples/vite/src/app.client.tsx#L10) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 107 | `TQ-QUERY-002` | [packages/create-app/template/src/app.client.tsx:10](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/create-app/template/src/app.client.tsx#L10) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 108 | `TQ-QUERY-002` | [packages/engine/tests/fake-client.int.test.tsx:354](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/tests/fake-client.int.test.tsx#L354) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 109 | `TQ-QUERY-002` | [packages/engine/tests/utils/internal-testing.tsx:392](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/tests/utils/internal-testing.tsx#L392) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 110 | `TQ-QUERY-006` | [packages/core/src/point0.ts:13338](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13338) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 111 | `TQ-QUERY-006` | [packages/core/src/point0.ts:13366](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13366) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 112 | `TQ-QUERY-006` | [packages/core/src/point0.ts:13435](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13435) | A condition decides whether @tanstack/react-query#useQuery runs |
| 113 | `TQ-QUERY-006` | [packages/core/src/point0.ts:13435](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13435) | A condition decides whether @tanstack/react-query#useInfiniteQuery runs |
| 114 | `TQ-QUERY-006` | [packages/core/src/point0.ts:17171](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17171) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 115 | `TQ-QUERY-006` | [packages/core/src/point0.ts:17184](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17184) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 116 | `TQ-QUERY-006` | [packages/core/src/point0.ts:17306](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17306) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 117 | `TQ-QUERY-006` | [packages/core/src/point0.ts:17319](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17319) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 118 | `TQ-QUERY-006` | [packages/core/src/point0.ts:18764](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18764) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 119 | `TQ-QUERY-006` | [packages/core/src/point0.ts:18786](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18786) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 120 | `TQ-QUERY-006` | [packages/core/src/point0.ts:18823](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18823) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 121 | `TQ-QUERY-006` | [packages/core/src/point0.ts:18854](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18854) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 122 | `TQ-QUERY-008` | [packages/core/src/point0.ts:13366](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13366) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 123 | `TQ-QUERY-008` | [packages/core/src/point0.ts:13435](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13435) | A condition decides whether @tanstack/react-query#useInfiniteQuery runs |
| 124 | `TQ-QUERY-008` | [packages/core/src/point0.ts:17306](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17306) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 125 | `TQ-QUERY-008` | [packages/core/src/point0.ts:17319](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17319) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 126 | `TQ-QUERY-008` | [packages/core/src/point0.ts:18823](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18823) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 127 | `TQ-QUERY-008` | [packages/core/src/point0.ts:18854](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18854) | Cannot verify @tanstack/react-query#useInfiniteQuery getNextPageParam |
| 128 | `TQ-QUERY-012` | [packages/core/src/point0.ts:13338](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13338) | Cannot verify @tanstack/react-query#useQuery enabled |
| 129 | `TQ-QUERY-012` | [packages/core/src/point0.ts:13366](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13366) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 130 | `TQ-QUERY-012` | [packages/core/src/point0.ts:13435](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13435) | A condition decides whether @tanstack/react-query#useQuery runs |
| 131 | `TQ-QUERY-012` | [packages/core/src/point0.ts:13435](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13435) | A condition decides whether @tanstack/react-query#useInfiniteQuery runs |
| 132 | `TQ-QUERY-012` | [packages/core/src/point0.ts:17171](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17171) | Cannot verify @tanstack/react-query#useQuery enabled |
| 133 | `TQ-QUERY-012` | [packages/core/src/point0.ts:17184](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17184) | Cannot verify @tanstack/react-query#useQuery enabled |
| 134 | `TQ-QUERY-012` | [packages/core/src/point0.ts:17306](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17306) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 135 | `TQ-QUERY-012` | [packages/core/src/point0.ts:17319](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17319) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 136 | `TQ-QUERY-012` | [packages/core/src/point0.ts:18764](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18764) | Cannot verify @tanstack/react-query#useQuery enabled |
| 137 | `TQ-QUERY-012` | [packages/core/src/point0.ts:18786](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18786) | Cannot verify @tanstack/react-query#useQuery enabled |
| 138 | `TQ-QUERY-012` | [packages/core/src/point0.ts:18823](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18823) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 139 | `TQ-QUERY-012` | [packages/core/src/point0.ts:18854](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18854) | Cannot verify @tanstack/react-query#useInfiniteQuery enabled |
| 140 | `TQ-QUERY-013` | [packages/core/src/query-client.ts:166](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/query-client.ts#L166) | A condition decides whether @tanstack/react-query#QueryClient runs |
| 141 | `TQ-QUERY-014` | [packages/core/src/point0.ts:13338](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13338) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 142 | `TQ-QUERY-014` | [packages/core/src/point0.ts:13366](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13366) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 143 | `TQ-QUERY-014` | [packages/core/src/point0.ts:13435](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13435) | A condition decides whether @tanstack/react-query#useQuery runs |
| 144 | `TQ-QUERY-014` | [packages/core/src/point0.ts:13435](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13435) | A condition decides whether @tanstack/react-query#useInfiniteQuery runs |
| 145 | `TQ-QUERY-014` | [packages/core/src/point0.ts:17171](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17171) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 146 | `TQ-QUERY-014` | [packages/core/src/point0.ts:17184](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17184) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 147 | `TQ-QUERY-014` | [packages/core/src/point0.ts:17306](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17306) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 148 | `TQ-QUERY-014` | [packages/core/src/point0.ts:17319](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17319) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 149 | `TQ-QUERY-014` | [packages/core/src/point0.ts:18764](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18764) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 150 | `TQ-QUERY-014` | [packages/core/src/point0.ts:18786](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18786) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 151 | `TQ-QUERY-014` | [packages/core/src/point0.ts:18823](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18823) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 152 | `TQ-QUERY-014` | [packages/core/src/point0.ts:18854](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18854) | Cannot verify @tanstack/react-query#useInfiniteQuery onSuccess, onError, onSettled |
| 153 | `TQ-QUERY-015` | [packages/core/src/point0.ts:13338](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13338) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 154 | `TQ-QUERY-015` | [packages/core/src/point0.ts:13366](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13366) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 155 | `TQ-QUERY-015` | [packages/core/src/point0.ts:13435](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13435) | A condition decides whether @tanstack/react-query#useQuery runs |
| 156 | `TQ-QUERY-015` | [packages/core/src/point0.ts:13435](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13435) | A condition decides whether @tanstack/react-query#useInfiniteQuery runs |
| 157 | `TQ-QUERY-015` | [packages/core/src/point0.ts:13547](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13547) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 158 | `TQ-QUERY-015` | [packages/core/src/point0.ts:17171](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17171) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 159 | `TQ-QUERY-015` | [packages/core/src/point0.ts:17184](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17184) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 160 | `TQ-QUERY-015` | [packages/core/src/point0.ts:17306](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17306) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 161 | `TQ-QUERY-015` | [packages/core/src/point0.ts:17319](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17319) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 162 | `TQ-QUERY-015` | [packages/core/src/point0.ts:18764](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18764) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 163 | `TQ-QUERY-015` | [packages/core/src/point0.ts:18786](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18786) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 164 | `TQ-QUERY-015` | [packages/core/src/point0.ts:18823](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18823) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 165 | `TQ-QUERY-015` | [packages/core/src/point0.ts:18854](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18854) | Cannot verify @tanstack/react-query#useInfiniteQuery useErrorBoundary |
| 166 | `TQ-QUERY-015` | [packages/core/src/point0.ts:19178](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L19178) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 167 | `TQ-QUERY-016` | [packages/core/src/point0.ts:13338](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13338) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 168 | `TQ-QUERY-016` | [packages/core/src/point0.ts:13366](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13366) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 169 | `TQ-QUERY-016` | [packages/core/src/point0.ts:13435](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13435) | A condition decides whether @tanstack/react-query#useQuery runs |
| 170 | `TQ-QUERY-016` | [packages/core/src/point0.ts:13435](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13435) | A condition decides whether @tanstack/react-query#useInfiniteQuery runs |
| 171 | `TQ-QUERY-016` | [packages/core/src/point0.ts:17171](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17171) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 172 | `TQ-QUERY-016` | [packages/core/src/point0.ts:17184](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17184) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 173 | `TQ-QUERY-016` | [packages/core/src/point0.ts:17306](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17306) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 174 | `TQ-QUERY-016` | [packages/core/src/point0.ts:17319](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17319) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 175 | `TQ-QUERY-016` | [packages/core/src/point0.ts:18764](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18764) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 176 | `TQ-QUERY-016` | [packages/core/src/point0.ts:18786](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18786) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 177 | `TQ-QUERY-016` | [packages/core/src/point0.ts:18823](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18823) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 178 | `TQ-QUERY-016` | [packages/core/src/point0.ts:18854](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18854) | Cannot verify @tanstack/react-query#useInfiniteQuery cacheTime |
| 179 | `TQ-QUERY-017` | [packages/core/src/point0.ts:13338](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13338) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 180 | `TQ-QUERY-017` | [packages/core/src/point0.ts:13366](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13366) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 181 | `TQ-QUERY-017` | [packages/core/src/point0.ts:13435](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13435) | A condition decides whether @tanstack/react-query#useQuery runs |
| 182 | `TQ-QUERY-017` | [packages/core/src/point0.ts:13435](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13435) | A condition decides whether @tanstack/react-query#useInfiniteQuery runs |
| 183 | `TQ-QUERY-017` | [packages/core/src/point0.ts:17171](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17171) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 184 | `TQ-QUERY-017` | [packages/core/src/point0.ts:17184](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17184) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 185 | `TQ-QUERY-017` | [packages/core/src/point0.ts:17306](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17306) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 186 | `TQ-QUERY-017` | [packages/core/src/point0.ts:17319](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17319) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 187 | `TQ-QUERY-017` | [packages/core/src/point0.ts:18764](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18764) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 188 | `TQ-QUERY-017` | [packages/core/src/point0.ts:18786](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18786) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 189 | `TQ-QUERY-017` | [packages/core/src/point0.ts:18823](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18823) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 190 | `TQ-QUERY-017` | [packages/core/src/point0.ts:18854](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18854) | Cannot verify @tanstack/react-query#useInfiniteQuery keepPreviousData |
| 191 | `TQ-QUERY-019` | [packages/core/src/point0.ts:13338](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13338) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 192 | `TQ-QUERY-019` | [packages/core/src/point0.ts:13366](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13366) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 193 | `TQ-QUERY-019` | [packages/core/src/point0.ts:13435](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13435) | A condition decides whether @tanstack/react-query#useQuery runs |
| 194 | `TQ-QUERY-019` | [packages/core/src/point0.ts:13435](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L13435) | A condition decides whether @tanstack/react-query#useInfiniteQuery runs |
| 195 | `TQ-QUERY-019` | [packages/core/src/point0.ts:17171](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17171) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 196 | `TQ-QUERY-019` | [packages/core/src/point0.ts:17184](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17184) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 197 | `TQ-QUERY-019` | [packages/core/src/point0.ts:17306](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17306) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 198 | `TQ-QUERY-019` | [packages/core/src/point0.ts:17319](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L17319) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 199 | `TQ-QUERY-019` | [packages/core/src/point0.ts:18764](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18764) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 200 | `TQ-QUERY-019` | [packages/core/src/point0.ts:18786](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18786) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 201 | `TQ-QUERY-019` | [packages/core/src/point0.ts:18823](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18823) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 202 | `TQ-QUERY-019` | [packages/core/src/point0.ts:18854](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/point0.ts#L18854) | Cannot verify @tanstack/react-query#useInfiniteQuery isDataEqual |
| 203 | `VALIBOT-006` | [packages/core/src/schema/valibot.ts:75](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/src/schema/valibot.ts#L75) | Cannot verify valibot#safeParse ~run |
| 204 | `VALIBOT-015` | [packages/core/tests/schema.unit.test.ts:124](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/tests/schema.unit.test.ts#L124) | Cannot verify valibot#optional ~run |
| 205 | `VALIBOT-015` | [packages/core/tests/schema.unit.test.ts:125](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/tests/schema.unit.test.ts#L125) | Cannot verify valibot#optional ~run |
| 206 | `VALIBOT-015` | [packages/core/tests/schema.unit.test.ts:392](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/tests/schema.unit.test.ts#L392) | Cannot verify valibot#optional ~run |
| 207 | `VALIBOT-015` | [packages/core/tests/schema.unit.test.ts:401](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/tests/schema.unit.test.ts#L401) | Cannot verify valibot#optional ~run |
| 208 | `VALIBOT-017` | [packages/core/tests/schema.unit.test.ts:393](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/core/tests/schema.unit.test.ts#L393) | Cannot verify valibot#fallback ~run |
| 209 | `VITE-001` | [examples/vite/vite.config.ts:25](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/examples/vite/vite.config.ts#L25) | Unresolved argument of vite#mergeConfig |
| 210 | `ZOD-027` | [examples/expo/src/lib/env/utils.ts:41](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/examples/expo/src/lib/env/utils.ts#L41) | Unresolved argument of zod#z.object |
| 211 | `ZOD-027` | [packages/create-app/template/src/lib/env/utils.ts:41](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/create-app/template/src/lib/env/utils.ts#L41) | Unresolved argument of zod#z.object |
| 212 | `ZOD-027` | [packages/engine/src/analyzer.ts:137](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/src/analyzer.ts#L137) | Unresolved argument of zod#z.object |
| 213 | `ZOD-027` | [packages/engine/src/analyzer.ts:145](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/engine/src/analyzer.ts#L145) | Unresolved argument of zod#z.object |
| 214 | `ZOD-056` | [packages/create-app/template/src/lib/env/server.ts:22](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/create-app/template/src/lib/env/server.ts#L22) | A condition decides whether zod#z.string runs |
| 215 | `ZOD-056` | [packages/create-app/template/src/lib/env/server.ts:22](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/create-app/template/src/lib/env/server.ts#L22) | A condition decides whether zod#z.string runs |
| 216 | `ZOD-056` | [packages/create-app/template/src/lib/env/server.ts:23](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/create-app/template/src/lib/env/server.ts#L23) | A condition decides whether zod#z.string runs |
| 217 | `ZOD-056` | [packages/create-app/template/src/lib/env/server.ts:23](https://github.com/1gr14/point0/blob/6c4e561fd24a5ce6f0c6c6e48da6538ac7412404/packages/create-app/template/src/lib/env/server.ts#L23) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.4.3 | 0 | 747 | 8 | 0 |
| `react` | 19.2.8 | 0 | 202 | 73 | 0 |
| `@tanstack/react-query` | 5.101.4 | 0 | 18 | 114 | 0 |
| `@prisma/client` | 7.9.1 | 0 | 49 | 0 | 5 |
| `@vitejs/plugin-react` | 6.0.5 | 0 | 12 | 0 | 9 |
| `valibot` | 1.4.2 | 0 | 11 | 6 | 0 |
| `ioredis` | 6.0.0 | 0 | 1 | 12 | 1 |
| `redis` | 6.2.0 | 0 | 4 | 0 | 9 |
| `playwright` | 1.62.1 | 0 | 7 | 0 | 3 |
| `vite` | 8.2.0 | 0 | 1 | 1 | 3 |
| `better-auth` | 1.6.25 | 0 | 1 | 1 | 1 |
| `react-dom` | 19.2.8 | 0 | 0 | 2 | 0 |
| `yup` | 1.7.1 | 0 | 0 | 0 | 2 |
| `@testing-library/react` | 16.3.2 | 0 | 0 | 0 | 1 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,053** | **217** | **34** |

<details>
<summary>Results by rule (76 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 2 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 1 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 2 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 2 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 2 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 0 | 0 | 3 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 3 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 4 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 5 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 7 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 7 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 7 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 7 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 7 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 7 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 7 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 81 | 48 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 5 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 0 | 3 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 4 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 6 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 4 | 3 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 29 | 2 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 18 | 1 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 61 | 6 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 0 | 1 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 0 | 0 | 1 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 2 | 0 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 2 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 2 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 0 | 0 | 1 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 0 | 14 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 7 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 12 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 0 | 6 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 12 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 11 | 1 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 12 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 14 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 12 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 12 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 7 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 12 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 4 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 11 | 0 | 0 |
| [`VALIBOT-017`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/partial/partial.ts#L280-L298) | 0 | 0 | 1 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 1 | 0 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 3 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 3 |
| [`YUP-003`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L790-L796) | 0 | 0 | 0 | 1 |
| [`YUP-005`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L782-L784) | 0 | 0 | 0 | 1 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 10 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 323 | 4 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 5 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 404 | 4 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 110 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@1gr14/error0`, `@1gr14/flat`, `@1gr14/route0`, `@babel/core`, `@babel/generator`, `@babel/parser`, `@babel/plugin-transform-flow-strip-types`, `@babel/preset-typescript`, `@babel/traverse`, `@babel/types`, `@capacitor/android`, `@capacitor/cli`, `@capacitor/core`, `@capacitor/ios`, `@clack/prompts`, `@commitlint/cli`, `@commitlint/config-conventional`, `@faker-js/faker`, `@huggingface/transformers`, `@jridgewell/remapping`, `@mdx-js/mdx`, `@modelcontextprotocol/sdk`, `@orama/orama`, `@parcel/watcher`, `@prisma/adapter-libsql`, `@scalar/types`, `@sinclair/typebox`, `@sodaru/yup-to-json-schema`, `@standard-schema/spec`, `@svgr/core`, `@svgr/plugin-jsx`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tanstack/query-core`, `@tanstack/react-query-devtools`, `@types/babel__core`, `@types/babel__generator`, `@types/babel__traverse`, `@types/bun`, `@types/minimatch`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/source-map-support`, `@types/swagger-ui`, `@typescript-eslint/utils`, `@typescript/native`, `@unhead/react`, `@valibot/to-json-schema`, `arktype`, `babel-plugin-minify-dead-code-elimination`, `babel-plugin-minify-guarded-expressions`, `babel-plugin-react-compiler`, `bun`, `bun-plugin-tailwind`, `commander`, `concurrently`, `cross-env`, `dedent`, `devalue`, `dotenv`, `entities`, `esbuild`, `eslint`, `eslint-config-prettier`, `eslint-plugin-no-only-tests`, `execa`, `expo`, `expo-router`, `expo-status-bar`, `fast-glob`, `fetch-cookie`, `fetch-to-node`, `get-tsconfig`, `github-slugger`, `gray-matter`, `happy-dom`, `husky`, `lint-staged`, `minimatch`, `ncp`, `openapi-types`, `postgres`, `prettier`, `prisma`, `react-native`, `react-native-safe-area-context`, `react-native-screens`, `react-native-web`, `remark-frontmatter`, `remark-mdx-frontmatter`, `rimraf`, `safe-stable-stringify`, `server-only`, `sift`, `source-map-support`, `superjson`, `superstruct`, `tough-cookie`, `tsdown`, `typescript`, `typescript-eslint`, `unhead`, `use-context-selector`, `verdaccio`, `vite-bundle-analyzer`, `vite-plugin-commonjs`, `vite-plugin-svgr`, `vite-tsconfig-paths`, `wouter`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/1gr14/point0.git
cd point0
git checkout 6c4e561fd24a5ce6f0c6c6e48da6538ac7412404
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
