# Suntory-N-Water/sui-blog

The scan reported no problems. 1 of the 4 checks stayed open.

| | |
|---|---|
| Project | [Suntory-N-Water/sui-blog](https://github.com/Suntory-N-Water/sui-blog) |
| Commit | [`dd9a2ba`](https://github.com/Suntory-N-Water/sui-blog/tree/dd9a2bad38e70f7f5348b5253a293083f4152819) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 32 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **4** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Suntory-N-Water__sui-blog.csv](Suntory-N-Water__sui-blog.csv).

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
| 1 | `ASTRO-003` | [src/lib/posts.ts:13](https://github.com/Suntory-N-Water/sui-blog/blob/dd9a2bad38e70f7f5348b5253a293083f4152819/src/lib/posts.ts#L13) | Unresolved argument of astro:content#getCollection |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `astro` | 7.5.2 | 0 | 3 | 1 | 0 |
| **Total** | | **0** | **3** | **1** | **0** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 0 | 1 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/markdown-remark`, `@biomejs/biome`, `@iconify-json/fluent-emoji-flat`, `@iconify/utils`, `@proofdict/textlint-rule-proofdict`, `@resvg/resvg-js`, `@textlint-ja/textlint-rule-preset-ai-writing`, `@types/hast`, `@types/mdast`, `@types/node`, `beautiful-mermaid`, `gray-matter`, `knip`, `pagefind`, `prettier`, `prettier-plugin-astro`, `satori`, `shiki`, `textlint`, `textlint-filter-rule-comments`, `textlint-rule-preset-ai-words-ja`, `textlint-rule-preset-bengo4`, `textlint-rule-preset-ja-spacing`, `textlint-rule-preset-ja-technical-writing`, `typescript`, `unist-util-visit`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Suntory-N-Water/sui-blog.git
cd sui-blog
git checkout dd9a2bad38e70f7f5348b5253a293083f4152819
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
