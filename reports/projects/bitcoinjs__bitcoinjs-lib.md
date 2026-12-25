# bitcoinjs/bitcoinjs-lib

The scan reported no problems. 157 of the 205 checks stayed open.

| | |
|---|---|
| Project | [bitcoinjs/bitcoinjs-lib](https://github.com/bitcoinjs/bitcoinjs-lib), "Client-side Bitcoin JavaScript library" |
| Commit | [`213563f`](https://github.com/bitcoinjs/bitcoinjs-lib/tree/213563ff6b6ee363541449ebc0f6927d4d556921) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 119 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 205 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 48 | The code follows the rule |
| Open | 157 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **205** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bitcoinjs__bitcoinjs-lib.csv](bitcoinjs__bitcoinjs-lib.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 157 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **157** | |

<details>
<summary>All 157 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/esm/address.js:98](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/address.js#L98) | Cannot verify valibot#parse ~run |
| 2 | `VALIBOT-006` | [src/esm/block.js:62](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/block.js#L62) | Cannot verify valibot#parse ~run |
| 3 | `VALIBOT-006` | [src/esm/bufferutils.js:52](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/bufferutils.js#L52) | Cannot verify valibot#parse ~run |
| 4 | `VALIBOT-006` | [src/esm/bufferutils.js:107](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/bufferutils.js#L107) | Cannot verify valibot#parse ~run |
| 5 | `VALIBOT-006` | [src/esm/payments/embed.js:18](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/embed.js#L18) | Cannot verify valibot#parse ~run |
| 6 | `VALIBOT-006` | [src/esm/payments/embed.js:43](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/embed.js#L43) | Cannot verify valibot#is ~run |
| 7 | `VALIBOT-006` | [src/esm/payments/p2ms.js:49](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2ms.js#L49) | Cannot verify valibot#parse ~run |
| 8 | `VALIBOT-006` | [src/esm/payments/p2pk.js:22](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2pk.js#L22) | Cannot verify valibot#parse ~run |
| 9 | `VALIBOT-006` | [src/esm/payments/p2pkh.js:29](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2pkh.js#L29) | Cannot verify valibot#parse ~run |
| 10 | `VALIBOT-006` | [src/esm/payments/p2sh.js:25](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2sh.js#L25) | Cannot verify valibot#parse ~run |
| 11 | `VALIBOT-006` | [src/esm/payments/p2tr.js:45](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2tr.js#L45) | Cannot verify valibot#parse ~run |
| 12 | `VALIBOT-006` | [src/esm/payments/p2wpkh.js:26](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2wpkh.js#L26) | Cannot verify valibot#parse ~run |
| 13 | `VALIBOT-006` | [src/esm/payments/p2wsh.js:45](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2wsh.js#L45) | Cannot verify valibot#parse ~run |
| 14 | `VALIBOT-006` | [src/esm/script.js:29](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/script.js#L29) | Cannot verify valibot#is ~run |
| 15 | `VALIBOT-006` | [src/esm/script.js:42](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/script.js#L42) | Cannot verify valibot#is ~run |
| 16 | `VALIBOT-006` | [src/esm/script.js:51](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/script.js#L51) | Cannot verify valibot#is ~run |
| 17 | `VALIBOT-006` | [src/esm/script.js:90](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/script.js#L90) | Cannot verify valibot#is ~run |
| 18 | `VALIBOT-006` | [src/esm/script.js:110](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/script.js#L110) | Cannot verify valibot#parse ~run |
| 19 | `VALIBOT-006` | [src/esm/script.js:152](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/script.js#L152) | Cannot verify valibot#parse ~run |
| 20 | `VALIBOT-006` | [src/esm/script.js:211](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/script.js#L211) | Cannot verify valibot#parse ~run |
| 21 | `VALIBOT-006` | [src/esm/script.js:220](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/script.js#L220) | Cannot verify valibot#parse ~run |
| 22 | `VALIBOT-006` | [src/esm/script.js:234](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/script.js#L234) | Cannot verify valibot#parse ~run |
| 23 | `VALIBOT-006` | [src/esm/script\_signature.js:60](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/script_signature.js#L60) | Cannot verify valibot#parse ~run |
| 24 | `VALIBOT-006` | [src/esm/transaction.js:107](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/transaction.js#L107) | Cannot verify valibot#parse ~run |
| 25 | `VALIBOT-006` | [src/esm/transaction.js:123](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/transaction.js#L123) | Cannot verify valibot#parse ~run |
| 26 | `VALIBOT-006` | [src/esm/transaction.js:147](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/transaction.js#L147) | Cannot verify valibot#parse ~run |
| 27 | `VALIBOT-006` | [src/esm/transaction.js:226](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/transaction.js#L226) | Cannot verify valibot#parse ~run |
| 28 | `VALIBOT-006` | [src/esm/transaction.js:284](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/transaction.js#L284) | Cannot verify valibot#parse ~run |
| 29 | `VALIBOT-006` | [src/esm/transaction.js:412](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/transaction.js#L412) | Cannot verify valibot#parse ~run |
| 30 | `VALIBOT-006` | [src/esm/transaction.js:504](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/transaction.js#L504) | Cannot verify valibot#parse ~run |
| 31 | `VALIBOT-006` | [src/esm/transaction.js:508](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/transaction.js#L508) | Cannot verify valibot#parse ~run |
| 32 | `VALIBOT-006` | [test/types.spec.ts:12](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/test/types.spec.ts#L12) | Cannot verify valibot#is ~run |
| 33 | `VALIBOT-006` | [test/types.spec.ts:13](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/test/types.spec.ts#L13) | Cannot verify valibot#is ~run |
| 34 | `VALIBOT-006` | [test/types.spec.ts:18](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/test/types.spec.ts#L18) | Cannot verify valibot#parse ~run |
| 35 | `VALIBOT-006` | [test/types.spec.ts:25](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/test/types.spec.ts#L25) | Cannot verify valibot#parse ~run |
| 36 | `VALIBOT-006` | [test/types.spec.ts:34](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/test/types.spec.ts#L34) | Cannot verify valibot#parse ~run |
| 37 | `VALIBOT-006` | [test/types.spec.ts:38](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/test/types.spec.ts#L38) | Cannot verify valibot#parse ~run |
| 38 | `VALIBOT-006` | [test/types.spec.ts:55](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/test/types.spec.ts#L55) | Cannot verify valibot#is ~run |
| 39 | `VALIBOT-006` | [ts\_src/address.ts:143](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/address.ts#L143) | Cannot verify valibot#parse ~run |
| 40 | `VALIBOT-006` | [ts\_src/block.ts:79](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/block.ts#L79) | Cannot verify valibot#parse ~run |
| 41 | `VALIBOT-006` | [ts\_src/bufferutils.ts:57](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/bufferutils.ts#L57) | Cannot verify valibot#parse ~run |
| 42 | `VALIBOT-006` | [ts\_src/bufferutils.ts:122](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/bufferutils.ts#L122) | Cannot verify valibot#parse ~run |
| 43 | `VALIBOT-006` | [ts\_src/payments/embed.ts:22](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/embed.ts#L22) | Cannot verify valibot#parse ~run |
| 44 | `VALIBOT-006` | [ts\_src/payments/embed.ts:51](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/embed.ts#L51) | Cannot verify valibot#is ~run |
| 45 | `VALIBOT-006` | [ts\_src/payments/p2ms.ts:54](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2ms.ts#L54) | Cannot verify valibot#parse ~run |
| 46 | `VALIBOT-006` | [ts\_src/payments/p2pk.ts:25](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2pk.ts#L25) | Cannot verify valibot#parse ~run |
| 47 | `VALIBOT-006` | [ts\_src/payments/p2pkh.ts:33](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2pkh.ts#L33) | Cannot verify valibot#parse ~run |
| 48 | `VALIBOT-006` | [ts\_src/payments/p2sh.ts:34](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2sh.ts#L34) | Cannot verify valibot#parse ~run |
| 49 | `VALIBOT-006` | [ts\_src/payments/p2tr.ts:50](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2tr.ts#L50) | Cannot verify valibot#parse ~run |
| 50 | `VALIBOT-006` | [ts\_src/payments/p2wpkh.ts:31](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2wpkh.ts#L31) | Cannot verify valibot#parse ~run |
| 51 | `VALIBOT-006` | [ts\_src/payments/p2wsh.ts:51](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2wsh.ts#L51) | Cannot verify valibot#parse ~run |
| 52 | `VALIBOT-006` | [ts\_src/script.ts:34](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/script.ts#L34) | Cannot verify valibot#is ~run |
| 53 | `VALIBOT-006` | [ts\_src/script.ts:48](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/script.ts#L48) | Cannot verify valibot#is ~run |
| 54 | `VALIBOT-006` | [ts\_src/script.ts:58](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/script.ts#L58) | Cannot verify valibot#is ~run |
| 55 | `VALIBOT-006` | [ts\_src/script.ts:104](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/script.ts#L104) | Cannot verify valibot#is ~run |
| 56 | `VALIBOT-006` | [ts\_src/script.ts:127](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/script.ts#L127) | Cannot verify valibot#parse ~run |
| 57 | `VALIBOT-006` | [ts\_src/script.ts:181](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/script.ts#L181) | Cannot verify valibot#parse ~run |
| 58 | `VALIBOT-006` | [ts\_src/script.ts:252](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/script.ts#L252) | Cannot verify valibot#parse ~run |
| 59 | `VALIBOT-006` | [ts\_src/script.ts:263](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/script.ts#L263) | Cannot verify valibot#parse ~run |
| 60 | `VALIBOT-006` | [ts\_src/script.ts:281](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/script.ts#L281) | Cannot verify valibot#parse ~run |
| 61 | `VALIBOT-006` | [ts\_src/script\_signature.ts:71](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/script_signature.ts#L71) | Cannot verify valibot#parse ~run |
| 62 | `VALIBOT-006` | [ts\_src/transaction.ts:140](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/transaction.ts#L140) | Cannot verify valibot#parse ~run |
| 63 | `VALIBOT-006` | [ts\_src/transaction.ts:164](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/transaction.ts#L164) | Cannot verify valibot#parse ~run |
| 64 | `VALIBOT-006` | [ts\_src/transaction.ts:191](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/transaction.ts#L191) | Cannot verify valibot#parse ~run |
| 65 | `VALIBOT-006` | [ts\_src/transaction.ts:286](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/transaction.ts#L286) | Cannot verify valibot#parse ~run |
| 66 | `VALIBOT-006` | [ts\_src/transaction.ts:367](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/transaction.ts#L367) | Cannot verify valibot#parse ~run |
| 67 | `VALIBOT-006` | [ts\_src/transaction.ts:518](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/transaction.ts#L518) | Cannot verify valibot#parse ~run |
| 68 | `VALIBOT-006` | [ts\_src/transaction.ts:631](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/transaction.ts#L631) | Cannot verify valibot#parse ~run |
| 69 | `VALIBOT-006` | [ts\_src/transaction.ts:637](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/transaction.ts#L637) | Cannot verify valibot#parse ~run |
| 70 | `VALIBOT-007` | [src/esm/script.js:51](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/script.js#L51) | Cannot verify valibot#pipe ~run |
| 71 | `VALIBOT-007` | [src/esm/types.js:8](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/types.js#L8) | Cannot verify valibot#pipe ~run |
| 72 | `VALIBOT-007` | [src/esm/types.js:59](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/types.js#L59) | Cannot verify valibot#pipe ~run |
| 73 | `VALIBOT-007` | [src/esm/types.js:60](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/types.js#L60) | Cannot verify valibot#pipe ~run |
| 74 | `VALIBOT-007` | [src/esm/types.js:66](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/types.js#L66) | Cannot verify valibot#pipe ~run |
| 75 | `VALIBOT-007` | [src/esm/types.js:72](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/types.js#L72) | Cannot verify valibot#pipe ~run |
| 76 | `VALIBOT-007` | [ts\_src/script.ts:59](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/script.ts#L59) | Cannot verify valibot#pipe ~run |
| 77 | `VALIBOT-007` | [ts\_src/types.ts:10](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/types.ts#L10) | Cannot verify valibot#pipe ~run |
| 78 | `VALIBOT-007` | [ts\_src/types.ts:94](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/types.ts#L94) | Cannot verify valibot#pipe ~run |
| 79 | `VALIBOT-007` | [ts\_src/types.ts:95](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/types.ts#L95) | Cannot verify valibot#pipe ~run |
| 80 | `VALIBOT-007` | [ts\_src/types.ts:101](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/types.ts#L101) | Cannot verify valibot#pipe ~run |
| 81 | `VALIBOT-007` | [ts\_src/types.ts:107](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/types.ts#L107) | Cannot verify valibot#pipe ~run |
| 82 | `VALIBOT-008` | [src/esm/script.js:51](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/script.js#L51) | Unresolved argument of valibot#pipe |
| 83 | `VALIBOT-008` | [src/esm/types.js:8](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/types.js#L8) | Unresolved argument of valibot#pipe |
| 84 | `VALIBOT-008` | [src/esm/types.js:59](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/types.js#L59) | Unresolved argument of valibot#pipe |
| 85 | `VALIBOT-008` | [src/esm/types.js:60](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/types.js#L60) | Unresolved argument of valibot#pipe |
| 86 | `VALIBOT-008` | [src/esm/types.js:66](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/types.js#L66) | Unresolved argument of valibot#pipe |
| 87 | `VALIBOT-008` | [src/esm/types.js:72](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/types.js#L72) | Unresolved argument of valibot#pipe |
| 88 | `VALIBOT-008` | [ts\_src/script.ts:59](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/script.ts#L59) | Unresolved argument of valibot#pipe |
| 89 | `VALIBOT-008` | [ts\_src/types.ts:10](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/types.ts#L10) | Unresolved argument of valibot#pipe |
| 90 | `VALIBOT-008` | [ts\_src/types.ts:94](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/types.ts#L94) | Unresolved argument of valibot#pipe |
| 91 | `VALIBOT-008` | [ts\_src/types.ts:95](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/types.ts#L95) | Unresolved argument of valibot#pipe |
| 92 | `VALIBOT-008` | [ts\_src/types.ts:101](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/types.ts#L101) | Unresolved argument of valibot#pipe |
| 93 | `VALIBOT-008` | [ts\_src/types.ts:107](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/types.ts#L107) | Unresolved argument of valibot#pipe |
| 94 | `VALIBOT-009` | [src/esm/types.js:59](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/types.js#L59) | Unresolved argument of valibot#regex |
| 95 | `VALIBOT-009` | [ts\_src/types.ts:94](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/types.ts#L94) | Unresolved argument of valibot#regex |
| 96 | `VALIBOT-010` | [src/esm/types.js:8](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/types.js#L8) | Unresolved argument of valibot#length |
| 97 | `VALIBOT-010` | [ts\_src/types.ts:10](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/types.ts#L10) | Unresolved argument of valibot#length |
| 98 | `VALIBOT-015` | [src/esm/block.js:62](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/block.js#L62) | Cannot verify valibot#array ~run |
| 99 | `VALIBOT-015` | [src/esm/payments/embed.js:23](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/embed.js#L23) | Cannot verify valibot#array ~run |
| 100 | `VALIBOT-015` | [src/esm/payments/p2ms.js:56](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2ms.js#L56) | Cannot verify valibot#array ~run |
| 101 | `VALIBOT-015` | [src/esm/payments/p2ms.js:57](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2ms.js#L57) | Cannot verify valibot#array ~run |
| 102 | `VALIBOT-015` | [src/esm/payments/p2sh.js:37](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2sh.js#L37) | Cannot verify valibot#array ~run |
| 103 | `VALIBOT-015` | [src/esm/payments/p2sh.js:41](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2sh.js#L41) | Cannot verify valibot#array ~run |
| 104 | `VALIBOT-015` | [src/esm/payments/p2tr.js:59](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2tr.js#L59) | Cannot verify valibot#array ~run |
| 105 | `VALIBOT-015` | [src/esm/payments/p2tr.js:65](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2tr.js#L65) | Cannot verify valibot#array ~run |
| 106 | `VALIBOT-015` | [src/esm/payments/p2wpkh.js:36](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2wpkh.js#L36) | Cannot verify valibot#array ~run |
| 107 | `VALIBOT-015` | [src/esm/payments/p2wsh.js:55](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2wsh.js#L55) | Cannot verify valibot#array ~run |
| 108 | `VALIBOT-015` | [src/esm/payments/p2wsh.js:58](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2wsh.js#L58) | Cannot verify valibot#array ~run |
| 109 | `VALIBOT-015` | [src/esm/script.js:20](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/script.js#L20) | Cannot verify valibot#array ~run |
| 110 | `VALIBOT-015` | [src/esm/transaction.js:127](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/transaction.js#L127) | Cannot verify valibot#optional ~run |
| 111 | `VALIBOT-015` | [src/esm/transaction.js:127](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/transaction.js#L127) | Cannot verify valibot#nullable ~run |
| 112 | `VALIBOT-015` | [src/esm/transaction.js:128](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/transaction.js#L128) | Cannot verify valibot#optional ~run |
| 113 | `VALIBOT-015` | [src/esm/transaction.js:128](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/transaction.js#L128) | Cannot verify valibot#nullable ~run |
| 114 | `VALIBOT-015` | [src/esm/transaction.js:287](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/transaction.js#L287) | Cannot verify valibot#array ~run |
| 115 | `VALIBOT-015` | [src/esm/transaction.js:288](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/transaction.js#L288) | Cannot verify valibot#array ~run |
| 116 | `VALIBOT-015` | [src/esm/transaction.js:508](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/transaction.js#L508) | Cannot verify valibot#array ~run |
| 117 | `VALIBOT-015` | [src/esm/types.js:80](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/types.js#L80) | Cannot verify valibot#nullish ~run |
| 118 | `VALIBOT-015` | [ts\_src/block.ts:79](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/block.ts#L79) | Cannot verify valibot#array ~run |
| 119 | `VALIBOT-015` | [ts\_src/payments/embed.ts:27](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/embed.ts#L27) | Cannot verify valibot#array ~run |
| 120 | `VALIBOT-015` | [ts\_src/payments/p2ms.ts:61](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2ms.ts#L61) | Cannot verify valibot#array ~run |
| 121 | `VALIBOT-015` | [ts\_src/payments/p2ms.ts:66](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2ms.ts#L66) | Cannot verify valibot#array ~run |
| 122 | `VALIBOT-015` | [ts\_src/payments/p2sh.ts:48](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2sh.ts#L48) | Cannot verify valibot#array ~run |
| 123 | `VALIBOT-015` | [ts\_src/payments/p2sh.ts:52](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2sh.ts#L52) | Cannot verify valibot#array ~run |
| 124 | `VALIBOT-015` | [ts\_src/payments/p2tr.ts:64](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2tr.ts#L64) | Cannot verify valibot#array ~run |
| 125 | `VALIBOT-015` | [ts\_src/payments/p2tr.ts:70](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2tr.ts#L70) | Cannot verify valibot#array ~run |
| 126 | `VALIBOT-015` | [ts\_src/payments/p2wpkh.ts:46](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2wpkh.ts#L46) | Cannot verify valibot#array ~run |
| 127 | `VALIBOT-015` | [ts\_src/payments/p2wsh.ts:63](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2wsh.ts#L63) | Cannot verify valibot#array ~run |
| 128 | `VALIBOT-015` | [ts\_src/payments/p2wsh.ts:66](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2wsh.ts#L66) | Cannot verify valibot#array ~run |
| 129 | `VALIBOT-015` | [ts\_src/script.ts:24](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/script.ts#L24) | Cannot verify valibot#array ~run |
| 130 | `VALIBOT-015` | [ts\_src/transaction.ts:168](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/transaction.ts#L168) | Cannot verify valibot#optional ~run |
| 131 | `VALIBOT-015` | [ts\_src/transaction.ts:168](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/transaction.ts#L168) | Cannot verify valibot#nullable ~run |
| 132 | `VALIBOT-015` | [ts\_src/transaction.ts:169](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/transaction.ts#L169) | Cannot verify valibot#optional ~run |
| 133 | `VALIBOT-015` | [ts\_src/transaction.ts:169](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/transaction.ts#L169) | Cannot verify valibot#nullable ~run |
| 134 | `VALIBOT-015` | [ts\_src/transaction.ts:370](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/transaction.ts#L370) | Cannot verify valibot#array ~run |
| 135 | `VALIBOT-015` | [ts\_src/transaction.ts:371](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/transaction.ts#L371) | Cannot verify valibot#array ~run |
| 136 | `VALIBOT-015` | [ts\_src/transaction.ts:637](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/transaction.ts#L637) | Cannot verify valibot#array ~run |
| 137 | `VALIBOT-015` | [ts\_src/types.ts:116](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/types.ts#L116) | Cannot verify valibot#nullish ~run |
| 138 | `VALIBOT-016` | [src/esm/types.js:78](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/types.js#L78) | Unresolved argument of valibot#object |
| 139 | `VALIBOT-016` | [ts\_src/types.ts:114](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/types.ts#L114) | Unresolved argument of valibot#object |
| 140 | `VALIBOT-017` | [src/esm/payments/embed.js:19](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/embed.js#L19) | Cannot verify valibot#partial ~run |
| 141 | `VALIBOT-017` | [src/esm/payments/p2ms.js:50](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2ms.js#L50) | Cannot verify valibot#partial ~run |
| 142 | `VALIBOT-017` | [src/esm/payments/p2pk.js:23](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2pk.js#L23) | Cannot verify valibot#partial ~run |
| 143 | `VALIBOT-017` | [src/esm/payments/p2pkh.js:30](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2pkh.js#L30) | Cannot verify valibot#partial ~run |
| 144 | `VALIBOT-017` | [src/esm/payments/p2sh.js:26](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2sh.js#L26) | Cannot verify valibot#partial ~run |
| 145 | `VALIBOT-017` | [src/esm/payments/p2sh.js:32](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2sh.js#L32) | Cannot verify valibot#partial ~run |
| 146 | `VALIBOT-017` | [src/esm/payments/p2tr.js:46](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2tr.js#L46) | Cannot verify valibot#partial ~run |
| 147 | `VALIBOT-017` | [src/esm/payments/p2tr.js:61](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2tr.js#L61) | Cannot verify valibot#partial ~run |
| 148 | `VALIBOT-017` | [src/esm/payments/p2wpkh.js:27](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/src/esm/payments/p2wpkh.js#L27) | Cannot verify valibot#partial ~run |
| 149 | `VALIBOT-017` | [ts\_src/payments/embed.ts:23](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/embed.ts#L23) | Cannot verify valibot#partial ~run |
| 150 | `VALIBOT-017` | [ts\_src/payments/p2ms.ts:55](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2ms.ts#L55) | Cannot verify valibot#partial ~run |
| 151 | `VALIBOT-017` | [ts\_src/payments/p2pk.ts:26](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2pk.ts#L26) | Cannot verify valibot#partial ~run |
| 152 | `VALIBOT-017` | [ts\_src/payments/p2pkh.ts:34](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2pkh.ts#L34) | Cannot verify valibot#partial ~run |
| 153 | `VALIBOT-017` | [ts\_src/payments/p2sh.ts:35](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2sh.ts#L35) | Cannot verify valibot#partial ~run |
| 154 | `VALIBOT-017` | [ts\_src/payments/p2sh.ts:43](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2sh.ts#L43) | Cannot verify valibot#partial ~run |
| 155 | `VALIBOT-017` | [ts\_src/payments/p2tr.ts:51](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2tr.ts#L51) | Cannot verify valibot#partial ~run |
| 156 | `VALIBOT-017` | [ts\_src/payments/p2tr.ts:66](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2tr.ts#L66) | Cannot verify valibot#partial ~run |
| 157 | `VALIBOT-017` | [ts\_src/payments/p2wpkh.ts:32](https://github.com/bitcoinjs/bitcoinjs-lib/blob/213563ff6b6ee363541449ebc0f6927d4d556921/ts_src/payments/p2wpkh.ts#L32) | Cannot verify valibot#partial ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.2.0 | 0 | 48 | 157 | 0 |
| **Total** | | **0** | **48** | **157** | **0** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 69 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 12 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 12 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 2 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 0 | 2 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 6 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 40 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 42 | 2 | 0 |
| [`VALIBOT-017`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/partial/partial.ts#L280-L298) | 0 | 0 | 18 | 0 |

</details>

## Not covered

- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@eslint/js`, `@noble/hashes`, `@types/bs58`, `@types/bs58check`, `@types/mocha`, `@types/node`, `@types/proxyquire`, `@types/randombytes`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `bech32`, `better-npm-audit`, `bip174`, `bip32`, `bip39`, `bip65`, `bip68`, `bs58`, `bs58check`, `c8`, `dhttp`, `ecpair`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `hoodwink`, `minimaldata`, `mocha`, `prettier`, `proxyquire`, `randombytes`, `regtest-client`, `rimraf`, `tiny-secp256k1`, `tsx`, `typedoc`, `typescript`, `uint8array-tools`, `varuint-bitcoin`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bitcoinjs/bitcoinjs-lib.git
cd bitcoinjs-lib
git checkout 213563ff6b6ee363541449ebc0f6927d4d556921
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
