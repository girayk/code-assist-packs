# Elisialaws/Elisialaws.github.io

The scan reported no problems.

| | |
|---|---|
| Project | [Elisialaws/Elisialaws.github.io](https://github.com/Elisialaws/Elisialaws.github.io) |
| Commit | [`0f33811`](https://github.com/Elisialaws/Elisialaws.github.io/tree/0f33811fbf75927daa955f4c7f6c2b62b229c930) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 46 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 17 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 17 | The rule does not concern this place or the installed version |
| **Total** | **17** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Elisialaws__Elisialaws.github.io.csv](Elisialaws__Elisialaws.github.io.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `astro` | 5.13.10 | 0 | 0 | 0 | 17 |
| `svelte` | 5.39.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **17** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 0 | 0 | 3 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 0 | 0 | 6 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 0 | 0 | 1 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 0 | 0 | 3 |
| [`ASTRO-011`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L65-L75) | 0 | 0 | 0 | 2 |
| [`ASTRO-012`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L76-L85) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `astro` 5.13.10 (rules cover 7.x), `tailwindcss` 3.4.19 (rules cover 4.x).
- **No matching code.** The rules for `svelte` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 50 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/rss`, `@astrojs/sitemap`, `@astrojs/svelte`, `@astrojs/tailwind`, `@astrojs/ts-plugin`, `@biomejs/biome`, `@expressive-code/core`, `@expressive-code/plugin-collapsible-sections`, `@expressive-code/plugin-line-numbers`, `@fontsource-variable/jetbrains-mono`, `@fontsource/roboto`, `@iconify-json/fa6-brands`, `@iconify-json/fa6-regular`, `@iconify-json/fa6-solid`, `@iconify-json/material-symbols`, `@iconify/svelte`, `@rollup/plugin-yaml`, `@swup/astro`, `@tailwindcss/typography`, `@types/hast`, `@types/markdown-it`, `@types/mdast`, `@types/sanitize-html`, `astro-expressive-code`, `astro-icon`, `hastscript`, `katex`, `markdown-it`, `mdast-util-to-string`, `overlayscrollbars`, `pagefind`, `photoswipe`, `postcss-import`, `postcss-nesting`, `reading-time`, `rehype-autolink-headings`, `rehype-components`, `rehype-katex`, `rehype-slug`, `remark-directive`, `remark-directive-rehype`, `remark-github-admonitions-to-directives`, `remark-math`, `remark-sectionize`, `sanitize-html`, `sharp`, `stylus`, `typescript`, `unist-util-visit`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Elisialaws/Elisialaws.github.io.git
cd Elisialaws.github.io
git checkout 0f33811fbf75927daa955f4c7f6c2b62b229c930
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
