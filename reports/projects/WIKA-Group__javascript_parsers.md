# WIKA-Group/javascript_parsers

The scan reported no problems. 878 of the 1,209 checks stayed open.

| | |
|---|---|
| Project | [WIKA-Group/javascript_parsers](https://github.com/WIKA-Group/javascript_parsers), "WIKA LoRaWAN driver npm packaged" |
| Commit | [`53a5bcd`](https://github.com/WIKA-Group/javascript_parsers/tree/53a5bcdb6a362ddea2e3d9e636b89cf997b1a193) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 276 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,209 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 331 | The code follows the rule |
| Open | 878 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **1,209** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [WIKA-Group__javascript_parsers.csv](WIKA-Group__javascript_parsers.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 855 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 23 | It is added in a way that the source does not show completely. |
| **Total** | **878** | |

To see all 878 open checks, filter [WIKA-Group__javascript_parsers.csv](WIKA-Group__javascript_parsers.csv) by the outcome `Open`.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.5.0 | 0 | 331 | 878 | 0 |
| `vite` | 8.3.5 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **331** | **878** | **0** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 39 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 142 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 3 | 139 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 1 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 103 | 183 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 9 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 344 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 216 | 30 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@antfu/eslint-config`, `@swc/core`, `@types/fs-extra`, `@valibot/to-json-schema`, `@vitest/coverage-v8`, `@vitest/ui`, `ajv`, `better-ajv-errors`, `consola`, `es-toolkit`, `es5-ext`, `es6-symbol`, `es7-array.prototype.includes`, `eslint`, `fast-glob`, `fs-extra`, `jest`, `jest-editor-support`, `jiti`, `jszip`, `nitropack`, `nstr`, `tiny-glob`, `tsdown`, `typescript`, `vitepress`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/WIKA-Group/javascript_parsers.git
cd javascript_parsers
git checkout 53a5bcdb6a362ddea2e3d9e636b89cf997b1a193
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
