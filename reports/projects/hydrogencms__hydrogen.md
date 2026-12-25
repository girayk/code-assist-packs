# hydrogencms/hydrogen

The scan reported no problems. 39 of the 205 checks stayed open.

| | |
|---|---|
| Project | [hydrogencms/hydrogen](https://github.com/hydrogencms/hydrogen) |
| Commit | [`da1a6d3`](https://github.com/hydrogencms/hydrogen/tree/da1a6d3e3679e3b9e548ac0887496da3d618b1fa) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 381 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 205 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 56 | The code follows the rule |
| Open | 39 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 110 | The rule does not concern this place or the installed version |
| **Total** | **205** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [hydrogencms__hydrogen.csv](hydrogencms__hydrogen.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 15 | It is added in a way that the source does not show completely. |
| **Total** | **39** | |

<details>
<summary>All 39 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NUXT-006` | [packages/nuxt/src/composables.ts:59](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/packages/nuxt/src/composables.ts#L59) | A condition decides whether nuxt/app#createError runs |
| 2 | `REACT-001` | [packages/next/src/index.ts:147](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/packages/next/src/index.ts#L147) | A condition decides whether react#createElement runs |
| 3 | `REACT-001` | [packages/next/src/index.ts:148](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/packages/next/src/index.ts#L148) | A condition decides whether react#createElement runs |
| 4 | `REACT-001` | [packages/next/src/index.ts:149](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/packages/next/src/index.ts#L149) | A condition decides whether react#createElement runs |
| 5 | `REACT-001` | [packages/next/src/index.ts:149](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/packages/next/src/index.ts#L149) | A condition decides whether react#createElement runs |
| 6 | `REACT-001` | [packages/next/src/index.ts:158](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/packages/next/src/index.ts#L158) | A condition decides whether react#createElement runs |
| 7 | `REACT-001` | [packages/react/src/blocks.ts:37](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/packages/react/src/blocks.ts#L37) | A condition decides whether react#createElement runs |
| 8 | `REACT-001` | [packages/react/src/blocks.ts:66](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/packages/react/src/blocks.ts#L66) | A condition decides whether react#createElement runs |
| 9 | `REACT-001` | [packages/react/src/blocks.ts:79](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/packages/react/src/blocks.ts#L79) | A condition decides whether react#createElement runs |
| 10 | `REACT-001` | [packages/react/src/blocks.ts:79](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/packages/react/src/blocks.ts#L79) | A condition decides whether react#createElement runs |
| 11 | `REACT-001` | [packages/react/src/richtext.ts:21](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/packages/react/src/richtext.ts#L21) | A condition decides whether react#createElement runs |
| 12 | `REACT-001` | [packages/react/src/richtext.ts:27](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/packages/react/src/richtext.ts#L27) | A condition decides whether react#createElement runs |
| 13 | `SVELTE-006` | [admin/ui/src/lib/diff/DiffView.test.ts:10](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/diff/DiffView.test.ts#L10) | Cannot verify svelte#mount target, anchor, renderer |
| 14 | `SVELTE-006` | [admin/ui/src/lib/extensions.test.ts:231](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/extensions.test.ts#L231) | Cannot verify svelte#mount target, anchor, renderer |
| 15 | `SVELTE-006` | [admin/ui/src/lib/extensions.test.ts:259](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/extensions.test.ts#L259) | Cannot verify svelte#mount target, anchor, renderer |
| 16 | `SVELTE-006` | [admin/ui/src/lib/extensions.test.ts:283](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/extensions.test.ts#L283) | Cannot verify svelte#mount target, anchor, renderer |
| 17 | `SVELTE-006` | [admin/ui/src/lib/extensions.test.ts:331](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/extensions.test.ts#L331) | Cannot verify svelte#mount target, anchor, renderer |
| 18 | `SVELTE-006` | [admin/ui/src/lib/extensions.test.ts:408](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/extensions.test.ts#L408) | Cannot verify svelte#mount target, anchor, renderer |
| 19 | `SVELTE-006` | [admin/ui/src/lib/extensions.test.ts:419](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/extensions.test.ts#L419) | Cannot verify svelte#mount target, anchor, renderer |
| 20 | `SVELTE-006` | [admin/ui/src/lib/fields/overlay.row.test.ts:17](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/fields/overlay.row.test.ts#L17) | Cannot verify svelte#mount target, anchor, renderer |
| 21 | `SVELTE-006` | [admin/ui/src/lib/fields/overlay.row.test.ts:35](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/fields/overlay.row.test.ts#L35) | Cannot verify svelte#mount target, anchor, renderer |
| 22 | `SVELTE-006` | [admin/ui/src/lib/media/AssetPicker.test.ts:43](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/media/AssetPicker.test.ts#L43) | Cannot verify svelte#mount target, anchor, renderer |
| 23 | `SVELTE-006` | [admin/ui/src/lib/media/AssetPicker.test.ts:72](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/media/AssetPicker.test.ts#L72) | Cannot verify svelte#mount target, anchor, renderer |
| 24 | `SVELTE-006` | [admin/ui/src/lib/media/FocalPicker.test.ts:23](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/media/FocalPicker.test.ts#L23) | Cannot verify svelte#mount target, anchor, renderer |
| 25 | `SVELTE-006` | [admin/ui/src/lib/media/FocalPicker.test.ts:39](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/media/FocalPicker.test.ts#L39) | Cannot verify svelte#mount target, anchor, renderer |
| 26 | `SVELTE-006` | [admin/ui/src/lib/richtext/collab.test.ts:25](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/richtext/collab.test.ts#L25) | Cannot verify svelte#mount target, anchor, renderer |
| 27 | `SVELTE-006` | [admin/ui/src/lib/richtext/editor.test.ts:25](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/richtext/editor.test.ts#L25) | Cannot verify svelte#mount target, anchor, renderer |
| 28 | `SVELTE-006` | [admin/ui/src/lib/richtext/editor.test.ts:94](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/richtext/editor.test.ts#L94) | Cannot verify svelte#mount target, anchor, renderer |
| 29 | `SVELTE-006` | [admin/ui/src/lib/richtext/editor.test.ts:119](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/richtext/editor.test.ts#L119) | Cannot verify svelte#mount target, anchor, renderer |
| 30 | `SVELTE-006` | [admin/ui/src/lib/richtext/imported.test.ts:32](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/richtext/imported.test.ts#L32) | Cannot verify svelte#mount target, anchor, renderer |
| 31 | `SVELTE-006` | [admin/ui/src/lib/ui/combobox.test.ts:14](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/ui/combobox.test.ts#L14) | Cannot verify svelte#mount target, anchor, renderer |
| 32 | `SVELTE-006` | [admin/ui/src/lib/ui/combobox.test.ts:47](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/ui/combobox.test.ts#L47) | Cannot verify svelte#mount target, anchor, renderer |
| 33 | `SVELTE-006` | [admin/ui/src/lib/ui/dialog.test.ts:18](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/ui/dialog.test.ts#L18) | Cannot verify svelte#mount target, anchor, renderer |
| 34 | `SVELTE-006` | [admin/ui/src/lib/ui/select.test.ts:15](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/ui/select.test.ts#L15) | Cannot verify svelte#mount target, anchor, renderer |
| 35 | `SVELTE-006` | [admin/ui/src/lib/ui/tree.test.ts:33](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/ui/tree.test.ts#L33) | Cannot verify svelte#mount target, anchor, renderer |
| 36 | `SVELTE-006` | [admin/ui/src/main.ts:60](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/main.ts#L60) | Cannot verify svelte#mount target, anchor, renderer |
| 37 | `SVELTE-008` | [admin/ui/src/lib/fields/overlay.row.test.ts:9](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/fields/overlay.row.test.ts#L9) | A condition decides whether svelte#unmount runs |
| 38 | `SVELTE-008` | [admin/ui/src/lib/media/AssetPicker.test.ts:30](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/media/AssetPicker.test.ts#L30) | A condition decides whether svelte#unmount runs |
| 39 | `SVELTE-008` | [admin/ui/src/lib/media/FocalPicker.test.ts:8](https://github.com/hydrogencms/hydrogen/blob/da1a6d3e3679e3b9e548ac0887496da3d618b1fa/admin/ui/src/lib/media/FocalPicker.test.ts#L8) | A condition decides whether svelte#unmount runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 3.2.7 | 0 | 0 | 0 | 69 |
| `react` | 19.3.1 | 0 | 44 | 11 | 0 |
| `next` | 16.4.1 | 0 | 4 | 0 | 34 |
| `svelte` | 5.57.2 | 0 | 2 | 27 | 0 |
| `@sveltejs/kit` | 2.70.3 | 0 | 0 | 0 | 7 |
| `nuxt` | 4.6.2 | 0 | 3 | 1 | 0 |
| `vue` | 3.5.44 | 0 | 2 | 0 | 0 |
| `vite` | 6.4.4, 8.3.4 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **56** | **39** | **110** |

<details>
<summary>Results by rule (24 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 16 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 18 |
| [`NEXT-REVALIDATE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 3 | 0 | 0 |
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`NUXT-004`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L23-L28) | 0 | 2 | 0 | 0 |
| [`NUXT-006`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/error.ts#L57-L70) | 0 | 0 | 1 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 36 | 11 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4 | 0 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 24 | 0 |
| [`SVELTE-008`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307) | 0 | 1 | 3 | 0 |
| [`SVELTEKIT-001`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L197-L199) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-010`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186) | 0 | 0 | 0 | 6 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 9 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 38 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 3 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 4 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 15 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.70.3 (rules cover 3.x), `vite` 6.4.4 (rules cover 8.x), `vitest` 3.2.7 (rules cover 5.x).
- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@sveltejs/kit`, `astro`, `next`, `nuxt`, `react`, `react-dom`, `svelte`, `vite`, `vue`, so their rules did not run.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/node`, `@axe-core/playwright`, `@nuxt/kit`, `@playwright/test`, `@sveltejs/adapter-node`, `@sveltejs/package`, `@sveltejs/vite-plugin-svelte`, `@types/node`, `@types/react`, `@types/react-dom`, `happy-dom`, `jsdom`, `openapi-typescript`, `prosemirror-commands`, `prosemirror-history`, `prosemirror-inputrules`, `prosemirror-keymap`, `prosemirror-model`, `prosemirror-schema-list`, `prosemirror-state`, `prosemirror-tables`, `prosemirror-transform`, `prosemirror-view`, `svelte-check`, `typescript`, `vue-tsc`, `y-prosemirror`, `yjs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/hydrogencms/hydrogen.git
cd hydrogen
git checkout da1a6d3e3679e3b9e548ac0887496da3d618b1fa
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
