# ap-justin/irs-npos

The scan reported no problems. 23 of the 29 checks stayed open.

| | |
|---|---|
| Project | [ap-justin/irs-npos](https://github.com/ap-justin/irs-npos) |
| Commit | [`1413ecf`](https://github.com/ap-justin/irs-npos/tree/1413ecf619aeb350326a456bcdfe1cac56695be5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 13 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 29 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 6 | The code follows the rule |
| Open | 23 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **29** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ap-justin__irs-npos.csv](ap-justin__irs-npos.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 23 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **23** | |

<details>
<summary>All 23 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/envs.ts:5](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/envs.ts#L5) | Cannot verify valibot#parse ~run |
| 2 | `VALIBOT-006` | [src/parse-bmf.ts:67](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/parse-bmf.ts#L67) | Cannot verify valibot#safeParse ~run |
| 3 | `VALIBOT-006` | [src/parse-pub78.ts:16](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/parse-pub78.ts#L16) | Cannot verify valibot#safeParse ~run |
| 4 | `VALIBOT-007` | [src/envs.ts:3](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/envs.ts#L3) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [src/types/bmf.ts:5](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/types/bmf.ts#L5) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [src/types/bmf.ts:14](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/types/bmf.ts#L14) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [src/types/common.ts:2](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/types/common.ts#L2) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [src/types/common.ts:4](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/types/common.ts#L4) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [src/types/common.ts:11](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/types/common.ts#L11) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [src/types/pub78.ts:10](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/types/pub78.ts#L10) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-008` | [src/envs.ts:3](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/envs.ts#L3) | Unresolved argument of valibot#pipe |
| 12 | `VALIBOT-008` | [src/types/bmf.ts:5](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/types/bmf.ts#L5) | Unresolved argument of valibot#pipe |
| 13 | `VALIBOT-008` | [src/types/bmf.ts:14](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/types/bmf.ts#L14) | Unresolved argument of valibot#pipe |
| 14 | `VALIBOT-008` | [src/types/common.ts:2](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/types/common.ts#L2) | Unresolved argument of valibot#pipe |
| 15 | `VALIBOT-008` | [src/types/common.ts:4](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/types/common.ts#L4) | Unresolved argument of valibot#pipe |
| 16 | `VALIBOT-008` | [src/types/common.ts:11](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/types/common.ts#L11) | Unresolved argument of valibot#pipe |
| 17 | `VALIBOT-008` | [src/types/pub78.ts:10](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/types/pub78.ts#L10) | Unresolved argument of valibot#pipe |
| 18 | `VALIBOT-009` | [src/types/common.ts:11](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/types/common.ts#L11) | Unresolved argument of valibot#regex |
| 19 | `VALIBOT-015` | [src/types/bmf.ts:6](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/types/bmf.ts#L6) | Cannot verify valibot#optional ~run |
| 20 | `VALIBOT-015` | [src/types/common.ts:5](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/types/common.ts#L5) | Cannot verify valibot#optional ~run |
| 21 | `VALIBOT-015` | [src/types/pub78.ts:9](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/types/pub78.ts#L9) | Cannot verify valibot#optional ~run |
| 22 | `VALIBOT-017` | [src/types/bmf.ts:4](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/types/bmf.ts#L4) | Cannot verify valibot#fallback ~run |
| 23 | `VALIBOT-017` | [src/types/common.ts:3](https://github.com/ap-justin/irs-npos/blob/1413ecf619aeb350326a456bcdfe1cac56695be5/src/types/common.ts#L3) | Cannot verify valibot#fallback ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.0.0-rc.3 | 0 | 6 | 23 | 0 |
| `axios` | 1.8.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **6** | **23** | **0** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 3 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 7 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 7 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 1 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 1 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 3 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 3 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 2 | 0 | 0 |
| [`VALIBOT-017`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/partial/partial.ts#L280-L298) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `axios` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 9 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@types/bun`, `@types/cli-progress`, `@types/papaparse`, `@types/unzipper`, `cli-progress`, `mongodb`, `papaparse`, `unzipper`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ap-justin/irs-npos.git
cd irs-npos
git checkout 1413ecf619aeb350326a456bcdfe1cac56695be5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
