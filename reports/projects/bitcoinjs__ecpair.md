# bitcoinjs/ecpair

The scan reported no problems. 40 of the 52 checks stayed open.

| | |
|---|---|
| Project | [bitcoinjs/ecpair](https://github.com/bitcoinjs/ecpair), "Client-side Bitcoin JavaScript library ECPair" |
| Commit | [`afcf8fd`](https://github.com/bitcoinjs/ecpair/tree/afcf8fda503154b2c258bf21e045378460c31c2a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 17 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 52 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 12 | The code follows the rule |
| Open | 40 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **52** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bitcoinjs__ecpair.csv](bitcoinjs__ecpair.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 40 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **40** | |

<details>
<summary>All 40 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/esm/ecpair.js:18](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/ecpair.js#L18) | Cannot verify valibot#parse ~run |
| 2 | `VALIBOT-006` | [src/esm/ecpair.js:20](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/ecpair.js#L20) | Cannot verify valibot#parse ~run |
| 3 | `VALIBOT-006` | [src/esm/ecpair.js:36](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/ecpair.js#L36) | Cannot verify valibot#parse ~run |
| 4 | `VALIBOT-006` | [src/esm/ecpair.js:39](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/ecpair.js#L39) | Cannot verify valibot#parse ~run |
| 5 | `VALIBOT-006` | [src/esm/ecpair.js:46](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/ecpair.js#L46) | Cannot verify valibot#parse ~run |
| 6 | `VALIBOT-006` | [src/esm/ecpair.js:82](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/ecpair.js#L82) | Cannot verify valibot#parse ~run |
| 7 | `VALIBOT-006` | [src/esm/ecpair.js:89](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/ecpair.js#L89) | Cannot verify valibot#parse ~run |
| 8 | `VALIBOT-006` | [ts\_src/ecpair.ts:20](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/ecpair.ts#L20) | Cannot verify valibot#parse ~run |
| 9 | `VALIBOT-006` | [ts\_src/ecpair.ts:22](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/ecpair.ts#L22) | Cannot verify valibot#parse ~run |
| 10 | `VALIBOT-006` | [ts\_src/ecpair.ts:108](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/ecpair.ts#L108) | Cannot verify valibot#parse ~run |
| 11 | `VALIBOT-006` | [ts\_src/ecpair.ts:111](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/ecpair.ts#L111) | Cannot verify valibot#parse ~run |
| 12 | `VALIBOT-006` | [ts\_src/ecpair.ts:123](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/ecpair.ts#L123) | Cannot verify valibot#parse ~run |
| 13 | `VALIBOT-006` | [ts\_src/ecpair.ts:170](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/ecpair.ts#L170) | Cannot verify valibot#parse ~run |
| 14 | `VALIBOT-006` | [ts\_src/ecpair.ts:179](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/ecpair.ts#L179) | Cannot verify valibot#parse ~run |
| 15 | `VALIBOT-007` | [src/esm/ecpair.js:14](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/ecpair.js#L14) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [src/esm/types.js:2](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/types.js#L2) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [src/esm/types.js:8](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/types.js#L8) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-007` | [src/esm/types.js:25](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/types.js#L25) | Cannot verify valibot#pipe ~run |
| 19 | `VALIBOT-007` | [ts\_src/ecpair.ts:16](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/ecpair.ts#L16) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-007` | [ts\_src/types.ts:3](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/types.ts#L3) | Cannot verify valibot#pipe ~run |
| 21 | `VALIBOT-007` | [ts\_src/types.ts:10](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/types.ts#L10) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-007` | [ts\_src/types.ts:29](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/types.ts#L29) | Cannot verify valibot#pipe ~run |
| 23 | `VALIBOT-008` | [src/esm/ecpair.js:14](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/ecpair.js#L14) | Unresolved argument of valibot#pipe |
| 24 | `VALIBOT-008` | [src/esm/types.js:2](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/types.js#L2) | Unresolved argument of valibot#pipe |
| 25 | `VALIBOT-008` | [src/esm/types.js:8](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/types.js#L8) | Unresolved argument of valibot#pipe |
| 26 | `VALIBOT-008` | [src/esm/types.js:25](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/types.js#L25) | Unresolved argument of valibot#pipe |
| 27 | `VALIBOT-008` | [ts\_src/ecpair.ts:16](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/ecpair.ts#L16) | Unresolved argument of valibot#pipe |
| 28 | `VALIBOT-008` | [ts\_src/types.ts:3](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/types.ts#L3) | Unresolved argument of valibot#pipe |
| 29 | `VALIBOT-008` | [ts\_src/types.ts:10](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/types.ts#L10) | Unresolved argument of valibot#pipe |
| 30 | `VALIBOT-008` | [ts\_src/types.ts:29](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/types.ts#L29) | Unresolved argument of valibot#pipe |
| 31 | `VALIBOT-015` | [src/esm/ecpair.js:8](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/ecpair.js#L8) | Cannot verify valibot#optional ~run |
| 32 | `VALIBOT-015` | [src/esm/ecpair.js:10](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/ecpair.js#L10) | Cannot verify valibot#optional ~run |
| 33 | `VALIBOT-015` | [src/esm/ecpair.js:11](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/ecpair.js#L11) | Cannot verify valibot#optional ~run |
| 34 | `VALIBOT-015` | [src/esm/ecpair.js:13](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/ecpair.js#L13) | Cannot verify valibot#optional ~run |
| 35 | `VALIBOT-015` | [src/esm/ecpair.js:18](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/src/esm/ecpair.js#L18) | Cannot verify valibot#optional ~run |
| 36 | `VALIBOT-015` | [ts\_src/ecpair.ts:10](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/ecpair.ts#L10) | Cannot verify valibot#optional ~run |
| 37 | `VALIBOT-015` | [ts\_src/ecpair.ts:12](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/ecpair.ts#L12) | Cannot verify valibot#optional ~run |
| 38 | `VALIBOT-015` | [ts\_src/ecpair.ts:13](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/ecpair.ts#L13) | Cannot verify valibot#optional ~run |
| 39 | `VALIBOT-015` | [ts\_src/ecpair.ts:15](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/ecpair.ts#L15) | Cannot verify valibot#optional ~run |
| 40 | `VALIBOT-015` | [ts\_src/ecpair.ts:20](https://github.com/bitcoinjs/ecpair/blob/afcf8fda503154b2c258bf21e045378460c31c2a/ts_src/ecpair.ts#L20) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.2.0 | 0 | 12 | 40 | 0 |
| **Total** | | **0** | **12** | **40** | **0** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 14 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 8 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 8 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 2 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 2 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 2 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 10 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/create-hash`, `@types/mocha`, `@types/node`, `@types/wif`, `c8`, `mocha`, `prettier`, `rimraf`, `tiny-secp256k1`, `tslint`, `tsx`, `typescript`, `uint8array-tools`, `wif`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bitcoinjs/ecpair.git
cd ecpair
git checkout afcf8fda503154b2c258bf21e045378460c31c2a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
