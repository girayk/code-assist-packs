# nuxt/scripts

The scan reported no problems. 276 of the 743 checks stayed open.

| | |
|---|---|
| Project | [nuxt/scripts](https://github.com/nuxt/scripts), "Load third-party scripts with better performance, privacy and DX in Nuxt Apps." |
| Commit | [`8cc1efe`](https://github.com/nuxt/scripts/tree/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 373 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 743 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 467 | The code follows the rule |
| Open | 276 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **743** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nuxt__scripts.csv](nuxt__scripts.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 274 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **276** | |

<details>
<summary>All 276 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NUXT-006` | [packages/script/src/runtime/utils.ts:85](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/utils.ts#L85) | A condition decides whether nuxt/app#createError runs |
| 2 | `VALIBOT-006` | [packages/script/src/runtime/utils.ts:35](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/utils.ts#L35) | A condition decides whether valibot#parse runs |
| 3 | `VALIBOT-007` | [packages/script/src/runtime/registry/schemas.ts:56](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L56) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [packages/script/src/runtime/registry/schemas.ts:82](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L82) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [packages/script/src/runtime/registry/schemas.ts:97](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L97) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [packages/script/src/runtime/registry/schemas.ts:302](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L302) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [packages/script/src/runtime/registry/schemas.ts:951](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L951) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [packages/script/src/runtime/registry/schemas.ts:951](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L951) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [packages/script/src/runtime/registry/schemas.ts:951](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L951) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [packages/script/src/runtime/registry/schemas.ts:980](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L980) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [packages/script/src/runtime/registry/schemas.ts:1114](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1114) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [packages/script/src/runtime/registry/schemas.ts:1143](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1143) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [packages/script/src/runtime/registry/schemas.ts:1219](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1219) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-007` | [packages/script/src/runtime/registry/schemas.ts:1225](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1225) | Cannot verify valibot#pipe ~run |
| 15 | `VALIBOT-007` | [packages/script/src/runtime/registry/schemas.ts:1391](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1391) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-008` | [packages/script/src/runtime/registry/schemas.ts:56](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L56) | Unresolved argument of valibot#pipe |
| 17 | `VALIBOT-008` | [packages/script/src/runtime/registry/schemas.ts:82](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L82) | Unresolved argument of valibot#pipe |
| 18 | `VALIBOT-008` | [packages/script/src/runtime/registry/schemas.ts:97](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L97) | Unresolved argument of valibot#pipe |
| 19 | `VALIBOT-008` | [packages/script/src/runtime/registry/schemas.ts:302](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L302) | Unresolved argument of valibot#pipe |
| 20 | `VALIBOT-008` | [packages/script/src/runtime/registry/schemas.ts:951](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L951) | Unresolved argument of valibot#pipe |
| 21 | `VALIBOT-008` | [packages/script/src/runtime/registry/schemas.ts:951](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L951) | Unresolved argument of valibot#pipe |
| 22 | `VALIBOT-008` | [packages/script/src/runtime/registry/schemas.ts:951](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L951) | Unresolved argument of valibot#pipe |
| 23 | `VALIBOT-008` | [packages/script/src/runtime/registry/schemas.ts:980](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L980) | Unresolved argument of valibot#pipe |
| 24 | `VALIBOT-008` | [packages/script/src/runtime/registry/schemas.ts:1114](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1114) | Unresolved argument of valibot#pipe |
| 25 | `VALIBOT-008` | [packages/script/src/runtime/registry/schemas.ts:1143](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1143) | Unresolved argument of valibot#pipe |
| 26 | `VALIBOT-008` | [packages/script/src/runtime/registry/schemas.ts:1219](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1219) | Unresolved argument of valibot#pipe |
| 27 | `VALIBOT-008` | [packages/script/src/runtime/registry/schemas.ts:1225](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1225) | Unresolved argument of valibot#pipe |
| 28 | `VALIBOT-008` | [packages/script/src/runtime/registry/schemas.ts:1391](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1391) | Unresolved argument of valibot#pipe |
| 29 | `VALIBOT-009` | [packages/script/src/runtime/registry/schemas.ts:1391](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1391) | Unresolved argument of valibot#regex |
| 30 | `VALIBOT-015` | [packages/script/src/runtime/registry/plausible-analytics.ts:7](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/plausible-analytics.ts#L7) | Cannot verify valibot#record ~run |
| 31 | `VALIBOT-015` | [packages/script/src/runtime/registry/plausible-analytics.ts:7](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/plausible-analytics.ts#L7) | Cannot verify valibot#optional ~run |
| 32 | `VALIBOT-015` | [packages/script/src/runtime/registry/plausible-analytics.ts:8](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/plausible-analytics.ts#L8) | Cannot verify valibot#optional ~run |
| 33 | `VALIBOT-015` | [packages/script/src/runtime/registry/plausible-analytics.ts:9](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/plausible-analytics.ts#L9) | Cannot verify valibot#optional ~run |
| 34 | `VALIBOT-015` | [packages/script/src/runtime/registry/plausible-analytics.ts:10](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/plausible-analytics.ts#L10) | Cannot verify valibot#array ~run |
| 35 | `VALIBOT-015` | [packages/script/src/runtime/registry/plausible-analytics.ts:10](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/plausible-analytics.ts#L10) | Cannot verify valibot#optional ~run |
| 36 | `VALIBOT-015` | [packages/script/src/runtime/registry/plausible-analytics.ts:12](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/plausible-analytics.ts#L12) | Cannot verify valibot#optional ~run |
| 37 | `VALIBOT-015` | [packages/script/src/runtime/registry/plausible-analytics.ts:13](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/plausible-analytics.ts#L13) | Cannot verify valibot#optional ~run |
| 38 | `VALIBOT-015` | [packages/script/src/runtime/registry/plausible-analytics.ts:14](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/plausible-analytics.ts#L14) | Cannot verify valibot#optional ~run |
| 39 | `VALIBOT-015` | [packages/script/src/runtime/registry/plausible-analytics.ts:15](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/plausible-analytics.ts#L15) | Cannot verify valibot#optional ~run |
| 40 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:11](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L11) | Cannot verify valibot#optional ~run |
| 41 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:12](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L12) | Cannot verify valibot#optional ~run |
| 42 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:13](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L13) | Cannot verify valibot#optional ~run |
| 43 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:14](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L14) | Cannot verify valibot#optional ~run |
| 44 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:15](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L15) | Cannot verify valibot#optional ~run |
| 45 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:16](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L16) | Cannot verify valibot#optional ~run |
| 46 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:17](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L17) | Cannot verify valibot#optional ~run |
| 47 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:18](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L18) | Cannot verify valibot#optional ~run |
| 48 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:19](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L19) | Cannot verify valibot#array ~run |
| 49 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:19](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L19) | Cannot verify valibot#optional ~run |
| 50 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:28](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L28) | Cannot verify valibot#optional ~run |
| 51 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:37](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L37) | Cannot verify valibot#optional ~run |
| 52 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:42](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L42) | Cannot verify valibot#optional ~run |
| 53 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:47](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L47) | Cannot verify valibot#optional ~run |
| 54 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:69](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L69) | Cannot verify valibot#optional ~run |
| 55 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:74](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L74) | Cannot verify valibot#optional ~run |
| 56 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:89](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L89) | Cannot verify valibot#record ~run |
| 57 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:89](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L89) | Cannot verify valibot#optional ~run |
| 58 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:105](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L105) | Cannot verify valibot#optional ~run |
| 59 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:118](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L118) | Cannot verify valibot#optional ~run |
| 60 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:119](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L119) | Cannot verify valibot#optional ~run |
| 61 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:126](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L126) | Cannot verify valibot#optional ~run |
| 62 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:132](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L132) | Cannot verify valibot#optional ~run |
| 63 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:138](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L138) | Cannot verify valibot#optional ~run |
| 64 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:154](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L154) | Cannot verify valibot#optional ~run |
| 65 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:159](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L159) | Cannot verify valibot#optional ~run |
| 66 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:163](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L163) | Cannot verify valibot#optional ~run |
| 67 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:170](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L170) | Cannot verify valibot#optional ~run |
| 68 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:176](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L176) | Cannot verify valibot#optional ~run |
| 69 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:182](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L182) | Cannot verify valibot#optional ~run |
| 70 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:187](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L187) | Cannot verify valibot#optional ~run |
| 71 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:191](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L191) | Cannot verify valibot#optional ~run |
| 72 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:195](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L195) | Cannot verify valibot#optional ~run |
| 73 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:199](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L199) | Cannot verify valibot#optional ~run |
| 74 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:203](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L203) | Cannot verify valibot#optional ~run |
| 75 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:207](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L207) | Cannot verify valibot#optional ~run |
| 76 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:211](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L211) | Cannot verify valibot#optional ~run |
| 77 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:215](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L215) | Cannot verify valibot#optional ~run |
| 78 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:219](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L219) | Cannot verify valibot#optional ~run |
| 79 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:223](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L223) | Cannot verify valibot#optional ~run |
| 80 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:228](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L228) | Cannot verify valibot#optional ~run |
| 81 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:232](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L232) | Cannot verify valibot#optional ~run |
| 82 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:236](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L236) | Cannot verify valibot#optional ~run |
| 83 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:240](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L240) | Cannot verify valibot#optional ~run |
| 84 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:244](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L244) | Cannot verify valibot#optional ~run |
| 85 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:248](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L248) | Cannot verify valibot#optional ~run |
| 86 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:252](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L252) | Cannot verify valibot#optional ~run |
| 87 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:257](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L257) | Cannot verify valibot#optional ~run |
| 88 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:261](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L261) | Cannot verify valibot#optional ~run |
| 89 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:266](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L266) | Cannot verify valibot#optional ~run |
| 90 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:270](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L270) | Cannot verify valibot#optional ~run |
| 91 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:274](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L274) | Cannot verify valibot#optional ~run |
| 92 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:278](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L278) | Cannot verify valibot#optional ~run |
| 93 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:282](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L282) | Cannot verify valibot#optional ~run |
| 94 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:286](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L286) | Cannot verify valibot#optional ~run |
| 95 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:290](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L290) | Cannot verify valibot#optional ~run |
| 96 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:308](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L308) | Cannot verify valibot#optional ~run |
| 97 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:313](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L313) | Cannot verify valibot#optional ~run |
| 98 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:319](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L319) | Cannot verify valibot#optional ~run |
| 99 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:324](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L324) | Cannot verify valibot#optional ~run |
| 100 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:329](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L329) | Cannot verify valibot#optional ~run |
| 101 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:342](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L342) | Cannot verify valibot#optional ~run |
| 102 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:347](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L347) | Cannot verify valibot#optional ~run |
| 103 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:352](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L352) | Cannot verify valibot#optional ~run |
| 104 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:357](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L357) | Cannot verify valibot#optional ~run |
| 105 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:365](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L365) | Cannot verify valibot#optional ~run |
| 106 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:371](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L371) | Cannot verify valibot#optional ~run |
| 107 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:380](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L380) | Cannot verify valibot#optional ~run |
| 108 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:386](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L386) | Cannot verify valibot#optional ~run |
| 109 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:393](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L393) | Cannot verify valibot#array ~run |
| 110 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:393](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L393) | Cannot verify valibot#optional ~run |
| 111 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:406](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L406) | Cannot verify valibot#array ~run |
| 112 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:406](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L406) | Cannot verify valibot#optional ~run |
| 113 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:411](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L411) | Cannot verify valibot#optional ~run |
| 114 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:416](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L416) | Cannot verify valibot#optional ~run |
| 115 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:422](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L422) | Cannot verify valibot#optional ~run |
| 116 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:435](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L435) | Cannot verify valibot#optional ~run |
| 117 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:439](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L439) | Cannot verify valibot#optional ~run |
| 118 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:444](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L444) | Cannot verify valibot#optional ~run |
| 119 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:458](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L458) | Cannot verify valibot#optional ~run |
| 120 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:463](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L463) | Cannot verify valibot#optional ~run |
| 121 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:468](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L468) | Cannot verify valibot#optional ~run |
| 122 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:474](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L474) | Cannot verify valibot#optional ~run |
| 123 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:479](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L479) | Cannot verify valibot#optional ~run |
| 124 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:484](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L484) | Cannot verify valibot#optional ~run |
| 125 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:489](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L489) | Cannot verify valibot#optional ~run |
| 126 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:494](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L494) | Cannot verify valibot#array ~run |
| 127 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:494](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L494) | Cannot verify valibot#optional ~run |
| 128 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:500](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L500) | Cannot verify valibot#optional ~run |
| 129 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:518](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L518) | Cannot verify valibot#optional ~run |
| 130 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:524](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L524) | Cannot verify valibot#optional ~run |
| 131 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:530](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L530) | Cannot verify valibot#optional ~run |
| 132 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:533](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L533) | Cannot verify valibot#optional ~run |
| 133 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:539](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L539) | Cannot verify valibot#optional ~run |
| 134 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:545](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L545) | Cannot verify valibot#optional ~run |
| 135 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:548](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L548) | Cannot verify valibot#optional ~run |
| 136 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:554](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L554) | Cannot verify valibot#optional ~run |
| 137 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:557](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L557) | Cannot verify valibot#optional ~run |
| 138 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:566](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L566) | Cannot verify valibot#array ~run |
| 139 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:566](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L566) | Cannot verify valibot#optional ~run |
| 140 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:579](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L579) | Cannot verify valibot#optional ~run |
| 141 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:593](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L593) | Cannot verify valibot#optional ~run |
| 142 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:598](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L598) | Cannot verify valibot#optional ~run |
| 143 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:610](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L610) | Cannot verify valibot#optional ~run |
| 144 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:614](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L614) | Cannot verify valibot#optional ~run |
| 145 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:618](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L618) | Cannot verify valibot#optional ~run |
| 146 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:622](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L622) | Cannot verify valibot#optional ~run |
| 147 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:627](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L627) | Cannot verify valibot#optional ~run |
| 148 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:632](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L632) | Cannot verify valibot#optional ~run |
| 149 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:637](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L637) | Cannot verify valibot#optional ~run |
| 150 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:647](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L647) | Cannot verify valibot#optional ~run |
| 151 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:652](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L652) | Cannot verify valibot#optional ~run |
| 152 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:658](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L658) | Cannot verify valibot#optional ~run |
| 153 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:662](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L662) | Cannot verify valibot#optional ~run |
| 154 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:666](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L666) | Cannot verify valibot#optional ~run |
| 155 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:670](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L670) | Cannot verify valibot#optional ~run |
| 156 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:675](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L675) | Cannot verify valibot#optional ~run |
| 157 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:683](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L683) | Cannot verify valibot#optional ~run |
| 158 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:697](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L697) | Cannot verify valibot#optional ~run |
| 159 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:704](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L704) | Cannot verify valibot#optional ~run |
| 160 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:717](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L717) | Cannot verify valibot#optional ~run |
| 161 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:722](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L722) | Cannot verify valibot#optional ~run |
| 162 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:730](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L730) | Cannot verify valibot#optional ~run |
| 163 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:740](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L740) | Cannot verify valibot#optional ~run |
| 164 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:744](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L744) | Cannot verify valibot#optional ~run |
| 165 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:747](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L747) | Cannot verify valibot#optional ~run |
| 166 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:756](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L756) | Cannot verify valibot#optional ~run |
| 167 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:771](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L771) | Cannot verify valibot#optional ~run |
| 168 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:776](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L776) | Cannot verify valibot#optional ~run |
| 169 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:781](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L781) | Cannot verify valibot#optional ~run |
| 170 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:786](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L786) | Cannot verify valibot#optional ~run |
| 171 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:791](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L791) | Cannot verify valibot#optional ~run |
| 172 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:795](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L795) | Cannot verify valibot#optional ~run |
| 173 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:800](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L800) | Cannot verify valibot#record ~run |
| 174 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:800](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L800) | Cannot verify valibot#optional ~run |
| 175 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:807](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L807) | Cannot verify valibot#optional ~run |
| 176 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:829](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L829) | Cannot verify valibot#optional ~run |
| 177 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:834](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L834) | Cannot verify valibot#optional ~run |
| 178 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:839](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L839) | Cannot verify valibot#optional ~run |
| 179 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:844](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L844) | Cannot verify valibot#optional ~run |
| 180 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:857](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L857) | Cannot verify valibot#optional ~run |
| 181 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:862](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L862) | Cannot verify valibot#optional ~run |
| 182 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:866](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L866) | Cannot verify valibot#optional ~run |
| 183 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:870](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L870) | Cannot verify valibot#optional ~run |
| 184 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:874](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L874) | Cannot verify valibot#optional ~run |
| 185 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:878](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L878) | Cannot verify valibot#optional ~run |
| 186 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:882](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L882) | Cannot verify valibot#optional ~run |
| 187 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:886](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L886) | Cannot verify valibot#array ~run |
| 188 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:886](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L886) | Cannot verify valibot#optional ~run |
| 189 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:890](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L890) | Cannot verify valibot#array ~run |
| 190 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:890](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L890) | Cannot verify valibot#optional ~run |
| 191 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:894](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L894) | Cannot verify valibot#optional ~run |
| 192 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:898](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L898) | Cannot verify valibot#optional ~run |
| 193 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:904](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L904) | Cannot verify valibot#optional ~run |
| 194 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:919](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L919) | Cannot verify valibot#optional ~run |
| 195 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:932](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L932) | Cannot verify valibot#optional ~run |
| 196 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:937](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L937) | Cannot verify valibot#optional ~run |
| 197 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:938](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L938) | Cannot verify valibot#optional ~run |
| 198 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:951](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L951) | Cannot verify valibot#array ~run |
| 199 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:962](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L962) | Cannot verify valibot#optional ~run |
| 200 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:972](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L972) | Cannot verify valibot#optional ~run |
| 201 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:987](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L987) | Cannot verify valibot#optional ~run |
| 202 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:991](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L991) | Cannot verify valibot#optional ~run |
| 203 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1001](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1001) | Cannot verify valibot#optional ~run |
| 204 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1006](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1006) | Cannot verify valibot#optional ~run |
| 205 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1007](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1007) | Cannot verify valibot#optional ~run |
| 206 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1008](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1008) | Cannot verify valibot#optional ~run |
| 207 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1009](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1009) | Cannot verify valibot#optional ~run |
| 208 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1010](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1010) | Cannot verify valibot#optional ~run |
| 209 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1012](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1012) | Cannot verify valibot#record ~run |
| 210 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1012](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1012) | Cannot verify valibot#optional ~run |
| 211 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1018](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1018) | Cannot verify valibot#optional ~run |
| 212 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1019](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1019) | Cannot verify valibot#optional ~run |
| 213 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1020](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1020) | Cannot verify valibot#optional ~run |
| 214 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1021](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1021) | Cannot verify valibot#optional ~run |
| 215 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1022](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1022) | Cannot verify valibot#optional ~run |
| 216 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1023](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1023) | Cannot verify valibot#optional ~run |
| 217 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1029](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1029) | Cannot verify valibot#optional ~run |
| 218 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1030](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1030) | Cannot verify valibot#optional ~run |
| 219 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1031](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1031) | Cannot verify valibot#optional ~run |
| 220 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1032](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1032) | Cannot verify valibot#optional ~run |
| 221 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1033](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1033) | Cannot verify valibot#optional ~run |
| 222 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1034](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1034) | Cannot verify valibot#optional ~run |
| 223 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1041](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1041) | Cannot verify valibot#optional ~run |
| 224 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1054](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1054) | Cannot verify valibot#optional ~run |
| 225 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1061](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1061) | Cannot verify valibot#optional ~run |
| 226 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1065](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1065) | Cannot verify valibot#optional ~run |
| 227 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1069](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1069) | Cannot verify valibot#optional ~run |
| 228 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1073](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1073) | Cannot verify valibot#optional ~run |
| 229 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1077](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1077) | Cannot verify valibot#optional ~run |
| 230 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1081](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1081) | Cannot verify valibot#optional ~run |
| 231 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1085](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1085) | Cannot verify valibot#optional ~run |
| 232 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1089](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1089) | Cannot verify valibot#optional ~run |
| 233 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1093](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1093) | Cannot verify valibot#optional ~run |
| 234 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1097](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1097) | Cannot verify valibot#optional ~run |
| 235 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1101](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1101) | Cannot verify valibot#optional ~run |
| 236 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1105](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1105) | Cannot verify valibot#optional ~run |
| 237 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1120](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1120) | Cannot verify valibot#optional ~run |
| 238 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1126](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1126) | Cannot verify valibot#optional ~run |
| 239 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1138](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1138) | Cannot verify valibot#optional ~run |
| 240 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1143](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1143) | Cannot verify valibot#optional ~run |
| 241 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1148](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1148) | Cannot verify valibot#optional ~run |
| 242 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1153](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1153) | Cannot verify valibot#optional ~run |
| 243 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1158](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1158) | Cannot verify valibot#optional ~run |
| 244 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1162](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1162) | Cannot verify valibot#optional ~run |
| 245 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1167](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1167) | Cannot verify valibot#optional ~run |
| 246 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1171](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1171) | Cannot verify valibot#optional ~run |
| 247 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1176](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1176) | Cannot verify valibot#optional ~run |
| 248 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1180](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1180) | Cannot verify valibot#optional ~run |
| 249 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1192](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1192) | Cannot verify valibot#optional ~run |
| 250 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1203](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1203) | Cannot verify valibot#optional ~run |
| 251 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1210](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1210) | Cannot verify valibot#optional ~run |
| 252 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1238](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1238) | Cannot verify valibot#optional ~run |
| 253 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1246](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1246) | Cannot verify valibot#optional ~run |
| 254 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1252](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1252) | Cannot verify valibot#optional ~run |
| 255 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1266](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1266) | Cannot verify valibot#optional ~run |
| 256 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1273](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1273) | Cannot verify valibot#optional ~run |
| 257 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1280](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1280) | Cannot verify valibot#array ~run |
| 258 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1280](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1280) | Cannot verify valibot#optional ~run |
| 259 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1286](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1286) | Cannot verify valibot#optional ~run |
| 260 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1293](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1293) | Cannot verify valibot#optional ~run |
| 261 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1310](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1310) | Cannot verify valibot#optional ~run |
| 262 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1315](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1315) | Cannot verify valibot#optional ~run |
| 263 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1323](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1323) | Cannot verify valibot#optional ~run |
| 264 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1328](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1328) | Cannot verify valibot#optional ~run |
| 265 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1335](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1335) | Cannot verify valibot#optional ~run |
| 266 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1340](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1340) | Cannot verify valibot#optional ~run |
| 267 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1345](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1345) | Cannot verify valibot#optional ~run |
| 268 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1358](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1358) | Cannot verify valibot#optional ~run |
| 269 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1366](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1366) | Cannot verify valibot#optional ~run |
| 270 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1372](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1372) | Cannot verify valibot#optional ~run |
| 271 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1377](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1377) | Cannot verify valibot#optional ~run |
| 272 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1382](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1382) | Cannot verify valibot#optional ~run |
| 273 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1397](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1397) | Cannot verify valibot#optional ~run |
| 274 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1402](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1402) | Cannot verify valibot#optional ~run |
| 275 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1408](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1408) | Cannot verify valibot#record ~run |
| 276 | `VALIBOT-015` | [packages/script/src/runtime/registry/schemas.ts:1408](https://github.com/nuxt/scripts/blob/8cc1efe9e0af80d5824a4cb4b80149a9df1c932f/packages/script/src/runtime/registry/schemas.ts#L1408) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.6.0 | 0 | 98 | 275 | 0 |
| `vitest` | 5.1.2 | 0 | 328 | 0 | 0 |
| `nuxt` | 4.7.1 | 0 | 22 | 1 | 0 |
| `vue` | 3.5.47 | 0 | 18 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **467** | **276** | **0** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 2 | 0 | 0 |
| [`NUXT-006`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/error.ts#L57-L70) | 0 | 0 | 1 | 0 |
| [`NUXT-007`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/index.ts#L6-L8) | 0 | 20 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 13 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 13 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 1 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 11 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 33 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 247 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 54 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 32 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 115 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 42 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 133 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 2 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 4 | 0 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 7 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 5 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **Version not found.** The lock file does not show a usable version of `nuxt`, `tailwindcss`, `vue`, so their rules did not run.
- **No rule pack.** 62 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@antfu/eslint-config`, `@googlemaps/markerclusterer`, `@nuxt/devtools-kit`, `@nuxt/fonts`, `@nuxt/kit`, `@nuxt/module-builder`, `@nuxt/test-utils`, `@nuxt/ui`, `@nuxtjs/partytown`, `@oxc-project/types`, `@paypal/paypal-js`, `@shikijs/langs`, `@shikijs/themes`, `@speedcurve/lux`, `@types/geojson`, `@types/google.maps`, `@types/jest-image-snapshot`, `@types/leaflet`, `@types/node`, `@types/semver`, `@types/youtube`, `@typescript/native`, `@unhead/vue`, `@vimeo/player`, `@vue/test-utils`, `@vueuse/core`, `@vueuse/shared`, `bumpp`, `consola`, `defu`, `eslint`, `eslint-plugin-harlanzw`, `h3`, `h3-next`, `happy-dom`, `jest-image-snapshot`, `lru-cache`, `magic-string`, `magicast`, `maplibre-gl`, `miniflare`, `ofetch`, `ohash`, `oxc-walker`, `pathe`, `playwright-core`, `posthog-js`, `rollup`, `semver`, `shiki`, `sirv`, `std-env`, `tsdown`, `typescript`, `ufo`, `ultrahtml`, `unbuild`, `unhead`, `unimport`, `unplugin`, `unstorage`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nuxt/scripts.git
cd scripts
git checkout 8cc1efe9e0af80d5824a4cb4b80149a9df1c932f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
