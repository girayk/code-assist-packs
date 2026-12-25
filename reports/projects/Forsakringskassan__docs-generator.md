# Forsakringskassan/docs-generator

The scan reported no problems.

| | |
|---|---|
| Project | [Forsakringskassan/docs-generator](https://github.com/Forsakringskassan/docs-generator), "Documentation generator" |
| Commit | [`6b2fb23`](https://github.com/Forsakringskassan/docs-generator/tree/6b2fb23fd8f3c39ef01eddb81a6bd325f42152c5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 356 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 43 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 43 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **43** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Forsakringskassan__docs-generator.csv](Forsakringskassan__docs-generator.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.0.0, 5.1.2 | 0 | 37 | 0 | 0 |
| `vue` | 3.5.48 | 0 | 3 | 0 | 0 |
| `i18next` | 27.2.15 | 0 | 2 | 0 | 0 |
| `express` | 5.3.0 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **43** | **0** | **0** |

<details>
<summary>Results by rule (11 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 7 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 15 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 11 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 3 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 1 | 0 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 80 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/code-frame`, `@babel/parser`, `@babel/traverse`, `@babel/types`, `@fkui/font-default`, `@fkui/theme-default`, `@fontsource-variable/inter`, `@forsakringskassan/commitlint-config`, `@forsakringskassan/docs-live-example`, `@forsakringskassan/eslint-config`, `@forsakringskassan/eslint-config-cli`, `@forsakringskassan/eslint-config-cypress`, `@forsakringskassan/eslint-config-typescript`, `@forsakringskassan/eslint-config-typescript-typeinfo`, `@forsakringskassan/eslint-config-vitest`, `@forsakringskassan/eslint-config-vue`, `@forsakringskassan/prettier-config`, `@forsakringskassan/sass-module-importer`, `@forsakringskassan/stylelint-config`, `@forsakringskassan/vitest-config`, `@forsakringskassan/vitest-config-jsdom`, `@html-validate/release-scripts`, `@leeoniya/ufuzzy`, `@microsoft/api-extractor`, `@microsoft/api-extractor-model`, `@microsoft/tsdoc`, `@rollup/plugin-commonjs`, `@rollup/plugin-json`, `@rollup/plugin-node-resolve`, `@sidvind/rollup-plugin-worker`, `@tsconfig/node22`, `@tsconfig/recommended`, `@tsconfig/strictest`, `@types/babel__code-frame`, `@types/babel__traverse`, `@types/cli-progress`, `@types/d3`, `@types/express`, `@types/fs-extra`, `@types/html-minifier`, `@types/node`, `@types/nunjucks`, `@types/pug`, `@types/semver`, `@typescript/native`, `chokidar`, `cli-progress`, `cypress`, `cypress-html-validate`, `dedent`, `diff`, `esbuild`, `esbuild-plugin-vue3`, `fastest-levenshtein`, `fflate`, `front-matter`, `fs-extra`, `highlight.js`, `html-validate`, `http-server`, `is-ci`, `jsdom`, `livereload-js`, `markdown-it`, `markdown-it-deflist`, `memfs`, `mermaid`, `npm-pkg-lint`, `npm-run-all2`, `nunjucks`, `rollup`, `rollup-plugin-esbuild`, `rollup-plugin-visualizer`, `sass`, `scroll-into-view-if-needed`, `semver`, `synckit`, `tiny-lr`, `typescript`, `vue-docgen-api`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Forsakringskassan/docs-generator.git
cd docs-generator
git checkout 6b2fb23fd8f3c39ef01eddb81a6bd325f42152c5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
