# karlomikus/vue-salt-rim

The scan reported no problems. 18 of the 191 checks stayed open.

| | |
|---|---|
| Project | [karlomikus/vue-salt-rim](https://github.com/karlomikus/vue-salt-rim) |
| Commit | [`a0f70ab`](https://github.com/karlomikus/vue-salt-rim/tree/a0f70aba651eec402e6866d9f1fe3f3660ef7aa3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 68 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 191 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 156 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 17 | The rule does not concern this place or the installed version |
| **Total** | **191** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [karlomikus__vue-salt-rim.csv](karlomikus__vue-salt-rim.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VUE-005` | [src/main.ts:111](https://github.com/karlomikus/vue-salt-rim/blob/a0f70aba651eec402e6866d9f1fe3f3660ef7aa3/src/main.ts#L111) | Unresolved argument of vue#createApp |
| 2 | `VUE-007` | [src/main.ts:168](https://github.com/karlomikus/vue-salt-rim/blob/a0f70aba651eec402e6866d9f1fe3f3660ef7aa3/src/main.ts#L168) | Unresolved argument of vue#createApp |
| 3 | `VUE-007` | [src/main.ts:169](https://github.com/karlomikus/vue-salt-rim/blob/a0f70aba651eec402e6866d9f1fe3f3660ef7aa3/src/main.ts#L169) | Unresolved argument of vue#createApp |
| 4 | `VUE-007` | [src/main.ts:170](https://github.com/karlomikus/vue-salt-rim/blob/a0f70aba651eec402e6866d9f1fe3f3660ef7aa3/src/main.ts#L170) | Unresolved argument of vue#createApp |
| 5 | `VUE-007` | [src/main.ts:171](https://github.com/karlomikus/vue-salt-rim/blob/a0f70aba651eec402e6866d9f1fe3f3660ef7aa3/src/main.ts#L171) | Unresolved argument of vue#createApp |
| 6 | `VUE-007` | [src/main.ts:172](https://github.com/karlomikus/vue-salt-rim/blob/a0f70aba651eec402e6866d9f1fe3f3660ef7aa3/src/main.ts#L172) | Unresolved argument of vue#createApp |
| 7 | `VUE-010` | [src/composables/bar/useBars.ts:81](https://github.com/karlomikus/vue-salt-rim/blob/a0f70aba651eec402e6866d9f1fe3f3660ef7aa3/src/composables/bar/useBars.ts#L81) | Unresolved argument of vue#readonly |
| 8 | `VUE-010` | [src/composables/bar/useBars.ts:82](https://github.com/karlomikus/vue-salt-rim/blob/a0f70aba651eec402e6866d9f1fe3f3660ef7aa3/src/composables/bar/useBars.ts#L82) | Unresolved argument of vue#readonly |
| 9 | `VUE-010` | [src/composables/cocktail/useReviews.ts:61](https://github.com/karlomikus/vue-salt-rim/blob/a0f70aba651eec402e6866d9f1fe3f3660ef7aa3/src/composables/cocktail/useReviews.ts#L61) | Unresolved argument of vue#readonly |
| 10 | `VUE-010` | [src/composables/cocktail/useReviews.ts:62](https://github.com/karlomikus/vue-salt-rim/blob/a0f70aba651eec402e6866d9f1fe3f3660ef7aa3/src/composables/cocktail/useReviews.ts#L62) | Unresolved argument of vue#readonly |
| 11 | `VUE-010` | [src/composables/ingredient/useIngredientCocktails.ts:64](https://github.com/karlomikus/vue-salt-rim/blob/a0f70aba651eec402e6866d9f1fe3f3660ef7aa3/src/composables/ingredient/useIngredientCocktails.ts#L64) | Unresolved argument of vue#readonly |
| 12 | `VUE-010` | [src/composables/ingredient/useIngredientCocktails.ts:65](https://github.com/karlomikus/vue-salt-rim/blob/a0f70aba651eec402e6866d9f1fe3f3660ef7aa3/src/composables/ingredient/useIngredientCocktails.ts#L65) | Unresolved argument of vue#readonly |
| 13 | `VUE-010` | [src/composables/ingredient/useIngredientCocktails.ts:66](https://github.com/karlomikus/vue-salt-rim/blob/a0f70aba651eec402e6866d9f1fe3f3660ef7aa3/src/composables/ingredient/useIngredientCocktails.ts#L66) | Unresolved argument of vue#readonly |
| 14 | `VUE-010` | [src/composables/ingredient/useIngredientCocktails.ts:67](https://github.com/karlomikus/vue-salt-rim/blob/a0f70aba651eec402e6866d9f1fe3f3660ef7aa3/src/composables/ingredient/useIngredientCocktails.ts#L67) | Unresolved argument of vue#readonly |
| 15 | `VUE-010` | [src/composables/ingredient/useIngredientReviews.ts:70](https://github.com/karlomikus/vue-salt-rim/blob/a0f70aba651eec402e6866d9f1fe3f3660ef7aa3/src/composables/ingredient/useIngredientReviews.ts#L70) | Unresolved argument of vue#readonly |
| 16 | `VUE-010` | [src/composables/ingredient/useShelfPhotoScan.ts:78](https://github.com/karlomikus/vue-salt-rim/blob/a0f70aba651eec402e6866d9f1fe3f3660ef7aa3/src/composables/ingredient/useShelfPhotoScan.ts#L78) | Unresolved argument of vue#readonly |
| 17 | `VUE-010` | [src/composables/ingredient/useTasteDescriptors.ts:23](https://github.com/karlomikus/vue-salt-rim/blob/a0f70aba651eec402e6866d9f1fe3f3660ef7aa3/src/composables/ingredient/useTasteDescriptors.ts#L23) | Unresolved argument of vue#readonly |
| 18 | `VUE-010` | [src/composables/member/useMembers.ts:24](https://github.com/karlomikus/vue-salt-rim/blob/a0f70aba651eec402e6866d9f1fe3f3660ef7aa3/src/composables/member/useMembers.ts#L24) | Unresolved argument of vue#readonly |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `openapi-fetch` | 0.17.0 | 0 | 151 | 0 | 3 |
| `vue` | 3.5.34 | 0 | 5 | 18 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 13 |
| `vite` | 7.3.8 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **156** | **18** | **17** |

<details>
<summary>Results by rule (17 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 145 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L314-L324) | 0 | 5 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 8 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 4 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 5 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 1 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 2 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 0 | 12 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 7.3.8 (rules cover 8.x), `vitest` 4.1.11 (rules cover 5.x).
- **No rule pack.** 48 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@floating-ui/vue`, `@meilisearch/instant-meilisearch`, `@paddle/paddle-js`, `@plausible-analytics/tracker`, `@sentry/vue`, `@tsconfig/node24`, `@types/jsdom`, `@types/node`, `@types/slug`, `@types/sortablejs`, `@vitejs/plugin-vue`, `@vitest/eslint-plugin`, `@vue/eslint-config-typescript`, `@vue/test-utils`, `@vue/tsconfig`, `@vueuse/core`, `cropperjs`, `eslint`, `eslint-plugin-oxlint`, `eslint-plugin-vue`, `format-quantity`, `html-to-image`, `jiti`, `jsdom`, `mathjs`, `micromark`, `npm-run-all2`, `numeric-quantity`, `openapi-typescript`, `oxlint`, `prettier`, `qrcode-vue3`, `remove-markdown`, `slug`, `sortablejs`, `swiper`, `thumbhash`, `treeflex`, `typescript`, `vite-plugin-pwa`, `vite-plugin-vue-devtools`, `vue-eslint-parser`, `vue-i18n`, `vue-i18n-extract`, `vue-instantsearch`, `vue-router`, `vue-toast-notification`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/karlomikus/vue-salt-rim.git
cd vue-salt-rim
git checkout a0f70aba651eec402e6866d9f1fe3f3660ef7aa3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
