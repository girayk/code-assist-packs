# RbnMach/svexvalid

The scan reported no problems. 226 of the 404 checks stayed open.

| | |
|---|---|
| Project | [RbnMach/svexvalid](https://github.com/RbnMach/svexvalid), "Headless reactive client & server validation and secure Convex file uploads for Svelte 5 + SvelteKit + Standard Schema" |
| Commit | [`5945983`](https://github.com/RbnMach/svexvalid/tree/5945983d125939847545eadfdec97696453c5887) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 57 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 404 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 177 | The code follows the rule |
| Open | 226 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **404** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [RbnMach__svexvalid.csv](RbnMach__svexvalid.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 226 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **226** | |

<details>
<summary>All 226 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-007` | [src/convex/validators/index.ts:6](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L6) | Cannot verify valibot#pipe ~run |
| 2 | `VALIBOT-007` | [src/convex/validators/index.ts:7](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L7) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-007` | [src/convex/validators/index.ts:9](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L9) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [src/convex/validators/index.ts:11](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L11) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [src/convex/validators/index.ts:46](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L46) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [src/convex/validators/index.ts:52](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L52) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [src/convex/validators/index.ts:53](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L53) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [src/convex/validators/index.ts:61](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L61) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [src/convex/validators/index.ts:63](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L63) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [src/convex/validators/index.ts:64](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L64) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [src/convex/validators/index.ts:66](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L66) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [src/convex/validators/index.ts:68](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L68) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [src/convex/validators/index.ts:78](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L78) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-007` | [src/convex/validators/index.ts:85](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L85) | Cannot verify valibot#pipe ~run |
| 15 | `VALIBOT-007` | [src/convex/validators/index.ts:87](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L87) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [src/convex/validators/index.ts:97](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L97) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [src/convex/validators/index.ts:98](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L98) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-007` | [src/convex/validators/index.ts:107](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L107) | Cannot verify valibot#pipe ~run |
| 19 | `VALIBOT-007` | [tests/unit/convex.spec.ts:118](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L118) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-007` | [tests/unit/convex.spec.ts:119](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L119) | Cannot verify valibot#pipe ~run |
| 21 | `VALIBOT-007` | [tests/unit/convex.spec.ts:230](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L230) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-007` | [tests/unit/convex.spec.ts:232](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L232) | Cannot verify valibot#pipe ~run |
| 23 | `VALIBOT-007` | [tests/unit/convex.spec.ts:233](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L233) | Cannot verify valibot#pipe ~run |
| 24 | `VALIBOT-007` | [tests/unit/convex.spec.ts:235](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L235) | Cannot verify valibot#pipe ~run |
| 25 | `VALIBOT-007` | [tests/unit/convex.spec.ts:242](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L242) | Cannot verify valibot#pipe ~run |
| 26 | `VALIBOT-007` | [tests/unit/convex.spec.ts:244](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L244) | Cannot verify valibot#pipe ~run |
| 27 | `VALIBOT-007` | [tests/unit/convex.spec.ts:572](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L572) | Cannot verify valibot#pipe ~run |
| 28 | `VALIBOT-007` | [tests/unit/convex.spec.ts:575](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L575) | Cannot verify valibot#pipe ~run |
| 29 | `VALIBOT-007` | [tests/unit/convex.spec.ts:924](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L924) | Cannot verify valibot#pipe ~run |
| 30 | `VALIBOT-007` | [tests/unit/convex.spec.ts:926](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L926) | Cannot verify valibot#pipe ~run |
| 31 | `VALIBOT-007` | [tests/unit/convex.spec.ts:1034](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1034) | Cannot verify valibot#pipe ~run |
| 32 | `VALIBOT-007` | [tests/unit/convex.spec.ts:1076](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1076) | Cannot verify valibot#pipe ~run |
| 33 | `VALIBOT-007` | [tests/unit/convex.spec.ts:1078](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1078) | Cannot verify valibot#pipe ~run |
| 34 | `VALIBOT-007` | [tests/unit/convex.spec.ts:1144](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1144) | Cannot verify valibot#pipe ~run |
| 35 | `VALIBOT-007` | [tests/unit/convex.spec.ts:1274](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1274) | Cannot verify valibot#pipe ~run |
| 36 | `VALIBOT-007` | [tests/unit/convex.spec.ts:1276](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1276) | Cannot verify valibot#pipe ~run |
| 37 | `VALIBOT-007` | [tests/unit/convex.spec.ts:1277](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1277) | Cannot verify valibot#pipe ~run |
| 38 | `VALIBOT-007` | [tests/unit/security-and-complex.svelte.spec.ts:312](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L312) | Cannot verify valibot#pipe ~run |
| 39 | `VALIBOT-007` | [tests/unit/security-and-complex.svelte.spec.ts:362](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L362) | Cannot verify valibot#pipe ~run |
| 40 | `VALIBOT-007` | [tests/unit/security-and-complex.svelte.spec.ts:386](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L386) | Cannot verify valibot#pipe ~run |
| 41 | `VALIBOT-007` | [tests/unit/security-and-complex.svelte.spec.ts:451](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L451) | Cannot verify valibot#pipe ~run |
| 42 | `VALIBOT-007` | [tests/unit/security-and-complex.svelte.spec.ts:636](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L636) | Cannot verify valibot#pipe ~run |
| 43 | `VALIBOT-007` | [tests/unit/security-and-complex.svelte.spec.ts:637](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L637) | Cannot verify valibot#pipe ~run |
| 44 | `VALIBOT-007` | [tests/unit/security-and-complex.svelte.spec.ts:638](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L638) | Cannot verify valibot#pipe ~run |
| 45 | `VALIBOT-007` | [tests/unit/security-and-complex.svelte.spec.ts:639](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L639) | Cannot verify valibot#pipe ~run |
| 46 | `VALIBOT-007` | [tests/unit/security-and-complex.svelte.spec.ts:706](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L706) | Cannot verify valibot#pipe ~run |
| 47 | `VALIBOT-007` | [tests/unit/security-and-complex.svelte.spec.ts:707](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L707) | Cannot verify valibot#pipe ~run |
| 48 | `VALIBOT-007` | [tests/unit/security-and-complex.svelte.spec.ts:709](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L709) | Cannot verify valibot#pipe ~run |
| 49 | `VALIBOT-007` | [tests/unit/security-and-complex.svelte.spec.ts:711](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L711) | Cannot verify valibot#pipe ~run |
| 50 | `VALIBOT-007` | [tests/unit/security-and-complex.svelte.spec.ts:927](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L927) | Cannot verify valibot#pipe ~run |
| 51 | `VALIBOT-007` | [tests/unit/security-and-complex.svelte.spec.ts:928](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L928) | Cannot verify valibot#pipe ~run |
| 52 | `VALIBOT-007` | [tests/unit/security-and-complex.svelte.spec.ts:929](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L929) | Cannot verify valibot#pipe ~run |
| 53 | `VALIBOT-007` | [tests/unit/security-and-complex.svelte.spec.ts:931](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L931) | Cannot verify valibot#pipe ~run |
| 54 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:224](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L224) | Cannot verify valibot#pipe ~run |
| 55 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:228](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L228) | Cannot verify valibot#pipe ~run |
| 56 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:362](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L362) | Cannot verify valibot#pipe ~run |
| 57 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:397](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L397) | Cannot verify valibot#pipe ~run |
| 58 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:398](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L398) | Cannot verify valibot#pipe ~run |
| 59 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:667](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L667) | Cannot verify valibot#pipe ~run |
| 60 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:689](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L689) | Cannot verify valibot#pipe ~run |
| 61 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:819](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L819) | Cannot verify valibot#pipe ~run |
| 62 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:904](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L904) | Cannot verify valibot#pipe ~run |
| 63 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:905](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L905) | Cannot verify valibot#pipe ~run |
| 64 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:964](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L964) | Cannot verify valibot#pipe ~run |
| 65 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:1084](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1084) | Cannot verify valibot#pipe ~run |
| 66 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:1209](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1209) | Cannot verify valibot#pipe ~run |
| 67 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:1257](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1257) | Cannot verify valibot#pipe ~run |
| 68 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:1285](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1285) | Cannot verify valibot#pipe ~run |
| 69 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:1338](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1338) | Cannot verify valibot#pipe ~run |
| 70 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:1339](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1339) | Cannot verify valibot#pipe ~run |
| 71 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:1446](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1446) | Cannot verify valibot#pipe ~run |
| 72 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:1447](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1447) | Cannot verify valibot#pipe ~run |
| 73 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:1640](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1640) | Cannot verify valibot#pipe ~run |
| 74 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:1670](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1670) | Cannot verify valibot#pipe ~run |
| 75 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:1744](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1744) | Cannot verify valibot#pipe ~run |
| 76 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:1817](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1817) | Cannot verify valibot#pipe ~run |
| 77 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:1819](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1819) | Cannot verify valibot#pipe ~run |
| 78 | `VALIBOT-007` | [tests/unit/security-and-edge-cases.spec.ts:1819](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1819) | Cannot verify valibot#pipe ~run |
| 79 | `VALIBOT-007` | [tests/unit/shared.spec.ts:68](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/shared.spec.ts#L68) | Cannot verify valibot#pipe ~run |
| 80 | `VALIBOT-007` | [tests/unit/shared.spec.ts:71](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/shared.spec.ts#L71) | Cannot verify valibot#pipe ~run |
| 81 | `VALIBOT-007` | [tests/unit/shared.spec.ts:73](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/shared.spec.ts#L73) | Cannot verify valibot#pipe ~run |
| 82 | `VALIBOT-008` | [src/convex/validators/index.ts:6](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L6) | Unresolved argument of valibot#pipe |
| 83 | `VALIBOT-008` | [src/convex/validators/index.ts:7](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L7) | Unresolved argument of valibot#pipe |
| 84 | `VALIBOT-008` | [src/convex/validators/index.ts:9](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L9) | Unresolved argument of valibot#pipe |
| 85 | `VALIBOT-008` | [src/convex/validators/index.ts:11](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L11) | Unresolved argument of valibot#pipe |
| 86 | `VALIBOT-008` | [src/convex/validators/index.ts:46](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L46) | Unresolved argument of valibot#pipe |
| 87 | `VALIBOT-008` | [src/convex/validators/index.ts:52](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L52) | Unresolved argument of valibot#pipe |
| 88 | `VALIBOT-008` | [src/convex/validators/index.ts:53](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L53) | Unresolved argument of valibot#pipe |
| 89 | `VALIBOT-008` | [src/convex/validators/index.ts:61](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L61) | Unresolved argument of valibot#pipe |
| 90 | `VALIBOT-008` | [src/convex/validators/index.ts:63](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L63) | Unresolved argument of valibot#pipe |
| 91 | `VALIBOT-008` | [src/convex/validators/index.ts:64](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L64) | Unresolved argument of valibot#pipe |
| 92 | `VALIBOT-008` | [src/convex/validators/index.ts:66](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L66) | Unresolved argument of valibot#pipe |
| 93 | `VALIBOT-008` | [src/convex/validators/index.ts:68](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L68) | Unresolved argument of valibot#pipe |
| 94 | `VALIBOT-008` | [src/convex/validators/index.ts:78](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L78) | Unresolved argument of valibot#pipe |
| 95 | `VALIBOT-008` | [src/convex/validators/index.ts:85](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L85) | Unresolved argument of valibot#pipe |
| 96 | `VALIBOT-008` | [src/convex/validators/index.ts:87](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L87) | Unresolved argument of valibot#pipe |
| 97 | `VALIBOT-008` | [src/convex/validators/index.ts:97](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L97) | Unresolved argument of valibot#pipe |
| 98 | `VALIBOT-008` | [src/convex/validators/index.ts:98](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L98) | Unresolved argument of valibot#pipe |
| 99 | `VALIBOT-008` | [src/convex/validators/index.ts:107](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L107) | Unresolved argument of valibot#pipe |
| 100 | `VALIBOT-008` | [tests/unit/convex.spec.ts:118](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L118) | Unresolved argument of valibot#pipe |
| 101 | `VALIBOT-008` | [tests/unit/convex.spec.ts:119](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L119) | Unresolved argument of valibot#pipe |
| 102 | `VALIBOT-008` | [tests/unit/convex.spec.ts:230](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L230) | Unresolved argument of valibot#pipe |
| 103 | `VALIBOT-008` | [tests/unit/convex.spec.ts:232](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L232) | Unresolved argument of valibot#pipe |
| 104 | `VALIBOT-008` | [tests/unit/convex.spec.ts:233](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L233) | Unresolved argument of valibot#pipe |
| 105 | `VALIBOT-008` | [tests/unit/convex.spec.ts:235](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L235) | Unresolved argument of valibot#pipe |
| 106 | `VALIBOT-008` | [tests/unit/convex.spec.ts:242](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L242) | Unresolved argument of valibot#pipe |
| 107 | `VALIBOT-008` | [tests/unit/convex.spec.ts:244](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L244) | Unresolved argument of valibot#pipe |
| 108 | `VALIBOT-008` | [tests/unit/convex.spec.ts:572](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L572) | Unresolved argument of valibot#pipe |
| 109 | `VALIBOT-008` | [tests/unit/convex.spec.ts:575](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L575) | Unresolved argument of valibot#pipe |
| 110 | `VALIBOT-008` | [tests/unit/convex.spec.ts:924](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L924) | Unresolved argument of valibot#pipe |
| 111 | `VALIBOT-008` | [tests/unit/convex.spec.ts:926](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L926) | Unresolved argument of valibot#pipe |
| 112 | `VALIBOT-008` | [tests/unit/convex.spec.ts:1034](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1034) | Unresolved argument of valibot#pipe |
| 113 | `VALIBOT-008` | [tests/unit/convex.spec.ts:1076](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1076) | Unresolved argument of valibot#pipe |
| 114 | `VALIBOT-008` | [tests/unit/convex.spec.ts:1078](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1078) | Unresolved argument of valibot#pipe |
| 115 | `VALIBOT-008` | [tests/unit/convex.spec.ts:1144](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1144) | Unresolved argument of valibot#pipe |
| 116 | `VALIBOT-008` | [tests/unit/convex.spec.ts:1274](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1274) | Unresolved argument of valibot#pipe |
| 117 | `VALIBOT-008` | [tests/unit/convex.spec.ts:1276](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1276) | Unresolved argument of valibot#pipe |
| 118 | `VALIBOT-008` | [tests/unit/convex.spec.ts:1277](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1277) | Unresolved argument of valibot#pipe |
| 119 | `VALIBOT-008` | [tests/unit/security-and-complex.svelte.spec.ts:312](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L312) | Unresolved argument of valibot#pipe |
| 120 | `VALIBOT-008` | [tests/unit/security-and-complex.svelte.spec.ts:362](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L362) | Unresolved argument of valibot#pipe |
| 121 | `VALIBOT-008` | [tests/unit/security-and-complex.svelte.spec.ts:386](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L386) | Unresolved argument of valibot#pipe |
| 122 | `VALIBOT-008` | [tests/unit/security-and-complex.svelte.spec.ts:451](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L451) | Unresolved argument of valibot#pipe |
| 123 | `VALIBOT-008` | [tests/unit/security-and-complex.svelte.spec.ts:636](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L636) | Unresolved argument of valibot#pipe |
| 124 | `VALIBOT-008` | [tests/unit/security-and-complex.svelte.spec.ts:637](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L637) | Unresolved argument of valibot#pipe |
| 125 | `VALIBOT-008` | [tests/unit/security-and-complex.svelte.spec.ts:638](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L638) | Unresolved argument of valibot#pipe |
| 126 | `VALIBOT-008` | [tests/unit/security-and-complex.svelte.spec.ts:639](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L639) | Unresolved argument of valibot#pipe |
| 127 | `VALIBOT-008` | [tests/unit/security-and-complex.svelte.spec.ts:706](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L706) | Unresolved argument of valibot#pipe |
| 128 | `VALIBOT-008` | [tests/unit/security-and-complex.svelte.spec.ts:707](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L707) | Unresolved argument of valibot#pipe |
| 129 | `VALIBOT-008` | [tests/unit/security-and-complex.svelte.spec.ts:709](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L709) | Unresolved argument of valibot#pipe |
| 130 | `VALIBOT-008` | [tests/unit/security-and-complex.svelte.spec.ts:711](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L711) | Unresolved argument of valibot#pipe |
| 131 | `VALIBOT-008` | [tests/unit/security-and-complex.svelte.spec.ts:927](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L927) | Unresolved argument of valibot#pipe |
| 132 | `VALIBOT-008` | [tests/unit/security-and-complex.svelte.spec.ts:928](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L928) | Unresolved argument of valibot#pipe |
| 133 | `VALIBOT-008` | [tests/unit/security-and-complex.svelte.spec.ts:929](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L929) | Unresolved argument of valibot#pipe |
| 134 | `VALIBOT-008` | [tests/unit/security-and-complex.svelte.spec.ts:931](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L931) | Unresolved argument of valibot#pipe |
| 135 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:224](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L224) | Unresolved argument of valibot#pipe |
| 136 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:228](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L228) | Unresolved argument of valibot#pipe |
| 137 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:362](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L362) | Unresolved argument of valibot#pipe |
| 138 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:397](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L397) | Unresolved argument of valibot#pipe |
| 139 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:398](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L398) | Unresolved argument of valibot#pipe |
| 140 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:667](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L667) | Unresolved argument of valibot#pipe |
| 141 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:689](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L689) | Unresolved argument of valibot#pipe |
| 142 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:819](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L819) | Unresolved argument of valibot#pipe |
| 143 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:904](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L904) | Unresolved argument of valibot#pipe |
| 144 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:905](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L905) | Unresolved argument of valibot#pipe |
| 145 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:964](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L964) | Unresolved argument of valibot#pipe |
| 146 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:1084](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1084) | Unresolved argument of valibot#pipe |
| 147 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:1209](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1209) | Unresolved argument of valibot#pipe |
| 148 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:1257](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1257) | Unresolved argument of valibot#pipe |
| 149 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:1285](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1285) | Unresolved argument of valibot#pipe |
| 150 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:1338](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1338) | Unresolved argument of valibot#pipe |
| 151 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:1339](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1339) | Unresolved argument of valibot#pipe |
| 152 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:1446](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1446) | Unresolved argument of valibot#pipe |
| 153 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:1447](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1447) | Unresolved argument of valibot#pipe |
| 154 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:1640](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1640) | Unresolved argument of valibot#pipe |
| 155 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:1670](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1670) | Unresolved argument of valibot#pipe |
| 156 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:1744](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1744) | Unresolved argument of valibot#pipe |
| 157 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:1817](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1817) | Unresolved argument of valibot#pipe |
| 158 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:1819](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1819) | Unresolved argument of valibot#pipe |
| 159 | `VALIBOT-008` | [tests/unit/security-and-edge-cases.spec.ts:1819](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1819) | Unresolved argument of valibot#pipe |
| 160 | `VALIBOT-008` | [tests/unit/shared.spec.ts:68](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/shared.spec.ts#L68) | Unresolved argument of valibot#pipe |
| 161 | `VALIBOT-008` | [tests/unit/shared.spec.ts:71](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/shared.spec.ts#L71) | Unresolved argument of valibot#pipe |
| 162 | `VALIBOT-008` | [tests/unit/shared.spec.ts:73](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/shared.spec.ts#L73) | Unresolved argument of valibot#pipe |
| 163 | `VALIBOT-009` | [src/convex/validators/index.ts:50](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L50) | Unresolved argument of valibot#regex |
| 164 | `VALIBOT-010` | [src/convex/validators/index.ts:14](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L14) | Unresolved argument of valibot#maxSize |
| 165 | `VALIBOT-010` | [src/convex/validators/index.ts:71](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L71) | Unresolved argument of valibot#maxSize |
| 166 | `VALIBOT-010` | [src/convex/validators/index.ts:90](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L90) | Unresolved argument of valibot#maxSize |
| 167 | `VALIBOT-010` | [src/convex/validators/index.ts:101](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L101) | Unresolved argument of valibot#maxSize |
| 168 | `VALIBOT-010` | [src/convex/validators/index.ts:110](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L110) | Unresolved argument of valibot#maxSize |
| 169 | `VALIBOT-010` | [tests/unit/convex.spec.ts:238](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L238) | Unresolved argument of valibot#maxSize |
| 170 | `VALIBOT-010` | [tests/unit/convex.spec.ts:247](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L247) | Unresolved argument of valibot#maxSize |
| 171 | `VALIBOT-010` | [tests/unit/convex.spec.ts:578](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L578) | Unresolved argument of valibot#maxSize |
| 172 | `VALIBOT-010` | [tests/unit/convex.spec.ts:926](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L926) | Unresolved argument of valibot#maxSize |
| 173 | `VALIBOT-010` | [tests/unit/convex.spec.ts:1034](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1034) | Unresolved argument of valibot#maxSize |
| 174 | `VALIBOT-010` | [tests/unit/convex.spec.ts:1078](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1078) | Unresolved argument of valibot#maxSize |
| 175 | `VALIBOT-010` | [tests/unit/security-and-complex.svelte.spec.ts:714](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L714) | Unresolved argument of valibot#maxSize |
| 176 | `VALIBOT-010` | [tests/unit/security-and-edge-cases.spec.ts:365](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L365) | Unresolved argument of valibot#maxSize |
| 177 | `VALIBOT-015` | [src/convex/validators/index.ts:8](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L8) | Cannot verify valibot#optional ~run |
| 178 | `VALIBOT-015` | [src/convex/validators/index.ts:10](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L10) | Cannot verify valibot#array ~run |
| 179 | `VALIBOT-015` | [src/convex/validators/index.ts:61](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L61) | Cannot verify valibot#array ~run |
| 180 | `VALIBOT-015` | [src/convex/validators/index.ts:66](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L66) | Cannot verify valibot#optional ~run |
| 181 | `VALIBOT-015` | [src/convex/validators/index.ts:67](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L67) | Cannot verify valibot#optional ~run |
| 182 | `VALIBOT-015` | [src/convex/validators/index.ts:85](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L85) | Cannot verify valibot#optional ~run |
| 183 | `VALIBOT-015` | [src/convex/validators/index.ts:86](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/src/convex/validators/index.ts#L86) | Cannot verify valibot#optional ~run |
| 184 | `VALIBOT-015` | [tests/unit/client.test-d.ts:55](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/client.test-d.ts#L55) | Cannot verify valibot#array ~run |
| 185 | `VALIBOT-015` | [tests/unit/client.test-d.ts:55](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/client.test-d.ts#L55) | Cannot verify valibot#optional ~run |
| 186 | `VALIBOT-015` | [tests/unit/client.test-d.ts:56](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/client.test-d.ts#L56) | Cannot verify valibot#optional ~run |
| 187 | `VALIBOT-015` | [tests/unit/client.test-d.ts:85](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/client.test-d.ts#L85) | Cannot verify valibot#array ~run |
| 188 | `VALIBOT-015` | [tests/unit/client.test-d.ts:85](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/client.test-d.ts#L85) | Cannot verify valibot#optional ~run |
| 189 | `VALIBOT-015` | [tests/unit/client.test-d.ts:232](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/client.test-d.ts#L232) | Cannot verify valibot#optional ~run |
| 190 | `VALIBOT-015` | [tests/unit/convex.spec.ts:234](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L234) | Cannot verify valibot#optional ~run |
| 191 | `VALIBOT-015` | [tests/unit/convex.spec.ts:241](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L241) | Cannot verify valibot#optional ~run |
| 192 | `VALIBOT-015` | [tests/unit/convex.spec.ts:243](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L243) | Cannot verify valibot#array ~run |
| 193 | `VALIBOT-015` | [tests/unit/convex.spec.ts:573](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L573) | Cannot verify valibot#optional ~run |
| 194 | `VALIBOT-015` | [tests/unit/convex.spec.ts:574](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L574) | Cannot verify valibot#array ~run |
| 195 | `VALIBOT-015` | [tests/unit/convex.spec.ts:925](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L925) | Cannot verify valibot#optional ~run |
| 196 | `VALIBOT-015` | [tests/unit/convex.spec.ts:926](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L926) | Cannot verify valibot#array ~run |
| 197 | `VALIBOT-015` | [tests/unit/convex.spec.ts:1077](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1077) | Cannot verify valibot#optional ~run |
| 198 | `VALIBOT-015` | [tests/unit/convex.spec.ts:1078](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1078) | Cannot verify valibot#array ~run |
| 199 | `VALIBOT-015` | [tests/unit/convex.spec.ts:1275](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1275) | Cannot verify valibot#array ~run |
| 200 | `VALIBOT-015` | [tests/unit/convex.spec.ts:1275](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1275) | Cannot verify valibot#optional ~run |
| 201 | `VALIBOT-015` | [tests/unit/convex.spec.ts:1276](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1276) | Cannot verify valibot#optional ~run |
| 202 | `VALIBOT-015` | [tests/unit/convex.spec.ts:1277](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1277) | Cannot verify valibot#array ~run |
| 203 | `VALIBOT-015` | [tests/unit/convex.spec.ts:1277](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.spec.ts#L1277) | Cannot verify valibot#optional ~run |
| 204 | `VALIBOT-015` | [tests/unit/convex.test-d.ts:50](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.test-d.ts#L50) | Cannot verify valibot#array ~run |
| 205 | `VALIBOT-015` | [tests/unit/convex.test-d.ts:50](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.test-d.ts#L50) | Cannot verify valibot#optional ~run |
| 206 | `VALIBOT-015` | [tests/unit/convex.test-d.ts:168](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/convex.test-d.ts#L168) | Cannot verify valibot#optional ~run |
| 207 | `VALIBOT-015` | [tests/unit/security-and-complex.svelte.spec.ts:313](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L313) | Cannot verify valibot#optional ~run |
| 208 | `VALIBOT-015` | [tests/unit/security-and-complex.svelte.spec.ts:452](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L452) | Cannot verify valibot#optional ~run |
| 209 | `VALIBOT-015` | [tests/unit/security-and-complex.svelte.spec.ts:708](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L708) | Cannot verify valibot#optional ~run |
| 210 | `VALIBOT-015` | [tests/unit/security-and-complex.svelte.spec.ts:710](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L710) | Cannot verify valibot#array ~run |
| 211 | `VALIBOT-015` | [tests/unit/security-and-complex.svelte.spec.ts:930](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-complex.svelte.spec.ts#L930) | Cannot verify valibot#array ~run |
| 212 | `VALIBOT-015` | [tests/unit/security-and-edge-cases.spec.ts:225](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L225) | Cannot verify valibot#array ~run |
| 213 | `VALIBOT-015` | [tests/unit/security-and-edge-cases.spec.ts:905](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L905) | Cannot verify valibot#array ~run |
| 214 | `VALIBOT-015` | [tests/unit/security-and-edge-cases.spec.ts:905](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L905) | Cannot verify valibot#optional ~run |
| 215 | `VALIBOT-015` | [tests/unit/security-and-edge-cases.spec.ts:964](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L964) | Cannot verify valibot#array ~run |
| 216 | `VALIBOT-015` | [tests/unit/security-and-edge-cases.spec.ts:1018](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1018) | Cannot verify valibot#array ~run |
| 217 | `VALIBOT-015` | [tests/unit/security-and-edge-cases.spec.ts:1060](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1060) | Cannot verify valibot#array ~run |
| 218 | `VALIBOT-015` | [tests/unit/security-and-edge-cases.spec.ts:1060](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1060) | Cannot verify valibot#optional ~run |
| 219 | `VALIBOT-015` | [tests/unit/security-and-edge-cases.spec.ts:1085](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1085) | Cannot verify valibot#optional ~run |
| 220 | `VALIBOT-015` | [tests/unit/security-and-edge-cases.spec.ts:1335](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1335) | Cannot verify valibot#record ~run |
| 221 | `VALIBOT-015` | [tests/unit/security-and-edge-cases.spec.ts:1339](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1339) | Cannot verify valibot#record ~run |
| 222 | `VALIBOT-015` | [tests/unit/security-and-edge-cases.spec.ts:1640](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1640) | Cannot verify valibot#optional ~run |
| 223 | `VALIBOT-015` | [tests/unit/security-and-edge-cases.spec.ts:1744](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1744) | Cannot verify valibot#array ~run |
| 224 | `VALIBOT-015` | [tests/unit/security-and-edge-cases.spec.ts:1818](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1818) | Cannot verify valibot#optional ~run |
| 225 | `VALIBOT-015` | [tests/unit/security-and-edge-cases.spec.ts:1819](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/security-and-edge-cases.spec.ts#L1819) | Cannot verify valibot#array ~run |
| 226 | `VALIBOT-015` | [tests/unit/shared.spec.ts:73](https://github.com/RbnMach/svexvalid/blob/5945983d125939847545eadfdec97696453c5887/tests/unit/shared.spec.ts#L73) | Cannot verify valibot#array ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.5.0 | 0 | 113 | 226 | 0 |
| `zod` | 4.6.7 | 0 | 60 | 0 | 1 |
| `vitest` | 5.1.2 | 0 | 4 | 0 | 0 |
| `@sveltejs/kit` | 3.4.1 | 0 | 0 | 0 | 0 |
| `playwright` | 1.65.2 | 0 | 0 | 0 | 0 |
| `svelte` | 5.60.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **177** | **226** | **1** |

<details>
<summary>Results by rule (17 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 81 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 81 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 1 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 40 | 13 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 5 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 2 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 50 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 66 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 3 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 3 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 24 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 9 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 21 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `@sveltejs/kit`, `playwright`, `svelte`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@convex-dev/eslint-plugin`, `@eslint/js`, `@playwright/test`, `@standard-schema/spec`, `@sveltejs/adapter-auto`, `@sveltejs/package`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@types/node`, `@vitest/browser-playwright`, `animejs`, `convex`, `convex-svelte`, `eslint`, `eslint-config-prettier`, `eslint-plugin-svelte`, `globals`, `prettier`, `prettier-plugin-svelte`, `prettier-plugin-tailwindcss`, `publint`, `svelte-check`, `typescript`, `typescript-eslint`, `vitest-browser-svelte`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/RbnMach/svexvalid.git
cd svexvalid
git checkout 5945983d125939847545eadfdec97696453c5887
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
