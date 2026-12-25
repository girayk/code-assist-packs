# AoiTechDev/tailwind-from-css

The scan reported no problems. 4 of the 38 checks stayed open.

| | |
|---|---|
| Project | [AoiTechDev/tailwind-from-css](https://github.com/AoiTechDev/tailwind-from-css), "Convert CSS and computed styles to Tailwind CSS v4 classes, exactly. Verified against your own Tailwind theme." |
| Commit | [`74815cf`](https://github.com/AoiTechDev/tailwind-from-css/tree/74815cf85eec2be66fd469abae7a293ef398e923) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 111 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 38 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 34 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **38** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AoiTechDev__tailwind-from-css.csv](AoiTechDev__tailwind-from-css.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **4** | |

<details>
<summary>All 4 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TAILWIND-002` | [test/helpers/oracle.ts:31](https://github.com/AoiTechDev/tailwind-from-css/blob/74815cf85eec2be66fd469abae7a293ef398e923/test/helpers/oracle.ts#L31) | A condition decides whether tailwindcss#__unstable__loadDesignSystem runs |
| 2 | `TAILWIND-004` | [test/helpers/oracle.ts:31](https://github.com/AoiTechDev/tailwind-from-css/blob/74815cf85eec2be66fd469abae7a293ef398e923/test/helpers/oracle.ts#L31) | A condition decides whether tailwindcss#__unstable__loadDesignSystem runs |
| 3 | `TAILWIND-005` | [test/helpers/oracle.ts:31](https://github.com/AoiTechDev/tailwind-from-css/blob/74815cf85eec2be66fd469abae7a293ef398e923/test/helpers/oracle.ts#L31) | A condition decides whether tailwindcss#__unstable__loadDesignSystem runs |
| 4 | `TAILWIND-006` | [test/helpers/oracle.ts:31](https://github.com/AoiTechDev/tailwind-from-css/blob/74815cf85eec2be66fd469abae7a293ef398e923/test/helpers/oracle.ts#L31) | A condition decides whether tailwindcss#__unstable__loadDesignSystem runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.0.3 | 0 | 34 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 4 | 0 |
| **Total** | | **0** | **34** | **4** | **0** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`TAILWIND-002`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L866-L869) | 0 | 0 | 1 | 0 |
| [`TAILWIND-004`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L55-L76) | 0 | 0 | 1 | 0 |
| [`TAILWIND-005`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84) | 0 | 0 | 1 | 0 |
| [`TAILWIND-006`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84) | 0 | 0 | 1 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 29 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 4 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@biomejs/biome`, `@changesets/cli`, `@types/node`, `@vitest/coverage-v8`, `culori`, `fast-check`, `knip`, `mdn-data`, `postcss`, `postcss-selector-parser`, `postcss-value-parser`, `publint`, `tsdown`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AoiTechDev/tailwind-from-css.git
cd tailwind-from-css
git checkout 74815cf85eec2be66fd469abae7a293ef398e923
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
