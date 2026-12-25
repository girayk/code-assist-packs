# Motues/Momo

The scan reported no problems. 8 of the 23 checks stayed open.

| | |
|---|---|
| Project | [Motues/Momo](https://github.com/Motues/Momo) |
| Commit | [`d4a529c`](https://github.com/Motues/Momo/tree/d4a529c3515d9b756d771b2c22c564ad778e5a47) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 178 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 23 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 14 | The code follows the rule |
| Open | 8 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **23** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Motues__Momo.csv](Motues__Momo.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **8** | |

<details>
<summary>All 8 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ASTRO-004` | [src/utils/content/contentUtils.ts:79](https://github.com/Motues/Momo/blob/d4a529c3515d9b756d771b2c22c564ad778e5a47/src/utils/content/contentUtils.ts#L79) | A condition decides whether astro:content#getEntry runs |
| 2 | `ASTRO-011` | [src/utils/image/responsiveImage.ts:47](https://github.com/Motues/Momo/blob/d4a529c3515d9b756d771b2c22c564ad778e5a47/src/utils/image/responsiveImage.ts#L47) | A condition decides whether astro:assets#getImage runs |
| 3 | `ASTRO-011` | [src/utils/image/responsiveImage.ts:55](https://github.com/Motues/Momo/blob/d4a529c3515d9b756d771b2c22c564ad778e5a47/src/utils/image/responsiveImage.ts#L55) | A condition decides whether astro:assets#getImage runs |
| 4 | `ASTRO-011` | [src/utils/image/responsiveImage.ts:62](https://github.com/Motues/Momo/blob/d4a529c3515d9b756d771b2c22c564ad778e5a47/src/utils/image/responsiveImage.ts#L62) | Unresolved argument of astro:assets#getImage |
| 5 | `ASTRO-012` | [src/utils/image/responsiveImage.ts:47](https://github.com/Motues/Momo/blob/d4a529c3515d9b756d771b2c22c564ad778e5a47/src/utils/image/responsiveImage.ts#L47) | A condition decides whether astro:assets#getImage runs |
| 6 | `ASTRO-012` | [src/utils/image/responsiveImage.ts:55](https://github.com/Motues/Momo/blob/d4a529c3515d9b756d771b2c22c564ad778e5a47/src/utils/image/responsiveImage.ts#L55) | A condition decides whether astro:assets#getImage runs |
| 7 | `ASTRO-012` | [src/utils/image/responsiveImage.ts:62](https://github.com/Motues/Momo/blob/d4a529c3515d9b756d771b2c22c564ad778e5a47/src/utils/image/responsiveImage.ts#L62) | Cannot verify astro:assets#getImage src |
| 8 | `ASTRO-012` | [src/utils/site/seo.ts:250](https://github.com/Motues/Momo/blob/d4a529c3515d9b756d771b2c22c564ad778e5a47/src/utils/site/seo.ts#L250) | Cannot verify astro:assets#getImage src |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `astro` | 7.4.13 | 0 | 12 | 8 | 0 |
| `hono` | 4.13.23 | 0 | 0 | 0 | 1 |
| `svelte` | 5.59.2 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **14** | **8** | **1** |

<details>
<summary>Results by rule (11 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 1 | 0 | 0 |
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 3 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 2 | 0 | 0 |
| [`ASTRO-004`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L230-L258) | 0 | 1 | 1 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 3 | 0 | 0 |
| [`ASTRO-011`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L65-L75) | 0 | 1 | 3 | 0 |
| [`ASTRO-012`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L76-L85) | 0 | 0 | 4 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.23 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 55 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/markdown-remark`, `@astrojs/rss`, `@astrojs/svelte`, `@chinese-fonts/lxgwwenkaibright`, `@expressive-code/plugin-collapsible-sections`, `@expressive-code/plugin-line-numbers`, `@fontsource-variable/jetbrains-mono`, `@fontsource/eb-garamond`, `@fontsource/noto-serif-sc`, `@hono/vite-dev-server`, `@iconify-json/fa6-brands`, `@iconify-json/fa6-solid`, `@iconify-json/fluent`, `@iconify-json/material-symbols`, `@iconify-json/simple-icons`, `@iconify-json/vscode-icons`, `@iconify/svelte`, `@myriaddreamin/typst-ts-node-compiler`, `@myriaddreamin/typst.ts`, `@swup/astro`, `@tailwindcss/vite`, `@types/hast`, `@types/mdast`, `@types/node`, `@types/unist`, `astro-expressive-code`, `astro-icon`, `dompurify`, `gray-matter`, `hastscript`, `jsdom`, `katex`, `marked`, `mdast-util-to-string`, `mermaid`, `overlayscrollbars`, `parse5`, `pinyin-pro`, `reading-time`, `rehype-components`, `rehype-expressive-code`, `rehype-katex`, `rehype-stringify`, `remark-directive`, `remark-frontmatter`, `remark-gfm`, `remark-math`, `remark-parse`, `remark-rehype`, `sharp`, `tsx`, `typescript`, `unified`, `unist-util-visit`, `vfile`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Motues/Momo.git
cd Momo
git checkout d4a529c3515d9b756d771b2c22c564ad778e5a47
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
