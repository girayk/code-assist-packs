# hyunbinseo/neis-school-info

The scan reported no problems. 70 of the 110 checks stayed open.

| | |
|---|---|
| Project | [hyunbinseo/neis-school-info](https://github.com/hyunbinseo/neis-school-info), "대한민국 학교 기본 정보 조회 (나이스 Open API 기반)" |
| Commit | [`1abbcd3`](https://github.com/hyunbinseo/neis-school-info/tree/1abbcd31dbd888246b0ec69380f7c6a5320010a3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 17 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 110 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 40 | The code follows the rule |
| Open | 70 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **110** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [hyunbinseo__neis-school-info.csv](hyunbinseo__neis-school-info.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 69 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **70** | |

<details>
<summary>All 70 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [cli/scripts/crawl.ts:47](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/cli/scripts/crawl.ts#L47) | Cannot verify valibot#parse ~run |
| 2 | `VALIBOT-006` | [cli/scripts/crawl.ts:106](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/cli/scripts/crawl.ts#L106) | Cannot verify valibot#safeParse ~run |
| 3 | `VALIBOT-006` | [cli/scripts/crawl.valibot.ts:16](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/cli/scripts/crawl.valibot.ts#L16) | Cannot verify valibot#is ~run |
| 4 | `VALIBOT-006` | [cli/scripts/crawl.valibot.ts:16](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/cli/scripts/crawl.valibot.ts#L16) | Cannot verify valibot#is ~run |
| 5 | `VALIBOT-006` | [src/search.test.ts:116](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/search.test.ts#L116) | Cannot verify valibot#parse ~run |
| 6 | `VALIBOT-006` | [src/search.ts:63](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/search.ts#L63) | Cannot verify valibot#parse ~run |
| 7 | `VALIBOT-006` | [src/search.ts:92](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/search.ts#L92) | Cannot verify valibot#safeParse ~run |
| 8 | `VALIBOT-006` | [src/search.ts:105](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/search.ts#L105) | Cannot verify valibot#safeParse ~run |
| 9 | `VALIBOT-007` | [cli/scripts/crawl.ts:108](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/cli/scripts/crawl.ts#L108) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [cli/scripts/crawl.ts:112](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/cli/scripts/crawl.ts#L112) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [src/search.ts:65](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/search.ts#L65) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [src/search.ts:67](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/search.ts#L67) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [src/search.ts:111](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/search.ts#L111) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-007` | [src/valibot.ts:62](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L62) | Cannot verify valibot#pipe ~run |
| 15 | `VALIBOT-007` | [src/valibot.ts:74](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L74) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [src/valibot.ts:81](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L81) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [src/valibot.ts:83](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L83) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-007` | [src/valibot.ts:91](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L91) | Cannot verify valibot#pipe ~run |
| 19 | `VALIBOT-007` | [src/valibot.ts:105](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L105) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-007` | [src/valibot.ts:119](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L119) | Cannot verify valibot#pipe ~run |
| 21 | `VALIBOT-007` | [src/valibot.ts:137](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L137) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-007` | [src/valibot.ts:138](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L138) | Cannot verify valibot#pipe ~run |
| 23 | `VALIBOT-007` | [src/valibot.ts:143](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L143) | Cannot verify valibot#pipe ~run |
| 24 | `VALIBOT-007` | [src/valibot.ts:145](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L145) | Cannot verify valibot#pipe ~run |
| 25 | `VALIBOT-007` | [src/valibot.ts:147](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L147) | Cannot verify valibot#pipe ~run |
| 26 | `VALIBOT-007` | [src/valibot.ts:149](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L149) | Cannot verify valibot#pipe ~run |
| 27 | `VALIBOT-007` | [src/valibot.ts:150](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L150) | Cannot verify valibot#pipe ~run |
| 28 | `VALIBOT-008` | [cli/scripts/crawl.ts:108](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/cli/scripts/crawl.ts#L108) | Unresolved argument of valibot#pipe |
| 29 | `VALIBOT-008` | [cli/scripts/crawl.ts:112](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/cli/scripts/crawl.ts#L112) | Unresolved argument of valibot#pipe |
| 30 | `VALIBOT-008` | [src/search.ts:65](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/search.ts#L65) | Unresolved argument of valibot#pipe |
| 31 | `VALIBOT-008` | [src/search.ts:67](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/search.ts#L67) | Unresolved argument of valibot#pipe |
| 32 | `VALIBOT-008` | [src/search.ts:111](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/search.ts#L111) | Unresolved argument of valibot#pipe |
| 33 | `VALIBOT-008` | [src/valibot.ts:62](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L62) | Unresolved argument of valibot#pipe |
| 34 | `VALIBOT-008` | [src/valibot.ts:74](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L74) | Unresolved argument of valibot#pipe |
| 35 | `VALIBOT-008` | [src/valibot.ts:81](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L81) | Unresolved argument of valibot#pipe |
| 36 | `VALIBOT-008` | [src/valibot.ts:83](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L83) | Unresolved argument of valibot#pipe |
| 37 | `VALIBOT-008` | [src/valibot.ts:91](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L91) | Unresolved argument of valibot#pipe |
| 38 | `VALIBOT-008` | [src/valibot.ts:105](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L105) | Unresolved argument of valibot#pipe |
| 39 | `VALIBOT-008` | [src/valibot.ts:119](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L119) | Unresolved argument of valibot#pipe |
| 40 | `VALIBOT-008` | [src/valibot.ts:137](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L137) | Unresolved argument of valibot#pipe |
| 41 | `VALIBOT-008` | [src/valibot.ts:138](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L138) | Unresolved argument of valibot#pipe |
| 42 | `VALIBOT-008` | [src/valibot.ts:143](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L143) | Unresolved argument of valibot#pipe |
| 43 | `VALIBOT-008` | [src/valibot.ts:145](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L145) | Unresolved argument of valibot#pipe |
| 44 | `VALIBOT-008` | [src/valibot.ts:147](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L147) | Unresolved argument of valibot#pipe |
| 45 | `VALIBOT-008` | [src/valibot.ts:149](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L149) | Unresolved argument of valibot#pipe |
| 46 | `VALIBOT-008` | [src/valibot.ts:150](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L150) | Unresolved argument of valibot#pipe |
| 47 | `VALIBOT-011` | [src/valibot.ts:56](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L56) | Unresolved argument of valibot#picklist |
| 48 | `VALIBOT-015` | [cli/scripts/crawl.ts:51](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/cli/scripts/crawl.ts#L51) | Cannot verify valibot#array ~run |
| 49 | `VALIBOT-015` | [cli/scripts/crawl.ts:107](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/cli/scripts/crawl.ts#L107) | Cannot verify valibot#array ~run |
| 50 | `VALIBOT-015` | [cli/scripts/crawl.ts:112](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/cli/scripts/crawl.ts#L112) | Cannot verify valibot#nullable ~run |
| 51 | `VALIBOT-015` | [src/search.ts:65](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/search.ts#L65) | Cannot verify valibot#optional ~run |
| 52 | `VALIBOT-015` | [src/search.ts:67](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/search.ts#L67) | Cannot verify valibot#optional ~run |
| 53 | `VALIBOT-015` | [src/search.ts:110](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/search.ts#L110) | Cannot verify valibot#array ~run |
| 54 | `VALIBOT-015` | [src/valibot.ts:90](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L90) | Cannot verify valibot#nullable ~run |
| 55 | `VALIBOT-015` | [src/valibot.ts:104](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L104) | Cannot verify valibot#nullable ~run |
| 56 | `VALIBOT-015` | [src/valibot.ts:133](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L133) | Cannot verify valibot#nullable ~run |
| 57 | `VALIBOT-015` | [src/valibot.ts:134](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L134) | Cannot verify valibot#nullable ~run |
| 58 | `VALIBOT-015` | [src/valibot.ts:137](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L137) | Cannot verify valibot#nullable ~run |
| 59 | `VALIBOT-015` | [src/valibot.ts:138](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L138) | Cannot verify valibot#nullable ~run |
| 60 | `VALIBOT-015` | [src/valibot.ts:139](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L139) | Cannot verify valibot#nullable ~run |
| 61 | `VALIBOT-015` | [src/valibot.ts:140](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L140) | Cannot verify valibot#nullable ~run |
| 62 | `VALIBOT-015` | [src/valibot.ts:145](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L145) | Cannot verify valibot#nullable ~run |
| 63 | `VALIBOT-015` | [src/valibot.ts:147](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L147) | Cannot verify valibot#nullable ~run |
| 64 | `VALIBOT-015` | [src/valibot.ts:148](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L148) | Cannot verify valibot#nullable ~run |
| 65 | `VALIBOT-016` | [cli/scripts/crawl.ts:51](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/cli/scripts/crawl.ts#L51) | Unresolved argument of valibot#object |
| 66 | `VALIBOT-016` | [src/valibot.ts:63](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L63) | Unresolved argument of valibot#strictObject |
| 67 | `VALIBOT-017` | [src/search.ts:114](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/search.ts#L114) | A condition decides whether valibot#pick runs |
| 68 | `VALIBOT-017` | [src/valibot.ts:89](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L89) | Cannot verify valibot#fallback ~run |
| 69 | `VALIBOT-017` | [src/valibot.ts:103](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L103) | Cannot verify valibot#fallback ~run |
| 70 | `VALIBOT-017` | [src/valibot.ts:138](https://github.com/hyunbinseo/neis-school-info/blob/1abbcd31dbd888246b0ec69380f7c6a5320010a3/src/valibot.ts#L138) | Cannot verify valibot#fallback ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.5.0 | 0 | 40 | 70 | 0 |
| **Total** | | **0** | **40** | **70** | **0** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 8 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 19 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 19 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 5 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 10 | 1 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 9 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 17 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 16 | 2 | 0 |
| [`VALIBOT-017`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/partial/partial.ts#L280-L298) | 0 | 0 | 4 | 0 |

</details>

## Not covered

- **No rule pack.** 9 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/core`, `@types/node`, `markdown-table`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `publint`, `tsdown`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/hyunbinseo/neis-school-info.git
cd neis-school-info
git checkout 1abbcd31dbd888246b0ec69380f7c6a5320010a3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
