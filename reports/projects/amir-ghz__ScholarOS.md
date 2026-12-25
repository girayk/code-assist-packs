# amir-ghz/ScholarOS

The scan reported no problems. 1 of the 29 checks stayed open.

| | |
|---|---|
| Project | [amir-ghz/ScholarOS](https://github.com/amir-ghz/ScholarOS), "A forkable academic/lab website template built with Astro, Vue, and Tailwind CSS" |
| Commit | [`4a64260`](https://github.com/amir-ghz/ScholarOS/tree/4a64260ad39e0335fa6084b06bfc6ab22a747681) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 440 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 29 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 28 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **29** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [amir-ghz__ScholarOS.csv](amir-ghz__ScholarOS.csv).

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
| 1 | `ASTRO-012` | [src/lib/content/image.ts:24](https://github.com/amir-ghz/ScholarOS/blob/4a64260ad39e0335fa6084b06bfc6ab22a747681/src/lib/content/image.ts#L24) | Cannot verify astro:assets#getImage src |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `astro` | 7.4.1 | 0 | 22 | 1 | 0 |
| `vue` | 3.5.44 | 0 | 6 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **28** | **1** | **0** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 10 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 10 | 0 | 0 |
| [`ASTRO-011`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L65-L75) | 0 | 1 | 0 | 0 |
| [`ASTRO-012`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/assets/internal.ts#L76-L85) | 0 | 0 | 1 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 2 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 1 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 62 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/markdown-remark`, `@astrojs/mdx`, `@astrojs/rss`, `@astrojs/sitemap`, `@astrojs/vercel`, `@astrojs/vue`, `@electric-sql/pglite`, `@eslint/js`, `@playwright/test`, `@primeuix/themes`, `@tailwindcss/vite`, `@tiptap/core`, `@tiptap/extension-image`, `@tiptap/extension-mathematics`, `@tiptap/extension-table`, `@tiptap/markdown`, `@tiptap/pm`, `@tiptap/starter-kit`, `@tiptap/vue-3`, `@types/hast`, `@types/js-yaml`, `@types/node`, `@vercel/blob`, `@vercel/functions`, `@vercel/sandbox`, `chart.js`, `eslint`, `eslint-plugin-astro`, `eslint-plugin-vue`, `ffmpeg-static`, `globals`, `gsap`, `happy-dom`, `hast-util-from-html`, `js-yaml`, `jsvectormap`, `katex`, `mdast-util-from-markdown`, `mdast-util-gfm`, `mdast-util-math`, `mdast-util-to-markdown`, `micromark-extension-gfm`, `micromark-extension-math`, `postgres`, `prettier`, `prettier-plugin-astro`, `prettier-plugin-tailwindcss`, `primeicons`, `primevue`, `remark-math`, `rss-parser`, `sharp`, `tailwindcss-primeui`, `tsx`, `typescript`, `typescript-eslint`, `unist-util-visit`, `unpdf`, `workflow`, `wrangler`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/amir-ghz/ScholarOS.git
cd ScholarOS
git checkout 4a64260ad39e0335fa6084b06bfc6ab22a747681
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
