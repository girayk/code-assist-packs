# fatal10110/js-redis-server

The scan reported no problems. 188 of the 359 checks stayed open.

| | |
|---|---|
| Project | [fatal10110/js-redis-server](https://github.com/fatal10110/js-redis-server), "In-memory Redis-compatible server implementation in JavaScript, useful for testing and client-agnostic mocks" |
| Commit | [`f332fcb`](https://github.com/fatal10110/js-redis-server/tree/f332fcb95e6e533184c8556af9541b0d62045a3a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 898 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 359 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 71 | The code follows the rule |
| Open | 188 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 100 | The rule does not concern this place or the installed version |
| **Total** | **359** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [fatal10110__js-redis-server.csv](fatal10110__js-redis-server.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 183 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| **Total** | **188** | |

<details>
<summary>All 188 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-002` | [tests-integration/ioredis/stream/claim-validation.test.ts:35](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/stream/claim-validation.test.ts#L35) | Unresolved argument of ioredis#Redis |
| 2 | `IOREDIS-002` | [tests-integration/ioredis/stream/claim-validation.test.ts:117](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/stream/claim-validation.test.ts#L117) | Unresolved argument of ioredis#Redis |
| 3 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:76](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L76) | Unresolved argument of ioredis#Redis |
| 4 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:78](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L78) | Unresolved argument of ioredis#Redis |
| 5 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:82](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L82) | Unresolved argument of ioredis#Redis |
| 6 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:91](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L91) | Unresolved argument of ioredis#Redis |
| 7 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:96](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L96) | Unresolved argument of ioredis#Redis |
| 8 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:106](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L106) | Unresolved argument of ioredis#Redis |
| 9 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:113](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L113) | Unresolved argument of ioredis#Redis |
| 10 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:118](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L118) | Unresolved argument of ioredis#Redis |
| 11 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:123](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L123) | Unresolved argument of ioredis#Redis |
| 12 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:128](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L128) | Unresolved argument of ioredis#Redis |
| 13 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:148](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L148) | Unresolved argument of ioredis#Redis |
| 14 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:152](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L152) | Unresolved argument of ioredis#Redis |
| 15 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:160](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L160) | Unresolved argument of ioredis#Redis |
| 16 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:186](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L186) | Unresolved argument of ioredis#Redis |
| 17 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:197](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L197) | Unresolved argument of ioredis#Redis |
| 18 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:209](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L209) | Unresolved argument of ioredis#Redis |
| 19 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:213](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L213) | Unresolved argument of ioredis#Redis |
| 20 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:221](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L221) | Unresolved argument of ioredis#Redis |
| 21 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:247](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L247) | Unresolved argument of ioredis#Redis |
| 22 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:254](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L254) | Unresolved argument of ioredis#Redis |
| 23 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:258](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L258) | Unresolved argument of ioredis#Redis |
| 24 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:302](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L302) | Unresolved argument of ioredis#Redis |
| 25 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:308](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L308) | Unresolved argument of ioredis#Redis |
| 26 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:323](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L323) | Unresolved argument of ioredis#Redis |
| 27 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:327](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L327) | Unresolved argument of ioredis#Redis |
| 28 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap-offset-limit.test.ts:337](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap-offset-limit.test.ts#L337) | Unresolved argument of ioredis#Redis |
| 29 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:40](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L40) | Unresolved argument of ioredis#Redis |
| 30 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:41](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L41) | Unresolved argument of ioredis#Redis |
| 31 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:43](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L43) | Unresolved argument of ioredis#Redis |
| 32 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:44](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L44) | Unresolved argument of ioredis#Redis |
| 33 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:47](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L47) | Unresolved argument of ioredis#Redis |
| 34 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:48](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L48) | Unresolved argument of ioredis#Redis |
| 35 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:51](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L51) | Unresolved argument of ioredis#Redis |
| 36 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:52](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L52) | Unresolved argument of ioredis#Redis |
| 37 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:59](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L59) | Unresolved argument of ioredis#Redis |
| 38 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:63](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L63) | Unresolved argument of ioredis#Redis |
| 39 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:67](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L67) | Unresolved argument of ioredis#Redis |
| 40 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:71](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L71) | Unresolved argument of ioredis#Redis |
| 41 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:75](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L75) | Unresolved argument of ioredis#Redis |
| 42 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:79](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L79) | Unresolved argument of ioredis#Redis |
| 43 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:83](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L83) | Unresolved argument of ioredis#Redis |
| 44 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:96](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L96) | Unresolved argument of ioredis#Redis |
| 45 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:103](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L103) | Unresolved argument of ioredis#Redis |
| 46 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:105](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L105) | Unresolved argument of ioredis#Redis |
| 47 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:106](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L106) | Unresolved argument of ioredis#Redis |
| 48 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:107](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L107) | Unresolved argument of ioredis#Redis |
| 49 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:109](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L109) | Unresolved argument of ioredis#Redis |
| 50 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:112](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L112) | Unresolved argument of ioredis#Redis |
| 51 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:114](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L114) | Unresolved argument of ioredis#Redis |
| 52 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:117](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L117) | Unresolved argument of ioredis#Redis |
| 53 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:118](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L118) | Unresolved argument of ioredis#Redis |
| 54 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:119](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L119) | Unresolved argument of ioredis#Redis |
| 55 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:120](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L120) | Unresolved argument of ioredis#Redis |
| 56 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:123](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L123) | Unresolved argument of ioredis#Redis |
| 57 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:128](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L128) | Unresolved argument of ioredis#Redis |
| 58 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:132](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L132) | Unresolved argument of ioredis#Redis |
| 59 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:136](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L136) | Unresolved argument of ioredis#Redis |
| 60 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:140](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L140) | Unresolved argument of ioredis#Redis |
| 61 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:149](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L149) | Unresolved argument of ioredis#Redis |
| 62 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:151](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L151) | Unresolved argument of ioredis#Redis |
| 63 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:152](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L152) | Unresolved argument of ioredis#Redis |
| 64 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:154](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L154) | Unresolved argument of ioredis#Redis |
| 65 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:161](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L161) | Unresolved argument of ioredis#Redis |
| 66 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:164](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L164) | Unresolved argument of ioredis#Redis |
| 67 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:166](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L166) | Unresolved argument of ioredis#Redis |
| 68 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:167](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L167) | Unresolved argument of ioredis#Redis |
| 69 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:170](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L170) | Unresolved argument of ioredis#Redis |
| 70 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:171](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L171) | Unresolved argument of ioredis#Redis |
| 71 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:176](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L176) | Unresolved argument of ioredis#Redis |
| 72 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:179](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L179) | Unresolved argument of ioredis#Redis |
| 73 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:183](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L183) | Unresolved argument of ioredis#Redis |
| 74 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:192](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L192) | Unresolved argument of ioredis#Redis |
| 75 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:193](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L193) | Unresolved argument of ioredis#Redis |
| 76 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:195](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L195) | Unresolved argument of ioredis#Redis |
| 77 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:201](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L201) | Unresolved argument of ioredis#Redis |
| 78 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:207](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L207) | Unresolved argument of ioredis#Redis |
| 79 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:213](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L213) | Unresolved argument of ioredis#Redis |
| 80 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:224](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L224) | Unresolved argument of ioredis#Redis |
| 81 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:225](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L225) | Unresolved argument of ioredis#Redis |
| 82 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:229](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L229) | Unresolved argument of ioredis#Redis |
| 83 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:239](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L239) | Unresolved argument of ioredis#Redis |
| 84 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:241](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L241) | Unresolved argument of ioredis#Redis |
| 85 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:244](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L244) | Unresolved argument of ioredis#Redis |
| 86 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:251](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L251) | Unresolved argument of ioredis#Redis |
| 87 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:252](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L252) | Unresolved argument of ioredis#Redis |
| 88 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:255](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L255) | Unresolved argument of ioredis#Redis |
| 89 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:261](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L261) | Unresolved argument of ioredis#Redis |
| 90 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:265](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L265) | Unresolved argument of ioredis#Redis |
| 91 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:276](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L276) | Unresolved argument of ioredis#Redis |
| 92 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:291](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L291) | Unresolved argument of ioredis#Redis |
| 93 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:297](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L297) | Unresolved argument of ioredis#Redis |
| 94 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:316](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L316) | Unresolved argument of ioredis#Redis |
| 95 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:335](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L335) | Unresolved argument of ioredis#Redis |
| 96 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:354](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L354) | Unresolved argument of ioredis#Redis |
| 97 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:370](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L370) | Unresolved argument of ioredis#Redis |
| 98 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:374](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L374) | Unresolved argument of ioredis#Redis |
| 99 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:381](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L381) | Unresolved argument of ioredis#Redis |
| 100 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:388](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L388) | Unresolved argument of ioredis#Redis |
| 101 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:395](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L395) | Unresolved argument of ioredis#Redis |
| 102 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:399](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L399) | Unresolved argument of ioredis#Redis |
| 103 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:403](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L403) | Unresolved argument of ioredis#Redis |
| 104 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:407](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L407) | Unresolved argument of ioredis#Redis |
| 105 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:414](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L414) | Unresolved argument of ioredis#Redis |
| 106 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:417](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L417) | Unresolved argument of ioredis#Redis |
| 107 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:421](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L421) | Unresolved argument of ioredis#Redis |
| 108 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:429](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L429) | Unresolved argument of ioredis#Redis |
| 109 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:434](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L434) | Unresolved argument of ioredis#Redis |
| 110 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:435](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L435) | Unresolved argument of ioredis#Redis |
| 111 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:436](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L436) | Unresolved argument of ioredis#Redis |
| 112 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:437](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L437) | Unresolved argument of ioredis#Redis |
| 113 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:439](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L439) | Unresolved argument of ioredis#Redis |
| 114 | `IOREDIS-002` | [tests-integration/ioredis/string/bitmap.test.ts:443](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/bitmap.test.ts#L443) | Unresolved argument of ioredis#Redis |
| 115 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:45](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L45) | Unresolved argument of ioredis#Redis |
| 116 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:46](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L46) | Unresolved argument of ioredis#Redis |
| 117 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:47](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L47) | Unresolved argument of ioredis#Redis |
| 118 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:50](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L50) | Unresolved argument of ioredis#Redis |
| 119 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:53](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L53) | Unresolved argument of ioredis#Redis |
| 120 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:55](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L55) | Unresolved argument of ioredis#Redis |
| 121 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:57](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L57) | Unresolved argument of ioredis#Redis |
| 122 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:64](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L64) | Unresolved argument of ioredis#Redis |
| 123 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:66](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L66) | Unresolved argument of ioredis#Redis |
| 124 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:67](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L67) | Unresolved argument of ioredis#Redis |
| 125 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:71](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L71) | Unresolved argument of ioredis#Redis |
| 126 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:72](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L72) | Unresolved argument of ioredis#Redis |
| 127 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:79](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L79) | Unresolved argument of ioredis#Redis |
| 128 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:80](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L80) | Unresolved argument of ioredis#Redis |
| 129 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:81](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L81) | Unresolved argument of ioredis#Redis |
| 130 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:85](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L85) | Unresolved argument of ioredis#Redis |
| 131 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:86](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L86) | Unresolved argument of ioredis#Redis |
| 132 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:94](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L94) | Unresolved argument of ioredis#Redis |
| 133 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:95](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L95) | Unresolved argument of ioredis#Redis |
| 134 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:97](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L97) | Unresolved argument of ioredis#Redis |
| 135 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:98](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L98) | Unresolved argument of ioredis#Redis |
| 136 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:102](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L102) | Unresolved argument of ioredis#Redis |
| 137 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:103](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L103) | Unresolved argument of ioredis#Redis |
| 138 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:104](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L104) | Unresolved argument of ioredis#Redis |
| 139 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:107](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L107) | Unresolved argument of ioredis#Redis |
| 140 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:109](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L109) | Unresolved argument of ioredis#Redis |
| 141 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:110](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L110) | Unresolved argument of ioredis#Redis |
| 142 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:111](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L111) | Unresolved argument of ioredis#Redis |
| 143 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:116](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L116) | Unresolved argument of ioredis#Redis |
| 144 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:119](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L119) | Unresolved argument of ioredis#Redis |
| 145 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:125](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L125) | Unresolved argument of ioredis#Redis |
| 146 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:132](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L132) | Unresolved argument of ioredis#Redis |
| 147 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:141](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L141) | Unresolved argument of ioredis#Redis |
| 148 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:144](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L144) | Unresolved argument of ioredis#Redis |
| 149 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:150](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L150) | Unresolved argument of ioredis#Redis |
| 150 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:159](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L159) | Unresolved argument of ioredis#Redis |
| 151 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:163](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L163) | Unresolved argument of ioredis#Redis |
| 152 | `IOREDIS-002` | [tests-integration/ioredis/string/hyperloglog.test.ts:167](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/string/hyperloglog.test.ts#L167) | Unresolved argument of ioredis#Redis |
| 153 | `IOREDIS-006` | [tests-integration/ioredis/blocking-fifo.test.ts:17](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/blocking-fifo.test.ts#L17) | Unresolved argument of ioredis#Cluster |
| 154 | `IOREDIS-009` | [tests-integration/ioredis/seed-mock.test.ts:26](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/seed-mock.test.ts#L26) | Cannot verify ioredis#Redis protocol |
| 155 | `IOREDIS-009` | [tests-integration/utils.ts:165](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/utils.ts#L165) | Cannot verify ioredis#Redis protocol |
| 156 | `IOREDIS-009` | [tests/mock-virtual-clock.test.ts:209](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests/mock-virtual-clock.test.ts#L209) | Cannot verify ioredis#default protocol |
| 157 | `IOREDIS-009` | [tests/mock-virtual-clock.test.ts:324](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests/mock-virtual-clock.test.ts#L324) | Cannot verify ioredis#default protocol |
| 158 | `IOREDIS-010` | [tests-integration/ioredis/seed-mock.test.ts:26](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/seed-mock.test.ts#L26) | Cannot verify ioredis#Redis sentinels |
| 159 | `IOREDIS-010` | [tests-integration/utils.ts:165](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/utils.ts#L165) | Cannot verify ioredis#Redis sentinels |
| 160 | `IOREDIS-010` | [tests/mock-virtual-clock.test.ts:209](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests/mock-virtual-clock.test.ts#L209) | Cannot verify ioredis#default sentinels |
| 161 | `IOREDIS-010` | [tests/mock-virtual-clock.test.ts:324](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests/mock-virtual-clock.test.ts#L324) | Cannot verify ioredis#default sentinels |
| 162 | `IOREDIS-011` | [tests-integration/ioredis/seed-mock.test.ts:26](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/seed-mock.test.ts#L26) | Cannot verify ioredis#Redis name |
| 163 | `IOREDIS-011` | [tests-integration/utils.ts:165](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/utils.ts#L165) | Cannot verify ioredis#Redis name |
| 164 | `IOREDIS-011` | [tests/mock-virtual-clock.test.ts:209](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests/mock-virtual-clock.test.ts#L209) | Cannot verify ioredis#default name |
| 165 | `IOREDIS-011` | [tests/mock-virtual-clock.test.ts:324](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests/mock-virtual-clock.test.ts#L324) | Cannot verify ioredis#default name |
| 166 | `IOREDIS-016` | [tests-integration/ioredis/seed-mock.test.ts:26](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/seed-mock.test.ts#L26) | Cannot verify ioredis#Redis retryStrategy |
| 167 | `IOREDIS-016` | [tests-integration/utils.ts:165](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/utils.ts#L165) | Cannot verify ioredis#Redis retryStrategy |
| 168 | `IOREDIS-016` | [tests/mock-virtual-clock.test.ts:209](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests/mock-virtual-clock.test.ts#L209) | Cannot verify ioredis#default retryStrategy |
| 169 | `IOREDIS-016` | [tests/mock-virtual-clock.test.ts:324](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests/mock-virtual-clock.test.ts#L324) | Cannot verify ioredis#default retryStrategy |
| 170 | `IOREDIS-017` | [tests-integration/ioredis/seed-mock.test.ts:26](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/seed-mock.test.ts#L26) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 171 | `IOREDIS-017` | [tests-integration/utils.ts:165](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/utils.ts#L165) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 172 | `IOREDIS-017` | [tests/mock-virtual-clock.test.ts:209](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests/mock-virtual-clock.test.ts#L209) | Cannot verify ioredis#default maxRetriesPerRequest |
| 173 | `IOREDIS-017` | [tests/mock-virtual-clock.test.ts:324](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests/mock-virtual-clock.test.ts#L324) | Cannot verify ioredis#default maxRetriesPerRequest |
| 174 | `IOREDIS-019` | [tests-integration/ioredis/seed-mock.test.ts:26](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/seed-mock.test.ts#L26) | Cannot verify ioredis#Redis himportFieldsets |
| 175 | `IOREDIS-019` | [tests-integration/utils.ts:165](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/utils.ts#L165) | Cannot verify ioredis#Redis himportFieldsets |
| 176 | `IOREDIS-019` | [tests/mock-virtual-clock.test.ts:209](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests/mock-virtual-clock.test.ts#L209) | Cannot verify ioredis#default himportFieldsets |
| 177 | `IOREDIS-019` | [tests/mock-virtual-clock.test.ts:324](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests/mock-virtual-clock.test.ts#L324) | Cannot verify ioredis#default himportFieldsets |
| 178 | `IOREDIS-020` | [tests-integration/ioredis/blocking-fifo.test.ts:265](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/blocking-fifo.test.ts#L265) | Cannot verify ioredis#Cluster pipeline |
| 179 | `IOREDIS-020` | [tests-integration/ioredis/blocking-fifo.test.ts:375](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/blocking-fifo.test.ts#L375) | Cannot verify ioredis#Cluster pipeline |
| 180 | `IOREDIS-020` | [tests-integration/ioredis/blocking-fifo.test.ts:418](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/blocking-fifo.test.ts#L418) | Cannot verify ioredis#Cluster pipeline |
| 181 | `IOREDIS-020` | [tests-integration/ioredis/blocking-fifo.test.ts:494](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/ioredis/blocking-fifo.test.ts#L494) | Cannot verify ioredis#Cluster pipeline |
| 182 | `REDIS-002` | [tests-integration/utils.ts:285](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/utils.ts#L285) | A condition decides whether redis#createClient runs |
| 183 | `REDIS-003` | [tests-integration/node-redis/client-side-cache.test.ts:20](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/node-redis/client-side-cache.test.ts#L20) | Cannot verify redis#createClient RESP |
| 184 | `REDIS-003` | [tests-integration/utils.ts:285](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/utils.ts#L285) | A condition decides whether redis#createClient runs |
| 185 | `REDIS-006` | [tests-integration/utils.ts:285](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/utils.ts#L285) | A condition decides whether redis#createClient runs |
| 186 | `REDIS-007` | [tests-integration/node-redis/client-side-cache.test.ts:20](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/node-redis/client-side-cache.test.ts#L20) | Cannot verify redis#createClient emitInvalidate |
| 187 | `REDIS-007` | [tests-integration/utils.ts:285](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/utils.ts#L285) | A condition decides whether redis#createClient runs |
| 188 | `REDIS-008` | [tests-integration/utils.ts:285](https://github.com/fatal10110/js-redis-server/blob/f332fcb95e6e533184c8556af9541b0d62045a3a/tests-integration/utils.ts#L285) | A condition decides whether redis#createClient runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.2.0 | 0 | 35 | 181 | 49 |
| `redis` | 6.4.0 | 0 | 36 | 7 | 51 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **71** | **188** | **100** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-002`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L155) | 0 | 1 | 152 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-006`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L567-L574) | 0 | 0 | 1 | 0 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 4 | 10 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 4 | 10 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 4 | 10 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 2 | 0 | 15 |
| [`IOREDIS-015`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/cluster/index.ts#L1689-L1689) | 0 | 0 | 0 | 4 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 10 | 4 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 10 | 4 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 10 | 4 | 0 |
| [`IOREDIS-020`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/README.md#L1407-L1407) | 0 | 0 | 4 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 18 | 1 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 2 | 10 |
| [`REDIS-004`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/cluster/cluster-slots.ts#L277-L281) | 0 | 0 | 0 | 7 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 11 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 2 | 10 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 1 | 11 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 17 | 0 | 2 |

</details>

## Not covered

- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@tsconfig/node22`, `@types/node`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@xterm/xterm`, `cluster-key-slot`, `eslint`, `eslint-config-prettier`, `globals`, `husky`, `lint-staged`, `lua-redis-wasm`, `prettier`, `tsup`, `tsx`, `typescript`, `vite-plugin-node-polyfills`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/fatal10110/js-redis-server.git
cd js-redis-server
git checkout f332fcb95e6e533184c8556af9541b0d62045a3a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
