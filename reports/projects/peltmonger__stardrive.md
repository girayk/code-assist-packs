# peltmonger/stardrive

The scan reported no problems.

| | |
|---|---|
| Project | [peltmonger/stardrive](https://github.com/peltmonger/stardrive), "The Astro boilerplate to create super stable and fast websites in the AI age" |
| Commit | [`9fc2798`](https://github.com/peltmonger/stardrive/tree/9fc279878bcf8263be30a78df99607990d38ae91) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 32 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 16 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 16 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **16** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [peltmonger__stardrive.csv](peltmonger__stardrive.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `astro` | 7.5.2 | 0 | 16 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **16** | **0** | **0** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 1 | 0 | 0 |
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 4 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 4 | 0 | 0 |
| [`ASTRO-004`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L230-L258) | 0 | 2 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 47 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/cloudflare`, `@astrojs/markdown-remark`, `@astrojs/rss`, `@astrojs/sitemap`, `@astrojs/ts-plugin`, `@cloudflare/build-output-utils`, `@emnapi/runtime`, `@eslint/js`, `@expressive-code/plugin-line-numbers`, `@fontsource/geist`, `@iconify-json/fa7-brands`, `@iconify-json/heroicons`, `@iconify-json/simple-icons`, `@iconify-json/thesvg`, `@tailwindcss/vite`, `@types/leaflet`, `@types/sanitize-html`, `add-to-calendar-button`, `astro-compress`, `astro-expressive-code`, `astro-icon`, `cf`, `eslint`, `eslint-config-prettier`, `eslint-plugin-astro`, `eslint-plugin-prettier`, `eslint-plugin-regexp`, `eslint-plugin-security`, `fs-extra`, `jsdom`, `leaflet`, `mdast-util-from-markdown`, `mdast-util-to-string`, `pmtiles`, `prettier`, `prettier-plugin-astro`, `prettier-plugin-tailwindcss`, `protomaps-leaflet`, `reading-time`, `rehype-autolink-headings`, `sanitize-html`, `sharp`, `slot-text`, `typescript`, `typescript-eslint`, `unist-util-visit`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/peltmonger/stardrive.git
cd stardrive
git checkout 9fc279878bcf8263be30a78df99607990d38ae91
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
