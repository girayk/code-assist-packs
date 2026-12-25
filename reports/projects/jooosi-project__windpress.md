# jooosi-project/windpress

The scan reported no problems. 20 of the 92 checks stayed open.

| | |
|---|---|
| Project | [jooosi-project/windpress](https://github.com/jooosi-project/windpress) |
| Commit | [`9209cc2`](https://github.com/jooosi-project/windpress/tree/9209cc2c3ab4643d8ebc42bece181c8a765037d6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 161 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 92 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 71 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **92** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [jooosi-project__windpress.csv](jooosi-project__windpress.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TAILWIND-004` | [resources/packages/core/tailwindcss/design-system.ts:96](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/packages/core/tailwindcss/design-system.ts#L96) | Cannot verify tailwindcss#__unstable__loadDesignSystem base, from, polyfills, loadModule, loadStylesheet |
| 2 | `VUE-004` | [resources/integration/bricks/modules/settings/main.js:71](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/integration/bricks/modules/settings/main.js#L71) | A condition decides whether vue#createApp runs |
| 3 | `VUE-005` | [resources/dashboard/main.ts:17](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/dashboard/main.ts#L17) | Unresolved argument of vue#createApp |
| 4 | `VUE-005` | [resources/integration/breakdance/modules/variable-picker/main.js:20](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/integration/breakdance/modules/variable-picker/main.js#L20) | Unresolved argument of vue#createApp |
| 5 | `VUE-005` | [resources/integration/bricks/modules/settings/main.js:71](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/integration/bricks/modules/settings/main.js#L71) | A condition decides whether vue#createApp runs |
| 6 | `VUE-005` | [resources/integration/bricks/modules/variable-picker/main.js:20](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/integration/bricks/modules/variable-picker/main.js#L20) | Unresolved argument of vue#createApp |
| 7 | `VUE-005` | [resources/integration/builderius/modules/variable-picker/main.js:35](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/integration/builderius/modules/variable-picker/main.js#L35) | Unresolved argument of vue#createApp |
| 8 | `VUE-005` | [resources/integration/oxygen-classic/editor/modules/variable-picker/main.js:19](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/integration/oxygen-classic/editor/modules/variable-picker/main.js#L19) | Unresolved argument of vue#createApp |
| 9 | `VUE-005` | [resources/integration/oxygen/modules/variable-picker/main.js:20](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/integration/oxygen/modules/variable-picker/main.js#L20) | Unresolved argument of vue#createApp |
| 10 | `VUE-006` | [resources/integration/bricks/modules/settings/main.js:75](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/integration/bricks/modules/settings/main.js#L75) | A condition decides whether vue#createApp runs |
| 11 | `VUE-007` | [resources/dashboard/main.ts:29](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/dashboard/main.ts#L29) | Unresolved argument of vue#createApp |
| 12 | `VUE-007` | [resources/dashboard/main.ts:29](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/dashboard/main.ts#L29) | Unresolved argument of vue#createApp |
| 13 | `VUE-007` | [resources/dashboard/main.ts:29](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/dashboard/main.ts#L29) | Unresolved argument of vue#createApp |
| 14 | `VUE-007` | [resources/dashboard/main.ts:29](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/dashboard/main.ts#L29) | Unresolved argument of vue#createApp |
| 15 | `VUE-007` | [resources/integration/breakdance/modules/variable-picker/main.js:30](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/integration/breakdance/modules/variable-picker/main.js#L30) | Unresolved argument of vue#createApp |
| 16 | `VUE-007` | [resources/integration/bricks/modules/variable-picker/main.js:31](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/integration/bricks/modules/variable-picker/main.js#L31) | Unresolved argument of vue#createApp |
| 17 | `VUE-007` | [resources/integration/builderius/modules/variable-picker/main.js:45](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/integration/builderius/modules/variable-picker/main.js#L45) | Unresolved argument of vue#createApp |
| 18 | `VUE-007` | [resources/integration/oxygen-classic/editor/modules/variable-picker/main.js:29](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/integration/oxygen-classic/editor/modules/variable-picker/main.js#L29) | Unresolved argument of vue#createApp |
| 19 | `VUE-007` | [resources/integration/oxygen/modules/variable-picker/main.js:30](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/integration/oxygen/modules/variable-picker/main.js#L30) | Unresolved argument of vue#createApp |
| 20 | `VUE-008` | [resources/integration/bricks/modules/settings/main.js:63](https://github.com/jooosi-project/windpress/blob/9209cc2c3ab4643d8ebc42bece181c8a765037d6/resources/integration/bricks/modules/settings/main.js#L63) | A condition decides whether vue#watch runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vue` | 3.5.45 | 0 | 45 | 19 | 0 |
| `vitest` | 5.1.0 | 0 | 12 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 7 | 1 | 0 |
| `@vitejs/plugin-react` | 6.2.1 | 0 | 5 | 0 | 1 |
| `react` | 19.3.1 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **71** | **20** | **1** |

<details>
<summary>Results by rule (23 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1 | 0 | 0 |
| [`TAILWIND-001`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L827-L838) | 0 | 1 | 0 | 0 |
| [`TAILWIND-002`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L866-L869) | 0 | 1 | 0 | 0 |
| [`TAILWIND-004`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L55-L76) | 0 | 1 | 1 | 0 |
| [`TAILWIND-005`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84) | 0 | 2 | 0 | 0 |
| [`TAILWIND-006`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L78-L84) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 3 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 2 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 7 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 6 | 1 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 7 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 6 | 1 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 9 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 25 | 1 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 6 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `zod` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `vite`, so their rules did not run.
- **No rule pack.** 101 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ampproject/remapping`, `@atlaskit/pragmatic-drag-and-drop`, `@atlaskit/pragmatic-drag-and-drop-hitbox`, `@emnapi/core`, `@emnapi/runtime`, `@emnapi/wasi-threads`, `@guolao/vue-monaco-editor`, `@iconify-json/arcticons`, `@iconify-json/bx`, `@iconify-json/devicon`, `@iconify-json/fa6-brands`, `@iconify-json/fa6-solid`, `@iconify-json/fluent`, `@iconify-json/healthicons`, `@iconify-json/iconoir`, `@iconify-json/line-md`, `@iconify-json/lucide`, `@iconify-json/mage`, `@iconify-json/mdi`, `@iconify-json/octicon`, `@iconify-json/skill-icons`, `@iconify-json/tabler`, `@jridgewell/remapping`, `@master/colors`, `@nabasa/vp-wp`, `@napi-rs/wasm-runtime`, `@nuxt/ui`, `@pierre/highlights`, `@std/encoding`, `@std/html`, `@tailwindcss/language-service`, `@tailwindcss/root`, `@tybys/wasm-util`, `@types/css-tree`, `@types/lodash`, `@types/lodash-es`, `@types/node`, `@types/postcss-import`, `@types/postcss-safe-parser`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-vue`, `@vueuse/core`, `@vueuse/integrations`, `@wordpress/block-editor`, `@wordpress/components`, `@wordpress/i18n`, `autosize`, `browserslist`, `buffer-crc32`, `colorjs.io`, `css-tree`, `dayjs`, `eslint-plugin-vue`, `floating-vue`, `fuse.js`, `gettext-parser`, `idb-keyval`, `lightningcss`, `lodash-es`, `magic-string`, `maska`, `memfs`, `minimatch`, `modern-monaco`, `modern-monaco-typescript`, `monaco-editor`, `nanoid`, `napi-wasm`, `parse-package-name`, `pinia`, `postcss`, `postcss-import`, `postcss-nested`, `postcss-safe-parser`, `postcss-selector-parser`, `postcss-value-parser`, `pretty-bytes`, `pretty-ms`, `redaxios`, `sass`, `tailwindcss-intellisense`, `tailwindcss-language-service`, `tailwindcss3`, `tippy.js`, `tributejs`, `tslib`, `typescript`, `typescript-eslint`, `unplugin-icons`, `unplugin-vue-components`, `vite-plugin-node-polyfills`, `vite-plugin-static-copy`, `vite-plugin-svgr`, `vite-plugin-wasm`, `vite-plus`, `vscode-languageserver-textdocument`, `vue-color`, `vue-inline-svg`, `vue-router`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/jooosi-project/windpress.git
cd windpress
git checkout 9209cc2c3ab4643d8ebc42bece181c8a765037d6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
