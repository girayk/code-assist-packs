# MatesEngineer/schemasset

The scan reported no problems. 18 of the 28 checks stayed open.

| | |
|---|---|
| Project | [MatesEngineer/schemasset](https://github.com/MatesEngineer/schemasset), "A schema-based tool for asset file validation" |
| Commit | [`25bfa4a`](https://github.com/MatesEngineer/schemasset/tree/25bfa4a36f30b5de3990e81ccae4e0d852fa6ade) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 29 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 28 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 10 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **28** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MatesEngineer__schemasset.csv](MatesEngineer__schemasset.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [packages/core/src/parser.ts:46](https://github.com/MatesEngineer/schemasset/blob/25bfa4a36f30b5de3990e81ccae4e0d852fa6ade/packages/core/src/parser.ts#L46) | Cannot verify valibot#safeParse ~run |
| 2 | `VALIBOT-007` | [packages/schema/src/schema.ts:10](https://github.com/MatesEngineer/schemasset/blob/25bfa4a36f30b5de3990e81ccae4e0d852fa6ade/packages/schema/src/schema.ts#L10) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-007` | [packages/schema/src/schema.ts:15](https://github.com/MatesEngineer/schemasset/blob/25bfa4a36f30b5de3990e81ccae4e0d852fa6ade/packages/schema/src/schema.ts#L15) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [packages/schema/src/schema.ts:16](https://github.com/MatesEngineer/schemasset/blob/25bfa4a36f30b5de3990e81ccae4e0d852fa6ade/packages/schema/src/schema.ts#L16) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [packages/schema/src/schema.ts:17](https://github.com/MatesEngineer/schemasset/blob/25bfa4a36f30b5de3990e81ccae4e0d852fa6ade/packages/schema/src/schema.ts#L17) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [packages/schema/src/schema.ts:25](https://github.com/MatesEngineer/schemasset/blob/25bfa4a36f30b5de3990e81ccae4e0d852fa6ade/packages/schema/src/schema.ts#L25) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [packages/schema/src/schema.ts:33](https://github.com/MatesEngineer/schemasset/blob/25bfa4a36f30b5de3990e81ccae4e0d852fa6ade/packages/schema/src/schema.ts#L33) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-008` | [packages/schema/src/schema.ts:10](https://github.com/MatesEngineer/schemasset/blob/25bfa4a36f30b5de3990e81ccae4e0d852fa6ade/packages/schema/src/schema.ts#L10) | Unresolved argument of valibot#pipe |
| 9 | `VALIBOT-008` | [packages/schema/src/schema.ts:15](https://github.com/MatesEngineer/schemasset/blob/25bfa4a36f30b5de3990e81ccae4e0d852fa6ade/packages/schema/src/schema.ts#L15) | Unresolved argument of valibot#pipe |
| 10 | `VALIBOT-008` | [packages/schema/src/schema.ts:16](https://github.com/MatesEngineer/schemasset/blob/25bfa4a36f30b5de3990e81ccae4e0d852fa6ade/packages/schema/src/schema.ts#L16) | Unresolved argument of valibot#pipe |
| 11 | `VALIBOT-008` | [packages/schema/src/schema.ts:17](https://github.com/MatesEngineer/schemasset/blob/25bfa4a36f30b5de3990e81ccae4e0d852fa6ade/packages/schema/src/schema.ts#L17) | Unresolved argument of valibot#pipe |
| 12 | `VALIBOT-008` | [packages/schema/src/schema.ts:25](https://github.com/MatesEngineer/schemasset/blob/25bfa4a36f30b5de3990e81ccae4e0d852fa6ade/packages/schema/src/schema.ts#L25) | Unresolved argument of valibot#pipe |
| 13 | `VALIBOT-008` | [packages/schema/src/schema.ts:33](https://github.com/MatesEngineer/schemasset/blob/25bfa4a36f30b5de3990e81ccae4e0d852fa6ade/packages/schema/src/schema.ts#L33) | Unresolved argument of valibot#pipe |
| 14 | `VALIBOT-015` | [packages/schema/src/schema.ts:11](https://github.com/MatesEngineer/schemasset/blob/25bfa4a36f30b5de3990e81ccae4e0d852fa6ade/packages/schema/src/schema.ts#L11) | Cannot verify valibot#optional ~run |
| 15 | `VALIBOT-015` | [packages/schema/src/schema.ts:17](https://github.com/MatesEngineer/schemasset/blob/25bfa4a36f30b5de3990e81ccae4e0d852fa6ade/packages/schema/src/schema.ts#L17) | Cannot verify valibot#array ~run |
| 16 | `VALIBOT-015` | [packages/schema/src/schema.ts:23](https://github.com/MatesEngineer/schemasset/blob/25bfa4a36f30b5de3990e81ccae4e0d852fa6ade/packages/schema/src/schema.ts#L23) | Cannot verify valibot#optional ~run |
| 17 | `VALIBOT-015` | [packages/schema/src/schema.ts:26](https://github.com/MatesEngineer/schemasset/blob/25bfa4a36f30b5de3990e81ccae4e0d852fa6ade/packages/schema/src/schema.ts#L26) | Cannot verify valibot#array ~run |
| 18 | `VALIBOT-015` | [packages/schema/src/schema.ts:33](https://github.com/MatesEngineer/schemasset/blob/25bfa4a36f30b5de3990e81ccae4e0d852fa6ade/packages/schema/src/schema.ts#L33) | Cannot verify valibot#array ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.3.1 | 0 | 10 | 18 | 0 |
| `nuxt` | 3.17.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **10** | **18** | **0** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 6 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 6 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 6 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 2 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 5 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `nuxt` 3.17.2 (rules cover 4.x).
- **Version not found.** The lock file does not show a usable version of `nuxt`, so their rules did not run.
- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nuxt/kit`, `@nuxt/module-builder`, `@types/js-yaml`, `@types/node`, `@typescript/native-preview`, `@valibot/to-json-schema`, `@voidzero-dev/vite-plus-core`, `defu`, `fast-glob`, `gunshi`, `js-yaml`, `unbuild`, `vite-plus`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MatesEngineer/schemasset.git
cd schemasset
git checkout 25bfa4a36f30b5de3990e81ccae4e0d852fa6ade
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
