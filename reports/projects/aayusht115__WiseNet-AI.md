# aayusht115/WiseNet-AI

The scan reported no problems. 136 of the 438 checks stayed open.

| | |
|---|---|
| Project | [aayusht115/WiseNet-AI](https://github.com/aayusht115/WiseNet-AI) |
| Commit | [`53b2ac1`](https://github.com/aayusht115/WiseNet-AI/tree/53b2ac1e1648050aa2ef5e207ec4149f7994f663) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 25 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 438 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 284 | The code follows the rule |
| Open | 136 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 18 | The rule does not concern this place or the installed version |
| **Total** | **438** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aayusht115__WiseNet-AI.csv](aayusht115__WiseNet-AI.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 122 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **136** | |

<details>
<summary>All 136 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-001` | [server.ts:5492](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L5492) | A condition decides whether express#default.static runs |
| 2 | `EXPRESS-005` | [server.ts:5489](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L5489) | A condition decides whether express#default runs |
| 3 | `EXPRESS-005` | [server.ts:5492](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L5492) | A condition decides whether express#default runs |
| 4 | `EXPRESS-005` | [server.ts:5493](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L5493) | A condition decides whether express#default runs |
| 5 | `EXPRESS-007` | [server.ts:1968](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L1968) | A condition decides whether express#default runs |
| 6 | `EXPRESS-007` | [server.ts:1991](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L1991) | A condition decides whether express#default runs |
| 7 | `EXPRESS-007` | [server.ts:2008](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2008) | A condition decides whether express#default runs |
| 8 | `EXPRESS-007` | [server.ts:2024](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2024) | A condition decides whether express#default runs |
| 9 | `EXPRESS-007` | [server.ts:2048](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2048) | A condition decides whether express#default runs |
| 10 | `EXPRESS-007` | [server.ts:2108](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2108) | A condition decides whether express#default runs |
| 11 | `EXPRESS-007` | [server.ts:2318](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2318) | A condition decides whether express#default runs |
| 12 | `EXPRESS-007` | [server.ts:2379](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2379) | A condition decides whether express#default runs |
| 13 | `EXPRESS-007` | [server.ts:2414](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2414) | A condition decides whether express#default runs |
| 14 | `EXPRESS-007` | [server.ts:2449](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2449) | A condition decides whether express#default runs |
| 15 | `EXPRESS-007` | [server.ts:2473](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2473) | A condition decides whether express#default runs |
| 16 | `EXPRESS-007` | [server.ts:2535](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2535) | A condition decides whether express#default runs |
| 17 | `EXPRESS-007` | [server.ts:2564](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2564) | A condition decides whether express#default runs |
| 18 | `EXPRESS-007` | [server.ts:2567](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2567) | A condition decides whether express#default runs |
| 19 | `EXPRESS-007` | [server.ts:2590](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2590) | A condition decides whether express#default runs |
| 20 | `EXPRESS-007` | [server.ts:2597](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2597) | A condition decides whether express#default runs |
| 21 | `EXPRESS-007` | [server.ts:2601](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2601) | A condition decides whether express#default runs |
| 22 | `EXPRESS-007` | [server.ts:2608](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2608) | A condition decides whether express#default runs |
| 23 | `EXPRESS-007` | [server.ts:2629](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2629) | A condition decides whether express#default runs |
| 24 | `EXPRESS-007` | [server.ts:2644](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2644) | A condition decides whether express#default runs |
| 25 | `EXPRESS-007` | [server.ts:2734](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2734) | A condition decides whether express#default runs |
| 26 | `EXPRESS-007` | [server.ts:2737](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2737) | A condition decides whether express#default runs |
| 27 | `EXPRESS-007` | [server.ts:2741](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2741) | A condition decides whether express#default runs |
| 28 | `EXPRESS-007` | [server.ts:2799](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2799) | A condition decides whether express#default runs |
| 29 | `EXPRESS-007` | [server.ts:2811](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2811) | A condition decides whether express#default runs |
| 30 | `EXPRESS-007` | [server.ts:2831](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2831) | A condition decides whether express#default runs |
| 31 | `EXPRESS-007` | [server.ts:2846](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2846) | A condition decides whether express#default runs |
| 32 | `EXPRESS-007` | [server.ts:2849](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2849) | A condition decides whether express#default runs |
| 33 | `EXPRESS-007` | [server.ts:2859](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2859) | A condition decides whether express#default runs |
| 34 | `EXPRESS-007` | [server.ts:2900](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2900) | A condition decides whether express#default runs |
| 35 | `EXPRESS-007` | [server.ts:2912](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2912) | A condition decides whether express#default runs |
| 36 | `EXPRESS-007` | [server.ts:2922](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2922) | A condition decides whether express#default runs |
| 37 | `EXPRESS-007` | [server.ts:2932](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2932) | A condition decides whether express#default runs |
| 38 | `EXPRESS-007` | [server.ts:2935](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2935) | A condition decides whether express#default runs |
| 39 | `EXPRESS-007` | [server.ts:2939](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2939) | A condition decides whether express#default runs |
| 40 | `EXPRESS-007` | [server.ts:2942](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2942) | A condition decides whether express#default runs |
| 41 | `EXPRESS-007` | [server.ts:2965](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L2965) | A condition decides whether express#default runs |
| 42 | `EXPRESS-007` | [server.ts:3023](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3023) | A condition decides whether express#default runs |
| 43 | `EXPRESS-007` | [server.ts:3029](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3029) | A condition decides whether express#default runs |
| 44 | `EXPRESS-007` | [server.ts:3044](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3044) | A condition decides whether express#default runs |
| 45 | `EXPRESS-007` | [server.ts:3056](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3056) | A condition decides whether express#default runs |
| 46 | `EXPRESS-007` | [server.ts:3073](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3073) | A condition decides whether express#default runs |
| 47 | `EXPRESS-007` | [server.ts:3082](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3082) | A condition decides whether express#default runs |
| 48 | `EXPRESS-007` | [server.ts:3092](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3092) | A condition decides whether express#default runs |
| 49 | `EXPRESS-007` | [server.ts:3120](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3120) | A condition decides whether express#default runs |
| 50 | `EXPRESS-007` | [server.ts:3367](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3367) | A condition decides whether express#default runs |
| 51 | `EXPRESS-007` | [server.ts:3379](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3379) | A condition decides whether express#default runs |
| 52 | `EXPRESS-007` | [server.ts:3389](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3389) | A condition decides whether express#default runs |
| 53 | `EXPRESS-007` | [server.ts:3441](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3441) | A condition decides whether express#default runs |
| 54 | `EXPRESS-007` | [server.ts:3460](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3460) | A condition decides whether express#default runs |
| 55 | `EXPRESS-007` | [server.ts:3502](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3502) | A condition decides whether express#default runs |
| 56 | `EXPRESS-007` | [server.ts:3589](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3589) | A condition decides whether express#default runs |
| 57 | `EXPRESS-007` | [server.ts:3598](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3598) | A condition decides whether express#default runs |
| 58 | `EXPRESS-007` | [server.ts:3649](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3649) | A condition decides whether express#default runs |
| 59 | `EXPRESS-007` | [server.ts:3696](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3696) | A condition decides whether express#default runs |
| 60 | `EXPRESS-007` | [server.ts:3733](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3733) | A condition decides whether express#default runs |
| 61 | `EXPRESS-007` | [server.ts:3768](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3768) | A condition decides whether express#default runs |
| 62 | `EXPRESS-007` | [server.ts:3776](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3776) | A condition decides whether express#default runs |
| 63 | `EXPRESS-007` | [server.ts:3780](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3780) | A condition decides whether express#default runs |
| 64 | `EXPRESS-007` | [server.ts:3909](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3909) | A condition decides whether express#default runs |
| 65 | `EXPRESS-007` | [server.ts:3911](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3911) | A condition decides whether express#default runs |
| 66 | `EXPRESS-007` | [server.ts:3969](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3969) | A condition decides whether express#default runs |
| 67 | `EXPRESS-007` | [server.ts:3971](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L3971) | A condition decides whether express#default runs |
| 68 | `EXPRESS-007` | [server.ts:4002](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4002) | A condition decides whether express#default runs |
| 69 | `EXPRESS-007` | [server.ts:4004](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4004) | A condition decides whether express#default runs |
| 70 | `EXPRESS-007` | [server.ts:4023](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4023) | A condition decides whether express#default runs |
| 71 | `EXPRESS-007` | [server.ts:4025](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4025) | A condition decides whether express#default runs |
| 72 | `EXPRESS-007` | [server.ts:4028](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4028) | A condition decides whether express#default runs |
| 73 | `EXPRESS-007` | [server.ts:4031](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4031) | A condition decides whether express#default runs |
| 74 | `EXPRESS-007` | [server.ts:4047](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4047) | A condition decides whether express#default runs |
| 75 | `EXPRESS-007` | [server.ts:4049](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4049) | A condition decides whether express#default runs |
| 76 | `EXPRESS-007` | [server.ts:4052](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4052) | A condition decides whether express#default runs |
| 77 | `EXPRESS-007` | [server.ts:4101](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4101) | A condition decides whether express#default runs |
| 78 | `EXPRESS-007` | [server.ts:4103](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4103) | A condition decides whether express#default runs |
| 79 | `EXPRESS-007` | [server.ts:4105](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4105) | A condition decides whether express#default runs |
| 80 | `EXPRESS-007` | [server.ts:4129](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4129) | A condition decides whether express#default runs |
| 81 | `EXPRESS-007` | [server.ts:4131](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4131) | A condition decides whether express#default runs |
| 82 | `EXPRESS-007` | [server.ts:4133](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4133) | A condition decides whether express#default runs |
| 83 | `EXPRESS-007` | [server.ts:4159](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4159) | A condition decides whether express#default runs |
| 84 | `EXPRESS-007` | [server.ts:4161](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4161) | A condition decides whether express#default runs |
| 85 | `EXPRESS-007` | [server.ts:4164](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4164) | A condition decides whether express#default runs |
| 86 | `EXPRESS-007` | [server.ts:4177](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4177) | A condition decides whether express#default runs |
| 87 | `EXPRESS-007` | [server.ts:4270](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4270) | A condition decides whether express#default runs |
| 88 | `EXPRESS-007` | [server.ts:4271](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4271) | A condition decides whether express#default runs |
| 89 | `EXPRESS-007` | [server.ts:4278](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4278) | A condition decides whether express#default runs |
| 90 | `EXPRESS-007` | [server.ts:4281](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4281) | A condition decides whether express#default runs |
| 91 | `EXPRESS-007` | [server.ts:4285](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4285) | A condition decides whether express#default runs |
| 92 | `EXPRESS-007` | [server.ts:4319](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4319) | A condition decides whether express#default runs |
| 93 | `EXPRESS-007` | [server.ts:4325](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4325) | A condition decides whether express#default runs |
| 94 | `EXPRESS-007` | [server.ts:4332](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4332) | A condition decides whether express#default runs |
| 95 | `EXPRESS-007` | [server.ts:4335](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4335) | A condition decides whether express#default runs |
| 96 | `EXPRESS-007` | [server.ts:4520](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4520) | A condition decides whether express#default runs |
| 97 | `EXPRESS-007` | [server.ts:4522](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4522) | A condition decides whether express#default runs |
| 98 | `EXPRESS-007` | [server.ts:4532](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4532) | A condition decides whether express#default runs |
| 99 | `EXPRESS-007` | [server.ts:4610](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4610) | A condition decides whether express#default runs |
| 100 | `EXPRESS-007` | [server.ts:4612](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4612) | A condition decides whether express#default runs |
| 101 | `EXPRESS-007` | [server.ts:4616](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4616) | A condition decides whether express#default runs |
| 102 | `EXPRESS-007` | [server.ts:4653](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4653) | A condition decides whether express#default runs |
| 103 | `EXPRESS-007` | [server.ts:4683](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4683) | A condition decides whether express#default runs |
| 104 | `EXPRESS-007` | [server.ts:4843](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4843) | A condition decides whether express#default runs |
| 105 | `EXPRESS-007` | [server.ts:4882](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4882) | A condition decides whether express#default runs |
| 106 | `EXPRESS-007` | [server.ts:4906](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4906) | A condition decides whether express#default runs |
| 107 | `EXPRESS-007` | [server.ts:4913](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4913) | A condition decides whether express#default runs |
| 108 | `EXPRESS-007` | [server.ts:4932](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4932) | A condition decides whether express#default runs |
| 109 | `EXPRESS-007` | [server.ts:4939](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4939) | A condition decides whether express#default runs |
| 110 | `EXPRESS-007` | [server.ts:4972](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L4972) | A condition decides whether express#default runs |
| 111 | `EXPRESS-007` | [server.ts:5043](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L5043) | A condition decides whether express#default runs |
| 112 | `EXPRESS-007` | [server.ts:5049](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L5049) | A condition decides whether express#default runs |
| 113 | `EXPRESS-007` | [server.ts:5066](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L5066) | A condition decides whether express#default runs |
| 114 | `EXPRESS-007` | [server.ts:5072](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L5072) | A condition decides whether express#default runs |
| 115 | `EXPRESS-007` | [server.ts:5124](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L5124) | A condition decides whether express#default runs |
| 116 | `EXPRESS-007` | [server.ts:5160](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L5160) | A condition decides whether express#default runs |
| 117 | `EXPRESS-007` | [server.ts:5187](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L5187) | A condition decides whether express#default runs |
| 118 | `EXPRESS-007` | [server.ts:5479](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L5479) | A condition decides whether express#default runs |
| 119 | `EXPRESS-014` | [server.ts:5495](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L5495) | A condition decides whether express#default runs |
| 120 | `EXPRESS-019` | [server.ts:5492](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L5492) | A condition decides whether express#default.static runs |
| 121 | `EXPRESS-021` | [server.ts:5495](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L5495) | A condition decides whether express#default runs |
| 122 | `EXPRESS-022` | [server.ts:5450](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L5450) | A condition decides whether express#default runs |
| 123 | `JWT-002` | [server.ts:1925](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L1925) | Unresolved argument of jsonwebtoken#default.sign |
| 124 | `JWT-002` | [server.ts:1948](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L1948) | Unresolved argument of jsonwebtoken#default.sign |
| 125 | `JWT-003` | [server.ts:1911](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L1911) | Unresolved argument of jsonwebtoken#default.verify |
| 126 | `JWT-003` | [server.ts:1966](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L1966) | Unresolved argument of jsonwebtoken#default.verify |
| 127 | `JWT-004` | [server.ts:1911](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L1911) | Unresolved argument of jsonwebtoken#default.verify |
| 128 | `JWT-004` | [server.ts:1966](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/server.ts#L1966) | Unresolved argument of jsonwebtoken#default.verify |
| 129 | `PG-006` | [db.ts:20](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/db.ts#L20) | Unresolved argument of pg#Pool |
| 130 | `PG-006` | [db.ts:33](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/db.ts#L33) | Unresolved argument of pg#Pool |
| 131 | `PG-008` | [db.ts:20](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/db.ts#L20) | Cannot verify pg#Pool text |
| 132 | `PG-008` | [db.ts:33](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/db.ts#L33) | Cannot verify pg#Pool text |
| 133 | `PG-010` | [db.ts:20](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/db.ts#L20) | Unresolved condition argument of pg#Pool |
| 134 | `PG-010` | [db.ts:33](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/db.ts#L33) | Unresolved condition argument of pg#Pool |
| 135 | `PG-019` | [db.ts:20](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/db.ts#L20) | Unresolved argument of pg#Pool |
| 136 | `PG-019` | [db.ts:33](https://github.com/aayusht115/WiseNet-AI/blob/53b2ac1e1648050aa2ef5e207ec4149f7994f663/db.ts#L33) | Unresolved argument of pg#Pool |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 152 | 122 | 0 |
| `react` | 19.2.4 | 0 | 103 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 16 | 6 | 10 |
| `pg` | 8.19.0 | 0 | 12 | 8 | 0 |
| `@vitejs/plugin-react` | 5.1.4 | 0 | 0 | 0 | 6 |
| `vite` | 6.4.1 | 0 | 0 | 0 | 2 |
| `react-dom` | 19.2.4 | 0 | 1 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **284** | **136** | **18** |

<details>
<summary>Results by rule (47 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 1 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 3 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 77 | 114 | 0 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 1 | 0 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 72 | 1 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 2 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 2 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 2 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 2 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 1 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 1 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 2 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 3 | 0 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 33 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 16 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 54 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 0 | 1 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.1.4 (rules cover 6.x), `vite` 6.4.1 (rules cover 8.x).
- **No matching code.** The rules for `cookie-parser`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@google/genai`, `@tailwindcss/vite`, `@types/node`, `@types/pg`, `bcryptjs`, `dotenv`, `lucide-react`, `pdf-parse`, `pdfjs-dist`, `postcss`, `recharts`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aayusht115/WiseNet-AI.git
cd WiseNet-AI
git checkout 53b2ac1e1648050aa2ef5e207ec4149f7994f663
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
