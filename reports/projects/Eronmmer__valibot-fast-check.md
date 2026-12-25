# Eronmmer/valibot-fast-check

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [Eronmmer/valibot-fast-check](https://github.com/Eronmmer/valibot-fast-check), "Generate fast-check arbitraries for Valibot schemas" |
| Commit | [`8cdc293`](https://github.com/Eronmmer/valibot-fast-check/tree/8cdc293960a049641c34a0af76595e4108632483) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 17 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 322 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 68 | The code follows the rule |
| Open | 253 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **322** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Eronmmer__valibot-fast-check.csv](Eronmmer__valibot-fast-check.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `VALIBOT-015`, 1 place

| | |
|---|---|
| Rule | `VALIBOT-015` ([source](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101)) |
| Severity | Warning |
| Library | `valibot` 1.1.0 |
| Review | Confirmed by reading the code |

**Problem.** valibot#array requires ~run.

**Fix.** Pass a schema, for example v.array(v.object({ id: v.string() })), v.record(v.string(), v.number()) or v.optional(v.date(), () => new Date()).

<details>
<summary>The place</summary>

- [\_\_tests\_\_/edge-cases.test.ts:56](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L56)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 253 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **253** | |

<details>
<summary>All 253 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:23](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L23) | Cannot verify valibot#safeParse ~run |
| 2 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:53](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L53) | Cannot verify valibot#safeParse ~run |
| 3 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:69](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L69) | Cannot verify valibot#safeParse ~run |
| 4 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:92](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L92) | Cannot verify valibot#safeParse ~run |
| 5 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:111](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L111) | Cannot verify valibot#safeParse ~run |
| 6 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:134](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L134) | Cannot verify valibot#safeParse ~run |
| 7 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:158](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L158) | Cannot verify valibot#safeParse ~run |
| 8 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:178](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L178) | Cannot verify valibot#safeParse ~run |
| 9 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:193](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L193) | Cannot verify valibot#safeParse ~run |
| 10 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:210](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L210) | Cannot verify valibot#safeParse ~run |
| 11 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:228](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L228) | Cannot verify valibot#safeParse ~run |
| 12 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:248](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L248) | Cannot verify valibot#safeParse ~run |
| 13 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:269](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L269) | Cannot verify valibot#safeParse ~run |
| 14 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:287](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L287) | Cannot verify valibot#safeParse ~run |
| 15 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:332](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L332) | Cannot verify valibot#safeParse ~run |
| 16 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:358](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L358) | Cannot verify valibot#safeParse ~run |
| 17 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:374](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L374) | Cannot verify valibot#safeParse ~run |
| 18 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:402](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L402) | Cannot verify valibot#safeParse ~run |
| 19 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:424](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L424) | Cannot verify valibot#safeParse ~run |
| 20 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:447](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L447) | Cannot verify valibot#safeParse ~run |
| 21 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:463](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L463) | Cannot verify valibot#safeParse ~run |
| 22 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:482](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L482) | Cannot verify valibot#safeParse ~run |
| 23 | `VALIBOT-006` | [\_\_tests\_\_/complex-types.test.ts:546](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L546) | Cannot verify valibot#safeParse ~run |
| 24 | `VALIBOT-006` | [\_\_tests\_\_/edge-cases.test.ts:186](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L186) | Cannot verify valibot#safeParse ~run |
| 25 | `VALIBOT-006` | [\_\_tests\_\_/edge-cases.test.ts:210](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L210) | Cannot verify valibot#safeParse ~run |
| 26 | `VALIBOT-006` | [\_\_tests\_\_/edge-cases.test.ts:237](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L237) | Cannot verify valibot#safeParse ~run |
| 27 | `VALIBOT-006` | [\_\_tests\_\_/edge-cases.test.ts:286](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L286) | Cannot verify valibot#safeParse ~run |
| 28 | `VALIBOT-006` | [\_\_tests\_\_/edge-cases.test.ts:314](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L314) | Cannot verify valibot#safeParse ~run |
| 29 | `VALIBOT-006` | [\_\_tests\_\_/edge-cases.test.ts:349](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L349) | Cannot verify valibot#safeParse ~run |
| 30 | `VALIBOT-006` | [\_\_tests\_\_/edge-cases.test.ts:369](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L369) | Cannot verify valibot#safeParse ~run |
| 31 | `VALIBOT-006` | [\_\_tests\_\_/edge-cases.test.ts:414](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L414) | Cannot verify valibot#safeParse ~run |
| 32 | `VALIBOT-006` | [\_\_tests\_\_/edge-cases.test.ts:463](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L463) | Cannot verify valibot#safeParse ~run |
| 33 | `VALIBOT-006` | [\_\_tests\_\_/edge-cases.test.ts:480](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L480) | Cannot verify valibot#safeParse ~run |
| 34 | `VALIBOT-006` | [\_\_tests\_\_/index.test.ts:90](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/index.test.ts#L90) | Cannot verify valibot#safeParse ~run |
| 35 | `VALIBOT-006` | [\_\_tests\_\_/index.test.ts:104](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/index.test.ts#L104) | Cannot verify valibot#safeParse ~run |
| 36 | `VALIBOT-006` | [\_\_tests\_\_/index.test.ts:117](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/index.test.ts#L117) | Cannot verify valibot#safeParse ~run |
| 37 | `VALIBOT-006` | [\_\_tests\_\_/index.test.ts:238](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/index.test.ts#L238) | Cannot verify valibot#safeParse ~run |
| 38 | `VALIBOT-006` | [\_\_tests\_\_/index.test.ts:243](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/index.test.ts#L243) | Cannot verify valibot#safeParse ~run |
| 39 | `VALIBOT-006` | [\_\_tests\_\_/number.test.ts:15](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L15) | Cannot verify valibot#safeParse ~run |
| 40 | `VALIBOT-006` | [\_\_tests\_\_/number.test.ts:47](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L47) | Cannot verify valibot#safeParse ~run |
| 41 | `VALIBOT-006` | [\_\_tests\_\_/number.test.ts:60](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L60) | Cannot verify valibot#safeParse ~run |
| 42 | `VALIBOT-006` | [\_\_tests\_\_/number.test.ts:83](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L83) | Cannot verify valibot#safeParse ~run |
| 43 | `VALIBOT-006` | [\_\_tests\_\_/number.test.ts:107](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L107) | Cannot verify valibot#safeParse ~run |
| 44 | `VALIBOT-006` | [\_\_tests\_\_/number.test.ts:121](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L121) | Cannot verify valibot#safeParse ~run |
| 45 | `VALIBOT-006` | [\_\_tests\_\_/number.test.ts:136](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L136) | Cannot verify valibot#safeParse ~run |
| 46 | `VALIBOT-006` | [\_\_tests\_\_/number.test.ts:156](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L156) | Cannot verify valibot#safeParse ~run |
| 47 | `VALIBOT-006` | [\_\_tests\_\_/number.test.ts:173](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L173) | Cannot verify valibot#safeParse ~run |
| 48 | `VALIBOT-006` | [\_\_tests\_\_/number.test.ts:188](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L188) | Cannot verify valibot#safeParse ~run |
| 49 | `VALIBOT-006` | [\_\_tests\_\_/number.test.ts:240](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L240) | Cannot verify valibot#safeParse ~run |
| 50 | `VALIBOT-006` | [\_\_tests\_\_/number.test.ts:255](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L255) | Cannot verify valibot#safeParse ~run |
| 51 | `VALIBOT-006` | [\_\_tests\_\_/number.test.ts:270](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L270) | Cannot verify valibot#safeParse ~run |
| 52 | `VALIBOT-006` | [\_\_tests\_\_/number.test.ts:285](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L285) | Cannot verify valibot#safeParse ~run |
| 53 | `VALIBOT-006` | [\_\_tests\_\_/number.test.ts:299](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L299) | Cannot verify valibot#safeParse ~run |
| 54 | `VALIBOT-006` | [\_\_tests\_\_/number.test.ts:333](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L333) | Cannot verify valibot#safeParse ~run |
| 55 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:15](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L15) | Cannot verify valibot#safeParse ~run |
| 56 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:29](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L29) | Cannot verify valibot#safeParse ~run |
| 57 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:43](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L43) | Cannot verify valibot#safeParse ~run |
| 58 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:58](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L58) | Cannot verify valibot#safeParse ~run |
| 59 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:72](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L72) | Cannot verify valibot#safeParse ~run |
| 60 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:87](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L87) | Cannot verify valibot#safeParse ~run |
| 61 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:119](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L119) | Cannot verify valibot#safeParse ~run |
| 62 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:154](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L154) | Cannot verify valibot#safeParse ~run |
| 63 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:185](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L185) | Cannot verify valibot#safeParse ~run |
| 64 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:199](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L199) | Cannot verify valibot#safeParse ~run |
| 65 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:213](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L213) | Cannot verify valibot#safeParse ~run |
| 66 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:227](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L227) | Cannot verify valibot#safeParse ~run |
| 67 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:242](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L242) | Cannot verify valibot#safeParse ~run |
| 68 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:264](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L264) | Cannot verify valibot#safeParse ~run |
| 69 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:280](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L280) | Cannot verify valibot#safeParse ~run |
| 70 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:306](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L306) | Cannot verify valibot#safeParse ~run |
| 71 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:339](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L339) | Cannot verify valibot#safeParse ~run |
| 72 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:362](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L362) | Cannot verify valibot#safeParse ~run |
| 73 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:382](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L382) | Cannot verify valibot#safeParse ~run |
| 74 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:412](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L412) | Cannot verify valibot#safeParse ~run |
| 75 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:457](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L457) | Cannot verify valibot#safeParse ~run |
| 76 | `VALIBOT-006` | [\_\_tests\_\_/specific-types.test.ts:484](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L484) | Cannot verify valibot#safeParse ~run |
| 77 | `VALIBOT-006` | [\_\_tests\_\_/string.test.ts:15](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L15) | Cannot verify valibot#safeParse ~run |
| 78 | `VALIBOT-006` | [\_\_tests\_\_/string.test.ts:43](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L43) | Cannot verify valibot#safeParse ~run |
| 79 | `VALIBOT-006` | [\_\_tests\_\_/string.test.ts:56](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L56) | Cannot verify valibot#safeParse ~run |
| 80 | `VALIBOT-006` | [\_\_tests\_\_/string.test.ts:69](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L69) | Cannot verify valibot#safeParse ~run |
| 81 | `VALIBOT-006` | [\_\_tests\_\_/string.test.ts:83](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L83) | Cannot verify valibot#safeParse ~run |
| 82 | `VALIBOT-006` | [\_\_tests\_\_/string.test.ts:98](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L98) | Cannot verify valibot#safeParse ~run |
| 83 | `VALIBOT-006` | [\_\_tests\_\_/string.test.ts:111](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L111) | Cannot verify valibot#safeParse ~run |
| 84 | `VALIBOT-006` | [\_\_tests\_\_/string.test.ts:124](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L124) | Cannot verify valibot#safeParse ~run |
| 85 | `VALIBOT-006` | [\_\_tests\_\_/string.test.ts:162](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L162) | Cannot verify valibot#safeParse ~run |
| 86 | `VALIBOT-006` | [\_\_tests\_\_/string.test.ts:182](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L182) | Cannot verify valibot#safeParse ~run |
| 87 | `VALIBOT-006` | [\_\_tests\_\_/string.test.ts:197](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L197) | Cannot verify valibot#safeParse ~run |
| 88 | `VALIBOT-006` | [\_\_tests\_\_/string.test.ts:211](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L211) | Cannot verify valibot#safeParse ~run |
| 89 | `VALIBOT-006` | [\_\_tests\_\_/string.test.ts:228](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L228) | Cannot verify valibot#safeParse ~run |
| 90 | `VALIBOT-006` | [\_\_tests\_\_/string.test.ts:288](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L288) | Cannot verify valibot#safeParse ~run |
| 91 | `VALIBOT-006` | [\_\_tests\_\_/string.test.ts:302](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L302) | Cannot verify valibot#safeParse ~run |
| 92 | `VALIBOT-006` | [\_\_tests\_\_/string.test.ts:315](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L315) | Cannot verify valibot#safeParse ~run |
| 93 | `VALIBOT-006` | [src/helpers.ts:67](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/src/helpers.ts#L67) | Cannot verify valibot#safeParse ~run |
| 94 | `VALIBOT-006` | [src/index.ts:49](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/src/index.ts#L49) | Cannot verify valibot#safeParse ~run |
| 95 | `VALIBOT-007` | [\_\_tests\_\_/complex-types.test.ts:36](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L36) | Cannot verify valibot#pipe ~run |
| 96 | `VALIBOT-007` | [\_\_tests\_\_/complex-types.test.ts:78](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L78) | Cannot verify valibot#pipe ~run |
| 97 | `VALIBOT-007` | [\_\_tests\_\_/complex-types.test.ts:79](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L79) | Cannot verify valibot#pipe ~run |
| 98 | `VALIBOT-007` | [\_\_tests\_\_/complex-types.test.ts:80](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L80) | Cannot verify valibot#pipe ~run |
| 99 | `VALIBOT-007` | [\_\_tests\_\_/complex-types.test.ts:119](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L119) | Cannot verify valibot#pipe ~run |
| 100 | `VALIBOT-007` | [\_\_tests\_\_/complex-types.test.ts:186](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L186) | Cannot verify valibot#pipe ~run |
| 101 | `VALIBOT-007` | [\_\_tests\_\_/complex-types.test.ts:493](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L493) | Cannot verify valibot#pipe ~run |
| 102 | `VALIBOT-007` | [\_\_tests\_\_/complex-types.test.ts:496](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L496) | Cannot verify valibot#pipe ~run |
| 103 | `VALIBOT-007` | [\_\_tests\_\_/complex-types.test.ts:501](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L501) | Cannot verify valibot#pipe ~run |
| 104 | `VALIBOT-007` | [\_\_tests\_\_/edge-cases.test.ts:115](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L115) | Cannot verify valibot#pipe ~run |
| 105 | `VALIBOT-007` | [\_\_tests\_\_/edge-cases.test.ts:141](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L141) | Cannot verify valibot#pipe ~run |
| 106 | `VALIBOT-007` | [\_\_tests\_\_/edge-cases.test.ts:155](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L155) | Cannot verify valibot#pipe ~run |
| 107 | `VALIBOT-007` | [\_\_tests\_\_/edge-cases.test.ts:179](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L179) | Cannot verify valibot#pipe ~run |
| 108 | `VALIBOT-007` | [\_\_tests\_\_/edge-cases.test.ts:203](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L203) | Cannot verify valibot#pipe ~run |
| 109 | `VALIBOT-007` | [\_\_tests\_\_/edge-cases.test.ts:226](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L226) | Cannot verify valibot#pipe ~run |
| 110 | `VALIBOT-007` | [\_\_tests\_\_/edge-cases.test.ts:270](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L270) | Cannot verify valibot#pipe ~run |
| 111 | `VALIBOT-007` | [\_\_tests\_\_/edge-cases.test.ts:355](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L355) | Cannot verify valibot#pipe ~run |
| 112 | `VALIBOT-007` | [\_\_tests\_\_/edge-cases.test.ts:474](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L474) | Cannot verify valibot#pipe ~run |
| 113 | `VALIBOT-007` | [\_\_tests\_\_/index.test.ts:175](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/index.test.ts#L175) | Cannot verify valibot#pipe ~run |
| 114 | `VALIBOT-007` | [\_\_tests\_\_/number.test.ts:42](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L42) | Cannot verify valibot#pipe ~run |
| 115 | `VALIBOT-007` | [\_\_tests\_\_/number.test.ts:55](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L55) | Cannot verify valibot#pipe ~run |
| 116 | `VALIBOT-007` | [\_\_tests\_\_/number.test.ts:68](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L68) | Cannot verify valibot#pipe ~run |
| 117 | `VALIBOT-007` | [\_\_tests\_\_/number.test.ts:78](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L78) | Cannot verify valibot#pipe ~run |
| 118 | `VALIBOT-007` | [\_\_tests\_\_/number.test.ts:91](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L91) | Cannot verify valibot#pipe ~run |
| 119 | `VALIBOT-007` | [\_\_tests\_\_/number.test.ts:101](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L101) | Cannot verify valibot#pipe ~run |
| 120 | `VALIBOT-007` | [\_\_tests\_\_/number.test.ts:115](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L115) | Cannot verify valibot#pipe ~run |
| 121 | `VALIBOT-007` | [\_\_tests\_\_/number.test.ts:131](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L131) | Cannot verify valibot#pipe ~run |
| 122 | `VALIBOT-007` | [\_\_tests\_\_/number.test.ts:144](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L144) | Cannot verify valibot#pipe ~run |
| 123 | `VALIBOT-007` | [\_\_tests\_\_/number.test.ts:166](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L166) | Cannot verify valibot#pipe ~run |
| 124 | `VALIBOT-007` | [\_\_tests\_\_/number.test.ts:183](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L183) | Cannot verify valibot#pipe ~run |
| 125 | `VALIBOT-007` | [\_\_tests\_\_/number.test.ts:226](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L226) | Cannot verify valibot#pipe ~run |
| 126 | `VALIBOT-007` | [\_\_tests\_\_/number.test.ts:250](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L250) | Cannot verify valibot#pipe ~run |
| 127 | `VALIBOT-007` | [\_\_tests\_\_/number.test.ts:265](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L265) | Cannot verify valibot#pipe ~run |
| 128 | `VALIBOT-007` | [\_\_tests\_\_/number.test.ts:280](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L280) | Cannot verify valibot#pipe ~run |
| 129 | `VALIBOT-007` | [\_\_tests\_\_/number.test.ts:294](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L294) | Cannot verify valibot#pipe ~run |
| 130 | `VALIBOT-007` | [\_\_tests\_\_/number.test.ts:308](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L308) | Cannot verify valibot#pipe ~run |
| 131 | `VALIBOT-007` | [\_\_tests\_\_/number.test.ts:325](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L325) | Cannot verify valibot#pipe ~run |
| 132 | `VALIBOT-007` | [\_\_tests\_\_/number.test.ts:366](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L366) | Cannot verify valibot#pipe ~run |
| 133 | `VALIBOT-007` | [\_\_tests\_\_/specific-types.test.ts:23](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L23) | Cannot verify valibot#pipe ~run |
| 134 | `VALIBOT-007` | [\_\_tests\_\_/specific-types.test.ts:37](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L37) | Cannot verify valibot#pipe ~run |
| 135 | `VALIBOT-007` | [\_\_tests\_\_/specific-types.test.ts:51](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L51) | Cannot verify valibot#pipe ~run |
| 136 | `VALIBOT-007` | [\_\_tests\_\_/specific-types.test.ts:66](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L66) | Cannot verify valibot#pipe ~run |
| 137 | `VALIBOT-007` | [\_\_tests\_\_/specific-types.test.ts:81](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L81) | Cannot verify valibot#pipe ~run |
| 138 | `VALIBOT-007` | [\_\_tests\_\_/specific-types.test.ts:404](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L404) | Cannot verify valibot#pipe ~run |
| 139 | `VALIBOT-007` | [\_\_tests\_\_/string.test.ts:38](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L38) | Cannot verify valibot#pipe ~run |
| 140 | `VALIBOT-007` | [\_\_tests\_\_/string.test.ts:51](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L51) | Cannot verify valibot#pipe ~run |
| 141 | `VALIBOT-007` | [\_\_tests\_\_/string.test.ts:64](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L64) | Cannot verify valibot#pipe ~run |
| 142 | `VALIBOT-007` | [\_\_tests\_\_/string.test.ts:77](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L77) | Cannot verify valibot#pipe ~run |
| 143 | `VALIBOT-007` | [\_\_tests\_\_/string.test.ts:93](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L93) | Cannot verify valibot#pipe ~run |
| 144 | `VALIBOT-007` | [\_\_tests\_\_/string.test.ts:106](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L106) | Cannot verify valibot#pipe ~run |
| 145 | `VALIBOT-007` | [\_\_tests\_\_/string.test.ts:119](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L119) | Cannot verify valibot#pipe ~run |
| 146 | `VALIBOT-007` | [\_\_tests\_\_/string.test.ts:154](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L154) | Cannot verify valibot#pipe ~run |
| 147 | `VALIBOT-007` | [\_\_tests\_\_/string.test.ts:170](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L170) | Cannot verify valibot#pipe ~run |
| 148 | `VALIBOT-007` | [\_\_tests\_\_/string.test.ts:190](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L190) | Cannot verify valibot#pipe ~run |
| 149 | `VALIBOT-007` | [\_\_tests\_\_/string.test.ts:205](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L205) | Cannot verify valibot#pipe ~run |
| 150 | `VALIBOT-007` | [\_\_tests\_\_/string.test.ts:223](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L223) | Cannot verify valibot#pipe ~run |
| 151 | `VALIBOT-007` | [\_\_tests\_\_/string.test.ts:283](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L283) | Cannot verify valibot#pipe ~run |
| 152 | `VALIBOT-007` | [\_\_tests\_\_/string.test.ts:296](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L296) | Cannot verify valibot#pipe ~run |
| 153 | `VALIBOT-007` | [\_\_tests\_\_/string.test.ts:310](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L310) | Cannot verify valibot#pipe ~run |
| 154 | `VALIBOT-008` | [\_\_tests\_\_/complex-types.test.ts:36](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L36) | Unresolved argument of valibot#pipe |
| 155 | `VALIBOT-008` | [\_\_tests\_\_/complex-types.test.ts:78](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L78) | Unresolved argument of valibot#pipe |
| 156 | `VALIBOT-008` | [\_\_tests\_\_/complex-types.test.ts:79](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L79) | Unresolved argument of valibot#pipe |
| 157 | `VALIBOT-008` | [\_\_tests\_\_/complex-types.test.ts:80](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L80) | Unresolved argument of valibot#pipe |
| 158 | `VALIBOT-008` | [\_\_tests\_\_/complex-types.test.ts:119](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L119) | Unresolved argument of valibot#pipe |
| 159 | `VALIBOT-008` | [\_\_tests\_\_/complex-types.test.ts:186](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L186) | Unresolved argument of valibot#pipe |
| 160 | `VALIBOT-008` | [\_\_tests\_\_/complex-types.test.ts:493](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L493) | Unresolved argument of valibot#pipe |
| 161 | `VALIBOT-008` | [\_\_tests\_\_/complex-types.test.ts:496](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L496) | Unresolved argument of valibot#pipe |
| 162 | `VALIBOT-008` | [\_\_tests\_\_/complex-types.test.ts:501](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L501) | Unresolved argument of valibot#pipe |
| 163 | `VALIBOT-008` | [\_\_tests\_\_/edge-cases.test.ts:115](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L115) | Unresolved argument of valibot#pipe |
| 164 | `VALIBOT-008` | [\_\_tests\_\_/edge-cases.test.ts:141](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L141) | Unresolved argument of valibot#pipe |
| 165 | `VALIBOT-008` | [\_\_tests\_\_/edge-cases.test.ts:155](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L155) | Unresolved argument of valibot#pipe |
| 166 | `VALIBOT-008` | [\_\_tests\_\_/edge-cases.test.ts:179](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L179) | Unresolved argument of valibot#pipe |
| 167 | `VALIBOT-008` | [\_\_tests\_\_/edge-cases.test.ts:203](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L203) | Unresolved argument of valibot#pipe |
| 168 | `VALIBOT-008` | [\_\_tests\_\_/edge-cases.test.ts:226](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L226) | Unresolved argument of valibot#pipe |
| 169 | `VALIBOT-008` | [\_\_tests\_\_/edge-cases.test.ts:270](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L270) | Unresolved argument of valibot#pipe |
| 170 | `VALIBOT-008` | [\_\_tests\_\_/edge-cases.test.ts:355](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L355) | Unresolved argument of valibot#pipe |
| 171 | `VALIBOT-008` | [\_\_tests\_\_/index.test.ts:175](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/index.test.ts#L175) | Unresolved argument of valibot#pipe |
| 172 | `VALIBOT-008` | [\_\_tests\_\_/number.test.ts:42](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L42) | Unresolved argument of valibot#pipe |
| 173 | `VALIBOT-008` | [\_\_tests\_\_/number.test.ts:55](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L55) | Unresolved argument of valibot#pipe |
| 174 | `VALIBOT-008` | [\_\_tests\_\_/number.test.ts:68](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L68) | Unresolved argument of valibot#pipe |
| 175 | `VALIBOT-008` | [\_\_tests\_\_/number.test.ts:78](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L78) | Unresolved argument of valibot#pipe |
| 176 | `VALIBOT-008` | [\_\_tests\_\_/number.test.ts:91](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L91) | Unresolved argument of valibot#pipe |
| 177 | `VALIBOT-008` | [\_\_tests\_\_/number.test.ts:101](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L101) | Unresolved argument of valibot#pipe |
| 178 | `VALIBOT-008` | [\_\_tests\_\_/number.test.ts:115](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L115) | Unresolved argument of valibot#pipe |
| 179 | `VALIBOT-008` | [\_\_tests\_\_/number.test.ts:131](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L131) | Unresolved argument of valibot#pipe |
| 180 | `VALIBOT-008` | [\_\_tests\_\_/number.test.ts:144](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L144) | Unresolved argument of valibot#pipe |
| 181 | `VALIBOT-008` | [\_\_tests\_\_/number.test.ts:166](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L166) | Unresolved argument of valibot#pipe |
| 182 | `VALIBOT-008` | [\_\_tests\_\_/number.test.ts:183](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L183) | Unresolved argument of valibot#pipe |
| 183 | `VALIBOT-008` | [\_\_tests\_\_/number.test.ts:226](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L226) | Unresolved argument of valibot#pipe |
| 184 | `VALIBOT-008` | [\_\_tests\_\_/number.test.ts:250](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L250) | Unresolved argument of valibot#pipe |
| 185 | `VALIBOT-008` | [\_\_tests\_\_/number.test.ts:265](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L265) | Unresolved argument of valibot#pipe |
| 186 | `VALIBOT-008` | [\_\_tests\_\_/number.test.ts:280](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L280) | Unresolved argument of valibot#pipe |
| 187 | `VALIBOT-008` | [\_\_tests\_\_/number.test.ts:294](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L294) | Unresolved argument of valibot#pipe |
| 188 | `VALIBOT-008` | [\_\_tests\_\_/number.test.ts:308](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L308) | Unresolved argument of valibot#pipe |
| 189 | `VALIBOT-008` | [\_\_tests\_\_/number.test.ts:325](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L325) | Unresolved argument of valibot#pipe |
| 190 | `VALIBOT-008` | [\_\_tests\_\_/number.test.ts:366](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/number.test.ts#L366) | Unresolved argument of valibot#pipe |
| 191 | `VALIBOT-008` | [\_\_tests\_\_/specific-types.test.ts:23](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L23) | Unresolved argument of valibot#pipe |
| 192 | `VALIBOT-008` | [\_\_tests\_\_/specific-types.test.ts:37](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L37) | Unresolved argument of valibot#pipe |
| 193 | `VALIBOT-008` | [\_\_tests\_\_/specific-types.test.ts:51](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L51) | Unresolved argument of valibot#pipe |
| 194 | `VALIBOT-008` | [\_\_tests\_\_/specific-types.test.ts:66](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L66) | Unresolved argument of valibot#pipe |
| 195 | `VALIBOT-008` | [\_\_tests\_\_/specific-types.test.ts:81](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L81) | Unresolved argument of valibot#pipe |
| 196 | `VALIBOT-008` | [\_\_tests\_\_/specific-types.test.ts:404](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L404) | Unresolved argument of valibot#pipe |
| 197 | `VALIBOT-008` | [\_\_tests\_\_/string.test.ts:38](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L38) | Unresolved argument of valibot#pipe |
| 198 | `VALIBOT-008` | [\_\_tests\_\_/string.test.ts:51](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L51) | Unresolved argument of valibot#pipe |
| 199 | `VALIBOT-008` | [\_\_tests\_\_/string.test.ts:64](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L64) | Unresolved argument of valibot#pipe |
| 200 | `VALIBOT-008` | [\_\_tests\_\_/string.test.ts:77](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L77) | Unresolved argument of valibot#pipe |
| 201 | `VALIBOT-008` | [\_\_tests\_\_/string.test.ts:93](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L93) | Unresolved argument of valibot#pipe |
| 202 | `VALIBOT-008` | [\_\_tests\_\_/string.test.ts:106](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L106) | Unresolved argument of valibot#pipe |
| 203 | `VALIBOT-008` | [\_\_tests\_\_/string.test.ts:119](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L119) | Unresolved argument of valibot#pipe |
| 204 | `VALIBOT-008` | [\_\_tests\_\_/string.test.ts:154](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L154) | Unresolved argument of valibot#pipe |
| 205 | `VALIBOT-008` | [\_\_tests\_\_/string.test.ts:170](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L170) | Unresolved argument of valibot#pipe |
| 206 | `VALIBOT-008` | [\_\_tests\_\_/string.test.ts:190](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L190) | Unresolved argument of valibot#pipe |
| 207 | `VALIBOT-008` | [\_\_tests\_\_/string.test.ts:205](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L205) | Unresolved argument of valibot#pipe |
| 208 | `VALIBOT-008` | [\_\_tests\_\_/string.test.ts:223](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L223) | Unresolved argument of valibot#pipe |
| 209 | `VALIBOT-008` | [\_\_tests\_\_/string.test.ts:283](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L283) | Unresolved argument of valibot#pipe |
| 210 | `VALIBOT-008` | [\_\_tests\_\_/string.test.ts:296](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L296) | Unresolved argument of valibot#pipe |
| 211 | `VALIBOT-008` | [\_\_tests\_\_/string.test.ts:310](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/string.test.ts#L310) | Unresolved argument of valibot#pipe |
| 212 | `VALIBOT-010` | [\_\_tests\_\_/edge-cases.test.ts:203](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L203) | Unresolved argument of valibot#minLength |
| 213 | `VALIBOT-010` | [\_\_tests\_\_/edge-cases.test.ts:203](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L203) | Unresolved argument of valibot#maxLength |
| 214 | `VALIBOT-010` | [\_\_tests\_\_/edge-cases.test.ts:228](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L228) | Unresolved argument of valibot#minLength |
| 215 | `VALIBOT-010` | [\_\_tests\_\_/edge-cases.test.ts:229](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L229) | Unresolved argument of valibot#maxLength |
| 216 | `VALIBOT-011` | [\_\_tests\_\_/edge-cases.test.ts:300](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L300) | Unresolved argument of valibot#union |
| 217 | `VALIBOT-015` | [\_\_tests\_\_/complex-types.test.ts:41](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L41) | Cannot verify valibot#array ~run |
| 218 | `VALIBOT-015` | [\_\_tests\_\_/complex-types.test.ts:102](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L102) | Cannot verify valibot#array ~run |
| 219 | `VALIBOT-015` | [\_\_tests\_\_/complex-types.test.ts:120](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L120) | Cannot verify valibot#array ~run |
| 220 | `VALIBOT-015` | [\_\_tests\_\_/complex-types.test.ts:142](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L142) | Cannot verify valibot#array ~run |
| 221 | `VALIBOT-015` | [\_\_tests\_\_/complex-types.test.ts:166](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L166) | Cannot verify valibot#array ~run |
| 222 | `VALIBOT-015` | [\_\_tests\_\_/complex-types.test.ts:166](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L166) | Cannot verify valibot#array ~run |
| 223 | `VALIBOT-015` | [\_\_tests\_\_/complex-types.test.ts:186](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L186) | Cannot verify valibot#array ~run |
| 224 | `VALIBOT-015` | [\_\_tests\_\_/complex-types.test.ts:258](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L258) | Cannot verify valibot#array ~run |
| 225 | `VALIBOT-015` | [\_\_tests\_\_/complex-types.test.ts:312](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L312) | Cannot verify valibot#array ~run |
| 226 | `VALIBOT-015` | [\_\_tests\_\_/complex-types.test.ts:342](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L342) | Cannot verify valibot#array ~run |
| 227 | `VALIBOT-015` | [\_\_tests\_\_/complex-types.test.ts:435](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L435) | Cannot verify valibot#optional ~run |
| 228 | `VALIBOT-015` | [\_\_tests\_\_/complex-types.test.ts:453](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L453) | Cannot verify valibot#nullable ~run |
| 229 | `VALIBOT-015` | [\_\_tests\_\_/complex-types.test.ts:469](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L469) | Cannot verify valibot#nullish ~run |
| 230 | `VALIBOT-015` | [\_\_tests\_\_/complex-types.test.ts:491](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L491) | Cannot verify valibot#array ~run |
| 231 | `VALIBOT-015` | [\_\_tests\_\_/complex-types.test.ts:494](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L494) | Cannot verify valibot#optional ~run |
| 232 | `VALIBOT-015` | [\_\_tests\_\_/complex-types.test.ts:497](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L497) | Cannot verify valibot#array ~run |
| 233 | `VALIBOT-015` | [\_\_tests\_\_/complex-types.test.ts:513](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/complex-types.test.ts#L513) | Cannot verify valibot#nullable ~run |
| 234 | `VALIBOT-015` | [\_\_tests\_\_/edge-cases.test.ts:227](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L227) | Cannot verify valibot#array ~run |
| 235 | `VALIBOT-015` | [\_\_tests\_\_/edge-cases.test.ts:323](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L323) | Cannot verify valibot#optional ~run |
| 236 | `VALIBOT-015` | [\_\_tests\_\_/edge-cases.test.ts:356](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L356) | Cannot verify valibot#array ~run |
| 237 | `VALIBOT-015` | [\_\_tests\_\_/edge-cases.test.ts:423](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L423) | Cannot verify valibot#optional ~run |
| 238 | `VALIBOT-015` | [\_\_tests\_\_/edge-cases.test.ts:424](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L424) | Cannot verify valibot#nullable ~run |
| 239 | `VALIBOT-015` | [\_\_tests\_\_/edge-cases.test.ts:425](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L425) | Cannot verify valibot#nullish ~run |
| 240 | `VALIBOT-015` | [\_\_tests\_\_/edge-cases.test.ts:426](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L426) | Cannot verify valibot#optional ~run |
| 241 | `VALIBOT-015` | [\_\_tests\_\_/edge-cases.test.ts:426](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L426) | Cannot verify valibot#nullable ~run |
| 242 | `VALIBOT-015` | [\_\_tests\_\_/edge-cases.test.ts:427](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L427) | Cannot verify valibot#optional ~run |
| 243 | `VALIBOT-015` | [\_\_tests\_\_/edge-cases.test.ts:427](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/edge-cases.test.ts#L427) | Cannot verify valibot#nullable ~run |
| 244 | `VALIBOT-015` | [\_\_tests\_\_/specific-types.test.ts:328](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L328) | Cannot verify valibot#map ~run |
| 245 | `VALIBOT-015` | [\_\_tests\_\_/specific-types.test.ts:347](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L347) | Cannot verify valibot#array ~run |
| 246 | `VALIBOT-015` | [\_\_tests\_\_/specific-types.test.ts:347](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L347) | Cannot verify valibot#map ~run |
| 247 | `VALIBOT-015` | [\_\_tests\_\_/specific-types.test.ts:372](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L372) | Cannot verify valibot#set ~run |
| 248 | `VALIBOT-015` | [\_\_tests\_\_/specific-types.test.ts:390](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L390) | Cannot verify valibot#set ~run |
| 249 | `VALIBOT-015` | [\_\_tests\_\_/specific-types.test.ts:404](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L404) | Cannot verify valibot#set ~run |
| 250 | `VALIBOT-015` | [\_\_tests\_\_/specific-types.test.ts:466](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L466) | Cannot verify valibot#array ~run |
| 251 | `VALIBOT-015` | [\_\_tests\_\_/specific-types.test.ts:467](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L467) | Cannot verify valibot#set ~run |
| 252 | `VALIBOT-015` | [\_\_tests\_\_/specific-types.test.ts:468](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L468) | Cannot verify valibot#map ~run |
| 253 | `VALIBOT-016` | [\_\_tests\_\_/specific-types.test.ts:422](https://github.com/Eronmmer/valibot-fast-check/blob/8cdc293960a049641c34a0af76595e4108632483/__tests__/specific-types.test.ts#L422) | Unresolved argument of valibot#object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.1.0 | 1 | 68 | 253 | 0 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **68** | **253** | **0** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 94 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 59 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 1 | 58 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 21 | 4 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 15 | 1 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 1 | 0 | 36 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 31 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 3.2.4 (rules cover 5.x).
- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `eslint`, `fast-check`, `globals`, `husky`, `jiti`, `lint-staged`, `prettier`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Eronmmer/valibot-fast-check.git
cd valibot-fast-check
git checkout 8cdc293960a049641c34a0af76595e4108632483
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
