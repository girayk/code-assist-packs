# chimame/conform-to-valibot

The scan reported no problems. 206 of the 425 checks stayed open.

| | |
|---|---|
| Project | [chimame/conform-to-valibot](https://github.com/chimame/conform-to-valibot), "Conform helpers for integrating with Valibot" |
| Commit | [`3950f0f`](https://github.com/chimame/conform-to-valibot/tree/3950f0f89773a2833886de4f4542bc54e44bde64) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 56 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 425 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 219 | The code follows the rule |
| Open | 206 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **425** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [chimame__conform-to-valibot.csv](chimame__conform-to-valibot.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 197 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| **Total** | **206** | |

<details>
<summary>All 206 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [parse.ts:157](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/parse.ts#L157) | A condition decides whether valibot#safeParseAsync runs |
| 2 | `VALIBOT-006` | [parse.ts:160](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/parse.ts#L160) | Cannot verify valibot#safeParse ~run |
| 3 | `VALIBOT-006` | [tests/coercion.test.ts:28](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion.test.ts#L28) | Cannot verify valibot#safeParse ~run |
| 4 | `VALIBOT-006` | [tests/coercion.test.ts:67](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion.test.ts#L67) | Cannot verify valibot#safeParse ~run |
| 5 | `VALIBOT-006` | [tests/coercion.test.ts:134](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion.test.ts#L134) | Cannot verify valibot#safeParse ~run |
| 6 | `VALIBOT-006` | [tests/coercion.test.ts:215](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion.test.ts#L215) | Cannot verify valibot#safeParse ~run |
| 7 | `VALIBOT-007` | [coercion.ts:61](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/coercion.ts#L61) | A condition decides whether valibot#pipe runs |
| 8 | `VALIBOT-007` | [coercion.ts:190](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/coercion.ts#L190) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [coercion.ts:228](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/coercion.ts#L228) | A condition decides whether valibot#pipe runs |
| 10 | `VALIBOT-007` | [coercion.ts:247](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/coercion.ts#L247) | A condition decides whether valibot#pipe runs |
| 11 | `VALIBOT-007` | [coercion.ts:302](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/coercion.ts#L302) | A condition decides whether valibot#pipe runs |
| 12 | `VALIBOT-007` | [tests/coercion/schema/array.test.ts:45](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/array.test.ts#L45) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [tests/coercion/schema/blob.test.ts:26](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/blob.test.ts#L26) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-007` | [tests/coercion/schema/file.test.ts:29](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/file.test.ts#L29) | Cannot verify valibot#pipe ~run |
| 15 | `VALIBOT-007` | [tests/coercion/schema/intersect.test.ts:58](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/intersect.test.ts#L58) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [tests/coercion/schema/looseObject.test.ts:47](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/looseObject.test.ts#L47) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [tests/coercion/schema/nonNullish.test.ts:67](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonNullish.test.ts#L67) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-007` | [tests/coercion/schema/nonOptional.test.ts:67](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonOptional.test.ts#L67) | Cannot verify valibot#pipe ~run |
| 19 | `VALIBOT-007` | [tests/coercion/schema/nullable.test.ts:32](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullable.test.ts#L32) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-007` | [tests/coercion/schema/nullish.test.ts:36](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullish.test.ts#L36) | Cannot verify valibot#pipe ~run |
| 21 | `VALIBOT-007` | [tests/coercion/schema/object.test.ts:46](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/object.test.ts#L46) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-007` | [tests/coercion/schema/object.test.ts:75](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/object.test.ts#L75) | Cannot verify valibot#pipe ~run |
| 23 | `VALIBOT-007` | [tests/coercion/schema/objectWithRest.test.ts:37](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/objectWithRest.test.ts#L37) | Cannot verify valibot#pipe ~run |
| 24 | `VALIBOT-007` | [tests/coercion/schema/optional.test.ts:39](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/optional.test.ts#L39) | Cannot verify valibot#pipe ~run |
| 25 | `VALIBOT-007` | [tests/coercion/schema/strictObject.test.ts:45](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/strictObject.test.ts#L45) | Cannot verify valibot#pipe ~run |
| 26 | `VALIBOT-007` | [tests/coercion/schema/tuple.test.ts:37](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/tuple.test.ts#L37) | Cannot verify valibot#pipe ~run |
| 27 | `VALIBOT-007` | [tests/coercion/schema/tupleWithRest.test.ts:44](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/tupleWithRest.test.ts#L44) | Cannot verify valibot#pipe ~run |
| 28 | `VALIBOT-007` | [tests/coercion/schema/union.test.ts:38](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/union.test.ts#L38) | Cannot verify valibot#pipe ~run |
| 29 | `VALIBOT-007` | [tests/coercion/schema/variant.test.ts:76](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/variant.test.ts#L76) | Cannot verify valibot#pipe ~run |
| 30 | `VALIBOT-007` | [tests/coercion/schema/wrap.test.ts:28](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/wrap.test.ts#L28) | Cannot verify valibot#pipe ~run |
| 31 | `VALIBOT-007` | [tests/coercion/schema/wrap.test.ts:30](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/wrap.test.ts#L30) | Cannot verify valibot#pipe ~run |
| 32 | `VALIBOT-007` | [tests/coercion/schema/wrap.test.ts:51](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/wrap.test.ts#L51) | Cannot verify valibot#pipe ~run |
| 33 | `VALIBOT-007` | [tests/coercion/schema/wrap.test.ts:52](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/wrap.test.ts#L52) | Cannot verify valibot#pipe ~run |
| 34 | `VALIBOT-007` | [tests/constraint.test.ts:35](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L35) | Cannot verify valibot#pipe ~run |
| 35 | `VALIBOT-007` | [tests/constraint.test.ts:37](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L37) | Cannot verify valibot#pipe ~run |
| 36 | `VALIBOT-007` | [tests/constraint.test.ts:43](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L43) | Cannot verify valibot#pipe ~run |
| 37 | `VALIBOT-007` | [tests/constraint.test.ts:50](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L50) | Cannot verify valibot#pipe ~run |
| 38 | `VALIBOT-007` | [tests/constraint.test.ts:58](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L58) | Cannot verify valibot#pipe ~run |
| 39 | `VALIBOT-007` | [tests/constraint.test.ts:59](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L59) | Cannot verify valibot#pipe ~run |
| 40 | `VALIBOT-007` | [tests/constraint.test.ts:61](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L61) | Cannot verify valibot#pipe ~run |
| 41 | `VALIBOT-007` | [tests/constraint.test.ts:68](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L68) | Cannot verify valibot#pipe ~run |
| 42 | `VALIBOT-007` | [tests/constraint.test.ts:71](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L71) | Cannot verify valibot#pipe ~run |
| 43 | `VALIBOT-007` | [tests/constraint.test.ts:79](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L79) | Cannot verify valibot#pipe ~run |
| 44 | `VALIBOT-007` | [tests/constraint.test.ts:84](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L84) | Cannot verify valibot#pipe ~run |
| 45 | `VALIBOT-007` | [tests/constraint.test.ts:85](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L85) | Cannot verify valibot#pipe ~run |
| 46 | `VALIBOT-007` | [tests/constraint.test.ts:182](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L182) | Cannot verify valibot#pipe ~run |
| 47 | `VALIBOT-007` | [tests/constraint.test.ts:183](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L183) | Cannot verify valibot#pipe ~run |
| 48 | `VALIBOT-007` | [tests/constraint.test.ts:187](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L187) | Cannot verify valibot#pipe ~run |
| 49 | `VALIBOT-007` | [tests/constraint.test.ts:188](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L188) | Cannot verify valibot#pipe ~run |
| 50 | `VALIBOT-007` | [tests/constraint.test.ts:192](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L192) | Cannot verify valibot#pipe ~run |
| 51 | `VALIBOT-007` | [tests/constraint.test.ts:211](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L211) | Cannot verify valibot#pipe ~run |
| 52 | `VALIBOT-007` | [tests/constraint.test.ts:212](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L212) | Cannot verify valibot#pipe ~run |
| 53 | `VALIBOT-007` | [tests/constraint.test.ts:216](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L216) | Cannot verify valibot#pipe ~run |
| 54 | `VALIBOT-007` | [tests/constraint.test.ts:217](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L217) | Cannot verify valibot#pipe ~run |
| 55 | `VALIBOT-007` | [tests/constraint.test.ts:221](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L221) | Cannot verify valibot#pipe ~run |
| 56 | `VALIBOT-007` | [tests/parse.test.ts:37](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/parse.test.ts#L37) | Cannot verify valibot#pipe ~run |
| 57 | `VALIBOT-007` | [tests/parse.test.ts:73](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/parse.test.ts#L73) | Cannot verify valibot#pipe ~run |
| 58 | `VALIBOT-007` | [tests/parse.test.ts:89](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/parse.test.ts#L89) | Cannot verify valibot#pipe ~run |
| 59 | `VALIBOT-008` | [coercion.ts:61](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/coercion.ts#L61) | A condition decides whether valibot#pipe runs |
| 60 | `VALIBOT-008` | [coercion.ts:190](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/coercion.ts#L190) | Unresolved argument of valibot#pipe |
| 61 | `VALIBOT-008` | [coercion.ts:228](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/coercion.ts#L228) | A condition decides whether valibot#pipe runs |
| 62 | `VALIBOT-008` | [coercion.ts:247](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/coercion.ts#L247) | A condition decides whether valibot#pipe runs |
| 63 | `VALIBOT-008` | [coercion.ts:302](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/coercion.ts#L302) | A condition decides whether valibot#pipe runs |
| 64 | `VALIBOT-008` | [tests/coercion/schema/array.test.ts:45](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/array.test.ts#L45) | Unresolved argument of valibot#pipe |
| 65 | `VALIBOT-008` | [tests/coercion/schema/blob.test.ts:26](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/blob.test.ts#L26) | Unresolved argument of valibot#pipe |
| 66 | `VALIBOT-008` | [tests/coercion/schema/file.test.ts:29](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/file.test.ts#L29) | Unresolved argument of valibot#pipe |
| 67 | `VALIBOT-008` | [tests/coercion/schema/intersect.test.ts:58](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/intersect.test.ts#L58) | Unresolved argument of valibot#pipe |
| 68 | `VALIBOT-008` | [tests/coercion/schema/looseObject.test.ts:47](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/looseObject.test.ts#L47) | Unresolved argument of valibot#pipe |
| 69 | `VALIBOT-008` | [tests/coercion/schema/nonNullish.test.ts:67](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonNullish.test.ts#L67) | Unresolved argument of valibot#pipe |
| 70 | `VALIBOT-008` | [tests/coercion/schema/nonOptional.test.ts:67](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonOptional.test.ts#L67) | Unresolved argument of valibot#pipe |
| 71 | `VALIBOT-008` | [tests/coercion/schema/nullable.test.ts:32](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullable.test.ts#L32) | Unresolved argument of valibot#pipe |
| 72 | `VALIBOT-008` | [tests/coercion/schema/nullish.test.ts:36](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullish.test.ts#L36) | Unresolved argument of valibot#pipe |
| 73 | `VALIBOT-008` | [tests/coercion/schema/object.test.ts:46](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/object.test.ts#L46) | Unresolved argument of valibot#pipe |
| 74 | `VALIBOT-008` | [tests/coercion/schema/object.test.ts:75](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/object.test.ts#L75) | Unresolved argument of valibot#pipe |
| 75 | `VALIBOT-008` | [tests/coercion/schema/objectWithRest.test.ts:37](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/objectWithRest.test.ts#L37) | Unresolved argument of valibot#pipe |
| 76 | `VALIBOT-008` | [tests/coercion/schema/optional.test.ts:39](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/optional.test.ts#L39) | Unresolved argument of valibot#pipe |
| 77 | `VALIBOT-008` | [tests/coercion/schema/strictObject.test.ts:45](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/strictObject.test.ts#L45) | Unresolved argument of valibot#pipe |
| 78 | `VALIBOT-008` | [tests/coercion/schema/tuple.test.ts:37](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/tuple.test.ts#L37) | Unresolved argument of valibot#pipe |
| 79 | `VALIBOT-008` | [tests/coercion/schema/tupleWithRest.test.ts:44](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/tupleWithRest.test.ts#L44) | Unresolved argument of valibot#pipe |
| 80 | `VALIBOT-008` | [tests/coercion/schema/union.test.ts:38](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/union.test.ts#L38) | Unresolved argument of valibot#pipe |
| 81 | `VALIBOT-008` | [tests/coercion/schema/variant.test.ts:76](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/variant.test.ts#L76) | Unresolved argument of valibot#pipe |
| 82 | `VALIBOT-008` | [tests/coercion/schema/wrap.test.ts:28](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/wrap.test.ts#L28) | Unresolved argument of valibot#pipe |
| 83 | `VALIBOT-008` | [tests/coercion/schema/wrap.test.ts:30](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/wrap.test.ts#L30) | Unresolved argument of valibot#pipe |
| 84 | `VALIBOT-008` | [tests/coercion/schema/wrap.test.ts:51](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/wrap.test.ts#L51) | Unresolved argument of valibot#pipe |
| 85 | `VALIBOT-008` | [tests/coercion/schema/wrap.test.ts:52](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/wrap.test.ts#L52) | Unresolved argument of valibot#pipe |
| 86 | `VALIBOT-008` | [tests/constraint.test.ts:35](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L35) | Unresolved argument of valibot#pipe |
| 87 | `VALIBOT-008` | [tests/constraint.test.ts:37](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L37) | Unresolved argument of valibot#pipe |
| 88 | `VALIBOT-008` | [tests/constraint.test.ts:43](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L43) | Unresolved argument of valibot#pipe |
| 89 | `VALIBOT-008` | [tests/constraint.test.ts:50](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L50) | Unresolved argument of valibot#pipe |
| 90 | `VALIBOT-008` | [tests/constraint.test.ts:58](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L58) | Unresolved argument of valibot#pipe |
| 91 | `VALIBOT-008` | [tests/constraint.test.ts:59](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L59) | Unresolved argument of valibot#pipe |
| 92 | `VALIBOT-008` | [tests/constraint.test.ts:61](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L61) | Unresolved argument of valibot#pipe |
| 93 | `VALIBOT-008` | [tests/constraint.test.ts:68](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L68) | Unresolved argument of valibot#pipe |
| 94 | `VALIBOT-008` | [tests/constraint.test.ts:71](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L71) | Unresolved argument of valibot#pipe |
| 95 | `VALIBOT-008` | [tests/constraint.test.ts:79](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L79) | Unresolved argument of valibot#pipe |
| 96 | `VALIBOT-008` | [tests/constraint.test.ts:84](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L84) | Unresolved argument of valibot#pipe |
| 97 | `VALIBOT-008` | [tests/constraint.test.ts:85](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L85) | Unresolved argument of valibot#pipe |
| 98 | `VALIBOT-008` | [tests/constraint.test.ts:182](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L182) | Unresolved argument of valibot#pipe |
| 99 | `VALIBOT-008` | [tests/constraint.test.ts:183](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L183) | Unresolved argument of valibot#pipe |
| 100 | `VALIBOT-008` | [tests/constraint.test.ts:187](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L187) | Unresolved argument of valibot#pipe |
| 101 | `VALIBOT-008` | [tests/constraint.test.ts:188](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L188) | Unresolved argument of valibot#pipe |
| 102 | `VALIBOT-008` | [tests/constraint.test.ts:192](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L192) | Unresolved argument of valibot#pipe |
| 103 | `VALIBOT-008` | [tests/constraint.test.ts:211](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L211) | Unresolved argument of valibot#pipe |
| 104 | `VALIBOT-008` | [tests/constraint.test.ts:212](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L212) | Unresolved argument of valibot#pipe |
| 105 | `VALIBOT-008` | [tests/constraint.test.ts:216](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L216) | Unresolved argument of valibot#pipe |
| 106 | `VALIBOT-008` | [tests/constraint.test.ts:217](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L217) | Unresolved argument of valibot#pipe |
| 107 | `VALIBOT-008` | [tests/constraint.test.ts:221](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L221) | Unresolved argument of valibot#pipe |
| 108 | `VALIBOT-008` | [tests/parse.test.ts:37](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/parse.test.ts#L37) | Unresolved argument of valibot#pipe |
| 109 | `VALIBOT-008` | [tests/parse.test.ts:73](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/parse.test.ts#L73) | Unresolved argument of valibot#pipe |
| 110 | `VALIBOT-008` | [tests/parse.test.ts:89](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/parse.test.ts#L89) | Unresolved argument of valibot#pipe |
| 111 | `VALIBOT-012` | [tests/coercion/schema/enum.test.ts:13](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/enum.test.ts#L13) | Unresolved argument of valibot#enum_ |
| 112 | `VALIBOT-012` | [tests/constraint.test.ts:58](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L58) | Unresolved argument of valibot#enum_ |
| 113 | `VALIBOT-013` | [coercion.ts:58](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/coercion.ts#L58) | Unresolved argument of valibot#transform |
| 114 | `VALIBOT-015` | [tests/coercion.test.ts:162](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion.test.ts#L162) | Cannot verify valibot#optional ~run |
| 115 | `VALIBOT-015` | [tests/coercion/schema/array.test.ts:8](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/array.test.ts#L8) | Cannot verify valibot#array ~run |
| 116 | `VALIBOT-015` | [tests/coercion/schema/array.test.ts:26](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/array.test.ts#L26) | Cannot verify valibot#array ~run |
| 117 | `VALIBOT-015` | [tests/coercion/schema/array.test.ts:46](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/array.test.ts#L46) | Cannot verify valibot#array ~run |
| 118 | `VALIBOT-015` | [tests/coercion/schema/array.test.ts:65](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/array.test.ts#L65) | Cannot verify valibot#array ~run |
| 119 | `VALIBOT-015` | [tests/coercion/schema/array.test.ts:65](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/array.test.ts#L65) | Cannot verify valibot#nullish ~run |
| 120 | `VALIBOT-015` | [tests/coercion/schema/exactOptional.test.ts:8](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/exactOptional.test.ts#L8) | Cannot verify valibot#exactOptional ~run |
| 121 | `VALIBOT-015` | [tests/coercion/schema/exactOptionalAsync.test.ts:10](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/exactOptionalAsync.test.ts#L10) | Cannot verify valibot#exactOptionalAsync ~run |
| 122 | `VALIBOT-015` | [tests/coercion/schema/nonNullish.test.ts:18](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonNullish.test.ts#L18) | Cannot verify valibot#nonNullish ~run |
| 123 | `VALIBOT-015` | [tests/coercion/schema/nonNullish.test.ts:18](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonNullish.test.ts#L18) | Cannot verify valibot#optional ~run |
| 124 | `VALIBOT-015` | [tests/coercion/schema/nonNullish.test.ts:41](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonNullish.test.ts#L41) | Cannot verify valibot#nonNullish ~run |
| 125 | `VALIBOT-015` | [tests/coercion/schema/nonNullish.test.ts:68](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonNullish.test.ts#L68) | Cannot verify valibot#nonNullish ~run |
| 126 | `VALIBOT-015` | [tests/coercion/schema/nonNullish.test.ts:68](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonNullish.test.ts#L68) | Cannot verify valibot#optional ~run |
| 127 | `VALIBOT-015` | [tests/coercion/schema/nonNullishAsync.test.ts:18](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonNullishAsync.test.ts#L18) | Cannot verify valibot#nonNullishAsync ~run |
| 128 | `VALIBOT-015` | [tests/coercion/schema/nonNullishAsync.test.ts:18](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonNullishAsync.test.ts#L18) | Cannot verify valibot#optionalAsync ~run |
| 129 | `VALIBOT-015` | [tests/coercion/schema/nonNullishAsync.test.ts:41](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonNullishAsync.test.ts#L41) | Cannot verify valibot#nonNullishAsync ~run |
| 130 | `VALIBOT-015` | [tests/coercion/schema/nonNullishAsync.test.ts:68](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonNullishAsync.test.ts#L68) | Cannot verify valibot#nonNullishAsync ~run |
| 131 | `VALIBOT-015` | [tests/coercion/schema/nonNullishAsync.test.ts:68](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonNullishAsync.test.ts#L68) | Cannot verify valibot#optionalAsync ~run |
| 132 | `VALIBOT-015` | [tests/coercion/schema/nonOptional.test.ts:18](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonOptional.test.ts#L18) | Cannot verify valibot#nonOptional ~run |
| 133 | `VALIBOT-015` | [tests/coercion/schema/nonOptional.test.ts:18](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonOptional.test.ts#L18) | Cannot verify valibot#optional ~run |
| 134 | `VALIBOT-015` | [tests/coercion/schema/nonOptional.test.ts:41](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonOptional.test.ts#L41) | Cannot verify valibot#nonOptional ~run |
| 135 | `VALIBOT-015` | [tests/coercion/schema/nonOptional.test.ts:68](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonOptional.test.ts#L68) | Cannot verify valibot#nonOptional ~run |
| 136 | `VALIBOT-015` | [tests/coercion/schema/nonOptional.test.ts:68](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonOptional.test.ts#L68) | Cannot verify valibot#optional ~run |
| 137 | `VALIBOT-015` | [tests/coercion/schema/nonOptionalAsync.test.ts:18](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonOptionalAsync.test.ts#L18) | Cannot verify valibot#nonOptionalAsync ~run |
| 138 | `VALIBOT-015` | [tests/coercion/schema/nonOptionalAsync.test.ts:18](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonOptionalAsync.test.ts#L18) | Cannot verify valibot#optionalAsync ~run |
| 139 | `VALIBOT-015` | [tests/coercion/schema/nonOptionalAsync.test.ts:41](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonOptionalAsync.test.ts#L41) | Cannot verify valibot#nonOptionalAsync ~run |
| 140 | `VALIBOT-015` | [tests/coercion/schema/nonOptionalAsync.test.ts:68](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonOptionalAsync.test.ts#L68) | Cannot verify valibot#nonOptionalAsync ~run |
| 141 | `VALIBOT-015` | [tests/coercion/schema/nonOptionalAsync.test.ts:68](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nonOptionalAsync.test.ts#L68) | Cannot verify valibot#optionalAsync ~run |
| 142 | `VALIBOT-015` | [tests/coercion/schema/nullable.test.ts:16](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullable.test.ts#L16) | Cannot verify valibot#nullable ~run |
| 143 | `VALIBOT-015` | [tests/coercion/schema/nullable.test.ts:33](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullable.test.ts#L33) | Cannot verify valibot#nullable ~run |
| 144 | `VALIBOT-015` | [tests/coercion/schema/nullable.test.ts:59](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullable.test.ts#L59) | Cannot verify valibot#optional ~run |
| 145 | `VALIBOT-015` | [tests/coercion/schema/nullable.test.ts:59](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullable.test.ts#L59) | Cannot verify valibot#nullable ~run |
| 146 | `VALIBOT-015` | [tests/coercion/schema/nullable.test.ts:69](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullable.test.ts#L69) | Cannot verify valibot#nullable ~run |
| 147 | `VALIBOT-015` | [tests/coercion/schema/nullableAsync.test.ts:16](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullableAsync.test.ts#L16) | Cannot verify valibot#nullableAsync ~run |
| 148 | `VALIBOT-015` | [tests/coercion/schema/nullableAsync.test.ts:35](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullableAsync.test.ts#L35) | Cannot verify valibot#nullableAsync ~run |
| 149 | `VALIBOT-015` | [tests/coercion/schema/nullableAsync.test.ts:63](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullableAsync.test.ts#L63) | Cannot verify valibot#optionalAsync ~run |
| 150 | `VALIBOT-015` | [tests/coercion/schema/nullableAsync.test.ts:63](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullableAsync.test.ts#L63) | Cannot verify valibot#nullableAsync ~run |
| 151 | `VALIBOT-015` | [tests/coercion/schema/nullableAsync.test.ts:74](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullableAsync.test.ts#L74) | Cannot verify valibot#nullableAsync ~run |
| 152 | `VALIBOT-015` | [tests/coercion/schema/nullish.test.ts:8](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullish.test.ts#L8) | Cannot verify valibot#nullish ~run |
| 153 | `VALIBOT-015` | [tests/coercion/schema/nullish.test.ts:8](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullish.test.ts#L8) | Cannot verify valibot#nullish ~run |
| 154 | `VALIBOT-015` | [tests/coercion/schema/nullish.test.ts:37](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullish.test.ts#L37) | Cannot verify valibot#nullish ~run |
| 155 | `VALIBOT-015` | [tests/coercion/schema/nullish.test.ts:68](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullish.test.ts#L68) | Cannot verify valibot#nullish ~run |
| 156 | `VALIBOT-015` | [tests/coercion/schema/nullish.test.ts:77](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullish.test.ts#L77) | Cannot verify valibot#nullish ~run |
| 157 | `VALIBOT-015` | [tests/coercion/schema/nullish.test.ts:86](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullish.test.ts#L86) | Cannot verify valibot#nullish ~run |
| 158 | `VALIBOT-015` | [tests/coercion/schema/nullishAsync.test.ts:16](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullishAsync.test.ts#L16) | Cannot verify valibot#nullishAsync ~run |
| 159 | `VALIBOT-015` | [tests/coercion/schema/nullishAsync.test.ts:17](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullishAsync.test.ts#L17) | Cannot verify valibot#nullishAsync ~run |
| 160 | `VALIBOT-015` | [tests/coercion/schema/nullishAsync.test.ts:49](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullishAsync.test.ts#L49) | Cannot verify valibot#nullishAsync ~run |
| 161 | `VALIBOT-015` | [tests/coercion/schema/nullishAsync.test.ts:84](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullishAsync.test.ts#L84) | Cannot verify valibot#nullishAsync ~run |
| 162 | `VALIBOT-015` | [tests/coercion/schema/nullishAsync.test.ts:94](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullishAsync.test.ts#L94) | Cannot verify valibot#nullishAsync ~run |
| 163 | `VALIBOT-015` | [tests/coercion/schema/nullishAsync.test.ts:105](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/nullishAsync.test.ts#L105) | Cannot verify valibot#nullishAsync ~run |
| 164 | `VALIBOT-015` | [tests/coercion/schema/objectWithRest.test.ts:17](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/objectWithRest.test.ts#L17) | Cannot verify valibot#optional ~run |
| 165 | `VALIBOT-015` | [tests/coercion/schema/objectWithRest.test.ts:38](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/objectWithRest.test.ts#L38) | Cannot verify valibot#optional ~run |
| 166 | `VALIBOT-015` | [tests/coercion/schema/objectWithRestAsync.test.ts:17](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/objectWithRestAsync.test.ts#L17) | Cannot verify valibot#optional ~run |
| 167 | `VALIBOT-015` | [tests/coercion/schema/objectWithRestAsync.test.ts:38](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/objectWithRestAsync.test.ts#L38) | Cannot verify valibot#optional ~run |
| 168 | `VALIBOT-015` | [tests/coercion/schema/optional.test.ts:9](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/optional.test.ts#L9) | Cannot verify valibot#optional ~run |
| 169 | `VALIBOT-015` | [tests/coercion/schema/optional.test.ts:10](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/optional.test.ts#L10) | Cannot verify valibot#optional ~run |
| 170 | `VALIBOT-015` | [tests/coercion/schema/optional.test.ts:40](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/optional.test.ts#L40) | Cannot verify valibot#optional ~run |
| 171 | `VALIBOT-015` | [tests/coercion/schema/optional.test.ts:71](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/optional.test.ts#L71) | Cannot verify valibot#optional ~run |
| 172 | `VALIBOT-015` | [tests/coercion/schema/optional.test.ts:80](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/optional.test.ts#L80) | Cannot verify valibot#optional ~run |
| 173 | `VALIBOT-015` | [tests/coercion/schema/optional.test.ts:89](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/optional.test.ts#L89) | Cannot verify valibot#optional ~run |
| 174 | `VALIBOT-015` | [tests/coercion/schema/optionalAsync.test.ts:16](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/optionalAsync.test.ts#L16) | Cannot verify valibot#optionalAsync ~run |
| 175 | `VALIBOT-015` | [tests/coercion/schema/optionalAsync.test.ts:17](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/optionalAsync.test.ts#L17) | Cannot verify valibot#optionalAsync ~run |
| 176 | `VALIBOT-015` | [tests/coercion/schema/optionalAsync.test.ts:49](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/optionalAsync.test.ts#L49) | Cannot verify valibot#optionalAsync ~run |
| 177 | `VALIBOT-015` | [tests/coercion/schema/optionalAsync.test.ts:84](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/optionalAsync.test.ts#L84) | Cannot verify valibot#optionalAsync ~run |
| 178 | `VALIBOT-015` | [tests/coercion/schema/optionalAsync.test.ts:94](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/optionalAsync.test.ts#L94) | Cannot verify valibot#optionalAsync ~run |
| 179 | `VALIBOT-015` | [tests/coercion/schema/optionalAsync.test.ts:105](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/optionalAsync.test.ts#L105) | Cannot verify valibot#optionalAsync ~run |
| 180 | `VALIBOT-015` | [tests/coercion/schema/tupleWithRest.test.ts:17](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/tupleWithRest.test.ts#L17) | Cannot verify valibot#optional ~run |
| 181 | `VALIBOT-015` | [tests/coercion/schema/tupleWithRest.test.ts:45](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/tupleWithRest.test.ts#L45) | Cannot verify valibot#optional ~run |
| 182 | `VALIBOT-015` | [tests/coercion/schema/tupleWithRestAsync.test.ts:17](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/tupleWithRestAsync.test.ts#L17) | Cannot verify valibot#optionalAsync ~run |
| 183 | `VALIBOT-015` | [tests/coercion/schema/tupleWithRestAsync.test.ts:45](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/tupleWithRestAsync.test.ts#L45) | Cannot verify valibot#optionalAsync ~run |
| 184 | `VALIBOT-015` | [tests/coercion/schema/undefinedable.test.ts:8](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/undefinedable.test.ts#L8) | Cannot verify valibot#undefinedable ~run |
| 185 | `VALIBOT-015` | [tests/coercion/schema/undefinedableAsync.test.ts:10](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/undefinedableAsync.test.ts#L10) | Cannot verify valibot#undefinedableAsync ~run |
| 186 | `VALIBOT-015` | [tests/coercion/schema/union.test.ts:75](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/union.test.ts#L75) | Cannot verify valibot#nullish ~run |
| 187 | `VALIBOT-015` | [tests/coercion/schema/wrap.test.ts:19](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/wrap.test.ts#L19) | Cannot verify valibot#optional ~run |
| 188 | `VALIBOT-015` | [tests/coercion/schema/wrap.test.ts:19](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/wrap.test.ts#L19) | Cannot verify valibot#nullable ~run |
| 189 | `VALIBOT-015` | [tests/coercion/schema/wrap.test.ts:27](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/wrap.test.ts#L27) | Cannot verify valibot#optional ~run |
| 190 | `VALIBOT-015` | [tests/coercion/schema/wrap.test.ts:30](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/wrap.test.ts#L30) | Cannot verify valibot#optional ~run |
| 191 | `VALIBOT-015` | [tests/coercion/schema/wrap.test.ts:90](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/wrap.test.ts#L90) | Cannot verify valibot#optional ~run |
| 192 | `VALIBOT-015` | [tests/coercion/schema/wrapAsync.test.ts:21](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/wrapAsync.test.ts#L21) | Cannot verify valibot#optionalAsync ~run |
| 193 | `VALIBOT-015` | [tests/coercion/schema/wrapAsync.test.ts:21](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/wrapAsync.test.ts#L21) | Cannot verify valibot#nullableAsync ~run |
| 194 | `VALIBOT-015` | [tests/coercion/schema/wrapAsync.test.ts:32](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/wrapAsync.test.ts#L32) | Cannot verify valibot#optionalAsync ~run |
| 195 | `VALIBOT-015` | [tests/coercion/schema/wrapAsync.test.ts:35](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/wrapAsync.test.ts#L35) | Cannot verify valibot#optionalAsync ~run |
| 196 | `VALIBOT-015` | [tests/coercion/schema/wrapAsync.test.ts:112](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/coercion/schema/wrapAsync.test.ts#L112) | Cannot verify valibot#optionalAsync ~run |
| 197 | `VALIBOT-015` | [tests/constraint.test.ts:49](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L49) | Cannot verify valibot#optional ~run |
| 198 | `VALIBOT-015` | [tests/constraint.test.ts:57](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L57) | Cannot verify valibot#optional ~run |
| 199 | `VALIBOT-015` | [tests/constraint.test.ts:58](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L58) | Cannot verify valibot#array ~run |
| 200 | `VALIBOT-015` | [tests/constraint.test.ts:69](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L69) | Cannot verify valibot#array ~run |
| 201 | `VALIBOT-015` | [tests/constraint.test.ts:80](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L80) | Cannot verify valibot#array ~run |
| 202 | `VALIBOT-015` | [tests/constraint.test.ts:85](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L85) | Cannot verify valibot#optional ~run |
| 203 | `VALIBOT-015` | [tests/constraint.test.ts:87](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L87) | Cannot verify valibot#nullish ~run |
| 204 | `VALIBOT-015` | [tests/constraint.test.ts:159](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L159) | Cannot verify valibot#array ~run |
| 205 | `VALIBOT-015` | [tests/constraint.test.ts:166](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/constraint.test.ts#L166) | Cannot verify valibot#optional ~run |
| 206 | `VALIBOT-015` | [tests/parse.test.ts:56](https://github.com/chimame/conform-to-valibot/blob/3950f0f89773a2833886de4f4542bc54e44bde64/tests/parse.test.ts#L56) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.0.0-beta.14 | 0 | 219 | 206 | 0 |
| `vitest` | 3.0.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **219** | **206** | **0** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 6 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 52 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 52 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 16 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 22 | 0 | 0 |
| [`VALIBOT-012`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/enum/enum.ts#L120-L134) | 0 | 0 | 2 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 32 | 1 | 0 |
| [`VALIBOT-014`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parseAsync.ts#L21-L38) | 0 | 1 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 93 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 148 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 3.0.5 (rules cover 5.x).
- **No rule pack.** 7 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@conform-to/dom`, `@tsconfig/node16`, `@types/node`, `semantic-release`, `tsup`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/chimame/conform-to-valibot.git
cd conform-to-valibot
git checkout 3950f0f89773a2833886de4f4542bc54e44bde64
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
