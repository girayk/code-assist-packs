# Castlenine/vite-plugin-remove-attribute

The scan reported no problems. 1 of the 16 checks stayed open.

| | |
|---|---|
| Project | [Castlenine/vite-plugin-remove-attribute](https://github.com/Castlenine/vite-plugin-remove-attribute), "Vite plugin that removes specified attributes, such as 'data-testid' used in testing. Options cover file extensions, attributes, and folders and files to ignore." |
| Commit | [`22a944e`](https://github.com/Castlenine/vite-plugin-remove-attribute/tree/22a944ed5b564ac1338bcc896bbd38f93f8dea25) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 62 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 16 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 15 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **16** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Castlenine__vite-plugin-remove-attribute.csv](Castlenine__vite-plugin-remove-attribute.csv).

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
| 1 | `VUE-005` | [tests/fixtures/vue/main.ts:5](https://github.com/Castlenine/vite-plugin-remove-attribute/blob/22a944ed5b564ac1338bcc896bbd38f93f8dea25/tests/fixtures/vue/main.ts#L5) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.0.2 | 0 | 10 | 0 | 0 |
| `vue` | 3.5.43 | 0 | 2 | 1 | 0 |
| `astro` | 7.3.5 | 0 | 1 | 0 | 0 |
| `svelte` | 5.57.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.1 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **15** | **1** | **0** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 1 | 0 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 8 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@analogjs/vite-plugin-angular`, `@angular/build`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/platform-browser`, `@arethetypeswrong/cli`, `@commitlint/cli`, `@commitlint/config-conventional`, `@commitlint/cz-commitlint`, `@commitlint/types`, `@eslint/js`, `@fast-check/vitest`, `@jridgewell/trace-mapping`, `@preact/preset-vite`, `@sveltejs/vite-plugin-svelte`, `@types/node`, `@vitejs/plugin-vue`, `@vitest/coverage-v8`, `commitizen`, `eslint`, `eslint-config-prettier`, `eslint-plugin-perfectionist`, `eslint-plugin-security`, `eslint-plugin-sonarjs`, `globals`, `jiti`, `lefthook`, `lint-staged`, `markdownlint-cli2`, `npm-check-updates`, `preact`, `prettier`, `publint`, `rimraf`, `solid-js`, `typescript`, `typescript-eslint`, `vite-plugin-dts`, `vite-plugin-solid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Castlenine/vite-plugin-remove-attribute.git
cd vite-plugin-remove-attribute
git checkout 22a944ed5b564ac1338bcc896bbd38f93f8dea25
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
