# camflan/valibot-openapi-generator

The scan reported no problems. 1 of the 2 checks stayed open.

| | |
|---|---|
| Project | [camflan/valibot-openapi-generator](https://github.com/camflan/valibot-openapi-generator) |
| Commit | [`4b88c41`](https://github.com/camflan/valibot-openapi-generator/tree/4b88c41b7c2d539d9174476e1d82e76ec4a894cc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 10 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **2** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [camflan__valibot-openapi-generator.csv](camflan__valibot-openapi-generator.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/valibot.ts:18](https://github.com/camflan/valibot-openapi-generator/blob/4b88c41b7c2d539d9174476e1d82e76ec4a894cc/src/valibot.ts#L18) | Cannot verify valibot#parseAsync ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.0.0-beta.9 | 0 | 1 | 1 | 0 |
| `vitest` | 2.1.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1** | **1** | **0** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-014`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parseAsync.ts#L21-L38) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 2.1.8 (rules cover 5.x).
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apidevtools/json-schema-ref-parser`, `@eslint/js`, `@types/node`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@valibot/to-json-schema`, `eslint`, `eslint-plugin-perfectionist`, `json-schema`, `json-schema-walker`, `openapi-types`, `prettier`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/camflan/valibot-openapi-generator.git
cd valibot-openapi-generator
git checkout 4b88c41b7c2d539d9174476e1d82e76ec4a894cc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
