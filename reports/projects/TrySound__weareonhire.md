# TrySound/weareonhire

The scan reported no problems. 150 of the 242 checks stayed open.

| | |
|---|---|
| Project | [TrySound/weareonhire](https://github.com/TrySound/weareonhire) |
| Commit | [`c21ba4c`](https://github.com/TrySound/weareonhire/tree/c21ba4c9332dee9b039746f6cb4063b051a060cd) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 104 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 242 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 49 | The code follows the rule |
| Open | 150 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 43 | The rule does not concern this place or the installed version |
| **Total** | **242** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [TrySound__weareonhire.csv](TrySound__weareonhire.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 147 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **150** | |

<details>
<summary>All 150 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `KYSELY-002` | [scripts/migrate.ts:27](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/scripts/migrate.ts#L27) | A condition decides whether kysely#Kysely runs |
| 2 | `KYSELY-002` | [scripts/migrate.ts:32](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/scripts/migrate.ts#L32) | A condition decides whether kysely#Kysely runs |
| 3 | `KYSELY-002` | [src/lib/dbkit.ts:16](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/dbkit.ts#L16) | A condition decides whether kysely#Kysely runs |
| 4 | `VALIBOT-006` | [netlify/functions/parse-pdf-background.mts:263](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/netlify/functions/parse-pdf-background.mts#L263) | Cannot verify valibot#safeParse ~run |
| 5 | `VALIBOT-007` | [src/lib/jsonresume.ts:6](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L6) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [src/lib/recommendation.remote.ts:58](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/recommendation.remote.ts#L58) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [src/lib/recommendation.remote.ts:59](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/recommendation.remote.ts#L59) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-008` | [src/lib/jsonresume.ts:6](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L6) | Unresolved argument of valibot#pipe |
| 9 | `VALIBOT-008` | [src/lib/recommendation.remote.ts:58](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/recommendation.remote.ts#L58) | Unresolved argument of valibot#pipe |
| 10 | `VALIBOT-008` | [src/lib/recommendation.remote.ts:59](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/recommendation.remote.ts#L59) | Unresolved argument of valibot#pipe |
| 11 | `VALIBOT-009` | [src/lib/jsonresume.ts:6](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L6) | Unresolved argument of valibot#regex |
| 12 | `VALIBOT-015` | [src/lib/jsonresume.ts:29](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L29) | Cannot verify valibot#optional ~run |
| 13 | `VALIBOT-015` | [src/lib/jsonresume.ts:30](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L30) | Cannot verify valibot#optional ~run |
| 14 | `VALIBOT-015` | [src/lib/jsonresume.ts:31](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L31) | Cannot verify valibot#optional ~run |
| 15 | `VALIBOT-015` | [src/lib/jsonresume.ts:32](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L32) | Cannot verify valibot#optional ~run |
| 16 | `VALIBOT-015` | [src/lib/jsonresume.ts:33](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L33) | Cannot verify valibot#optional ~run |
| 17 | `VALIBOT-015` | [src/lib/jsonresume.ts:39](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L39) | Cannot verify valibot#optional ~run |
| 18 | `VALIBOT-015` | [src/lib/jsonresume.ts:40](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L40) | Cannot verify valibot#optional ~run |
| 19 | `VALIBOT-015` | [src/lib/jsonresume.ts:47](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L47) | Cannot verify valibot#optional ~run |
| 20 | `VALIBOT-015` | [src/lib/jsonresume.ts:48](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L48) | Cannot verify valibot#optional ~run |
| 21 | `VALIBOT-015` | [src/lib/jsonresume.ts:49](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L49) | Cannot verify valibot#optional ~run |
| 22 | `VALIBOT-015` | [src/lib/jsonresume.ts:50](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L50) | Cannot verify valibot#optional ~run |
| 23 | `VALIBOT-015` | [src/lib/jsonresume.ts:51](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L51) | Cannot verify valibot#optional ~run |
| 24 | `VALIBOT-015` | [src/lib/jsonresume.ts:52](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L52) | Cannot verify valibot#optional ~run |
| 25 | `VALIBOT-015` | [src/lib/jsonresume.ts:53](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L53) | Cannot verify valibot#optional ~run |
| 26 | `VALIBOT-015` | [src/lib/jsonresume.ts:54](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L54) | Cannot verify valibot#optional ~run |
| 27 | `VALIBOT-015` | [src/lib/jsonresume.ts:55](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L55) | Cannot verify valibot#array ~run |
| 28 | `VALIBOT-015` | [src/lib/jsonresume.ts:55](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L55) | Cannot verify valibot#optional ~run |
| 29 | `VALIBOT-015` | [src/lib/jsonresume.ts:61](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L61) | Cannot verify valibot#optional ~run |
| 30 | `VALIBOT-015` | [src/lib/jsonresume.ts:62](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L62) | Cannot verify valibot#optional ~run |
| 31 | `VALIBOT-015` | [src/lib/jsonresume.ts:63](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L63) | Cannot verify valibot#optional ~run |
| 32 | `VALIBOT-015` | [src/lib/jsonresume.ts:64](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L64) | Cannot verify valibot#optional ~run |
| 33 | `VALIBOT-015` | [src/lib/jsonresume.ts:65](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L65) | Cannot verify valibot#optional ~run |
| 34 | `VALIBOT-015` | [src/lib/jsonresume.ts:66](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L66) | Cannot verify valibot#optional ~run |
| 35 | `VALIBOT-015` | [src/lib/jsonresume.ts:67](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L67) | Cannot verify valibot#optional ~run |
| 36 | `VALIBOT-015` | [src/lib/jsonresume.ts:68](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L68) | Cannot verify valibot#optional ~run |
| 37 | `VALIBOT-015` | [src/lib/jsonresume.ts:69](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L69) | Cannot verify valibot#array ~run |
| 38 | `VALIBOT-015` | [src/lib/jsonresume.ts:69](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L69) | Cannot verify valibot#optional ~run |
| 39 | `VALIBOT-015` | [src/lib/jsonresume.ts:70](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L70) | Cannot verify valibot#optional ~run |
| 40 | `VALIBOT-015` | [src/lib/jsonresume.ts:72](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L72) | Cannot verify valibot#optional ~run |
| 41 | `VALIBOT-015` | [src/lib/jsonresume.ts:73](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L73) | Cannot verify valibot#optional ~run |
| 42 | `VALIBOT-015` | [src/lib/jsonresume.ts:81](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L81) | Cannot verify valibot#optional ~run |
| 43 | `VALIBOT-015` | [src/lib/jsonresume.ts:82](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L82) | Cannot verify valibot#optional ~run |
| 44 | `VALIBOT-015` | [src/lib/jsonresume.ts:83](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L83) | Cannot verify valibot#optional ~run |
| 45 | `VALIBOT-015` | [src/lib/jsonresume.ts:84](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L84) | Cannot verify valibot#optional ~run |
| 46 | `VALIBOT-015` | [src/lib/jsonresume.ts:85](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L85) | Cannot verify valibot#optional ~run |
| 47 | `VALIBOT-015` | [src/lib/jsonresume.ts:86](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L86) | Cannot verify valibot#optional ~run |
| 48 | `VALIBOT-015` | [src/lib/jsonresume.ts:87](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L87) | Cannot verify valibot#array ~run |
| 49 | `VALIBOT-015` | [src/lib/jsonresume.ts:87](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L87) | Cannot verify valibot#optional ~run |
| 50 | `VALIBOT-015` | [src/lib/jsonresume.ts:93](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L93) | Cannot verify valibot#optional ~run |
| 51 | `VALIBOT-015` | [src/lib/jsonresume.ts:94](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L94) | Cannot verify valibot#optional ~run |
| 52 | `VALIBOT-015` | [src/lib/jsonresume.ts:95](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L95) | Cannot verify valibot#optional ~run |
| 53 | `VALIBOT-015` | [src/lib/jsonresume.ts:96](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L96) | Cannot verify valibot#optional ~run |
| 54 | `VALIBOT-015` | [src/lib/jsonresume.ts:97](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L97) | Cannot verify valibot#optional ~run |
| 55 | `VALIBOT-015` | [src/lib/jsonresume.ts:98](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L98) | Cannot verify valibot#optional ~run |
| 56 | `VALIBOT-015` | [src/lib/jsonresume.ts:99](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L99) | Cannot verify valibot#optional ~run |
| 57 | `VALIBOT-015` | [src/lib/jsonresume.ts:100](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L100) | Cannot verify valibot#array ~run |
| 58 | `VALIBOT-015` | [src/lib/jsonresume.ts:100](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L100) | Cannot verify valibot#optional ~run |
| 59 | `VALIBOT-015` | [src/lib/jsonresume.ts:101](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L101) | Cannot verify valibot#optional ~run |
| 60 | `VALIBOT-015` | [src/lib/jsonresume.ts:103](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L103) | Cannot verify valibot#optional ~run |
| 61 | `VALIBOT-015` | [src/lib/jsonresume.ts:111](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L111) | Cannot verify valibot#optional ~run |
| 62 | `VALIBOT-015` | [src/lib/jsonresume.ts:112](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L112) | Cannot verify valibot#optional ~run |
| 63 | `VALIBOT-015` | [src/lib/jsonresume.ts:113](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L113) | Cannot verify valibot#optional ~run |
| 64 | `VALIBOT-015` | [src/lib/jsonresume.ts:114](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L114) | Cannot verify valibot#optional ~run |
| 65 | `VALIBOT-015` | [src/lib/jsonresume.ts:120](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L120) | Cannot verify valibot#optional ~run |
| 66 | `VALIBOT-015` | [src/lib/jsonresume.ts:121](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L121) | Cannot verify valibot#optional ~run |
| 67 | `VALIBOT-015` | [src/lib/jsonresume.ts:122](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L122) | Cannot verify valibot#optional ~run |
| 68 | `VALIBOT-015` | [src/lib/jsonresume.ts:123](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L123) | Cannot verify valibot#optional ~run |
| 69 | `VALIBOT-015` | [src/lib/jsonresume.ts:129](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L129) | Cannot verify valibot#optional ~run |
| 70 | `VALIBOT-015` | [src/lib/jsonresume.ts:130](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L130) | Cannot verify valibot#optional ~run |
| 71 | `VALIBOT-015` | [src/lib/jsonresume.ts:131](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L131) | Cannot verify valibot#optional ~run |
| 72 | `VALIBOT-015` | [src/lib/jsonresume.ts:132](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L132) | Cannot verify valibot#optional ~run |
| 73 | `VALIBOT-015` | [src/lib/jsonresume.ts:133](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L133) | Cannot verify valibot#optional ~run |
| 74 | `VALIBOT-015` | [src/lib/jsonresume.ts:139](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L139) | Cannot verify valibot#optional ~run |
| 75 | `VALIBOT-015` | [src/lib/jsonresume.ts:140](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L140) | Cannot verify valibot#optional ~run |
| 76 | `VALIBOT-015` | [src/lib/jsonresume.ts:141](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L141) | Cannot verify valibot#array ~run |
| 77 | `VALIBOT-015` | [src/lib/jsonresume.ts:141](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L141) | Cannot verify valibot#optional ~run |
| 78 | `VALIBOT-015` | [src/lib/jsonresume.ts:147](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L147) | Cannot verify valibot#optional ~run |
| 79 | `VALIBOT-015` | [src/lib/jsonresume.ts:148](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L148) | Cannot verify valibot#optional ~run |
| 80 | `VALIBOT-015` | [src/lib/jsonresume.ts:154](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L154) | Cannot verify valibot#optional ~run |
| 81 | `VALIBOT-015` | [src/lib/jsonresume.ts:155](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L155) | Cannot verify valibot#array ~run |
| 82 | `VALIBOT-015` | [src/lib/jsonresume.ts:155](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L155) | Cannot verify valibot#optional ~run |
| 83 | `VALIBOT-015` | [src/lib/jsonresume.ts:161](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L161) | Cannot verify valibot#optional ~run |
| 84 | `VALIBOT-015` | [src/lib/jsonresume.ts:162](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L162) | Cannot verify valibot#optional ~run |
| 85 | `VALIBOT-015` | [src/lib/jsonresume.ts:168](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L168) | Cannot verify valibot#optional ~run |
| 86 | `VALIBOT-015` | [src/lib/jsonresume.ts:169](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L169) | Cannot verify valibot#optional ~run |
| 87 | `VALIBOT-015` | [src/lib/jsonresume.ts:170](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L170) | Cannot verify valibot#array ~run |
| 88 | `VALIBOT-015` | [src/lib/jsonresume.ts:170](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L170) | Cannot verify valibot#optional ~run |
| 89 | `VALIBOT-015` | [src/lib/jsonresume.ts:171](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L171) | Cannot verify valibot#array ~run |
| 90 | `VALIBOT-015` | [src/lib/jsonresume.ts:171](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L171) | Cannot verify valibot#optional ~run |
| 91 | `VALIBOT-015` | [src/lib/jsonresume.ts:172](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L172) | Cannot verify valibot#optional ~run |
| 92 | `VALIBOT-015` | [src/lib/jsonresume.ts:173](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L173) | Cannot verify valibot#optional ~run |
| 93 | `VALIBOT-015` | [src/lib/jsonresume.ts:174](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L174) | Cannot verify valibot#optional ~run |
| 94 | `VALIBOT-015` | [src/lib/jsonresume.ts:175](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L175) | Cannot verify valibot#array ~run |
| 95 | `VALIBOT-015` | [src/lib/jsonresume.ts:175](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L175) | Cannot verify valibot#optional ~run |
| 96 | `VALIBOT-015` | [src/lib/jsonresume.ts:176](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L176) | Cannot verify valibot#optional ~run |
| 97 | `VALIBOT-015` | [src/lib/jsonresume.ts:177](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L177) | Cannot verify valibot#optional ~run |
| 98 | `VALIBOT-015` | [src/lib/jsonresume.ts:183](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L183) | Cannot verify valibot#optional ~run |
| 99 | `VALIBOT-015` | [src/lib/jsonresume.ts:184](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L184) | Cannot verify valibot#optional ~run |
| 100 | `VALIBOT-015` | [src/lib/jsonresume.ts:185](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L185) | Cannot verify valibot#optional ~run |
| 101 | `VALIBOT-015` | [src/lib/jsonresume.ts:191](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L191) | Cannot verify valibot#optional ~run |
| 102 | `VALIBOT-015` | [src/lib/jsonresume.ts:192](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L192) | Cannot verify valibot#optional ~run |
| 103 | `VALIBOT-015` | [src/lib/jsonresume.ts:193](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L193) | Cannot verify valibot#array ~run |
| 104 | `VALIBOT-015` | [src/lib/jsonresume.ts:193](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L193) | Cannot verify valibot#optional ~run |
| 105 | `VALIBOT-015` | [src/lib/jsonresume.ts:194](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L194) | Cannot verify valibot#array ~run |
| 106 | `VALIBOT-015` | [src/lib/jsonresume.ts:194](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L194) | Cannot verify valibot#optional ~run |
| 107 | `VALIBOT-015` | [src/lib/jsonresume.ts:195](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L195) | Cannot verify valibot#array ~run |
| 108 | `VALIBOT-015` | [src/lib/jsonresume.ts:195](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L195) | Cannot verify valibot#optional ~run |
| 109 | `VALIBOT-015` | [src/lib/jsonresume.ts:196](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L196) | Cannot verify valibot#array ~run |
| 110 | `VALIBOT-015` | [src/lib/jsonresume.ts:196](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L196) | Cannot verify valibot#optional ~run |
| 111 | `VALIBOT-015` | [src/lib/jsonresume.ts:197](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L197) | Cannot verify valibot#array ~run |
| 112 | `VALIBOT-015` | [src/lib/jsonresume.ts:197](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L197) | Cannot verify valibot#optional ~run |
| 113 | `VALIBOT-015` | [src/lib/jsonresume.ts:198](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L198) | Cannot verify valibot#array ~run |
| 114 | `VALIBOT-015` | [src/lib/jsonresume.ts:198](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L198) | Cannot verify valibot#optional ~run |
| 115 | `VALIBOT-015` | [src/lib/jsonresume.ts:199](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L199) | Cannot verify valibot#array ~run |
| 116 | `VALIBOT-015` | [src/lib/jsonresume.ts:199](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L199) | Cannot verify valibot#optional ~run |
| 117 | `VALIBOT-015` | [src/lib/jsonresume.ts:200](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L200) | Cannot verify valibot#array ~run |
| 118 | `VALIBOT-015` | [src/lib/jsonresume.ts:200](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L200) | Cannot verify valibot#optional ~run |
| 119 | `VALIBOT-015` | [src/lib/jsonresume.ts:201](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L201) | Cannot verify valibot#array ~run |
| 120 | `VALIBOT-015` | [src/lib/jsonresume.ts:201](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L201) | Cannot verify valibot#optional ~run |
| 121 | `VALIBOT-015` | [src/lib/jsonresume.ts:202](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L202) | Cannot verify valibot#array ~run |
| 122 | `VALIBOT-015` | [src/lib/jsonresume.ts:202](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L202) | Cannot verify valibot#optional ~run |
| 123 | `VALIBOT-015` | [src/lib/jsonresume.ts:203](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L203) | Cannot verify valibot#array ~run |
| 124 | `VALIBOT-015` | [src/lib/jsonresume.ts:203](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L203) | Cannot verify valibot#optional ~run |
| 125 | `VALIBOT-015` | [src/lib/jsonresume.ts:204](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L204) | Cannot verify valibot#optional ~run |
| 126 | `VALIBOT-015` | [src/lib/jsonresume.ts:205](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L205) | Cannot verify valibot#optional ~run |
| 127 | `VALIBOT-015` | [src/lib/jsonresume.ts:207](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L207) | Cannot verify valibot#optional ~run |
| 128 | `VALIBOT-015` | [src/lib/jsonresume.ts:208](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L208) | Cannot verify valibot#array ~run |
| 129 | `VALIBOT-015` | [src/lib/jsonresume.ts:208](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/jsonresume.ts#L208) | Cannot verify valibot#optional ~run |
| 130 | `VALIBOT-015` | [src/lib/profile.remote.ts:72](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L72) | Cannot verify valibot#optional ~run |
| 131 | `VALIBOT-015` | [src/lib/profile.remote.ts:73](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L73) | Cannot verify valibot#optional ~run |
| 132 | `VALIBOT-015` | [src/lib/profile.remote.ts:74](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L74) | Cannot verify valibot#optional ~run |
| 133 | `VALIBOT-015` | [src/lib/profile.remote.ts:75](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L75) | Cannot verify valibot#optional ~run |
| 134 | `VALIBOT-015` | [src/lib/profile.remote.ts:76](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L76) | Cannot verify valibot#optional ~run |
| 135 | `VALIBOT-015` | [src/lib/profile.remote.ts:77](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L77) | Cannot verify valibot#optional ~run |
| 136 | `VALIBOT-015` | [src/lib/profile.remote.ts:84](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L84) | Cannot verify valibot#array ~run |
| 137 | `VALIBOT-015` | [src/lib/profile.remote.ts:84](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L84) | Cannot verify valibot#optional ~run |
| 138 | `VALIBOT-015` | [src/lib/profile.remote.ts:132](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L132) | Cannot verify valibot#optional ~run |
| 139 | `VALIBOT-015` | [src/lib/profile.remote.ts:133](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L133) | Cannot verify valibot#optional ~run |
| 140 | `VALIBOT-015` | [src/lib/profile.remote.ts:134](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L134) | Cannot verify valibot#optional ~run |
| 141 | `VALIBOT-015` | [src/lib/profile.remote.ts:135](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L135) | Cannot verify valibot#optional ~run |
| 142 | `VALIBOT-015` | [src/lib/profile.remote.ts:136](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L136) | Cannot verify valibot#optional ~run |
| 143 | `VALIBOT-015` | [src/lib/profile.remote.ts:137](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L137) | Cannot verify valibot#optional ~run |
| 144 | `VALIBOT-015` | [src/lib/profile.remote.ts:138](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L138) | Cannot verify valibot#array ~run |
| 145 | `VALIBOT-015` | [src/lib/profile.remote.ts:142](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L142) | Cannot verify valibot#array ~run |
| 146 | `VALIBOT-015` | [src/lib/profile.remote.ts:142](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L142) | Cannot verify valibot#optional ~run |
| 147 | `VALIBOT-015` | [src/lib/profile.remote.ts:143](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L143) | Cannot verify valibot#array ~run |
| 148 | `VALIBOT-015` | [src/lib/profile.remote.ts:143](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L143) | Cannot verify valibot#optional ~run |
| 149 | `VALIBOT-015` | [src/lib/profile.remote.ts:184](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/profile.remote.ts#L184) | Cannot verify valibot#array ~run |
| 150 | `VALIBOT-015` | [src/lib/publication.remote.ts:8](https://github.com/TrySound/weareonhire/blob/c21ba4c9332dee9b039746f6cb4063b051a060cd/src/lib/publication.remote.ts#L8) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.4.0 | 0 | 44 | 147 | 0 |
| `@sveltejs/kit` | 2.61.1 | 0 | 0 | 0 | 42 |
| `kysely` | 0.29.0 | 0 | 3 | 3 | 0 |
| `svelte` | 5.56.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.0.16 | 0 | 1 | 0 | 0 |
| `vitest` | 4.1.8 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **49** | **150** | **43** |

<details>
<summary>Results by rule (18 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 2 | 3 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-001`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L197-L199) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-002`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) | 0 | 0 | 0 | 15 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 0 | 0 | 7 |
| [`SVELTEKIT-009`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/env/static/private.js#L1-L7) | 0 | 0 | 0 | 6 |
| [`SVELTEKIT-010`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186) | 0 | 0 | 0 | 13 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 3 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 3 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 1 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 1 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 4 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 139 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 39 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.61.1 (rules cover 3.x), `vitest` 4.1.8 (rules cover 5.x).
- **Version not found.** The lock file does not show a usable version of `pg`, so their rules did not run.
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@atcute/jetstream`, `@atmo-dev/contrail`, `@atproto/api`, `@atproto/lex`, `@atproto/oauth-client-node`, `@electric-sql/pglite`, `@electric-sql/pglite-socket`, `@google/genai`, `@netlify/functions`, `@oddbird/popover-polyfill`, `@sveltejs/adapter-netlify`, `@types/cookie-signature`, `@types/node`, `@types/pg`, `cookie-signature`, `dialog-closedby-polyfill`, `i18n-iso-countries`, `invokers-polyfill`, `keyux`, `nanoid`, `prettier`, `prettier-plugin-svelte`, `svelte-check`, `typescript`, `typescript-svelte-plugin`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/TrySound/weareonhire.git
cd weareonhire
git checkout c21ba4c9332dee9b039746f6cb4063b051a060cd
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
