# wicksipedia/wicksipedia.com

The scan reported no problems. 1 of the 3 checks stayed open.

| | |
|---|---|
| Project | [wicksipedia/wicksipedia.com](https://github.com/wicksipedia/wicksipedia.com) |
| Commit | [`947f08c`](https://github.com/wicksipedia/wicksipedia.com/tree/947f08c48c4c2d638749741720cbf10ced2a11e8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 55 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **3** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [wicksipedia__wicksipedia.com.csv](wicksipedia__wicksipedia.com.csv).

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
| 1 | `ASTRO-012` | [src/lib/og-image.ts:39](https://github.com/wicksipedia/wicksipedia.com/blob/947f08c48c4c2d638749741720cbf10ced2a11e8/src/lib/og-image.ts#L39) | Cannot verify astro:assets#getImage src |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `astro` | 7.1.6 | 0 | 2 | 1 | 0 |
| `react` | 19.2.8 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.2.0 | 0 | 0 | 0 | 0 |
| `zod` | 4.4.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2** | **1** | **0** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-011`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L65-L75) | 0 | 1 | 0 | 0 |
| [`ASTRO-012`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L76-L85) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react`, `react-dom`, `tailwindcss`, `vite`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/cloudflare`, `@astrojs/rss`, `@astrojs/sitemap`, `@biomejs/biome`, `@pagefind/default-ui`, `@resvg/resvg-js`, `@shikijs/transformers`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tinacms/astro`, `@tinacms/cli`, `@types/lodash.kebabcase`, `dayjs`, `github-slugger`, `gray-matter`, `lodash.kebabcase`, `pagefind`, `parse5`, `retext-latin`, `retext-smartypants`, `retext-stringify`, `satori`, `sharp`, `shiki`, `slugify`, `tinacms`, `typescript`, `unified`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/wicksipedia/wicksipedia.com.git
cd wicksipedia.com
git checkout 947f08c48c4c2d638749741720cbf10ced2a11e8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
