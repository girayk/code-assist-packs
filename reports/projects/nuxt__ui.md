# nuxt/ui

The scan reported no problems. 32 of the 439 checks stayed open.

| | |
|---|---|
| Project | [nuxt/ui](https://github.com/nuxt/ui), "A UI Library for Modern Web Apps, powered by Vue & Tailwind CSS." |
| Commit | [`e44cb12`](https://github.com/nuxt/ui/tree/e44cb12dea772aed56485c5538cb8c8c6236c463) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 659 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 439 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 407 | The code follows the rule |
| Open | 32 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **439** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nuxt__ui.csv](nuxt__ui.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| **Total** | **32** | |

<details>
<summary>All 32 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NUXT-003` | [src/runtime/composables/useResizable.ts:115](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/src/runtime/composables/useResizable.ts#L115) | A condition decides whether #imports#useCookie runs |
| 2 | `NUXT-012` | [src/runtime/composables/useResizable.ts:115](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/src/runtime/composables/useResizable.ts#L115) | A condition decides whether #imports#useCookie runs |
| 3 | `VALIBOT-007` | [test/components/Form.spec.ts:69](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/test/components/Form.spec.ts#L69) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [test/components/Form.spec.ts:766](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/test/components/Form.spec.ts#L766) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-008` | [test/components/Form.spec.ts:69](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/test/components/Form.spec.ts#L69) | Unresolved argument of valibot#pipe |
| 6 | `VALIBOT-008` | [test/components/Form.spec.ts:766](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/test/components/Form.spec.ts#L766) | Unresolved argument of valibot#pipe |
| 7 | `VUE-005` | [playgrounds/repl/src/main.ts:7](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/playgrounds/repl/src/main.ts#L7) | Unresolved argument of vue#createApp |
| 8 | `VUE-005` | [playgrounds/vue/src/main.ts:24](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/playgrounds/vue/src/main.ts#L24) | Unresolved argument of vue#createApp |
| 9 | `VUE-005` | [test/bundle/vue-detection/src/main.ts:6](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/test/bundle/vue-detection/src/main.ts#L6) | Unresolved argument of vue#createApp |
| 10 | `VUE-005` | [test/bundle/vue/src/main.ts:6](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/test/bundle/vue/src/main.ts#L6) | Unresolved argument of vue#createApp |
| 11 | `VUE-007` | [playgrounds/repl/src/main.ts:8](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/playgrounds/repl/src/main.ts#L8) | Unresolved argument of vue#createApp |
| 12 | `VUE-007` | [playgrounds/vue/src/main.ts:26](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/playgrounds/vue/src/main.ts#L26) | Unresolved argument of vue#createApp |
| 13 | `VUE-007` | [playgrounds/vue/src/main.ts:27](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/playgrounds/vue/src/main.ts#L27) | Unresolved argument of vue#createApp |
| 14 | `VUE-007` | [test/bundle/vue-detection/src/main.ts:13](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/test/bundle/vue-detection/src/main.ts#L13) | Unresolved argument of vue#createApp |
| 15 | `VUE-007` | [test/bundle/vue-detection/src/main.ts:14](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/test/bundle/vue-detection/src/main.ts#L14) | Unresolved argument of vue#createApp |
| 16 | `VUE-007` | [test/bundle/vue/src/main.ts:13](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/test/bundle/vue/src/main.ts#L13) | Unresolved argument of vue#createApp |
| 17 | `VUE-007` | [test/bundle/vue/src/main.ts:14](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/test/bundle/vue/src/main.ts#L14) | Unresolved argument of vue#createApp |
| 18 | `VUE-008` | [src/runtime/composables/useEditorMenu.ts:361](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/src/runtime/composables/useEditorMenu.ts#L361) | A condition decides whether vue#watch runs |
| 19 | `VUE-008` | [src/runtime/composables/useResizable.ts:308](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/src/runtime/composables/useResizable.ts#L308) | A condition decides whether vue#watch runs |
| 20 | `VUE-008` | [src/runtime/composables/useSpotlight.ts:75](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/src/runtime/composables/useSpotlight.ts#L75) | A condition decides whether vue#watch runs |
| 21 | `VUE-008` | [test/components/Form.spec.ts:376](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/test/components/Form.spec.ts#L376) | Unresolved argument of vue#watch |
| 22 | `VUE-008` | [test/components/Form.spec.ts:387](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/test/components/Form.spec.ts#L387) | Unresolved argument of vue#watch |
| 23 | `VUE-008` | [test/components/Form.spec.ts:398](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/test/components/Form.spec.ts#L398) | Unresolved argument of vue#watch |
| 24 | `VUE-008` | [test/components/Form.spec.ts:408](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/test/components/Form.spec.ts#L408) | Unresolved argument of vue#watch |
| 25 | `VUE-009` | [test/composables/useFormField.spec.ts:59](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/test/composables/useFormField.spec.ts#L59) | A condition decides whether vue#computed runs |
| 26 | `VUE-009` | [test/composables/useFormField.spec.ts:62](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/test/composables/useFormField.spec.ts#L62) | A condition decides whether vue#computed runs |
| 27 | `VUE-010` | [src/runtime/vue/composables/useAppConfig.ts:4](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/src/runtime/vue/composables/useAppConfig.ts#L4) | Unresolved argument of vue#reactive |
| 28 | `VUE-010` | [test/components/Table.spec.ts:674](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/test/components/Table.spec.ts#L674) | Unresolved argument of vue#readonly |
| 29 | `VUE-011` | [src/runtime/utils/lazy-overlay.ts:10](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/src/runtime/utils/lazy-overlay.ts#L10) | Unresolved argument of vue#defineAsyncComponent |
| 30 | `VUE-011` | [src/runtime/utils/lazy-overlay.ts:11](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/src/runtime/utils/lazy-overlay.ts#L11) | Unresolved argument of vue#defineAsyncComponent |
| 31 | `VUE-011` | [src/runtime/utils/lazy-overlay.ts:12](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/src/runtime/utils/lazy-overlay.ts#L12) | Unresolved argument of vue#defineAsyncComponent |
| 32 | `ZOD-027` | [docs/server/api/ai.post.ts:32](https://github.com/nuxt/ui/blob/e44cb12dea772aed56485c5538cb8c8c6236c463/docs/server/api/ai.post.ts#L32) | A condition decides whether zod#z.object runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 156 | 1 | 0 |
| `vue` | 3.5.48 | 0 | 114 | 25 | 0 |
| `vitest` | 5.1.2 | 0 | 117 | 0 | 0 |
| `ai` | 7.1.15 | 0 | 14 | 0 | 0 |
| `valibot` | 1.6.0 | 0 | 4 | 4 | 0 |
| `nuxt` | 4.7.1 | 0 | 2 | 2 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| `yup` | 1.7.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **407** | **32** | **0** |

<details>
<summary>Results by rule (35 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 1 | 0 | 0 |
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 2 | 0 | 0 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 7 | 0 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 4 | 0 | 0 |
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`NUXT-003`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 1 | 0 |
| [`NUXT-004`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L23-L28) | 0 | 1 | 0 | 0 |
| [`NUXT-012`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 1 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 2 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 2 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 1 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 1 | 0 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 2 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 45 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 44 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 6 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 10 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 11 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 16 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 12 | 4 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 8 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 7 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 6 | 7 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 56 | 2 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 16 | 2 | 0 |
| [`VUE-011`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiAsyncComponent.ts#L47-L65) | 0 | 0 | 3 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 2 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 32 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 11 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 16 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 92 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss`, `vite`, `yup` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `nuxt`, `vue`, so their rules did not run.
- **No rule pack.** 131 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/anthropic`, `@ai-sdk/gateway`, `@ai-sdk/vue`, `@codspeed/vitest-plugin`, `@comark/plugin-shiki`, `@comark/vue`, `@floating-ui/dom`, `@iconify-json/logos`, `@iconify-json/lucide`, `@iconify-json/simple-icons`, `@iconify-json/vscode-icons`, `@iconify/vue`, `@internationalized/date`, `@internationalized/number`, `@nuxt/content`, `@nuxt/eslint-config`, `@nuxt/fonts`, `@nuxt/icon`, `@nuxt/image`, `@nuxt/kit`, `@nuxt/module-builder`, `@nuxt/schema`, `@nuxt/test-utils`, `@nuxtjs/color-mode`, `@nuxtjs/mcp-toolkit`, `@nuxtjs/mdc`, `@nuxtjs/robots`, `@nuxtjs/sitemap`, `@octokit/rest`, `@regle/core`, `@regle/rules`, `@shikijs/types`, `@standard-schema/spec`, `@tailwindcss/postcss`, `@tailwindcss/vite`, `@takumi-rs/core`, `@tanstack/charts`, `@tanstack/table-core`, `@tanstack/vue-table`, `@tanstack/vue-virtual`, `@tiptap/core`, `@tiptap/extension-bubble-menu`, `@tiptap/extension-code`, `@tiptap/extension-collaboration`, `@tiptap/extension-drag-handle`, `@tiptap/extension-drag-handle-vue-3`, `@tiptap/extension-emoji`, `@tiptap/extension-floating-menu`, `@tiptap/extension-horizontal-rule`, `@tiptap/extension-image`, `@tiptap/extension-mention`, `@tiptap/extension-node-range`, `@tiptap/extension-placeholder`, `@tiptap/extension-text-align`, `@tiptap/markdown`, `@tiptap/pm`, `@tiptap/starter-kit`, `@tiptap/suggestion`, `@tiptap/vue-3`, `@types/sortablejs`, `@unhead/vue`, `@vercel/analytics`, `@vercel/speed-insights`, `@vitejs/plugin-vue`, `@vue/repl`, `@vue/test-utils`, `@vueuse/core`, `@vueuse/integrations`, `@vueuse/nuxt`, `@vueuse/shared`, `botid`, `capture-website`, `citty`, `colortranslator`, `consola`, `defu`, `embla-carousel`, `embla-carousel-auto-height`, `embla-carousel-auto-scroll`, `embla-carousel-autoplay`, `embla-carousel-class-names`, `embla-carousel-fade`, `embla-carousel-vue`, `embla-carousel-wheel-gestures`, `eslint`, `eslint-plugin-better-tailwindcss`, `fflate`, `fuse.js`, `happy-dom`, `hookable`, `jiti`, `joi`, `json5`, `knitwork`, `magic-string`, `maska`, `minimark`, `mlly`, `motion-v`, `nuxt-agent-discovery`, `nuxt-component-meta`, `nuxt-llms`, `nuxt-og-image`, `nuxt-schema-org`, `ohash`, `pathe`, `prettier`, `reka-ui`, `scule`, `shiki`, `shiki-transformer-color-highlight`, `shiki-transformer-icon-highlight`, `sortablejs`, `superstruct`, `tailwind-merge`, `tailwind-variants`, `tinyglobby`, `tiptap-extension-code-block-shiki`, `typescript`, `ufo`, `unbuild`, `unplugin`, `unplugin-auto-import`, `unplugin-vue-components`, `vaul-vue`, `vitest-axe`, `vitest-environment-nuxt`, `vue-component-meta`, `vue-component-type-helpers`, `vue-router`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nuxt/ui.git
cd ui
git checkout e44cb12dea772aed56485c5538cb8c8c6236c463
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
