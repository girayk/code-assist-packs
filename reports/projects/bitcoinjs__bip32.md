# bitcoinjs/bip32

The scan reported no problems. 44 of the 52 checks stayed open.

| | |
|---|---|
| Project | [bitcoinjs/bip32](https://github.com/bitcoinjs/bip32), "A BIP32 compatible library" |
| Commit | [`c8042b8`](https://github.com/bitcoinjs/bip32/tree/c8042b82bf85fd4b67e840fb16475dfad2c30edc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 18 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 52 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 8 | The code follows the rule |
| Open | 44 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **52** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bitcoinjs__bip32.csv](bitcoinjs__bip32.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 44 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **44** | |

<details>
<summary>All 44 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/esm/bip32.js:98](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/bip32.js#L98) | Cannot verify valibot#parse ~run |
| 2 | `VALIBOT-006` | [src/esm/bip32.js:167](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/bip32.js#L167) | Cannot verify valibot#parse ~run |
| 3 | `VALIBOT-006` | [src/esm/bip32.js:215](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/bip32.js#L215) | Cannot verify valibot#parse ~run |
| 4 | `VALIBOT-006` | [src/esm/bip32.js:221](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/bip32.js#L221) | Cannot verify valibot#parse ~run |
| 5 | `VALIBOT-006` | [src/esm/bip32.js:321](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/bip32.js#L321) | Cannot verify valibot#parse ~run |
| 6 | `VALIBOT-006` | [src/esm/bip32.js:322](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/bip32.js#L322) | Cannot verify valibot#parse ~run |
| 7 | `VALIBOT-006` | [src/esm/bip32.js:332](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/bip32.js#L332) | Cannot verify valibot#parse ~run |
| 8 | `VALIBOT-006` | [src/esm/bip32.js:333](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/bip32.js#L333) | Cannot verify valibot#parse ~run |
| 9 | `VALIBOT-006` | [src/esm/bip32.js:341](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/bip32.js#L341) | Cannot verify valibot#parse ~run |
| 10 | `VALIBOT-006` | [ts-src/bip32.ts:194](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/bip32.ts#L194) | Cannot verify valibot#parse ~run |
| 11 | `VALIBOT-006` | [ts-src/bip32.ts:288](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/bip32.ts#L288) | Cannot verify valibot#parse ~run |
| 12 | `VALIBOT-006` | [ts-src/bip32.ts:359](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/bip32.ts#L359) | Cannot verify valibot#parse ~run |
| 13 | `VALIBOT-006` | [ts-src/bip32.ts:366](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/bip32.ts#L366) | Cannot verify valibot#parse ~run |
| 14 | `VALIBOT-006` | [ts-src/bip32.ts:507](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/bip32.ts#L507) | Cannot verify valibot#parse ~run |
| 15 | `VALIBOT-006` | [ts-src/bip32.ts:508](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/bip32.ts#L508) | Cannot verify valibot#parse ~run |
| 16 | `VALIBOT-006` | [ts-src/bip32.ts:541](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/bip32.ts#L541) | Cannot verify valibot#parse ~run |
| 17 | `VALIBOT-006` | [ts-src/bip32.ts:542](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/bip32.ts#L542) | Cannot verify valibot#parse ~run |
| 18 | `VALIBOT-006` | [ts-src/bip32.ts:561](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/bip32.ts#L561) | Cannot verify valibot#parse ~run |
| 19 | `VALIBOT-007` | [src/esm/types.js:2](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/types.js#L2) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-007` | [src/esm/types.js:3](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/types.js#L3) | Cannot verify valibot#pipe ~run |
| 21 | `VALIBOT-007` | [src/esm/types.js:4](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/types.js#L4) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-007` | [src/esm/types.js:5](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/types.js#L5) | Cannot verify valibot#pipe ~run |
| 23 | `VALIBOT-007` | [src/esm/types.js:6](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/types.js#L6) | Cannot verify valibot#pipe ~run |
| 24 | `VALIBOT-007` | [src/esm/types.js:14](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/types.js#L14) | Cannot verify valibot#pipe ~run |
| 25 | `VALIBOT-007` | [ts-src/types.ts:3](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/types.ts#L3) | Cannot verify valibot#pipe ~run |
| 26 | `VALIBOT-007` | [ts-src/types.ts:10](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/types.ts#L10) | Cannot verify valibot#pipe ~run |
| 27 | `VALIBOT-007` | [ts-src/types.ts:17](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/types.ts#L17) | Cannot verify valibot#pipe ~run |
| 28 | `VALIBOT-007` | [ts-src/types.ts:24](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/types.ts#L24) | Cannot verify valibot#pipe ~run |
| 29 | `VALIBOT-007` | [ts-src/types.ts:29](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/types.ts#L29) | Cannot verify valibot#pipe ~run |
| 30 | `VALIBOT-007` | [ts-src/types.ts:42](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/types.ts#L42) | Cannot verify valibot#pipe ~run |
| 31 | `VALIBOT-008` | [src/esm/types.js:2](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/types.js#L2) | Unresolved argument of valibot#pipe |
| 32 | `VALIBOT-008` | [src/esm/types.js:3](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/types.js#L3) | Unresolved argument of valibot#pipe |
| 33 | `VALIBOT-008` | [src/esm/types.js:4](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/types.js#L4) | Unresolved argument of valibot#pipe |
| 34 | `VALIBOT-008` | [src/esm/types.js:5](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/types.js#L5) | Unresolved argument of valibot#pipe |
| 35 | `VALIBOT-008` | [src/esm/types.js:6](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/types.js#L6) | Unresolved argument of valibot#pipe |
| 36 | `VALIBOT-008` | [src/esm/types.js:14](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/types.js#L14) | Unresolved argument of valibot#pipe |
| 37 | `VALIBOT-008` | [ts-src/types.ts:3](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/types.ts#L3) | Unresolved argument of valibot#pipe |
| 38 | `VALIBOT-008` | [ts-src/types.ts:10](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/types.ts#L10) | Unresolved argument of valibot#pipe |
| 39 | `VALIBOT-008` | [ts-src/types.ts:17](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/types.ts#L17) | Unresolved argument of valibot#pipe |
| 40 | `VALIBOT-008` | [ts-src/types.ts:24](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/types.ts#L24) | Unresolved argument of valibot#pipe |
| 41 | `VALIBOT-008` | [ts-src/types.ts:29](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/types.ts#L29) | Unresolved argument of valibot#pipe |
| 42 | `VALIBOT-008` | [ts-src/types.ts:42](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/types.ts#L42) | Unresolved argument of valibot#pipe |
| 43 | `VALIBOT-009` | [src/esm/types.js:14](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/src/esm/types.js#L14) | Unresolved argument of valibot#regex |
| 44 | `VALIBOT-009` | [ts-src/types.ts:44](https://github.com/bitcoinjs/bip32/blob/c8042b82bf85fd4b67e840fb16475dfad2c30edc/ts-src/types.ts#L44) | Unresolved argument of valibot#regex |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.2.0 | 0 | 8 | 44 | 0 |
| **Total** | | **0** | **8** | **44** | **0** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 18 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 12 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 12 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 2 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 4 | 0 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@noble/hashes`, `@scure/base`, `@types/node`, `@types/tape`, `c8`, `prettier`, `tape`, `tiny-secp256k1`, `tslint`, `typescript`, `uint8array-tools`, `wif`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bitcoinjs/bip32.git
cd bip32
git checkout c8042b82bf85fd4b67e840fb16475dfad2c30edc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
