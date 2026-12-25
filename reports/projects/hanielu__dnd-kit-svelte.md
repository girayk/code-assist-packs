# hanielu/dnd-kit-svelte

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [hanielu/dnd-kit-svelte](https://github.com/hanielu/dnd-kit-svelte) |
| Commit | [`5c1c039`](https://github.com/hanielu/dnd-kit-svelte/tree/5c1c0393e2621542b88dc32834acfcd4090b2cec) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 33 JavaScript and TypeScript files, not counting type declarations |

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@sveltejs/kit` | 3.1.1 | 0 | 0 | 0 | 0 |
| `svelte` | 5.57.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **0** |

## Not covered

- **No matching code.** The rules for `@sveltejs/kit`, `svelte`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@changesets/changelog-github`, `@changesets/cli`, `@dnd-kit/abstract`, `@dnd-kit/collision`, `@dnd-kit/dom`, `@dnd-kit/helpers`, `@dnd-kit/state`, `@iconify-json/logos`, `@iconify-json/lucide`, `@mdsx/rehype-custom-highlighter`, `@sveltejs/adapter-auto`, `@sveltejs/adapter-static`, `@sveltejs/package`, `@sveltejs/vite-plugin-svelte`, `@twinkleplop/bash`, `@twinkleplop/core`, `@twinkleplop/svelte`, `@twinkleplop/theme-github`, `@twinkleplop/typescript`, `@types/node`, `@unocss/preset-mini`, `@unocss/reset`, `mdsx`, `prettier`, `prettier-plugin-svelte`, `publint`, `rehype-slug`, `remark-gfm`, `svelte-check`, `typescript`, `unocss`, `unplugin-icons`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/hanielu/dnd-kit-svelte.git
cd dnd-kit-svelte
git checkout 5c1c0393e2621542b88dc32834acfcd4090b2cec
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
