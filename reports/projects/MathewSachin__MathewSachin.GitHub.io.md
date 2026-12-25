# MathewSachin/MathewSachin.GitHub.io

The scan reported no problems.

| | |
|---|---|
| Project | [MathewSachin/MathewSachin.GitHub.io](https://github.com/MathewSachin/MathewSachin.GitHub.io) |
| Commit | [`83e5012`](https://github.com/MathewSachin/MathewSachin.GitHub.io/tree/83e5012edb8e116dde5e496700aa72e5e11e0e11) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 74 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 9 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 9 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **9** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MathewSachin__MathewSachin.GitHub.io.csv](MathewSachin__MathewSachin.GitHub.io.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `astro` | 7.1.6 | 0 | 9 | 0 | 0 |
| `svelte` | 5.56.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **9** | **0** | **0** |

<details>
<summary>Results by rule (5 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 2 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 3 | 0 | 0 |
| [`ASTRO-006`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L834-L868) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `svelte` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 38 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/mdx`, `@astrojs/rss`, `@astrojs/sitemap`, `@astrojs/svelte`, `@fortawesome/fontawesome-free`, `@huggingface/transformers`, `@imagemagick/magick-wasm`, `@orama/orama`, `@pintora/cli`, `@playwright/test`, `@types/node`, `@types/qrcode`, `astro-link-validator`, `bootstrap`, `diff`, `diff2html`, `esbuild`, `gray-matter`, `hast-util-to-html`, `hastscript`, `ion-js`, `jsdom`, `mediabunny`, `node-addon-api`, `node-gyp`, `qrcode`, `rehype-parse`, `rehype-stringify`, `remark-parse`, `remark-rehype`, `sharp`, `spark-md5`, `svelte-check`, `terser`, `typescript`, `unified`, `unist-util-visit`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MathewSachin/MathewSachin.GitHub.io.git
cd MathewSachin.GitHub.io
git checkout 83e5012edb8e116dde5e496700aa72e5e11e0e11
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
