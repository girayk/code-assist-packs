# Moro-JS/moro

The scan reported no problems. 82 of the 557 checks stayed open.

| | |
|---|---|
| Project | [Moro-JS/moro](https://github.com/Moro-JS/moro), "High-performance Node.js framework with intelligent routing, automatic middleware ordering, enterprise authentication (Better Auth), type-safe validation, and functional architecture" |
| Commit | [`d0fa578`](https://github.com/Moro-JS/moro/tree/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 499 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 557 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 474 | The code follows the rule |
| Open | 82 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **557** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Moro-JS__moro.csv](Moro-JS__moro.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 82 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **82** | |

<details>
<summary>All 82 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SUPERTEST-007` | [tests/e2e/full-application.test.ts:128](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/e2e/full-application.test.ts#L128) | Unresolved argument of supertest#default |
| 2 | `SUPERTEST-007` | [tests/e2e/full-application.test.ts:137](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/e2e/full-application.test.ts#L137) | Unresolved argument of supertest#default |
| 3 | `SUPERTEST-007` | [tests/e2e/full-application.test.ts:150](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/e2e/full-application.test.ts#L150) | Unresolved argument of supertest#default |
| 4 | `SUPERTEST-007` | [tests/e2e/full-application.test.ts:161](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/e2e/full-application.test.ts#L161) | Unresolved argument of supertest#default |
| 5 | `SUPERTEST-007` | [tests/e2e/full-application.test.ts:170](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/e2e/full-application.test.ts#L170) | Unresolved argument of supertest#default |
| 6 | `SUPERTEST-007` | [tests/e2e/full-application.test.ts:224](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/e2e/full-application.test.ts#L224) | Unresolved argument of supertest#default |
| 7 | `SUPERTEST-007` | [tests/e2e/full-application.test.ts:240](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/e2e/full-application.test.ts#L240) | Unresolved argument of supertest#default |
| 8 | `SUPERTEST-007` | [tests/e2e/full-application.test.ts:318](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/e2e/full-application.test.ts#L318) | Unresolved argument of supertest#default |
| 9 | `SUPERTEST-007` | [tests/e2e/full-application.test.ts:342](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/e2e/full-application.test.ts#L342) | Unresolved argument of supertest#default |
| 10 | `SUPERTEST-007` | [tests/e2e/full-application.test.ts:357](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/e2e/full-application.test.ts#L357) | Unresolved argument of supertest#default |
| 11 | `SUPERTEST-007` | [tests/integration/auth.test.ts:114](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/auth.test.ts#L114) | Unresolved argument of supertest#default |
| 12 | `SUPERTEST-007` | [tests/integration/auth.test.ts:153](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/auth.test.ts#L153) | Unresolved argument of supertest#default |
| 13 | `SUPERTEST-007` | [tests/integration/auth.test.ts:184](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/auth.test.ts#L184) | Unresolved argument of supertest#default |
| 14 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:54](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L54) | Unresolved argument of supertest#default |
| 15 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:80](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L80) | Unresolved argument of supertest#default |
| 16 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:96](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L96) | Unresolved argument of supertest#default |
| 17 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:107](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L107) | Unresolved argument of supertest#default |
| 18 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:120](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L120) | Unresolved argument of supertest#default |
| 19 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:136](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L136) | Unresolved argument of supertest#default |
| 20 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:145](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L145) | Unresolved argument of supertest#default |
| 21 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:155](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L155) | Unresolved argument of supertest#default |
| 22 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:156](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L156) | Unresolved argument of supertest#default |
| 23 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:166](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L166) | Unresolved argument of supertest#default |
| 24 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:167](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L167) | Unresolved argument of supertest#default |
| 25 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:168](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L168) | Unresolved argument of supertest#default |
| 26 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:169](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L169) | Unresolved argument of supertest#default |
| 27 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:189](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L189) | Unresolved argument of supertest#default |
| 28 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:216](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L216) | Unresolved argument of supertest#default |
| 29 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:219](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L219) | Unresolved argument of supertest#default |
| 30 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:222](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L222) | Unresolved argument of supertest#default |
| 31 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:238](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L238) | Unresolved argument of supertest#default |
| 32 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:253](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L253) | Unresolved argument of supertest#default |
| 33 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:284](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L284) | Unresolved argument of supertest#default |
| 34 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:298](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L298) | Unresolved argument of supertest#default |
| 35 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:302](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L302) | Unresolved argument of supertest#default |
| 36 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:314](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L314) | Unresolved argument of supertest#default |
| 37 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:318](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L318) | Unresolved argument of supertest#default |
| 38 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:331](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L331) | Unresolved argument of supertest#default |
| 39 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:341](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L341) | Unresolved argument of supertest#default |
| 40 | `SUPERTEST-007` | [tests/integration/compat/express-signatures.test.ts:353](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compat/express-signatures.test.ts#L353) | Unresolved argument of supertest#default |
| 41 | `SUPERTEST-007` | [tests/integration/compression.test.ts:49](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compression.test.ts#L49) | Unresolved argument of supertest#default |
| 42 | `SUPERTEST-007` | [tests/integration/compression.test.ts:66](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compression.test.ts#L66) | Unresolved argument of supertest#default |
| 43 | `SUPERTEST-007` | [tests/integration/compression.test.ts:73](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compression.test.ts#L73) | Unresolved argument of supertest#default |
| 44 | `SUPERTEST-007` | [tests/integration/compression.test.ts:84](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compression.test.ts#L84) | Unresolved argument of supertest#default |
| 45 | `SUPERTEST-007` | [tests/integration/compression.test.ts:98](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compression.test.ts#L98) | Unresolved argument of supertest#default |
| 46 | `SUPERTEST-007` | [tests/integration/compression.test.ts:109](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compression.test.ts#L109) | Unresolved argument of supertest#default |
| 47 | `SUPERTEST-007` | [tests/integration/compression.test.ts:152](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compression.test.ts#L152) | Unresolved argument of supertest#default |
| 48 | `SUPERTEST-007` | [tests/integration/compression.test.ts:163](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compression.test.ts#L163) | Unresolved argument of supertest#default |
| 49 | `SUPERTEST-007` | [tests/integration/compression.test.ts:186](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/compression.test.ts#L186) | Unresolved argument of supertest#default |
| 50 | `SUPERTEST-007` | [tests/integration/route-group.test.ts:34](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/route-group.test.ts#L34) | Unresolved argument of supertest#default |
| 51 | `SUPERTEST-007` | [tests/integration/route-group.test.ts:41](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/route-group.test.ts#L41) | Unresolved argument of supertest#default |
| 52 | `SUPERTEST-007` | [tests/integration/route-group.test.ts:63](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/route-group.test.ts#L63) | Unresolved argument of supertest#default |
| 53 | `SUPERTEST-007` | [tests/integration/route-group.test.ts:68](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/route-group.test.ts#L68) | Unresolved argument of supertest#default |
| 54 | `SUPERTEST-007` | [tests/integration/route-group.test.ts:73](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/route-group.test.ts#L73) | Unresolved argument of supertest#default |
| 55 | `SUPERTEST-007` | [tests/integration/route-group.test.ts:81](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/route-group.test.ts#L81) | Unresolved argument of supertest#default |
| 56 | `SUPERTEST-007` | [tests/integration/route-group.test.ts:89](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/route-group.test.ts#L89) | Unresolved argument of supertest#default |
| 57 | `SUPERTEST-007` | [tests/integration/route-group.test.ts:116](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/route-group.test.ts#L116) | Unresolved argument of supertest#default |
| 58 | `SUPERTEST-007` | [tests/integration/route-group.test.ts:123](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/route-group.test.ts#L123) | Unresolved argument of supertest#default |
| 59 | `SUPERTEST-007` | [tests/integration/route-group.test.ts:149](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/route-group.test.ts#L149) | Unresolved argument of supertest#default |
| 60 | `SUPERTEST-007` | [tests/integration/route-group.test.ts:157](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/route-group.test.ts#L157) | Unresolved argument of supertest#default |
| 61 | `SUPERTEST-007` | [tests/integration/route-group.test.ts:165](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/route-group.test.ts#L165) | Unresolved argument of supertest#default |
| 62 | `SUPERTEST-007` | [tests/integration/route-group.test.ts:186](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/route-group.test.ts#L186) | Unresolved argument of supertest#default |
| 63 | `SUPERTEST-007` | [tests/integration/route-group.test.ts:191](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/route-group.test.ts#L191) | Unresolved argument of supertest#default |
| 64 | `SUPERTEST-007` | [tests/integration/route-group.test.ts:197](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/route-group.test.ts#L197) | Unresolved argument of supertest#default |
| 65 | `SUPERTEST-007` | [tests/integration/route-group.test.ts:213](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/route-group.test.ts#L213) | Unresolved argument of supertest#default |
| 66 | `SUPERTEST-007` | [tests/integration/route-group.test.ts:233](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/route-group.test.ts#L233) | Unresolved argument of supertest#default |
| 67 | `SUPERTEST-007` | [tests/integration/simple.test.ts:59](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/simple.test.ts#L59) | Unresolved argument of supertest#default |
| 68 | `SUPERTEST-007` | [tests/integration/simple.test.ts:87](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/simple.test.ts#L87) | Unresolved argument of supertest#default |
| 69 | `SUPERTEST-007` | [tests/integration/simple.test.ts:137](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/simple.test.ts#L137) | Unresolved argument of supertest#default |
| 70 | `SUPERTEST-007` | [tests/integration/simple.test.ts:146](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/simple.test.ts#L146) | Unresolved argument of supertest#default |
| 71 | `SUPERTEST-007` | [tests/integration/simple.test.ts:154](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/simple.test.ts#L154) | Unresolved argument of supertest#default |
| 72 | `SUPERTEST-007` | [tests/integration/simple.test.ts:162](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/simple.test.ts#L162) | Unresolved argument of supertest#default |
| 73 | `SUPERTEST-007` | [tests/integration/simple.test.ts:194](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/simple.test.ts#L194) | Unresolved argument of supertest#default |
| 74 | `SUPERTEST-007` | [tests/integration/simple.test.ts:203](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/simple.test.ts#L203) | Unresolved argument of supertest#default |
| 75 | `SUPERTEST-007` | [tests/integration/simple.test.ts:209](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/simple.test.ts#L209) | Unresolved argument of supertest#default |
| 76 | `SUPERTEST-007` | [tests/integration/simple.test.ts:244](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/simple.test.ts#L244) | Unresolved argument of supertest#default |
| 77 | `SUPERTEST-007` | [tests/integration/simple.test.ts:254](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/simple.test.ts#L254) | Unresolved argument of supertest#default |
| 78 | `SUPERTEST-007` | [tests/integration/simple.test.ts:312](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/simple.test.ts#L312) | Unresolved argument of supertest#default |
| 79 | `SUPERTEST-007` | [tests/integration/simple.test.ts:322](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/simple.test.ts#L322) | Unresolved argument of supertest#default |
| 80 | `SUPERTEST-007` | [tests/integration/simple.test.ts:332](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/simple.test.ts#L332) | Unresolved argument of supertest#default |
| 81 | `SUPERTEST-007` | [tests/integration/simple.test.ts:342](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/simple.test.ts#L342) | Unresolved argument of supertest#default |
| 82 | `SUPERTEST-007` | [tests/integration/simple.test.ts:352](https://github.com/Moro-JS/moro/blob/d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9/tests/integration/simple.test.ts#L352) | Unresolved argument of supertest#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 406 | 82 | 0 |
| `zod` | 4.6.7 | 0 | 64 | 0 | 0 |
| `graphql` | 17.0.2 | 0 | 3 | 0 | 1 |
| `socket.io` | 4.8.3 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **474** | **82** | **1** |

<details>
<summary>Results by rule (15 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 82 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 216 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 0 | 82 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 107 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 18 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 40 | 0 | 0 |

</details>

## Not covered

- **Version not found.** The lock file does not show a usable version of `better-auth`, `bullmq`, `drizzle-orm`, `ioredis`, `jsonwebtoken`, `mysql2`, `nodemailer`, `pg`, `redis`, `resend`, `yup`, so their rules did not run.
- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@grpc/grpc-js`, `@grpc/proto-loader`, `@jest/globals`, `@morojs/engine`, `@opentelemetry/api`, `@opentelemetry/context-async-hooks`, `@opentelemetry/core`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-trace-base`, `@pothos/core`, `@types/jest`, `@types/node`, `@types/supertest`, `@types/ws`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `dataloader`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `graphql-jit`, `http-server`, `husky`, `jest`, `lint-staged`, `prettier`, `ts-jest`, `tsx`, `typedoc`, `typedoc-plugin-markdown`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Moro-JS/moro.git
cd moro
git checkout d0fa5784d60cb38df9f3ebb047ed6ed78be9d6f9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
