# Besty0728/fuwari

The scan reported no problems.

| | |
|---|---|
| Project | [Besty0728/fuwari](https://github.com/Besty0728/fuwari) |
| Commit | [`de7b29a`](https://github.com/Besty0728/fuwari/tree/de7b29a8de6dd5958f105525a398f96c0af7252b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 41 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 31 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 14 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 17 | The rule does not concern this place or the installed version |
| **Total** | **31** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Besty0728__fuwari.csv](Besty0728__fuwari.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `astro` | 5.7.9 | 0 | 0 | 0 | 17 |
| `react` | 19.2.3 | 0 | 14 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `svelte` | 5.28.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.17 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **14** | **0** | **17** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 0 | 0 | 5 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 0 | 0 | 4 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 0 | 0 | 1 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 0 | 0 | 5 |
| [`ASTRO-011`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L65-L75) | 0 | 0 | 0 | 1 |
| [`ASTRO-012`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L76-L85) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 7 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `astro` 5.7.9 (rules cover 7.x), `tailwindcss` 3.4.17 (rules cover 4.x).
- **No matching code.** The rules for `react-dom`, `svelte` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 61 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/react`, `@astrojs/rss`, `@astrojs/sitemap`, `@astrojs/svelte`, `@astrojs/tailwind`, `@astrojs/ts-plugin`, `@biomejs/biome`, `@expressive-code/core`, `@expressive-code/plugin-collapsible-sections`, `@expressive-code/plugin-line-numbers`, `@fancyapps/ui`, `@fontsource-variable/jetbrains-mono`, `@fontsource/roboto`, `@iconify-json/fa6-brands`, `@iconify-json/fa6-regular`, `@iconify-json/fa6-solid`, `@iconify-json/material-symbols`, `@iconify-json/simple-icons`, `@iconify/svelte`, `@react-three/fiber`, `@rollup/plugin-yaml`, `@swup/astro`, `@tailwindcss/typography`, `@types/hast`, `@types/markdown-it`, `@types/mdast`, `@types/react`, `@types/react-dom`, `@types/sanitize-html`, `@types/three`, `astro-expressive-code`, `astro-icon`, `hastscript`, `katex`, `markdown-it`, `mdast-util-to-string`, `node-html-parser`, `overlayscrollbars`, `photoswipe`, `postcss-import`, `postcss-nesting`, `reading-time`, `rehype`, `rehype-autolink-headings`, `rehype-components`, `rehype-external-links`, `rehype-katex`, `rehype-slug`, `remark-directive`, `remark-directive-rehype`, `remark-github-admonitions-to-directives`, `remark-math`, `remark-sectionize`, `sanitize-html`, `sharp`, `sql.js`, `stylus`, `three`, `typescript`, `unist-util-visit`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Besty0728/fuwari.git
cd fuwari
git checkout de7b29a8de6dd5958f105525a398f96c0af7252b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
