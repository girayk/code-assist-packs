# altano/alan.norbauer.com

The scan reported no problems. 2 of the 17 checks stayed open.

| | |
|---|---|
| Project | [altano/alan.norbauer.com](https://github.com/altano/alan.norbauer.com), "The innernet website of Alan Norbauer" |
| Commit | [`dc77b5f`](https://github.com/altano/alan.norbauer.com/tree/dc77b5fb1116eb7ab82e414d375d574aabfb87cc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 92 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 17 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 15 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **17** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [altano__alan.norbauer.com.csv](altano__alan.norbauer.com.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ASTRO-004` | [src/content-utils/query/articles.ts:144](https://github.com/altano/alan.norbauer.com/blob/dc77b5fb1116eb7ab82e414d375d574aabfb87cc/src/content-utils/query/articles.ts#L144) | Unresolved argument of astro:content#getEntry |
| 2 | `ASTRO-005` | [src/content-utils/query/articles.ts:117](https://github.com/altano/alan.norbauer.com/blob/dc77b5fb1116eb7ab82e414d375d574aabfb87cc/src/content-utils/query/articles.ts#L117) | Unresolved argument of astro:content#getEntries |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `astro` | 7.1.3 | 0 | 13 | 2 | 0 |
| `react` | 19.2.4 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **15** | **2** | **0** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 3 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 2 | 0 | 0 |
| [`ASTRO-004`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L230-L258) | 0 | 2 | 1 | 0 |
| [`ASTRO-005`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L331-L338) | 0 | 0 | 1 | 0 |
| [`ASTRO-006`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L834-L868) | 0 | 2 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 72 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@altano/astro-opengraph`, `@altano/astro-prettier-response`, `@altano/astro-table-of-contents`, `@altano/satori-fit-text`, `@altano/tiny-async-pool`, `@astrojs/check`, `@astrojs/markdown-satteri`, `@astrojs/mdx`, `@astrojs/react`, `@astrojs/rss`, `@astrojs/sitemap`, `@codesandbox/sandpack-react`, `@csstools/postcss-global-data`, `@eslint/js`, `@expressive-code/plugin-line-numbers`, `@fontsource/inter`, `@hpcc-js/wasm-graphviz`, `@iconify-json/ant-design`, `@iconify-json/bi`, `@iconify-json/fa6-brands`, `@iconify-json/heroicons`, `@iconify-json/heroicons-outline`, `@iconify-json/ic`, `@iconify-json/material-symbols`, `@iconify-json/mdi`, `@iconify-json/openmoji`, `@iconify-json/ri`, `@iconify-json/simple-icons`, `@iconify-json/solar`, `@playwright/test`, `@types/fs-extra`, `@types/hast`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/parser`, `astro-color-scheme`, `astro-eslint-parser`, `astro-expressive-code`, `astro-icon`, `astro-link-validator`, `astro-themes`, `astro-typed-links`, `autoprefixer`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-astro`, `eslint-plugin-jsx-a11y`, `eslint-plugin-package-json`, `eslint-plugin-prettier`, `eslint-plugin-react-hooks`, `fontkitten`, `github-slugger`, `globals`, `hast-util-from-html`, `is-ci`, `jiti`, `linkedom`, `nullthrows`, `pele`, `postcss-custom-media`, `postcss-load-config`, `postcss-mixins`, `prettier`, `prettier-plugin-astro`, `satteri`, `sharp`, `short-unique-id`, `typescript`, `typescript-eslint`, `zx`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/altano/alan.norbauer.com.git
cd alan.norbauer.com
git checkout dc77b5fb1116eb7ab82e414d375d574aabfb87cc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
