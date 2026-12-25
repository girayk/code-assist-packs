# open4good/open4goods

The scan reported no problems. 16 of the 1,015 checks stayed open.

| | |
|---|---|
| Project | [open4good/open4goods](https://github.com/open4good/open4goods) |
| Commit | [`52bcebd`](https://github.com/open4good/open4goods/tree/52bcebd17f0243fffb6f08e5675ec76ff4104a6d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,091 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,015 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 998 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **1,015** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [open4good__open4goods.csv](open4good__open4goods.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 15 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **16** | |

<details>
<summary>All 16 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NUXT-002` | [frontend/app/composables/useHeroAlternative.ts:49](https://github.com/open4good/open4goods/blob/52bcebd17f0243fffb6f08e5675ec76ff4104a6d/frontend/app/composables/useHeroAlternative.ts#L49) | Unresolved argument of #app#useAsyncData |
| 2 | `NUXT-012` | [frontend/app/plugins/hotjar.client.ts:58](https://github.com/open4good/open4goods/blob/52bcebd17f0243fffb6f08e5675ec76ff4104a6d/frontend/app/plugins/hotjar.client.ts#L58) | Unresolved argument of #imports#useCookie |
| 3 | `VITEST-001` | [frontend/app/components/shared/menus/menus-auth.spec.ts:393](https://github.com/open4good/open4goods/blob/52bcebd17f0243fffb6f08e5675ec76ff4104a6d/frontend/app/components/shared/menus/menus-auth.spec.ts#L393) | A condition decides whether vitest#vi.spyOn runs |
| 4 | `VUE-005` | [frontend/app/components/impact-score/ImpactScoreCriteriaPanel.dom.spec.ts:32](https://github.com/open4good/open4goods/blob/52bcebd17f0243fffb6f08e5675ec76ff4104a6d/frontend/app/components/impact-score/ImpactScoreCriteriaPanel.dom.spec.ts#L32) | Unresolved argument of vue#createSSRApp |
| 5 | `VUE-005` | [frontend/app/components/impact-score/ImpactScoreCriteriaPanel.dom.spec.ts:49](https://github.com/open4good/open4goods/blob/52bcebd17f0243fffb6f08e5675ec76ff4104a6d/frontend/app/components/impact-score/ImpactScoreCriteriaPanel.dom.spec.ts#L49) | Unresolved argument of vue#createSSRApp |
| 6 | `VUE-005` | [frontend/app/middleware/affiliation-content.global.dom.spec.ts:139](https://github.com/open4good/open4goods/blob/52bcebd17f0243fffb6f08e5675ec76ff4104a6d/frontend/app/middleware/affiliation-content.global.dom.spec.ts#L139) | Unresolved argument of vue#createSSRApp |
| 7 | `VUE-005` | [frontend/app/middleware/affiliation-content.global.dom.spec.ts:150](https://github.com/open4good/open4goods/blob/52bcebd17f0243fffb6f08e5675ec76ff4104a6d/frontend/app/middleware/affiliation-content.global.dom.spec.ts#L150) | Unresolved argument of vue#createSSRApp |
| 8 | `VUE-007` | [frontend/app/components/impact-score/ImpactScoreCriteriaPanel.dom.spec.ts:39](https://github.com/open4good/open4goods/blob/52bcebd17f0243fffb6f08e5675ec76ff4104a6d/frontend/app/components/impact-score/ImpactScoreCriteriaPanel.dom.spec.ts#L39) | Unresolved argument of vue#createSSRApp |
| 9 | `VUE-007` | [frontend/app/components/impact-score/ImpactScoreCriteriaPanel.dom.spec.ts:58](https://github.com/open4good/open4goods/blob/52bcebd17f0243fffb6f08e5675ec76ff4104a6d/frontend/app/components/impact-score/ImpactScoreCriteriaPanel.dom.spec.ts#L58) | Unresolved argument of vue#createSSRApp |
| 10 | `VUE-007` | [frontend/app/components/product/ProductAlternativeGtins.dom.spec.ts:12](https://github.com/open4good/open4goods/blob/52bcebd17f0243fffb6f08e5675ec76ff4104a6d/frontend/app/components/product/ProductAlternativeGtins.dom.spec.ts#L12) | Unresolved argument of vue#createSSRApp |
| 11 | `VUE-007` | [frontend/app/components/product/ProductSourcesSection.dom.spec.ts:112](https://github.com/open4good/open4goods/blob/52bcebd17f0243fffb6f08e5675ec76ff4104a6d/frontend/app/components/product/ProductSourcesSection.dom.spec.ts#L112) | Unresolved argument of vue#createSSRApp |
| 12 | `VUE-010` | [frontend/app/components/domains/blog/TheArticles.spec.ts:200](https://github.com/open4good/open4goods/blob/52bcebd17f0243fffb6f08e5675ec76ff4104a6d/frontend/app/components/domains/blog/TheArticles.spec.ts#L200) | Unresolved argument of vue#reactive |
| 13 | `VUE-010` | [frontend/app/components/product/attributes/ProductAttributeSourcingLabel.dom.spec.ts:251](https://github.com/open4good/open4goods/blob/52bcebd17f0243fffb6f08e5675ec76ff4104a6d/frontend/app/components/product/attributes/ProductAttributeSourcingLabel.dom.spec.ts#L251) | Unresolved argument of vue#reactive |
| 14 | `VUE-010` | [frontend/app/composables/categories/useCategoryNavigation.ts:126](https://github.com/open4good/open4goods/blob/52bcebd17f0243fffb6f08e5675ec76ff4104a6d/frontend/app/composables/categories/useCategoryNavigation.ts#L126) | Unresolved argument of vue#readonly |
| 15 | `VUE-010` | [frontend/app/composables/categories/useCategoryNavigation.ts:127](https://github.com/open4good/open4goods/blob/52bcebd17f0243fffb6f08e5675ec76ff4104a6d/frontend/app/composables/categories/useCategoryNavigation.ts#L127) | Unresolved argument of vue#readonly |
| 16 | `VUE-010` | [frontend/app/composables/categories/useCategoryNavigation.ts:128](https://github.com/open4good/open4goods/blob/52bcebd17f0243fffb6f08e5675ec76ff4104a6d/frontend/app/composables/categories/useCategoryNavigation.ts#L128) | Unresolved argument of vue#readonly |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 884 | 1 | 0 |
| `vue` | 3.5.48 | 0 | 110 | 13 | 0 |
| `nuxt` | 4.7.1 | 0 | 4 | 2 | 1 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **998** | **16** | **1** |

<details>
<summary>Results by rule (20 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`NUXT-002`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L411-L415) | 0 | 0 | 1 | 0 |
| [`NUXT-003`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 0 | 1 |
| [`NUXT-004`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L23-L28) | 0 | 2 | 0 | 0 |
| [`NUXT-007`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/index.ts#L6-L8) | 0 | 1 | 0 | 0 |
| [`NUXT-012`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 60 | 1 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 253 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 222 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 334 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 14 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 8 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 4 | 4 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 4 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 5 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 87 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 4 | 5 | 0 |
| [`VUE-011`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiAsyncComponent.ts#L47-L65) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `date-fns` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 77 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hcaptcha/vue3-hcaptcha`, `@mdi/js`, `@nuxt/content`, `@nuxt/devtools`, `@nuxt/eslint`, `@nuxt/eslint-config`, `@nuxt/icon`, `@nuxt/image`, `@nuxt/scripts`, `@nuxt/test-utils`, `@nuxtjs/device`, `@nuxtjs/i18n`, `@nuxtjs/plausible`, `@nuxtjs/robots`, `@nuxtjs/seo`, `@nuxtjs/sitemap`, `@openapitools/openapi-generator-cli`, `@pinia/nuxt`, `@playwright/test`, `@semantic-release/changelog`, `@semantic-release/git`, `@semantic-release/github`, `@semantic-release/npm`, `@shikijs/engine-oniguruma`, `@types/jsdom`, `@types/markdown-it`, `@typescript-eslint/parser`, `@vite-pwa/nuxt`, `@vitest/coverage-v8`, `@vue/compiler-dom`, `@vue/test-utils`, `@vuetify/mcp`, `@vueuse/core`, `@vueuse/nuxt`, `better-sqlite3`, `cookie-es`, `dayjs-nuxt`, `echarts`, `eslint`, `eslint-config-prettier`, `eslint-plugin-vue`, `happy-dom`, `highlight.js`, `husky`, `isbot`, `isomorphic-dompurify`, `jsdom`, `jwt-decode`, `lz-string`, `markdown-it`, `minisearch`, `nuxt-site-config`, `pinia`, `postcss-html`, `postcss-scss`, `prettier`, `resize-observer-polyfill`, `sass`, `semantic-release`, `sharp`, `stylelint`, `stylelint-declaration-strict-value`, `typescript`, `vite-plugin-pwa`, `vite-plugin-vue-devtools`, `vite-plugin-vue-mcp`, `vite-plugin-vuetify`, `vue-barcode-reader`, `vue-echarts`, `vue-hotjar`, `vue-pdf-embed`, `vue-router`, `vue-tsc`, `vuetify`, `vuetify-nuxt-module`, `web-vitals`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/open4good/open4goods.git
cd open4goods
git checkout 52bcebd17f0243fffb6f08e5675ec76ff4104a6d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
