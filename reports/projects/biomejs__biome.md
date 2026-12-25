# biomejs/biome

The scan reported no problems. 2 of the 33 checks stayed open.

| | |
|---|---|
| Project | [biomejs/biome](https://github.com/biomejs/biome) |
| Commit | [`fe18712`](https://github.com/biomejs/biome/tree/fe187124fb362f8e52a74609199a9f3b736f55ec) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 6,794 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 33 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 30 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **33** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [biomejs__biome.csv](biomejs__biome.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TAILWIND-006` | [packages/tailwindcss-config-analyzer/src/v4/extract-utilities.ts:273](https://github.com/biomejs/biome/blob/fe187124fb362f8e52a74609199a9f3b736f55ec/packages/tailwindcss-config-analyzer/src/v4/extract-utilities.ts#L273) | Cannot verify tailwindcss#__unstable__loadDesignSystem loadStylesheet |
| 2 | `TAILWIND-006` | [packages/tailwindcss-config-analyzer/src/v4/extract-variants.ts:52](https://github.com/biomejs/biome/blob/fe187124fb362f8e52a74609199a9f3b736f55ec/packages/tailwindcss-config-analyzer/src/v4/extract-variants.ts#L52) | Cannot verify tailwindcss#__unstable__loadDesignSystem loadStylesheet |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 17 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 6 | 2 | 0 |
| `react` | 19.3.1 | 0 | 7 | 0 | 0 |
| `vite` | 7.3.8 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **30** | **2** | **1** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4 | 0 | 0 |
| [`TAILWIND-002`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L866-L869) | 0 | 2 | 0 | 0 |
| [`TAILWIND-004`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L55-L76) | 0 | 2 | 0 | 0 |
| [`TAILWIND-005`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84) | 0 | 2 | 0 | 0 |
| [`TAILWIND-006`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84) | 0 | 0 | 2 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 15 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 7.3.8 (rules cover 8.x).
- **Not checked:** `crates/biome_json_analyze/tests/specs/nursery/usePackageJsonCpu/valid/root-not-an-object`, `crates/biome_json_analyze/tests/specs/nursery/usePackageJsonEngines/valid/non-object-root`, `crates/biome_json_analyze/tests/specs/nursery/usePackageJsonValidCpu/valid/root-not-an-object`, `crates/biome_json_analyze/tests/specs/nursery/usePackageJsonValidLicense/valid/root-not-an-object`, `crates/biome_json_analyze/tests/specs/nursery/usePackageJsonValidOs/valid/root-not-an-object` (package.json is not valid JSON).
- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@changesets/changelog-github`, `@changesets/cli`, `@opentui/core`, `@opentui/react`, `@types/node`, `@types/react`, `bar`, `baz`, `buffer`, `commonmark`, `convex`, `custom-license-pkg`, `declared`, `denied-pkg`, `deprecated-pkg`, `external-package`, `fsf-pkg`, `happy-dom`, `is-number`, `lodash`, `no-license-pkg`, `non-fsf-pkg`, `non-osi-pkg`, `npm-run-all`, `object.entries`, `osi-pkg`, `prettier`, `prettier-plugin-astro`, `prettier-plugin-svelte`, `read-package-up`, `sort-object`, `spdx-expression-pkg`, `tombi`, `trusted-pkg`, `tsx`, `typescript`, `unknown-module`, `untrusted-pkg`, `unused`, `valid-pkg`, `vitest-evals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/biomejs/biome.git
cd biome
git checkout fe187124fb362f8e52a74609199a9f3b736f55ec
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
