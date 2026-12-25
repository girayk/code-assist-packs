# JLAcostaEC/fluentui-svelte

The scan reported no problems. 1 of the 44 checks stayed open.

| | |
|---|---|
| Project | [JLAcostaEC/fluentui-svelte](https://github.com/JLAcostaEC/fluentui-svelte), "Modern Fluent UI 2 Components for Svelte 5" |
| Commit | [`0ec4b63`](https://github.com/JLAcostaEC/fluentui-svelte/tree/0ec4b63880ac1f424c295642eff0bb79838a482e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 358 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 44 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 36 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **44** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [JLAcostaEC__fluentui-svelte.csv](JLAcostaEC__fluentui-svelte.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SVELTEKIT-002` | [src/routes/docs/components/\[slug\]/\[file\]/+server.ts:8](https://github.com/JLAcostaEC/fluentui-svelte/blob/0ec4b63880ac1f424c295642eff0bb79838a482e/src/routes/docs/components/%5Bslug%5D/%5Bfile%5D/%2Bserver.ts#L8) | A condition decides whether @sveltejs/kit#error runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 30 | 0 | 0 |
| `svelte` | 5.60.2 | 0 | 1 | 0 | 7 |
| `@sveltejs/kit` | 3.5.2 | 0 | 3 | 1 | 0 |
| `playwright` | 1.65.2 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **36** | **1** | **7** |

<details>
<summary>Results by rule (11 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`SVELTE-005`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/server/index.js#L71-L76) | 0 | 0 | 0 | 7 |
| [`SVELTEKIT-001`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L197-L199) | 0 | 1 | 0 | 0 |
| [`SVELTEKIT-002`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) | 0 | 2 | 1 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 16 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 9 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 2 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 46 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@changesets/changelog-github`, `@changesets/cli`, `@eslint/js`, `@floating-ui/dom`, `@hueycolor/svelte`, `@humanspeak/svelte-virtual-list`, `@inlang/paraglide-js`, `@inlang/paraglide-js-svelte`, `@jlacostaec/paraglide-markup-svelte`, `@jlacostaec/propsmith`, `@playwright/test`, `@sveltejs/adapter-auto`, `@sveltejs/adapter-cloudflare`, `@sveltejs/enhanced-img`, `@sveltejs/package`, `@sveltejs/vite-plugin-svelte`, `@types/node`, `@useupup/core`, `@videojs/html`, `@vitest/browser-playwright`, `driver.js`, `eslint`, `eslint-config-prettier`, `eslint-plugin-svelte`, `fluentui-icons-svelte`, `globals`, `mdsvex`, `mode-watcher`, `overlayscrollbars`, `overlayscrollbars-svelte`, `panzoom`, `prettier`, `prettier-plugin-svelte`, `publint`, `rehype-class-names`, `rehype-slug`, `runed`, `shiki`, `simplex-noise`, `svelte-check`, `svelte-meta-tags`, `tabspot`, `typescript`, `typescript-eslint`, `vitest-browser-svelte`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/JLAcostaEC/fluentui-svelte.git
cd fluentui-svelte
git checkout 0ec4b63880ac1f424c295642eff0bb79838a482e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
