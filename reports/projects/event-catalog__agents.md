# event-catalog/agents

The scan reported no problems. 94 of the 133 checks stayed open.

| | |
|---|---|
| Project | [event-catalog/agents](https://github.com/event-catalog/agents) |
| Commit | [`809000c`](https://github.com/event-catalog/agents/tree/809000cf352c3149646189964fab10ae84552146) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 98 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 133 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 13 | The code follows the rule |
| Open | 94 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 26 | The rule does not concern this place or the installed version |
| **Total** | **133** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [event-catalog__agents.csv](event-catalog__agents.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 94 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **94** | |

<details>
<summary>All 94 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/agents/structured-results.ts:87](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/agents/structured-results.ts#L87) | Cannot verify valibot#parse ~run |
| 2 | `VALIBOT-007` | [src/review-output.ts:27](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L27) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-007` | [src/review-output.ts:31](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L31) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [src/review-output.ts:35](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L35) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [src/review-output.ts:41](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L41) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [src/review-output.ts:44](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L44) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [src/review-output.ts:45](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L45) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [src/review-output.ts:46](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L46) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [src/review-output.ts:47](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L47) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [src/review-output.ts:48](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L48) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [src/review-output.ts:60](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L60) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [src/review-output.ts:63](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L63) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [src/review-output.ts:64](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L64) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-007` | [src/review-output.ts:65](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L65) | Cannot verify valibot#pipe ~run |
| 15 | `VALIBOT-007` | [src/review-output.ts:70](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L70) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [src/review-output.ts:79](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L79) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [src/review-output.ts:83](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L83) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-007` | [src/review-output.ts:89](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L89) | Cannot verify valibot#pipe ~run |
| 19 | `VALIBOT-007` | [src/review-output.ts:103](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L103) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-007` | [src/review-output.ts:104](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L104) | Cannot verify valibot#pipe ~run |
| 21 | `VALIBOT-007` | [src/review-output.ts:110](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L110) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-007` | [src/review-output.ts:114](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L114) | Cannot verify valibot#pipe ~run |
| 23 | `VALIBOT-007` | [src/review-output.ts:118](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L118) | Cannot verify valibot#pipe ~run |
| 24 | `VALIBOT-007` | [src/review-output.ts:121](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L121) | Cannot verify valibot#pipe ~run |
| 25 | `VALIBOT-007` | [src/review-output.ts:122](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L122) | Cannot verify valibot#pipe ~run |
| 26 | `VALIBOT-007` | [src/review-output.ts:140](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L140) | Cannot verify valibot#pipe ~run |
| 27 | `VALIBOT-007` | [src/review-output.ts:146](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L146) | Cannot verify valibot#pipe ~run |
| 28 | `VALIBOT-007` | [src/review-output.ts:152](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L152) | Cannot verify valibot#pipe ~run |
| 29 | `VALIBOT-007` | [src/review-output.ts:155](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L155) | Cannot verify valibot#pipe ~run |
| 30 | `VALIBOT-007` | [src/review-output.ts:156](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L156) | Cannot verify valibot#pipe ~run |
| 31 | `VALIBOT-007` | [src/review-output.ts:157](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L157) | Cannot verify valibot#pipe ~run |
| 32 | `VALIBOT-007` | [src/review-output.ts:158](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L158) | Cannot verify valibot#pipe ~run |
| 33 | `VALIBOT-007` | [src/review-output.ts:162](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L162) | Cannot verify valibot#pipe ~run |
| 34 | `VALIBOT-007` | [src/review-output.ts:166](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L166) | Cannot verify valibot#pipe ~run |
| 35 | `VALIBOT-007` | [src/review-output.ts:167](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L167) | Cannot verify valibot#pipe ~run |
| 36 | `VALIBOT-007` | [src/review-output.ts:183](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L183) | Cannot verify valibot#pipe ~run |
| 37 | `VALIBOT-007` | [src/review-output.ts:194](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L194) | Cannot verify valibot#pipe ~run |
| 38 | `VALIBOT-007` | [src/review-output.ts:197](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L197) | Cannot verify valibot#pipe ~run |
| 39 | `VALIBOT-007` | [src/review-output.ts:198](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L198) | Cannot verify valibot#pipe ~run |
| 40 | `VALIBOT-007` | [src/review-output.ts:199](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L199) | Cannot verify valibot#pipe ~run |
| 41 | `VALIBOT-007` | [src/review-output.ts:200](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L200) | Cannot verify valibot#pipe ~run |
| 42 | `VALIBOT-007` | [src/review-output.ts:204](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L204) | Cannot verify valibot#pipe ~run |
| 43 | `VALIBOT-007` | [src/review-output.ts:208](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L208) | Cannot verify valibot#pipe ~run |
| 44 | `VALIBOT-008` | [src/review-output.ts:27](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L27) | Unresolved argument of valibot#pipe |
| 45 | `VALIBOT-008` | [src/review-output.ts:31](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L31) | Unresolved argument of valibot#pipe |
| 46 | `VALIBOT-008` | [src/review-output.ts:35](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L35) | Unresolved argument of valibot#pipe |
| 47 | `VALIBOT-008` | [src/review-output.ts:41](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L41) | Unresolved argument of valibot#pipe |
| 48 | `VALIBOT-008` | [src/review-output.ts:44](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L44) | Unresolved argument of valibot#pipe |
| 49 | `VALIBOT-008` | [src/review-output.ts:45](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L45) | Unresolved argument of valibot#pipe |
| 50 | `VALIBOT-008` | [src/review-output.ts:46](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L46) | Unresolved argument of valibot#pipe |
| 51 | `VALIBOT-008` | [src/review-output.ts:47](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L47) | Unresolved argument of valibot#pipe |
| 52 | `VALIBOT-008` | [src/review-output.ts:48](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L48) | Unresolved argument of valibot#pipe |
| 53 | `VALIBOT-008` | [src/review-output.ts:60](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L60) | Unresolved argument of valibot#pipe |
| 54 | `VALIBOT-008` | [src/review-output.ts:63](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L63) | Unresolved argument of valibot#pipe |
| 55 | `VALIBOT-008` | [src/review-output.ts:64](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L64) | Unresolved argument of valibot#pipe |
| 56 | `VALIBOT-008` | [src/review-output.ts:65](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L65) | Unresolved argument of valibot#pipe |
| 57 | `VALIBOT-008` | [src/review-output.ts:70](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L70) | Unresolved argument of valibot#pipe |
| 58 | `VALIBOT-008` | [src/review-output.ts:79](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L79) | Unresolved argument of valibot#pipe |
| 59 | `VALIBOT-008` | [src/review-output.ts:83](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L83) | Unresolved argument of valibot#pipe |
| 60 | `VALIBOT-008` | [src/review-output.ts:89](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L89) | Unresolved argument of valibot#pipe |
| 61 | `VALIBOT-008` | [src/review-output.ts:103](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L103) | Unresolved argument of valibot#pipe |
| 62 | `VALIBOT-008` | [src/review-output.ts:104](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L104) | Unresolved argument of valibot#pipe |
| 63 | `VALIBOT-008` | [src/review-output.ts:110](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L110) | Unresolved argument of valibot#pipe |
| 64 | `VALIBOT-008` | [src/review-output.ts:114](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L114) | Unresolved argument of valibot#pipe |
| 65 | `VALIBOT-008` | [src/review-output.ts:118](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L118) | Unresolved argument of valibot#pipe |
| 66 | `VALIBOT-008` | [src/review-output.ts:121](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L121) | Unresolved argument of valibot#pipe |
| 67 | `VALIBOT-008` | [src/review-output.ts:122](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L122) | Unresolved argument of valibot#pipe |
| 68 | `VALIBOT-008` | [src/review-output.ts:140](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L140) | Unresolved argument of valibot#pipe |
| 69 | `VALIBOT-008` | [src/review-output.ts:146](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L146) | Unresolved argument of valibot#pipe |
| 70 | `VALIBOT-008` | [src/review-output.ts:152](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L152) | Unresolved argument of valibot#pipe |
| 71 | `VALIBOT-008` | [src/review-output.ts:155](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L155) | Unresolved argument of valibot#pipe |
| 72 | `VALIBOT-008` | [src/review-output.ts:156](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L156) | Unresolved argument of valibot#pipe |
| 73 | `VALIBOT-008` | [src/review-output.ts:157](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L157) | Unresolved argument of valibot#pipe |
| 74 | `VALIBOT-008` | [src/review-output.ts:158](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L158) | Unresolved argument of valibot#pipe |
| 75 | `VALIBOT-008` | [src/review-output.ts:162](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L162) | Unresolved argument of valibot#pipe |
| 76 | `VALIBOT-008` | [src/review-output.ts:166](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L166) | Unresolved argument of valibot#pipe |
| 77 | `VALIBOT-008` | [src/review-output.ts:167](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L167) | Unresolved argument of valibot#pipe |
| 78 | `VALIBOT-008` | [src/review-output.ts:183](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L183) | Unresolved argument of valibot#pipe |
| 79 | `VALIBOT-008` | [src/review-output.ts:194](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L194) | Unresolved argument of valibot#pipe |
| 80 | `VALIBOT-008` | [src/review-output.ts:197](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L197) | Unresolved argument of valibot#pipe |
| 81 | `VALIBOT-008` | [src/review-output.ts:198](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L198) | Unresolved argument of valibot#pipe |
| 82 | `VALIBOT-008` | [src/review-output.ts:199](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L199) | Unresolved argument of valibot#pipe |
| 83 | `VALIBOT-008` | [src/review-output.ts:200](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L200) | Unresolved argument of valibot#pipe |
| 84 | `VALIBOT-008` | [src/review-output.ts:204](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L204) | Unresolved argument of valibot#pipe |
| 85 | `VALIBOT-008` | [src/review-output.ts:208](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L208) | Unresolved argument of valibot#pipe |
| 86 | `VALIBOT-015` | [src/review-output.ts:42](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L42) | Cannot verify valibot#array ~run |
| 87 | `VALIBOT-015` | [src/review-output.ts:46](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L46) | Cannot verify valibot#array ~run |
| 88 | `VALIBOT-015` | [src/review-output.ts:61](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L61) | Cannot verify valibot#array ~run |
| 89 | `VALIBOT-015` | [src/review-output.ts:71](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L71) | Cannot verify valibot#array ~run |
| 90 | `VALIBOT-015` | [src/review-output.ts:119](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L119) | Cannot verify valibot#array ~run |
| 91 | `VALIBOT-015` | [src/review-output.ts:153](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L153) | Cannot verify valibot#array ~run |
| 92 | `VALIBOT-015` | [src/review-output.ts:163](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L163) | Cannot verify valibot#array ~run |
| 93 | `VALIBOT-015` | [src/review-output.ts:184](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L184) | Cannot verify valibot#array ~run |
| 94 | `VALIBOT-015` | [src/review-output.ts:195](https://github.com/event-catalog/agents/blob/809000cf352c3149646189964fab10ae84552146/src/review-output.ts#L195) | Cannot verify valibot#array ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.4.1 | 0 | 13 | 94 | 0 |
| `vitest` | 4.1.9 | 0 | 0 | 0 | 26 |
| **Total** | | **0** | **13** | **94** | **26** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 42 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 42 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 2 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 9 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 11 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 23 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.9 (rules cover 5.x).
- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eventcatalog/fitness`, `@eventcatalog/sdk`, `@flue/runtime`, `@types/node`, `octokit`, `posthog-node`, `prettier`, `prettier-plugin-astro`, `tsx`, `typescript`, `vitest-evals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/event-catalog/agents.git
cd agents
git checkout 809000cf352c3149646189964fab10ae84552146
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
