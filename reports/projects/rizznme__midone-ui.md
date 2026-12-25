# rizznme/midone-ui

The scan reported no problems. 8 of the 207 checks stayed open.

| | |
|---|---|
| Project | [rizznme/midone-ui](https://github.com/rizznme/midone-ui) |
| Commit | [`9f0283b`](https://github.com/rizznme/midone-ui/tree/9f0283be8da78fbe8307d99ae6c40f32538f94c9) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 257 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 207 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 198 | The code follows the rule |
| Open | 8 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **207** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [rizznme__midone-ui.csv](rizznme__midone-ui.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **8** | |

<details>
<summary>All 8 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-DOM-003` | [registry/react/command.tsx:223](https://github.com/rizznme/midone-ui/blob/9f0283be8da78fbe8307d99ae6c40f32538f94c9/registry/react/command.tsx#L223) | A condition decides whether react-dom#createPortal runs |
| 2 | `REACT-DOM-003` | [registry/react/dialog.tsx:84](https://github.com/rizznme/midone-ui/blob/9f0283be8da78fbe8307d99ae6c40f32538f94c9/registry/react/dialog.tsx#L84) | A condition decides whether react-dom#createPortal runs |
| 3 | `REACT-DOM-003` | [registry/react/floating-panel.tsx:173](https://github.com/rizznme/midone-ui/blob/9f0283be8da78fbe8307d99ae6c40f32538f94c9/registry/react/floating-panel.tsx#L173) | A condition decides whether react-dom#createPortal runs |
| 4 | `REACT-DOM-003` | [registry/react/sheet.tsx:90](https://github.com/rizznme/midone-ui/blob/9f0283be8da78fbe8307d99ae6c40f32538f94c9/registry/react/sheet.tsx#L90) | A condition decides whether react-dom#createPortal runs |
| 5 | `SVELTE-006` | [playground/demos/svelte.ts:69](https://github.com/rizznme/midone-ui/blob/9f0283be8da78fbe8307d99ae6c40f32538f94c9/playground/demos/svelte.ts#L69) | Cannot verify svelte#mount target, anchor, renderer |
| 6 | `SVELTE-008` | [playground/demos/svelte.ts:76](https://github.com/rizznme/midone-ui/blob/9f0283be8da78fbe8307d99ae6c40f32538f94c9/playground/demos/svelte.ts#L76) | A condition decides whether svelte#unmount runs |
| 7 | `VUE-005` | [playground/demos/vue.ts:69](https://github.com/rizznme/midone-ui/blob/9f0283be8da78fbe8307d99ae6c40f32538f94c9/playground/demos/vue.ts#L69) | Unresolved argument of vue#createApp |
| 8 | `VUE-005` | [playground/demos/vue.ts:79](https://github.com/rizznme/midone-ui/blob/9f0283be8da78fbe8307d99ae6c40f32538f94c9/playground/demos/vue.ts#L79) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 89 | 0 | 0 |
| `playwright` | 1.65.2 | 0 | 74 | 0 | 0 |
| `vue` | 3.5.47 | 0 | 27 | 2 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 5 | 0 | 1 |
| `react-dom` | 19.3.1 | 0 | 2 | 4 | 0 |
| `svelte` | 5.60.2 | 0 | 0 | 2 | 0 |
| `astro` | 7.4.13 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **198** | **8** | **1** |

<details>
<summary>Results by rule (23 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 13 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 13 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 13 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 35 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 25 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 30 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 32 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 4 | 0 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 1 | 0 |
| [`SVELTE-008`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 2 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 2 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 2 | 0 | 0 |
| [`VUE-011`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiAsyncComponent.ts#L47-L65) | 0 | 23 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 38 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/react`, `@astrojs/svelte`, `@astrojs/vue`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-vue`, `@zag-js/accordion`, `@zag-js/avatar`, `@zag-js/carousel`, `@zag-js/checkbox`, `@zag-js/combobox`, `@zag-js/date-picker`, `@zag-js/dialog`, `@zag-js/floating-panel`, `@zag-js/menu`, `@zag-js/pagination`, `@zag-js/popover`, `@zag-js/radio-group`, `@zag-js/react`, `@zag-js/scroll-area`, `@zag-js/select`, `@zag-js/slider`, `@zag-js/svelte`, `@zag-js/switch`, `@zag-js/tabs`, `@zag-js/toast`, `@zag-js/tooltip`, `@zag-js/vanilla`, `@zag-js/vue`, `chart.js`, `maplibre-gl`, `svelte-check`, `tailwind-merge`, `tw-animate-css`, `typescript`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/rizznme/midone-ui.git
cd midone-ui
git checkout 9f0283be8da78fbe8307d99ae6c40f32538f94c9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
