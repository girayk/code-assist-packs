# JeffreyNijs/mimlet

The scan reported no problems. 111 of the 585 checks stayed open.

| | |
|---|---|
| Project | [JeffreyNijs/mimlet](https://github.com/JeffreyNijs/mimlet), "Modular schema-independent test-data toolkit and integrations." |
| Commit | [`da9e744`](https://github.com/JeffreyNijs/mimlet/tree/da9e74404828573a470c86606ddf62ca29a33422) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 321 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 585 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 467 | The code follows the rule |
| Open | 111 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **585** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [JeffreyNijs__mimlet.csv](JeffreyNijs__mimlet.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 111 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **111** | |

<details>
<summary>All 111 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `GRAPHQL-016` | [packages/graphql/src/schema.ts:34](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/packages/graphql/src/schema.ts#L34) | Cannot verify graphql#parse maxTokens |
| 2 | `GRAPHQL-016` | [packages/graphql/src/schema.ts:35](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/packages/graphql/src/schema.ts#L35) | Cannot verify graphql#parse maxTokens |
| 3 | `GRAPHQL-021` | [packages/graphql/src/execution.ts:110](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/packages/graphql/src/execution.ts#L110) | Cannot verify graphql#executeSync schema, document |
| 4 | `VALIBOT-006` | [tests/compatibility/standard-libraries/runtime.test.mjs:118](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L118) | Cannot verify valibot#is ~run |
| 5 | `VALIBOT-006` | [tests/unit/mimlet-valibot.test.ts:37](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L37) | Cannot verify valibot#is ~run |
| 6 | `VALIBOT-007` | [tests/compatibility/standard-libraries/runtime.test.mjs:31](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L31) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [tests/compatibility/standard-libraries/runtime.test.mjs:32](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L32) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [tests/compatibility/standard-libraries/runtime.test.mjs:82](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L82) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [tests/compatibility/standard-libraries/runtime.test.mjs:100](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L100) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [tests/compatibility/standard-libraries/runtime.test.mjs:109](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L109) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [tests/compatibility/standard-libraries/runtime.test.mjs:110](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L110) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [tests/compatibility/standard-libraries/runtime.test.mjs:111](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L111) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [tests/compatibility/standard-libraries/runtime.test.mjs:112](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L112) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-007` | [tests/compatibility/standard-libraries/runtime.test.mjs:113](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L113) | Cannot verify valibot#pipe ~run |
| 15 | `VALIBOT-007` | [tests/compatibility/standard-libraries/runtime.test.mjs:122](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L122) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [tests/compatibility/standard-libraries/runtime.test.mjs:129](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L129) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [tests/compatibility/standard-libraries/runtime.test.mjs:132](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L132) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-007` | [tests/compatibility/standard-libraries/runtime.test.mjs:149](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L149) | Cannot verify valibot#pipe ~run |
| 19 | `VALIBOT-007` | [tests/compatibility/standard-libraries/runtime.test.mjs:163](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L163) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-007` | [tests/compatibility/standard-libraries/runtime.test.mjs:236](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L236) | Cannot verify valibot#pipe ~run |
| 21 | `VALIBOT-007` | [tests/compatibility/standard-libraries/runtime.test.mjs:237](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L237) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-007` | [tests/compatibility/standard-libraries/runtime.test.mjs:240](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L240) | Cannot verify valibot#pipe ~run |
| 23 | `VALIBOT-007` | [tests/compatibility/standard-libraries/sdk-conformance.test.mjs:11](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/sdk-conformance.test.mjs#L11) | Cannot verify valibot#pipe ~run |
| 24 | `VALIBOT-007` | [tests/compatibility/standard-libraries/types.mts:14](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/types.mts#L14) | Cannot verify valibot#pipe ~run |
| 25 | `VALIBOT-007` | [tests/compatibility/standard-libraries/types.mts:54](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/types.mts#L54) | Cannot verify valibot#pipe ~run |
| 26 | `VALIBOT-007` | [tests/compatibility/standard-libraries/types.mts:67](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/types.mts#L67) | Cannot verify valibot#pipe ~run |
| 27 | `VALIBOT-007` | [tests/unit/docs-sandbox.test.ts:336](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/docs-sandbox.test.ts#L336) | Cannot verify valibot#pipe ~run |
| 28 | `VALIBOT-007` | [tests/unit/mimlet-fluent.test.ts:104](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-fluent.test.ts#L104) | Cannot verify valibot#pipe ~run |
| 29 | `VALIBOT-007` | [tests/unit/mimlet-valibot.test.ts:7](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L7) | Cannot verify valibot#pipe ~run |
| 30 | `VALIBOT-007` | [tests/unit/mimlet-valibot.test.ts:15](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L15) | Cannot verify valibot#pipe ~run |
| 31 | `VALIBOT-007` | [tests/unit/mimlet-valibot.test.ts:27](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L27) | Cannot verify valibot#pipe ~run |
| 32 | `VALIBOT-007` | [tests/unit/mimlet-valibot.test.ts:28](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L28) | Cannot verify valibot#pipe ~run |
| 33 | `VALIBOT-007` | [tests/unit/mimlet-valibot.test.ts:29](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L29) | Cannot verify valibot#pipe ~run |
| 34 | `VALIBOT-007` | [tests/unit/mimlet-valibot.test.ts:30](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L30) | Cannot verify valibot#pipe ~run |
| 35 | `VALIBOT-007` | [tests/unit/mimlet-valibot.test.ts:31](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L31) | Cannot verify valibot#pipe ~run |
| 36 | `VALIBOT-007` | [tests/unit/mimlet-valibot.test.ts:32](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L32) | Cannot verify valibot#pipe ~run |
| 37 | `VALIBOT-007` | [tests/unit/mimlet-valibot.test.ts:42](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L42) | Cannot verify valibot#pipe ~run |
| 38 | `VALIBOT-007` | [tests/unit/mimlet-valibot.test.ts:59](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L59) | Cannot verify valibot#pipe ~run |
| 39 | `VALIBOT-007` | [tests/unit/mimlet-valibot.test.ts:65](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L65) | Cannot verify valibot#pipe ~run |
| 40 | `VALIBOT-007` | [tests/unit/mimlet-validation-messages.test.ts:67](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-validation-messages.test.ts#L67) | Cannot verify valibot#pipe ~run |
| 41 | `VALIBOT-007` | [tests/unit/mimlet-validation-messages.test.ts:68](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-validation-messages.test.ts#L68) | Cannot verify valibot#pipe ~run |
| 42 | `VALIBOT-007` | [tests/unit/session-identity.test.ts:189](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/session-identity.test.ts#L189) | Cannot verify valibot#pipe ~run |
| 43 | `VALIBOT-007` | [tests/unit/session-identity.test.ts:253](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/session-identity.test.ts#L253) | Cannot verify valibot#pipe ~run |
| 44 | `VALIBOT-008` | [tests/compatibility/standard-libraries/runtime.test.mjs:31](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L31) | Unresolved argument of valibot#pipe |
| 45 | `VALIBOT-008` | [tests/compatibility/standard-libraries/runtime.test.mjs:32](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L32) | Unresolved argument of valibot#pipe |
| 46 | `VALIBOT-008` | [tests/compatibility/standard-libraries/runtime.test.mjs:82](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L82) | Unresolved argument of valibot#pipe |
| 47 | `VALIBOT-008` | [tests/compatibility/standard-libraries/runtime.test.mjs:100](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L100) | Unresolved argument of valibot#pipe |
| 48 | `VALIBOT-008` | [tests/compatibility/standard-libraries/runtime.test.mjs:109](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L109) | Unresolved argument of valibot#pipe |
| 49 | `VALIBOT-008` | [tests/compatibility/standard-libraries/runtime.test.mjs:110](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L110) | Unresolved argument of valibot#pipe |
| 50 | `VALIBOT-008` | [tests/compatibility/standard-libraries/runtime.test.mjs:111](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L111) | Unresolved argument of valibot#pipe |
| 51 | `VALIBOT-008` | [tests/compatibility/standard-libraries/runtime.test.mjs:112](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L112) | Unresolved argument of valibot#pipe |
| 52 | `VALIBOT-008` | [tests/compatibility/standard-libraries/runtime.test.mjs:113](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L113) | Unresolved argument of valibot#pipe |
| 53 | `VALIBOT-008` | [tests/compatibility/standard-libraries/runtime.test.mjs:122](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L122) | Unresolved argument of valibot#pipe |
| 54 | `VALIBOT-008` | [tests/compatibility/standard-libraries/runtime.test.mjs:129](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L129) | Unresolved argument of valibot#pipe |
| 55 | `VALIBOT-008` | [tests/compatibility/standard-libraries/runtime.test.mjs:132](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L132) | Unresolved argument of valibot#pipe |
| 56 | `VALIBOT-008` | [tests/compatibility/standard-libraries/runtime.test.mjs:149](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L149) | Unresolved argument of valibot#pipe |
| 57 | `VALIBOT-008` | [tests/compatibility/standard-libraries/runtime.test.mjs:163](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L163) | Unresolved argument of valibot#pipe |
| 58 | `VALIBOT-008` | [tests/compatibility/standard-libraries/runtime.test.mjs:236](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L236) | Unresolved argument of valibot#pipe |
| 59 | `VALIBOT-008` | [tests/compatibility/standard-libraries/runtime.test.mjs:237](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L237) | Unresolved argument of valibot#pipe |
| 60 | `VALIBOT-008` | [tests/compatibility/standard-libraries/runtime.test.mjs:240](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L240) | Unresolved argument of valibot#pipe |
| 61 | `VALIBOT-008` | [tests/compatibility/standard-libraries/sdk-conformance.test.mjs:11](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/sdk-conformance.test.mjs#L11) | Unresolved argument of valibot#pipe |
| 62 | `VALIBOT-008` | [tests/compatibility/standard-libraries/types.mts:14](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/types.mts#L14) | Unresolved argument of valibot#pipe |
| 63 | `VALIBOT-008` | [tests/compatibility/standard-libraries/types.mts:54](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/types.mts#L54) | Unresolved argument of valibot#pipe |
| 64 | `VALIBOT-008` | [tests/compatibility/standard-libraries/types.mts:67](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/types.mts#L67) | Unresolved argument of valibot#pipe |
| 65 | `VALIBOT-008` | [tests/unit/docs-sandbox.test.ts:336](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/docs-sandbox.test.ts#L336) | Unresolved argument of valibot#pipe |
| 66 | `VALIBOT-008` | [tests/unit/mimlet-fluent.test.ts:104](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-fluent.test.ts#L104) | Unresolved argument of valibot#pipe |
| 67 | `VALIBOT-008` | [tests/unit/mimlet-valibot.test.ts:7](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L7) | Unresolved argument of valibot#pipe |
| 68 | `VALIBOT-008` | [tests/unit/mimlet-valibot.test.ts:15](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L15) | Unresolved argument of valibot#pipe |
| 69 | `VALIBOT-008` | [tests/unit/mimlet-valibot.test.ts:27](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L27) | Unresolved argument of valibot#pipe |
| 70 | `VALIBOT-008` | [tests/unit/mimlet-valibot.test.ts:28](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L28) | Unresolved argument of valibot#pipe |
| 71 | `VALIBOT-008` | [tests/unit/mimlet-valibot.test.ts:29](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L29) | Unresolved argument of valibot#pipe |
| 72 | `VALIBOT-008` | [tests/unit/mimlet-valibot.test.ts:30](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L30) | Unresolved argument of valibot#pipe |
| 73 | `VALIBOT-008` | [tests/unit/mimlet-valibot.test.ts:31](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L31) | Unresolved argument of valibot#pipe |
| 74 | `VALIBOT-008` | [tests/unit/mimlet-valibot.test.ts:32](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L32) | Unresolved argument of valibot#pipe |
| 75 | `VALIBOT-008` | [tests/unit/mimlet-valibot.test.ts:42](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L42) | Unresolved argument of valibot#pipe |
| 76 | `VALIBOT-008` | [tests/unit/mimlet-valibot.test.ts:59](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L59) | Unresolved argument of valibot#pipe |
| 77 | `VALIBOT-008` | [tests/unit/mimlet-valibot.test.ts:65](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L65) | Unresolved argument of valibot#pipe |
| 78 | `VALIBOT-008` | [tests/unit/mimlet-validation-messages.test.ts:67](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-validation-messages.test.ts#L67) | Unresolved argument of valibot#pipe |
| 79 | `VALIBOT-008` | [tests/unit/mimlet-validation-messages.test.ts:68](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-validation-messages.test.ts#L68) | Unresolved argument of valibot#pipe |
| 80 | `VALIBOT-008` | [tests/unit/session-identity.test.ts:189](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/session-identity.test.ts#L189) | Unresolved argument of valibot#pipe |
| 81 | `VALIBOT-008` | [tests/unit/session-identity.test.ts:253](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/session-identity.test.ts#L253) | Unresolved argument of valibot#pipe |
| 82 | `VALIBOT-009` | [tests/compatibility/standard-libraries/runtime.test.mjs:129](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L129) | Unresolved argument of valibot#regex |
| 83 | `VALIBOT-009` | [tests/unit/docs-sandbox.test.ts:336](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/docs-sandbox.test.ts#L336) | Unresolved argument of valibot#regex |
| 84 | `VALIBOT-010` | [tests/compatibility/standard-libraries/runtime.test.mjs:31](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L31) | Unresolved argument of valibot#minLength |
| 85 | `VALIBOT-011` | [tests/compatibility/standard-libraries/runtime.test.mjs:259](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L259) | Unresolved argument of valibot#union |
| 86 | `VALIBOT-013` | [tests/compatibility/standard-libraries/runtime.test.mjs:237](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L237) | Unresolved argument of valibot#transform |
| 87 | `VALIBOT-013` | [tests/compatibility/standard-libraries/sdk-conformance.test.mjs:11](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/sdk-conformance.test.mjs#L11) | Unresolved argument of valibot#transform |
| 88 | `VALIBOT-013` | [tests/compatibility/standard-libraries/types.mts:14](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/types.mts#L14) | Unresolved argument of valibot#transform |
| 89 | `VALIBOT-013` | [tests/compatibility/standard-libraries/types.mts:54](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/types.mts#L54) | Unresolved argument of valibot#transform |
| 90 | `VALIBOT-013` | [tests/unit/mimlet-fluent.test.ts:104](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-fluent.test.ts#L104) | Unresolved argument of valibot#transform |
| 91 | `VALIBOT-013` | [tests/unit/mimlet-valibot.test.ts:7](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-valibot.test.ts#L7) | Unresolved argument of valibot#transform |
| 92 | `VALIBOT-015` | [tests/compatibility/standard-libraries/runtime.test.mjs:33](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L33) | Cannot verify valibot#optional ~run |
| 93 | `VALIBOT-015` | [tests/compatibility/standard-libraries/runtime.test.mjs:111](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L111) | Cannot verify valibot#optional ~run |
| 94 | `VALIBOT-015` | [tests/compatibility/standard-libraries/runtime.test.mjs:112](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L112) | Cannot verify valibot#array ~run |
| 95 | `VALIBOT-015` | [tests/compatibility/standard-libraries/runtime.test.mjs:164](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L164) | Cannot verify valibot#optional ~run |
| 96 | `VALIBOT-015` | [tests/compatibility/standard-libraries/types.mts:55](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/types.mts#L55) | Cannot verify valibot#exactOptional ~run |
| 97 | `VALIBOT-015` | [tests/compatibility/standard-libraries/types.mts:56](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/types.mts#L56) | Cannot verify valibot#optional ~run |
| 98 | `VALIBOT-015` | [tests/unit/mimlet-validation-messages.test.ts:68](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/unit/mimlet-validation-messages.test.ts#L68) | Cannot verify valibot#array ~run |
| 99 | `VALIBOT-016` | [tests/compatibility/standard-libraries/runtime.test.mjs:30](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L30) | Unresolved argument of valibot#object |
| 100 | `VALIBOT-016` | [tests/compatibility/standard-libraries/runtime.test.mjs:245](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L245) | Unresolved argument of valibot#looseObject |
| 101 | `VALIBOT-016` | [tests/compatibility/standard-libraries/runtime.test.mjs:245](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L245) | Unresolved argument of valibot#strictObject |
| 102 | `VALIBOT-016` | [tests/compatibility/standard-libraries/runtime.test.mjs:259](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L259) | Unresolved argument of valibot#object |
| 103 | `ZOD-015` | [tests/compatibility/zod/runtime.test.mjs:314](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/zod/runtime.test.mjs#L314) | Unresolved argument of zod#z.union |
| 104 | `ZOD-027` | [tests/compatibility/standard-libraries/runtime.test.mjs:16](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L16) | Unresolved argument of zod#z.object |
| 105 | `ZOD-027` | [tests/compatibility/zod/runtime.test.mjs:314](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/zod/runtime.test.mjs#L314) | Unresolved argument of zod#z.object |
| 106 | `ZOD-056` | [tests/compatibility/standard-libraries/runtime.test.mjs:17](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L17) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 107 | `ZOD-056` | [tests/compatibility/standard-libraries/runtime.test.mjs:18](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L18) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 108 | `ZOD-056` | [tests/compatibility/standard-libraries/runtime.test.mjs:19](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/runtime.test.mjs#L19) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 109 | `ZOD-056` | [tests/compatibility/standard-libraries/sdk-conformance.test.mjs:9](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/standard-libraries/sdk-conformance.test.mjs#L9) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 110 | `ZOD-056` | [tests/compatibility/zod/runtime.test.mjs:314](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/zod/runtime.test.mjs#L314) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 111 | `ZOD-056` | [tests/compatibility/zod/runtime.test.mjs:314](https://github.com/JeffreyNijs/mimlet/blob/da9e74404828573a470c86606ddf62ca29a33422/tests/compatibility/zod/runtime.test.mjs#L314) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.6 | 0 | 426 | 9 | 0 |
| `valibot` | 1.5.0 | 0 | 31 | 99 | 0 |
| `graphql` | 17.0.2 | 0 | 8 | 3 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 7 |
| `vue` | 3.5.43 | 0 | 2 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **467** | **111** | **7** |

<details>
<summary>Results by rule (36 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 0 | 2 | 0 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 2 | 0 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 2 | 0 | 0 |
| [`GRAPHQL-019`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L36-L45) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-020`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L171-L173) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-021`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/execute.ts#L725-L752) | 0 | 0 | 1 | 0 |
| [`GRAPHQL-022`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/ExecutionArgs.ts#L23-L27) | 0 | 1 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 2 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 38 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 38 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 2 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 2 | 1 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 0 | 1 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 3 | 6 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 7 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 26 | 4 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 4 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 2 |
| [`VUE-011`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiAsyncComponent.ts#L47-L65) | 0 | 2 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 3 | 0 | 0 |
| [`ZOD-007`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2581-L2595) | 0 | 5 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 1 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 2 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 142 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 9 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 27 | 0 | 0 |
| [`ZOD-035`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2044-L2054) | 0 | 1 | 0 | 0 |
| [`ZOD-037`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2044-L2054) | 0 | 1 | 0 | 0 |
| [`ZOD-039`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2079-L2088) | 0 | 2 | 0 | 0 |
| [`ZOD-049`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L561-L574) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 226 | 6 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 44 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@axe-core/playwright`, `@changesets/cli`, `@eslint/js`, `@faker-js/faker`, `@hey-api/openapi-ts`, `@nestjs/common`, `@nestjs/common-12`, `@playwright/test`, `@resvg/resvg-js`, `@sinclair/typebox`, `@types/node`, `@types/qs`, `@types/semver`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@valibot/to-json-schema`, `@vitest/coverage-v8`, `ajv`, `ajv-formats`, `arktype`, `avsc`, `class-transformer`, `class-validator`, `effect`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `fast-check`, `json-schema-faker`, `json-schema-to-typescript`, `msw`, `prettier`, `protobufjs`, `publint`, `qs`, `reflect-metadata`, `semver`, `tsup`, `turbo`, `typebox`, `typescript`, `vitepress`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/JeffreyNijs/mimlet.git
cd mimlet
git checkout da9e74404828573a470c86606ddf62ca29a33422
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
