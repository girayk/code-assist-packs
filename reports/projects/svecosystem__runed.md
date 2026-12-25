# svecosystem/runed

The scan reported no problems. 4 of the 44 checks stayed open.

| | |
|---|---|
| Project | [svecosystem/runed](https://github.com/svecosystem/runed), "Monorepo for Runed." |
| Commit | [`78e7898`](https://github.com/svecosystem/runed/tree/78e78987bf4f83691f6f8a0808dfe4260a8d6f09) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 128 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 44 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 40 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **44** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [svecosystem__runed.csv](svecosystem__runed.csv).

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
| 1 | `SVELTEKIT-013` | [packages/runed/src/lib/utilities/use-search-params/use-search-params.svelte.ts:981](https://github.com/svecosystem/runed/blob/78e78987bf4f83691f6f8a0808dfe4260a8d6f09/packages/runed/src/lib/utilities/use-search-params/use-search-params.svelte.ts#L981) | A condition decides whether $app/navigation#goto runs |
| 2 | `SVELTEKIT-013` | [packages/runed/src/lib/utilities/use-search-params/use-search-params.svelte.ts:1870](https://github.com/svecosystem/runed/blob/78e78987bf4f83691f6f8a0808dfe4260a8d6f09/packages/runed/src/lib/utilities/use-search-params/use-search-params.svelte.ts#L1870) | A condition decides whether $app/navigation#goto runs |
| 3 | `SVELTEKIT-014` | [packages/runed/src/lib/utilities/use-search-params/use-search-params.svelte.ts:981](https://github.com/svecosystem/runed/blob/78e78987bf4f83691f6f8a0808dfe4260a8d6f09/packages/runed/src/lib/utilities/use-search-params/use-search-params.svelte.ts#L981) | A condition decides whether $app/navigation#goto runs |
| 4 | `SVELTEKIT-014` | [packages/runed/src/lib/utilities/use-search-params/use-search-params.svelte.ts:1870](https://github.com/svecosystem/runed/blob/78e78987bf4f83691f6f8a0808dfe4260a8d6f09/packages/runed/src/lib/utilities/use-search-params/use-search-params.svelte.ts#L1870) | A condition decides whether $app/navigation#goto runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.0.3 | 0 | 34 | 0 | 0 |
| `@sveltejs/kit` | 3.0.0 | 0 | 5 | 4 | 0 |
| `svelte` | 5.57.1 | 0 | 1 | 0 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 0 | 0 | 0 |
| `playwright` | 1.55.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.2 | 0 | 0 | 0 | 0 |
| `zod` | 4.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **40** | **4** | **0** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-013`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2642-L2644) | 0 | 2 | 2 | 0 |
| [`SVELTEKIT-014`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2637-L2667) | 0 | 2 | 2 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 8 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 21 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 2 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@testing-library/user-event`, `playwright`, `tailwindcss`, `vite`, `zod` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@sveltejs/kit`, `svelte`, so their rules did not run.
- **No rule pack.** 44 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@changesets/cli`, `@eslint/compat`, `@eslint/js`, `@playwright/test`, `@svecodocs/kit`, `@sveltejs/adapter-auto`, `@sveltejs/adapter-cloudflare`, `@sveltejs/package`, `@sveltejs/vite-plugin-svelte`, `@svitejs/changesets-changelog-github-compact`, `@tailwindcss/vite`, `@testing-library/dom`, `@testing-library/jest-dom`, `@testing-library/svelte`, `@types/node`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `@vitest/ui`, `dequal`, `eslint`, `eslint-config-prettier`, `eslint-plugin-oxlint`, `eslint-plugin-svelte`, `esm-env`, `globals`, `jsdom`, `lz-string`, `mdsx`, `msw`, `oxlint`, `phosphor-svelte`, `prettier`, `prettier-plugin-svelte`, `prettier-plugin-tailwindcss`, `publint`, `readline-sync`, `resize-observer-polyfill`, `svelte-check`, `tslib`, `tsx`, `typescript`, `typescript-eslint`, `velite`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/svecosystem/runed.git
cd runed
git checkout 78e78987bf4f83691f6f8a0808dfe4260a8d6f09
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
