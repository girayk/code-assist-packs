# argyleink/gradient-style

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [argyleink/gradient-style](https://github.com/argyleink/gradient-style) |
| Commit | [`9141540`](https://github.com/argyleink/gradient-style/tree/9141540c1d046133d8db6522652b6549dd5494b1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 56 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@sveltejs/kit`, `svelte`, `vite`, `vitest`, so their rules did not run.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fontsource/fira-mono`, `@sveltejs/adapter-auto`, `@sveltejs/vite-plugin-svelte`, `@testing-library/jest-dom`, `@testing-library/svelte`, `@types/cookie`, `@types/node`, `colorjs.io`, `jsdom`, `open-props`, `prettier`, `prettier-plugin-svelte`, `prism-themes`, `prismjs`, `svelte-check`, `svooltip`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/argyleink/gradient-style.git
cd gradient-style
git checkout 9141540c1d046133d8db6522652b6549dd5494b1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
