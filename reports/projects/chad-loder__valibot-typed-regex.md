# chad-loder/valibot-typed-regex

The scan reported no problems. 54 of the 58 checks stayed open.

| | |
|---|---|
| Project | [chad-loder/valibot-typed-regex](https://github.com/chad-loder/valibot-typed-regex), "Type-level regex parsing for Valibot pipelines -- compile-time syntax validation and output narrowing." |
| Commit | [`ddc3718`](https://github.com/chad-loder/valibot-typed-regex/tree/ddc3718f31efb2182a0e6cb179ca1349169134f6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 19 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 58 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 54 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **58** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [chad-loder__valibot-typed-regex.csv](chad-loder__valibot-typed-regex.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 54 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **54** | |

<details>
<summary>All 54 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-007` | [src/\_\_fixtures\_\_/before-after.test-d.ts:21](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L21) | Cannot verify valibot#pipe ~run |
| 2 | `VALIBOT-007` | [src/\_\_fixtures\_\_/before-after.test-d.ts:27](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L27) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-007` | [src/\_\_fixtures\_\_/before-after.test-d.ts:41](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L41) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [src/\_\_fixtures\_\_/before-after.test-d.ts:47](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L47) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [src/\_\_fixtures\_\_/before-after.test-d.ts:60](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L60) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [src/\_\_fixtures\_\_/before-after.test-d.ts:66](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L66) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [src/\_\_fixtures\_\_/before-after.test-d.ts:78](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L78) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [src/\_\_fixtures\_\_/before-after.test-d.ts:84](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L84) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [src/\_\_fixtures\_\_/before-after.test-d.ts:101](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L101) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [src/\_\_fixtures\_\_/before-after.test-d.ts:117](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L117) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [src/\_\_fixtures\_\_/before-after.test-d.ts:123](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L123) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [src/\_\_fixtures\_\_/before-after.test-d.ts:136](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L136) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:17](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L17) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-007` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:23](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L23) | Cannot verify valibot#pipe ~run |
| 15 | `VALIBOT-007` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:32](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L32) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:41](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L41) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:55](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L55) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-007` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:56](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L56) | Cannot verify valibot#pipe ~run |
| 19 | `VALIBOT-007` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:57](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L57) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-007` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:70](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L70) | Cannot verify valibot#pipe ~run |
| 21 | `VALIBOT-007` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:84](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L84) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-007` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:95](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L95) | Cannot verify valibot#pipe ~run |
| 23 | `VALIBOT-007` | [src/typedRegex.test-d.ts:88](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/typedRegex.test-d.ts#L88) | Cannot verify valibot#pipe ~run |
| 24 | `VALIBOT-008` | [src/\_\_fixtures\_\_/before-after.test-d.ts:21](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L21) | Unresolved argument of valibot#pipe |
| 25 | `VALIBOT-008` | [src/\_\_fixtures\_\_/before-after.test-d.ts:27](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L27) | Unresolved argument of valibot#pipe |
| 26 | `VALIBOT-008` | [src/\_\_fixtures\_\_/before-after.test-d.ts:41](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L41) | Unresolved argument of valibot#pipe |
| 27 | `VALIBOT-008` | [src/\_\_fixtures\_\_/before-after.test-d.ts:47](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L47) | Unresolved argument of valibot#pipe |
| 28 | `VALIBOT-008` | [src/\_\_fixtures\_\_/before-after.test-d.ts:60](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L60) | Unresolved argument of valibot#pipe |
| 29 | `VALIBOT-008` | [src/\_\_fixtures\_\_/before-after.test-d.ts:66](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L66) | Unresolved argument of valibot#pipe |
| 30 | `VALIBOT-008` | [src/\_\_fixtures\_\_/before-after.test-d.ts:78](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L78) | Unresolved argument of valibot#pipe |
| 31 | `VALIBOT-008` | [src/\_\_fixtures\_\_/before-after.test-d.ts:84](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L84) | Unresolved argument of valibot#pipe |
| 32 | `VALIBOT-008` | [src/\_\_fixtures\_\_/before-after.test-d.ts:101](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L101) | Unresolved argument of valibot#pipe |
| 33 | `VALIBOT-008` | [src/\_\_fixtures\_\_/before-after.test-d.ts:117](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L117) | Unresolved argument of valibot#pipe |
| 34 | `VALIBOT-008` | [src/\_\_fixtures\_\_/before-after.test-d.ts:123](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L123) | Unresolved argument of valibot#pipe |
| 35 | `VALIBOT-008` | [src/\_\_fixtures\_\_/before-after.test-d.ts:136](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L136) | Unresolved argument of valibot#pipe |
| 36 | `VALIBOT-008` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:17](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L17) | Unresolved argument of valibot#pipe |
| 37 | `VALIBOT-008` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:23](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L23) | Unresolved argument of valibot#pipe |
| 38 | `VALIBOT-008` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:32](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L32) | Unresolved argument of valibot#pipe |
| 39 | `VALIBOT-008` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:41](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L41) | Unresolved argument of valibot#pipe |
| 40 | `VALIBOT-008` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:55](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L55) | Unresolved argument of valibot#pipe |
| 41 | `VALIBOT-008` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:56](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L56) | Unresolved argument of valibot#pipe |
| 42 | `VALIBOT-008` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:57](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L57) | Unresolved argument of valibot#pipe |
| 43 | `VALIBOT-008` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:70](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L70) | Unresolved argument of valibot#pipe |
| 44 | `VALIBOT-008` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:84](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L84) | Unresolved argument of valibot#pipe |
| 45 | `VALIBOT-008` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:95](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L95) | Unresolved argument of valibot#pipe |
| 46 | `VALIBOT-008` | [src/typedRegex.test-d.ts:88](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/typedRegex.test-d.ts#L88) | Unresolved argument of valibot#pipe |
| 47 | `VALIBOT-009` | [src/\_\_fixtures\_\_/before-after.test-d.ts:21](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L21) | Unresolved argument of valibot#regex |
| 48 | `VALIBOT-009` | [src/\_\_fixtures\_\_/before-after.test-d.ts:41](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L41) | Unresolved argument of valibot#regex |
| 49 | `VALIBOT-009` | [src/\_\_fixtures\_\_/before-after.test-d.ts:60](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L60) | Unresolved argument of valibot#regex |
| 50 | `VALIBOT-009` | [src/\_\_fixtures\_\_/before-after.test-d.ts:78](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L78) | Unresolved argument of valibot#regex |
| 51 | `VALIBOT-009` | [src/\_\_fixtures\_\_/before-after.test-d.ts:101](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L101) | Unresolved argument of valibot#regex |
| 52 | `VALIBOT-009` | [src/\_\_fixtures\_\_/before-after.test-d.ts:117](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/before-after.test-d.ts#L117) | Unresolved argument of valibot#regex |
| 53 | `VALIBOT-015` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:70](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L70) | Cannot verify valibot#optional ~run |
| 54 | `VALIBOT-015` | [src/\_\_fixtures\_\_/pipe-integration.test-d.ts:94](https://github.com/chad-loder/valibot-typed-regex/blob/ddc3718f31efb2182a0e6cb179ca1349169134f6/src/__fixtures__/pipe-integration.test-d.ts#L94) | Cannot verify valibot#array ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.4.0 | 0 | 3 | 54 | 0 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **3** | **54** | **1** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 23 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 23 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 6 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 1 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 2 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 2 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 3.2.4 (rules cover 5.x).
- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@stylistic/eslint-plugin`, `@types/node`, `eslint`, `jiti`, `rimraf`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/chad-loder/valibot-typed-regex.git
cd valibot-typed-regex
git checkout ddc3718f31efb2182a0e6cb179ca1349169134f6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
