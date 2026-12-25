# josegoval/nif-dni-nie-cif-validation

The scan reported no problems. 69 of the 199 checks stayed open.

| | |
|---|---|
| Project | [josegoval/nif-dni-nie-cif-validation](https://github.com/josegoval/nif-dni-nie-cif-validation), "Validates Spanish NIF, DNI, K/L/M, NIE and CIF numbers against the official rules (BOE, AEAT): 0 dependencies, typed, ESM and CommonJS, input normalization, errors in 5 languages, test-data generators" |
| Commit | [`a359d07`](https://github.com/josegoval/nif-dni-nie-cif-validation/tree/a359d07bc54c4033b3d8f4bc508b4683e0207a21) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 182 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 199 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 74 | The code follows the rule |
| Open | 69 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 56 | The rule does not concern this place or the installed version |
| **Total** | **199** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [josegoval__nif-dni-nie-cif-validation.csv](josegoval__nif-dni-nie-cif-validation.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 69 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **69** | |

<details>
<summary>All 69 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [examples/valibot/index.mjs:16](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/examples/valibot/index.mjs#L16) | Cannot verify valibot#parse ~run |
| 2 | `VALIBOT-006` | [examples/valibot/index.mjs:23](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/examples/valibot/index.mjs#L23) | Cannot verify valibot#safeParse ~run |
| 3 | `VALIBOT-006` | [examples/valibot/index.mjs:37](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/examples/valibot/index.mjs#L37) | Cannot verify valibot#safeParse ~run |
| 4 | `VALIBOT-006` | [examples/valibot/index.mjs:39](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/examples/valibot/index.mjs#L39) | Cannot verify valibot#safeParse ~run |
| 5 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:31](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L31) | Cannot verify valibot#safeParse ~run |
| 6 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:63](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L63) | Cannot verify valibot#parse ~run |
| 7 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:64](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L64) | Cannot verify valibot#safeParse ~run |
| 8 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:71](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L71) | Cannot verify valibot#parse ~run |
| 9 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:75](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L75) | Cannot verify valibot#parse ~run |
| 10 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:76](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L76) | Cannot verify valibot#parse ~run |
| 11 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:123](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L123) | Cannot verify valibot#safeParse ~run |
| 12 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:142](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L142) | Cannot verify valibot#parse ~run |
| 13 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:151](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L151) | Cannot verify valibot#safeParse ~run |
| 14 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:160](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L160) | Cannot verify valibot#safeParse ~run |
| 15 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:234](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L234) | Cannot verify valibot#parse ~run |
| 16 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:235](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L235) | Cannot verify valibot#parse ~run |
| 17 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:242](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L242) | Cannot verify valibot#parse ~run |
| 18 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:247](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L247) | Cannot verify valibot#parse ~run |
| 19 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:249](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L249) | Cannot verify valibot#safeParse ~run |
| 20 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:250](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L250) | Cannot verify valibot#safeParse ~run |
| 21 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:251](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L251) | Cannot verify valibot#parse ~run |
| 22 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:252](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L252) | Cannot verify valibot#safeParse ~run |
| 23 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:258](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L258) | Cannot verify valibot#safeParse ~run |
| 24 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:259](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L259) | Cannot verify valibot#parse ~run |
| 25 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:262](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L262) | Cannot verify valibot#parse ~run |
| 26 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:266](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L266) | Cannot verify valibot#safeParse ~run |
| 27 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:270](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L270) | Cannot verify valibot#safeParse ~run |
| 28 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:275](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L275) | Cannot verify valibot#safeParse ~run |
| 29 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:276](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L276) | Cannot verify valibot#parse ~run |
| 30 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:279](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L279) | Cannot verify valibot#parse ~run |
| 31 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:291](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L291) | Cannot verify valibot#parse ~run |
| 32 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:298](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L298) | Cannot verify valibot#parse ~run |
| 33 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:299](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L299) | Cannot verify valibot#parse ~run |
| 34 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:300](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L300) | Cannot verify valibot#parse ~run |
| 35 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:330](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L330) | Cannot verify valibot#parse ~run |
| 36 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:336](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L336) | Cannot verify valibot#parse ~run |
| 37 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:340](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L340) | Cannot verify valibot#safeParse ~run |
| 38 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:348](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L348) | Cannot verify valibot#parse ~run |
| 39 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:350](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L350) | Cannot verify valibot#parse ~run |
| 40 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:364](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L364) | Cannot verify valibot#parse ~run |
| 41 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:374](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L374) | Cannot verify valibot#parse ~run |
| 42 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:381](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L381) | Cannot verify valibot#safeParse ~run |
| 43 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:400](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L400) | Cannot verify valibot#safeParse ~run |
| 44 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:408](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L408) | Cannot verify valibot#parse ~run |
| 45 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:409](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L409) | Cannot verify valibot#parse ~run |
| 46 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:410](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L410) | Cannot verify valibot#parse ~run |
| 47 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:411](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L411) | Cannot verify valibot#safeParse ~run |
| 48 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:415](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L415) | Cannot verify valibot#parseAsync ~run |
| 49 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:416](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L416) | Cannot verify valibot#parseAsync ~run |
| 50 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:423](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L423) | Cannot verify valibot#parse ~run |
| 51 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:424](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L424) | Cannot verify valibot#safeParse ~run |
| 52 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:425](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L425) | Cannot verify valibot#parse ~run |
| 53 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:433](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L433) | Cannot verify valibot#parse ~run |
| 54 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:438](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L438) | Cannot verify valibot#safeParse ~run |
| 55 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:481](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L481) | Cannot verify valibot#safeParse ~run |
| 56 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:506](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L506) | Cannot verify valibot#safeParse ~run |
| 57 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:523](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L523) | Cannot verify valibot#parse ~run |
| 58 | `VALIBOT-006` | [src/\_\_tests\_\_/valibot.test.ts:554](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L554) | Cannot verify valibot#safeParse ~run |
| 59 | `VALIBOT-007` | [src/\_\_tests\_\_/valibot.test.ts:429](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L429) | Cannot verify valibot#pipe ~run |
| 60 | `VALIBOT-007` | [src/valibot/index.ts:158](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/valibot/index.ts#L158) | Cannot verify valibot#pipe ~run |
| 61 | `VALIBOT-008` | [src/\_\_tests\_\_/valibot.test.ts:429](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L429) | Unresolved argument of valibot#pipe |
| 62 | `VALIBOT-008` | [src/valibot/index.ts:158](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/valibot/index.ts#L158) | Unresolved argument of valibot#pipe |
| 63 | `VALIBOT-015` | [src/\_\_tests\_\_/valibot.test.ts:358](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L358) | Cannot verify valibot#optional ~run |
| 64 | `VALIBOT-015` | [src/\_\_tests\_\_/valibot.test.ts:359](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L359) | Cannot verify valibot#array ~run |
| 65 | `VALIBOT-015` | [src/\_\_tests\_\_/valibot.test.ts:408](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L408) | Cannot verify valibot#optional ~run |
| 66 | `VALIBOT-015` | [src/\_\_tests\_\_/valibot.test.ts:409](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L409) | Cannot verify valibot#nullable ~run |
| 67 | `VALIBOT-015` | [src/\_\_tests\_\_/valibot.test.ts:410](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L410) | Cannot verify valibot#nullable ~run |
| 68 | `VALIBOT-015` | [src/\_\_tests\_\_/valibot.test.ts:411](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L411) | Cannot verify valibot#optional ~run |
| 69 | `VALIBOT-015` | [src/\_\_tests\_\_/valibot.test.ts:544](https://github.com/josegoval/nif-dni-nie-cif-validation/blob/a359d07bc54c4033b3d8f4bc508b4683e0207a21/src/__tests__/valibot.test.ts#L544) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.5.0 | 0 | 7 | 69 | 0 |
| `next` | 16.4.6 | 0 | 20 | 0 | 53 |
| `zod` | 4.6.7 | 0 | 13 | 0 | 0 |
| `vitest` | 5.0.5, 5.1.1 | 0 | 10 | 0 | 0 |
| `@vitejs/plugin-react` | 6.1.2 | 0 | 5 | 0 | 1 |
| `astro` | 7.4.13 | 0 | 6 | 0 | 0 |
| `express` | 5.3.0 | 0 | 5 | 0 | 1 |
| `react-hook-form` | 7.90.0 | 0 | 5 | 0 | 0 |
| `yup` | 1.7.1 | 0 | 1 | 0 | 1 |
| `react` | 19.3.1 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **74** | **69** | **56** |

<details>
<summary>Results by rule (56 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 1 | 0 | 0 |
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 2 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 2 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 1 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 2 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 2 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 1 | 0 | 12 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 2 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 13 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 8 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 2 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 2 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 2 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 4 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 4 | 0 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 4 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 2 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 2 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 2 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 1 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 1 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 1 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 1 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 1 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 58 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 2 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 2 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 1 | 0 | 0 |
| [`VALIBOT-014`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parseAsync.ts#L21-L38) | 0 | 2 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 7 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 5 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 4 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`YUP-003`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L790-L796) | 0 | 0 | 0 | 1 |
| [`YUP-005`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L782-L784) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 6 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 5 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 45 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/starlight`, `@axe-core/playwright`, `@biomejs/biome`, `@commitlint/cli`, `@commitlint/config-conventional`, `@cspell/dict-es-es`, `@fontsource/inter`, `@fontsource/jetbrains-mono`, `@fontsource/space-grotesk`, `@hookform/resolvers`, `@kreyo/nif-validator`, `@maistik/validate-nif`, `@playwright/test`, `@semantic-release/changelog`, `@semantic-release/git`, `@size-limit/esbuild`, `@size-limit/file`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `better-dni`, `cspell`, `dni-js`, `es-check`, `esbuild`, `fast-check`, `husky`, `jsvat`, `nif-v1`, `semantic-release`, `sharp`, `size-limit`, `spain-id`, `starlight-links-validator`, `starlight-typedoc`, `stdnum`, `tinybench`, `typedoc`, `typedoc-plugin-markdown`, `typescript`, `validator`, `webpack`, `webpack-cli`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/josegoval/nif-dni-nie-cif-validation.git
cd nif-dni-nie-cif-validation
git checkout a359d07bc54c4033b3d8f4bc508b4683e0207a21
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
