# felix-berlin/webshaped-blog-astro

The scan reported no problems. 3 of the 96 checks stayed open.

| | |
|---|---|
| Project | [felix-berlin/webshaped-blog-astro](https://github.com/felix-berlin/webshaped-blog-astro), "My personal blog" |
| Commit | [`307f425`](https://github.com/felix-berlin/webshaped-blog-astro/tree/307f425a5ba29d503104e04fce681155f468ff93) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 126 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 96 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 93 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **96** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [felix-berlin__webshaped-blog-astro.csv](felix-berlin__webshaped-blog-astro.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **3** | |

<details>
<summary>All 3 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VITE-007` | [astro.config.mjs:31](https://github.com/felix-berlin/webshaped-blog-astro/blob/307f425a5ba29d503104e04fce681155f468ff93/astro.config.mjs#L31) | Unresolved argument of vite#loadEnv |
| 2 | `VITE-007` | [codegen.ts:5](https://github.com/felix-berlin/webshaped-blog-astro/blob/307f425a5ba29d503104e04fce681155f468ff93/codegen.ts#L5) | Unresolved argument of vite#loadEnv |
| 3 | `VITEST-001` | [src/tests/unit/menu-nav/MenuItem.test.ts:239](https://github.com/felix-berlin/webshaped-blog-astro/blob/307f425a5ba29d503104e04fce681155f468ff93/src/tests/unit/menu-nav/MenuItem.test.ts#L239) | A condition decides whether vitest#vi.spyOn runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.0 | 0 | 76 | 1 | 0 |
| `vue` | 3.5.45 | 0 | 9 | 0 | 0 |
| `vite` | 8.3.6 | 0 | 3 | 2 | 0 |
| `astro` | 7.4.7 | 0 | 4 | 0 | 0 |
| `graphql` | 17.1.0 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **93** | **3** | **0** |

<details>
<summary>Results by rule (15 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-008`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L22-L67) | 0 | 1 | 0 | 0 |
| [`ASTRO-009`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/core/middleware/defineMiddleware.ts#L3-L5) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 2 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 2 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 14 | 1 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 31 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 24 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 6 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 1 | 0 | 0 |
| [`VUE-011`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiAsyncComponent.ts#L47-L65) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 75 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@0no-co/graphqlsp`, `@astrojs/check`, `@astrojs/node`, `@astrojs/rss`, `@astrojs/vue`, `@codecov/astro-plugin`, `@faker-js/faker`, `@felix_berlin/sass-butler`, `@fontsource/source-sans-pro`, `@formkit/auto-animate`, `@graphql-codegen/cli`, `@graphql-codegen/client-preset`, `@graphql-codegen/schema-ast`, `@graphql-codegen/typescript`, `@graphql-codegen/typescript-operations`, `@graphql-typed-document-node/core`, `@iconify-json/lucide`, `@iconify-json/tabler`, `@infisical/cli`, `@nanostores/logger`, `@nanostores/persistent`, `@nanostores/vue`, `@pagefind/default-ui`, `@playform/inline`, `@playwright/test`, `@semantic-release/changelog`, `@semantic-release/exec`, `@semantic-release/git`, `@sentry/astro`, `@shikijs/transformers`, `@types/he`, `@types/jsdom`, `@types/node`, `@urql/core`, `@urql/vue`, `@vitejs/plugin-vue`, `@vitest/coverage-v8`, `@vitest/web-worker`, `@vue/compiler-sfc`, `@vue/devtools-api`, `@vue/test-utils`, `@vueuse/core`, `astro-breadcrumbs`, `astro-loading-indicator`, `astro-matomo`, `autoprefixer`, `eslint-plugin-astro`, `eslint-plugin-perfectionist`, `floating-vue`, `graphql-config`, `he`, `jsdom`, `msw`, `nanostores`, `oxfmt`, `oxlint`, `pagefind`, `postcss-html`, `postcss-preset-env`, `postcss-scss`, `rollup-plugin-visualizer`, `sass`, `semantic-release`, `sharp`, `sirv`, `slugify`, `std-env`, `stylelint`, `stylelint-config-recommended-scss`, `stylelint-config-recommended-vue`, `stylelint-config-standard`, `typescript`, `unplugin-icons`, `vite-plugin-graphql-loader`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/felix-berlin/webshaped-blog-astro.git
cd webshaped-blog-astro
git checkout 307f425a5ba29d503104e04fce681155f468ff93
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
