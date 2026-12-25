# yamadashy/repomix

The scan reported no problems. 192 of the 588 checks stayed open.

| | |
|---|---|
| Project | [yamadashy/repomix](https://github.com/yamadashy/repomix), "A tool to pack repository contents to single file for AI consumption" |
| Commit | [`f1ce6d6`](https://github.com/yamadashy/repomix/tree/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 470 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 588 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 396 | The code follows the rule |
| Open | 192 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **588** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [yamadashy__repomix.csv](yamadashy__repomix.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 192 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **192** | |

<details>
<summary>All 192 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/cli/actions/defaultAction.ts:439](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/cli/actions/defaultAction.ts#L439) | Cannot verify valibot#parse ~run |
| 2 | `VALIBOT-006` | [src/config/configLoad.ts:222](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configLoad.ts#L222) | Cannot verify valibot#parse ~run |
| 3 | `VALIBOT-006` | [src/config/configLoad.ts:305](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configLoad.ts#L305) | Cannot verify valibot#parse ~run |
| 4 | `VALIBOT-006` | [src/config/configSchema.ts:216](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L216) | Cannot verify valibot#parse ~run |
| 5 | `VALIBOT-006` | [tests/config/configSchema.test.ts:16](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L16) | Cannot verify valibot#parse ~run |
| 6 | `VALIBOT-006` | [tests/config/configSchema.test.ts:17](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L17) | Cannot verify valibot#parse ~run |
| 7 | `VALIBOT-006` | [tests/config/configSchema.test.ts:21](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L21) | Cannot verify valibot#parse ~run |
| 8 | `VALIBOT-006` | [tests/config/configSchema.test.ts:27](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L27) | Cannot verify valibot#parse ~run |
| 9 | `VALIBOT-006` | [tests/config/configSchema.test.ts:28](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L28) | Cannot verify valibot#parse ~run |
| 10 | `VALIBOT-006` | [tests/config/configSchema.test.ts:32](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L32) | Cannot verify valibot#parse ~run |
| 11 | `VALIBOT-006` | [tests/config/configSchema.test.ts:48](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L48) | Cannot verify valibot#parse ~run |
| 12 | `VALIBOT-006` | [tests/config/configSchema.test.ts:49](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L49) | Cannot verify valibot#parse ~run |
| 13 | `VALIBOT-006` | [tests/config/configSchema.test.ts:58](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L58) | Cannot verify valibot#parse ~run |
| 14 | `VALIBOT-006` | [tests/config/configSchema.test.ts:67](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L67) | Cannot verify valibot#parse ~run |
| 15 | `VALIBOT-006` | [tests/config/configSchema.test.ts:81](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L81) | Cannot verify valibot#parse ~run |
| 16 | `VALIBOT-006` | [tests/config/configSchema.test.ts:90](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L90) | Cannot verify valibot#parse ~run |
| 17 | `VALIBOT-006` | [tests/config/configSchema.test.ts:99](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L99) | Cannot verify valibot#parse ~run |
| 18 | `VALIBOT-006` | [tests/config/configSchema.test.ts:108](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L108) | Cannot verify valibot#parse ~run |
| 19 | `VALIBOT-006` | [tests/config/configSchema.test.ts:117](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L117) | Cannot verify valibot#parse ~run |
| 20 | `VALIBOT-006` | [tests/config/configSchema.test.ts:126](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L126) | Cannot verify valibot#parse ~run |
| 21 | `VALIBOT-006` | [tests/config/configSchema.test.ts:135](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L135) | Cannot verify valibot#parse ~run |
| 22 | `VALIBOT-006` | [tests/config/configSchema.test.ts:158](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L158) | Cannot verify valibot#parse ~run |
| 23 | `VALIBOT-006` | [tests/config/configSchema.test.ts:162](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L162) | Cannot verify valibot#parse ~run |
| 24 | `VALIBOT-006` | [tests/config/configSchema.test.ts:173](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L173) | Cannot verify valibot#parse ~run |
| 25 | `VALIBOT-006` | [tests/config/configSchema.test.ts:222](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L222) | Cannot verify valibot#parse ~run |
| 26 | `VALIBOT-006` | [tests/config/configSchema.test.ts:227](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L227) | Cannot verify valibot#parse ~run |
| 27 | `VALIBOT-006` | [tests/config/configSchema.test.ts:233](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L233) | Cannot verify valibot#parse ~run |
| 28 | `VALIBOT-006` | [tests/config/configSchema.test.ts:280](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L280) | Cannot verify valibot#parse ~run |
| 29 | `VALIBOT-006` | [tests/config/configSchema.test.ts:285](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L285) | Cannot verify valibot#parse ~run |
| 30 | `VALIBOT-006` | [tests/config/configSchema.test.ts:290](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L290) | Cannot verify valibot#parse ~run |
| 31 | `VALIBOT-006` | [tests/config/configSchema.test.ts:295](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L295) | Cannot verify valibot#parse ~run |
| 32 | `VALIBOT-006` | [tests/config/configSchema.test.ts:300](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L300) | Cannot verify valibot#parse ~run |
| 33 | `VALIBOT-006` | [tests/config/configSchema.test.ts:308](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L308) | Cannot verify valibot#parse ~run |
| 34 | `VALIBOT-006` | [tests/config/configSchema.test.ts:319](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L319) | Cannot verify valibot#parse ~run |
| 35 | `VALIBOT-006` | [tests/config/configSchema.test.ts:330](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L330) | Cannot verify valibot#parse ~run |
| 36 | `VALIBOT-006` | [tests/config/configSchema.test.ts:335](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L335) | Cannot verify valibot#parse ~run |
| 37 | `VALIBOT-006` | [tests/config/configSchema.test.ts:346](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L346) | Cannot verify valibot#parse ~run |
| 38 | `VALIBOT-006` | [tests/config/configSchema.test.ts:357](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L357) | Cannot verify valibot#parse ~run |
| 39 | `VALIBOT-006` | [tests/config/configSchema.test.ts:373](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L373) | Cannot verify valibot#parse ~run |
| 40 | `VALIBOT-006` | [tests/config/configSchema.test.ts:382](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L382) | Cannot verify valibot#parse ~run |
| 41 | `VALIBOT-006` | [tests/config/configSchema.test.ts:391](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L391) | Cannot verify valibot#parse ~run |
| 42 | `VALIBOT-006` | [tests/config/configSchema.test.ts:401](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L401) | Cannot verify valibot#parse ~run |
| 43 | `VALIBOT-006` | [tests/config/configSchema.test.ts:416](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L416) | Cannot verify valibot#parse ~run |
| 44 | `VALIBOT-006` | [tests/config/configSchema.test.ts:425](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L425) | Cannot verify valibot#parse ~run |
| 45 | `VALIBOT-006` | [tests/config/configSchema.test.ts:437](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L437) | Cannot verify valibot#parse ~run |
| 46 | `VALIBOT-006` | [tests/config/configSchema.test.ts:490](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L490) | Cannot verify valibot#parse ~run |
| 47 | `VALIBOT-006` | [tests/config/configSchema.test.ts:500](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L500) | Cannot verify valibot#parse ~run |
| 48 | `VALIBOT-006` | [tests/config/configSchema.test.ts:524](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L524) | Cannot verify valibot#parse ~run |
| 49 | `VALIBOT-006` | [tests/config/configSchema.test.ts:566](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/config/configSchema.test.ts#L566) | Cannot verify valibot#parse ~run |
| 50 | `VALIBOT-006` | [tests/shared/errorHandle.test.ts:36](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/tests/shared/errorHandle.test.ts#L36) | Cannot verify valibot#parse ~run |
| 51 | `VALIBOT-006` | [website/server/src/utils/validation.ts:9](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/utils/validation.ts#L9) | Cannot verify valibot#parse ~run |
| 52 | `VALIBOT-006` | [website/server/tests/packEventSchema.test.ts:88](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/tests/packEventSchema.test.ts#L88) | Cannot verify valibot#safeParse ~run |
| 53 | `VALIBOT-006` | [website/server/tests/patternValidation.test.ts:29](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/tests/patternValidation.test.ts#L29) | Cannot verify valibot#safeParse ~run |
| 54 | `VALIBOT-006` | [website/server/tests/patternValidation.test.ts:35](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/tests/patternValidation.test.ts#L35) | Cannot verify valibot#safeParse ~run |
| 55 | `VALIBOT-007` | [src/config/configSchema.ts:52](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L52) | Cannot verify valibot#pipe ~run |
| 56 | `VALIBOT-007` | [src/config/configSchema.ts:87](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L87) | Cannot verify valibot#pipe ~run |
| 57 | `VALIBOT-007` | [src/config/configSchema.ts:89](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L89) | Cannot verify valibot#pipe ~run |
| 58 | `VALIBOT-007` | [src/config/configSchema.ts:125](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L125) | Cannot verify valibot#pipe ~run |
| 59 | `VALIBOT-007` | [src/config/configSchema.ts:140](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L140) | Cannot verify valibot#pipe ~run |
| 60 | `VALIBOT-007` | [src/config/configSchema.ts:146](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L146) | Cannot verify valibot#pipe ~run |
| 61 | `VALIBOT-007` | [src/config/configSchema.ts:149](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L149) | Cannot verify valibot#pipe ~run |
| 62 | `VALIBOT-007` | [src/config/configSchema.ts:152](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L152) | Cannot verify valibot#pipe ~run |
| 63 | `VALIBOT-007` | [src/config/configSchema.ts:155](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L155) | Cannot verify valibot#pipe ~run |
| 64 | `VALIBOT-007` | [website/server/src/actions/packRequestSchema.ts:7](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L7) | Cannot verify valibot#pipe ~run |
| 65 | `VALIBOT-007` | [website/server/src/actions/packRequestSchema.ts:10](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L10) | Cannot verify valibot#pipe ~run |
| 66 | `VALIBOT-007` | [website/server/src/actions/packRequestSchema.ts:19](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L19) | Cannot verify valibot#pipe ~run |
| 67 | `VALIBOT-007` | [website/server/src/actions/packRequestSchema.ts:34](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L34) | Cannot verify valibot#pipe ~run |
| 68 | `VALIBOT-007` | [website/server/src/actions/packRequestSchema.ts:42](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L42) | Cannot verify valibot#pipe ~run |
| 69 | `VALIBOT-007` | [website/server/tests/validation.test.ts:15](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/tests/validation.test.ts#L15) | Cannot verify valibot#pipe ~run |
| 70 | `VALIBOT-007` | [website/server/tests/validation.test.ts:17](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/tests/validation.test.ts#L17) | Cannot verify valibot#pipe ~run |
| 71 | `VALIBOT-007` | [website/server/tests/validation.test.ts:74](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/tests/validation.test.ts#L74) | Cannot verify valibot#pipe ~run |
| 72 | `VALIBOT-008` | [src/config/configSchema.ts:52](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L52) | Unresolved argument of valibot#pipe |
| 73 | `VALIBOT-008` | [src/config/configSchema.ts:87](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L87) | Unresolved argument of valibot#pipe |
| 74 | `VALIBOT-008` | [src/config/configSchema.ts:89](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L89) | Unresolved argument of valibot#pipe |
| 75 | `VALIBOT-008` | [src/config/configSchema.ts:125](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L125) | Unresolved argument of valibot#pipe |
| 76 | `VALIBOT-008` | [src/config/configSchema.ts:140](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L140) | Unresolved argument of valibot#pipe |
| 77 | `VALIBOT-008` | [src/config/configSchema.ts:146](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L146) | Unresolved argument of valibot#pipe |
| 78 | `VALIBOT-008` | [src/config/configSchema.ts:149](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L149) | Unresolved argument of valibot#pipe |
| 79 | `VALIBOT-008` | [src/config/configSchema.ts:152](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L152) | Unresolved argument of valibot#pipe |
| 80 | `VALIBOT-008` | [src/config/configSchema.ts:155](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L155) | Unresolved argument of valibot#pipe |
| 81 | `VALIBOT-008` | [website/server/src/actions/packRequestSchema.ts:7](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L7) | Unresolved argument of valibot#pipe |
| 82 | `VALIBOT-008` | [website/server/src/actions/packRequestSchema.ts:10](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L10) | Unresolved argument of valibot#pipe |
| 83 | `VALIBOT-008` | [website/server/src/actions/packRequestSchema.ts:19](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L19) | Unresolved argument of valibot#pipe |
| 84 | `VALIBOT-008` | [website/server/src/actions/packRequestSchema.ts:34](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L34) | Unresolved argument of valibot#pipe |
| 85 | `VALIBOT-008` | [website/server/src/actions/packRequestSchema.ts:42](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L42) | Unresolved argument of valibot#pipe |
| 86 | `VALIBOT-008` | [website/server/tests/validation.test.ts:15](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/tests/validation.test.ts#L15) | Unresolved argument of valibot#pipe |
| 87 | `VALIBOT-008` | [website/server/tests/validation.test.ts:17](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/tests/validation.test.ts#L17) | Unresolved argument of valibot#pipe |
| 88 | `VALIBOT-008` | [website/server/tests/validation.test.ts:74](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/tests/validation.test.ts#L74) | Unresolved argument of valibot#pipe |
| 89 | `VALIBOT-009` | [website/server/src/actions/packRequestSchema.ts:46](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L46) | Unresolved argument of valibot#regex |
| 90 | `VALIBOT-015` | [src/config/configSchema.ts:29](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L29) | Cannot verify valibot#optional ~run |
| 91 | `VALIBOT-015` | [src/config/configSchema.ts:30](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L30) | Cannot verify valibot#optional ~run |
| 92 | `VALIBOT-015` | [src/config/configSchema.ts:52](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L52) | Cannot verify valibot#optional ~run |
| 93 | `VALIBOT-015` | [src/config/configSchema.ts:53](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L53) | Cannot verify valibot#optional ~run |
| 94 | `VALIBOT-015` | [src/config/configSchema.ts:59](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L59) | Cannot verify valibot#optional ~run |
| 95 | `VALIBOT-015` | [src/config/configSchema.ts:60](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L60) | Cannot verify valibot#optional ~run |
| 96 | `VALIBOT-015` | [src/config/configSchema.ts:62](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L62) | Cannot verify valibot#optional ~run |
| 97 | `VALIBOT-015` | [src/config/configSchema.ts:63](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L63) | Cannot verify valibot#array ~run |
| 98 | `VALIBOT-015` | [src/config/configSchema.ts:63](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L63) | Cannot verify valibot#optional ~run |
| 99 | `VALIBOT-015` | [src/config/configSchema.ts:66](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L66) | Cannot verify valibot#optional ~run |
| 100 | `VALIBOT-015` | [src/config/configSchema.ts:68](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L68) | Cannot verify valibot#optional ~run |
| 101 | `VALIBOT-015` | [src/config/configSchema.ts:69](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L69) | Cannot verify valibot#optional ~run |
| 102 | `VALIBOT-015` | [src/config/configSchema.ts:70](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L70) | Cannot verify valibot#optional ~run |
| 103 | `VALIBOT-015` | [src/config/configSchema.ts:71](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L71) | Cannot verify valibot#optional ~run |
| 104 | `VALIBOT-015` | [src/config/configSchema.ts:72](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L72) | Cannot verify valibot#optional ~run |
| 105 | `VALIBOT-015` | [src/config/configSchema.ts:73](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L73) | Cannot verify valibot#optional ~run |
| 106 | `VALIBOT-015` | [src/config/configSchema.ts:74](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L74) | Cannot verify valibot#optional ~run |
| 107 | `VALIBOT-015` | [src/config/configSchema.ts:75](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L75) | Cannot verify valibot#optional ~run |
| 108 | `VALIBOT-015` | [src/config/configSchema.ts:76](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L76) | Cannot verify valibot#optional ~run |
| 109 | `VALIBOT-015` | [src/config/configSchema.ts:77](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L77) | Cannot verify valibot#optional ~run |
| 110 | `VALIBOT-015` | [src/config/configSchema.ts:78](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L78) | Cannot verify valibot#optional ~run |
| 111 | `VALIBOT-015` | [src/config/configSchema.ts:79](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L79) | Cannot verify valibot#optional ~run |
| 112 | `VALIBOT-015` | [src/config/configSchema.ts:80](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L80) | Cannot verify valibot#array ~run |
| 113 | `VALIBOT-015` | [src/config/configSchema.ts:80](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L80) | Cannot verify valibot#optional ~run |
| 114 | `VALIBOT-015` | [src/config/configSchema.ts:81](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L81) | Cannot verify valibot#optional ~run |
| 115 | `VALIBOT-015` | [src/config/configSchema.ts:82](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L82) | Cannot verify valibot#optional ~run |
| 116 | `VALIBOT-015` | [src/config/configSchema.ts:83](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L83) | Cannot verify valibot#optional ~run |
| 117 | `VALIBOT-015` | [src/config/configSchema.ts:84](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L84) | Cannot verify valibot#optional ~run |
| 118 | `VALIBOT-015` | [src/config/configSchema.ts:85](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L85) | Cannot verify valibot#optional ~run |
| 119 | `VALIBOT-015` | [src/config/configSchema.ts:86](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L86) | Cannot verify valibot#optional ~run |
| 120 | `VALIBOT-015` | [src/config/configSchema.ts:87](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L87) | Cannot verify valibot#optional ~run |
| 121 | `VALIBOT-015` | [src/config/configSchema.ts:88](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L88) | Cannot verify valibot#optional ~run |
| 122 | `VALIBOT-015` | [src/config/configSchema.ts:89](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L89) | Cannot verify valibot#optional ~run |
| 123 | `VALIBOT-015` | [src/config/configSchema.ts:90](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L90) | Cannot verify valibot#optional ~run |
| 124 | `VALIBOT-015` | [src/config/configSchema.ts:92](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L92) | Cannot verify valibot#optional ~run |
| 125 | `VALIBOT-015` | [src/config/configSchema.ts:93](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L93) | Cannot verify valibot#optional ~run |
| 126 | `VALIBOT-015` | [src/config/configSchema.ts:94](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L94) | Cannot verify valibot#optional ~run |
| 127 | `VALIBOT-015` | [src/config/configSchema.ts:95](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L95) | Cannot verify valibot#optional ~run |
| 128 | `VALIBOT-015` | [src/config/configSchema.ts:96](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L96) | Cannot verify valibot#optional ~run |
| 129 | `VALIBOT-015` | [src/config/configSchema.ts:101](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L101) | Cannot verify valibot#array ~run |
| 130 | `VALIBOT-015` | [src/config/configSchema.ts:101](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L101) | Cannot verify valibot#optional ~run |
| 131 | `VALIBOT-015` | [src/config/configSchema.ts:102](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L102) | Cannot verify valibot#optional ~run |
| 132 | `VALIBOT-015` | [src/config/configSchema.ts:104](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L104) | Cannot verify valibot#optional ~run |
| 133 | `VALIBOT-015` | [src/config/configSchema.ts:105](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L105) | Cannot verify valibot#optional ~run |
| 134 | `VALIBOT-015` | [src/config/configSchema.ts:106](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L106) | Cannot verify valibot#optional ~run |
| 135 | `VALIBOT-015` | [src/config/configSchema.ts:107](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L107) | Cannot verify valibot#array ~run |
| 136 | `VALIBOT-015` | [src/config/configSchema.ts:107](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L107) | Cannot verify valibot#optional ~run |
| 137 | `VALIBOT-015` | [src/config/configSchema.ts:110](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L110) | Cannot verify valibot#optional ~run |
| 138 | `VALIBOT-015` | [src/config/configSchema.ts:112](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L112) | Cannot verify valibot#optional ~run |
| 139 | `VALIBOT-015` | [src/config/configSchema.ts:115](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L115) | Cannot verify valibot#optional ~run |
| 140 | `VALIBOT-015` | [src/config/configSchema.ts:117](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L117) | Cannot verify valibot#optional ~run |
| 141 | `VALIBOT-015` | [src/config/configSchema.ts:125](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L125) | Cannot verify valibot#optional ~run |
| 142 | `VALIBOT-015` | [src/config/configSchema.ts:128](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L128) | Cannot verify valibot#optional ~run |
| 143 | `VALIBOT-015` | [src/config/configSchema.ts:129](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L129) | Cannot verify valibot#optional ~run |
| 144 | `VALIBOT-015` | [src/config/configSchema.ts:130](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L130) | Cannot verify valibot#optional ~run |
| 145 | `VALIBOT-015` | [src/config/configSchema.ts:131](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L131) | Cannot verify valibot#optional ~run |
| 146 | `VALIBOT-015` | [src/config/configSchema.ts:132](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L132) | Cannot verify valibot#optional ~run |
| 147 | `VALIBOT-015` | [src/config/configSchema.ts:133](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L133) | Cannot verify valibot#optional ~run |
| 148 | `VALIBOT-015` | [src/config/configSchema.ts:134](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L134) | Cannot verify valibot#optional ~run |
| 149 | `VALIBOT-015` | [src/config/configSchema.ts:135](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L135) | Cannot verify valibot#optional ~run |
| 150 | `VALIBOT-015` | [src/config/configSchema.ts:136](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L136) | Cannot verify valibot#optional ~run |
| 151 | `VALIBOT-015` | [src/config/configSchema.ts:137](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L137) | Cannot verify valibot#optional ~run |
| 152 | `VALIBOT-015` | [src/config/configSchema.ts:138](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L138) | Cannot verify valibot#optional ~run |
| 153 | `VALIBOT-015` | [src/config/configSchema.ts:139](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L139) | Cannot verify valibot#optional ~run |
| 154 | `VALIBOT-015` | [src/config/configSchema.ts:140](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L140) | Cannot verify valibot#optional ~run |
| 155 | `VALIBOT-015` | [src/config/configSchema.ts:141](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L141) | Cannot verify valibot#optional ~run |
| 156 | `VALIBOT-015` | [src/config/configSchema.ts:142](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L142) | Cannot verify valibot#optional ~run |
| 157 | `VALIBOT-015` | [src/config/configSchema.ts:143](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L143) | Cannot verify valibot#optional ~run |
| 158 | `VALIBOT-015` | [src/config/configSchema.ts:144](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L144) | Cannot verify valibot#optional ~run |
| 159 | `VALIBOT-015` | [src/config/configSchema.ts:145](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L145) | Cannot verify valibot#optional ~run |
| 160 | `VALIBOT-015` | [src/config/configSchema.ts:146](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L146) | Cannot verify valibot#optional ~run |
| 161 | `VALIBOT-015` | [src/config/configSchema.ts:147](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L147) | Cannot verify valibot#optional ~run |
| 162 | `VALIBOT-015` | [src/config/configSchema.ts:149](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L149) | Cannot verify valibot#optional ~run |
| 163 | `VALIBOT-015` | [src/config/configSchema.ts:151](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L151) | Cannot verify valibot#optional ~run |
| 164 | `VALIBOT-015` | [src/config/configSchema.ts:152](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L152) | Cannot verify valibot#optional ~run |
| 165 | `VALIBOT-015` | [src/config/configSchema.ts:153](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L153) | Cannot verify valibot#optional ~run |
| 166 | `VALIBOT-015` | [src/config/configSchema.ts:154](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L154) | Cannot verify valibot#optional ~run |
| 167 | `VALIBOT-015` | [src/config/configSchema.ts:155](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L155) | Cannot verify valibot#optional ~run |
| 168 | `VALIBOT-015` | [src/config/configSchema.ts:158](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L158) | Cannot verify valibot#array ~run |
| 169 | `VALIBOT-015` | [src/config/configSchema.ts:158](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L158) | Cannot verify valibot#optional ~run |
| 170 | `VALIBOT-015` | [src/config/configSchema.ts:160](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L160) | Cannot verify valibot#optional ~run |
| 171 | `VALIBOT-015` | [src/config/configSchema.ts:161](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L161) | Cannot verify valibot#optional ~run |
| 172 | `VALIBOT-015` | [src/config/configSchema.ts:162](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L162) | Cannot verify valibot#optional ~run |
| 173 | `VALIBOT-015` | [src/config/configSchema.ts:163](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L163) | Cannot verify valibot#array ~run |
| 174 | `VALIBOT-015` | [src/config/configSchema.ts:163](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L163) | Cannot verify valibot#optional ~run |
| 175 | `VALIBOT-015` | [src/config/configSchema.ts:166](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L166) | Cannot verify valibot#optional ~run |
| 176 | `VALIBOT-015` | [src/config/configSchema.ts:169](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L169) | Cannot verify valibot#optional ~run |
| 177 | `VALIBOT-015` | [src/config/configSchema.ts:180](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L180) | Cannot verify valibot#optional ~run |
| 178 | `VALIBOT-015` | [src/config/configSchema.ts:182](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L182) | Cannot verify valibot#optional ~run |
| 179 | `VALIBOT-015` | [src/config/configSchema.ts:185](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L185) | Cannot verify valibot#optional ~run |
| 180 | `VALIBOT-015` | [src/config/configSchema.ts:190](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/src/config/configSchema.ts#L190) | Cannot verify valibot#optional ~run |
| 181 | `VALIBOT-015` | [website/server/src/actions/packRequestSchema.ts:9](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L9) | Cannot verify valibot#optional ~run |
| 182 | `VALIBOT-015` | [website/server/src/actions/packRequestSchema.ts:18](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L18) | Cannot verify valibot#optional ~run |
| 183 | `VALIBOT-015` | [website/server/src/actions/packRequestSchema.ts:28](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L28) | Cannot verify valibot#optional ~run |
| 184 | `VALIBOT-015` | [website/server/src/actions/packRequestSchema.ts:29](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L29) | Cannot verify valibot#optional ~run |
| 185 | `VALIBOT-015` | [website/server/src/actions/packRequestSchema.ts:30](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L30) | Cannot verify valibot#optional ~run |
| 186 | `VALIBOT-015` | [website/server/src/actions/packRequestSchema.ts:31](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L31) | Cannot verify valibot#optional ~run |
| 187 | `VALIBOT-015` | [website/server/src/actions/packRequestSchema.ts:32](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L32) | Cannot verify valibot#optional ~run |
| 188 | `VALIBOT-015` | [website/server/src/actions/packRequestSchema.ts:33](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L33) | Cannot verify valibot#optional ~run |
| 189 | `VALIBOT-015` | [website/server/src/actions/packRequestSchema.ts:41](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L41) | Cannot verify valibot#optional ~run |
| 190 | `VALIBOT-015` | [website/server/src/actions/packRequestSchema.ts:51](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L51) | Cannot verify valibot#optional ~run |
| 191 | `VALIBOT-015` | [website/server/src/actions/packRequestSchema.ts:52](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/src/actions/packRequestSchema.ts#L52) | Cannot verify valibot#optional ~run |
| 192 | `VALIBOT-015` | [website/server/tests/validation.test.ts:18](https://github.com/yamadashy/repomix/blob/f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f/website/server/tests/validation.test.ts#L18) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 242 | 0 | 0 |
| `valibot` | 1.6.0 | 0 | 48 | 192 | 0 |
| `zod` | 4.6.7 | 0 | 105 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 1 | 0 | 0 |
| `hono` | 5.0.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **396** | **192** | **0** |

<details>
<summary>Results by rule (20 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 54 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 17 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 17 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 1 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 5 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 11 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 8 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 103 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 24 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 84 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 139 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 2 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 12 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 2 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 19 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 80 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `hono` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 60 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@clack/prompts`, `@hono/node-server`, `@modelcontextprotocol/server`, `@repomix/strip-comments`, `@repomix/tree-sitter-wasms`, `@secretlint/core`, `@secretlint/types`, `@swc/core`, `@types/asciichart`, `@types/chrome`, `@types/gtag.js`, `@types/node`, `@types/strip-comments`, `@upstash/ratelimit`, `@upstash/redis`, `@valibot/to-json-schema`, `@vitest/coverage-v8`, `@xmldom/xmldom`, `asciichart`, `chokidar`, `commander`, `fast-check`, `fflate`, `git-up`, `git-url-parse`, `globby`, `gpt-tokenizer`, `iconv-lite`, `is-binary-path`, `isbinaryfile`, `isbot`, `jiti`, `jschardet`, `jsdom`, `json5`, `lucide-vue-next`, `minimatch`, `oxlint`, `picocolors`, `picospinner`, `rimraf`, `rolldown`, `rollup-plugin-swc3`, `rollup-plugin-visualizer`, `secretlint`, `sharp`, `tar`, `tinyclip`, `tinypool`, `tsx`, `typescript`, `vite-plugin-pwa`, `vitepress`, `vitepress-plugin-llms`, `vue3-ace-editor`, `web-tree-sitter`, `winston`, `wrangler`, `wxt`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/yamadashy/repomix.git
cd repomix
git checkout f1ce6d620a39a2ebb32da9f0e325afeb96e05e2f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
