# WangShuo2000/astro-blog

The scan reported no problems. 1 of the 11 checks stayed open.

| | |
|---|---|
| Project | [WangShuo2000/astro-blog](https://github.com/WangShuo2000/astro-blog) |
| Commit | [`76372fe`](https://github.com/WangShuo2000/astro-blog/tree/76372fe46b08c17d22caf2ed79375815e22a71da) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 51 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 11 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 10 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **11** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [WangShuo2000__astro-blog.csv](WangShuo2000__astro-blog.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ASTRO-012` | [src/utils/social-image.ts:40](https://github.com/WangShuo2000/astro-blog/blob/76372fe46b08c17d22caf2ed79375815e22a71da/src/utils/social-image.ts#L40) | Cannot verify astro:assets#getImage src |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `astro` | 7.4.0 | 0 | 10 | 1 | 0 |
| `tailwindcss` | 3.4.14 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **10** | **1** | **0** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 1 | 0 | 0 |
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 2 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 3 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 2 | 0 | 0 |
| [`ASTRO-011`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L65-L75) | 0 | 1 | 0 | 0 |
| [`ASTRO-012`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L76-L85) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `tailwindcss` 3.4.14 (rules cover 4.x).
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/markdown-remark`, `@astrojs/mdx`, `@astrojs/rss`, `@astrojs/sitemap`, `@biomejs/biome`, `@fontsource-variable/jetbrains-mono`, `@iconify-json/fa6-brands`, `@iconify-json/fa6-regular`, `@iconify-json/fa6-solid`, `@iconify-json/material-symbols`, `@tailwindcss/typography`, `@types/markdown-it`, `@types/mdast`, `@types/sanitize-html`, `astro-compress`, `astro-icon`, `autoprefixer`, `colorjs.io`, `hastscript`, `markdown-it`, `mdast-util-to-string`, `pagefind`, `photoswipe`, `postcss`, `reading-time`, `rehype-autolink-headings`, `rehype-components`, `rehype-katex`, `rehype-slug`, `remark-directive`, `remark-directive-rehype`, `remark-github-admonitions-to-directives`, `remark-math`, `sanitize-html`, `sharp`, `stylus`, `typescript`, `unist-util-visit`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/WangShuo2000/astro-blog.git
cd astro-blog
git checkout 76372fe46b08c17d22caf2ed79375815e22a71da
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
