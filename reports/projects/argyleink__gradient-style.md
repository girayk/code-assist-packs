# argyleink/gradient-style

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [argyleink/gradient-style](https://github.com/argyleink/gradient-style) |
| Commit | [`9141540`](https://github.com/argyleink/gradient-style/tree/9141540c1d046133d8db6522652b6549dd5494b1) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 56 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@sveltejs/kit`, `svelte`, `vite`, `vitest`, so their rules did not run.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fontsource/fira-mono`, `@sveltejs/adapter-auto`, `@sveltejs/vite-plugin-svelte`, `@testing-library/jest-dom`, `@testing-library/svelte`, `@types/cookie`, `@types/node`, `colorjs.io`, `jsdom`, `open-props`, `prettier`, `prettier-plugin-svelte`, `prism-themes`, `prismjs`, `svelte-check`, `svooltip`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/argyleink/gradient-style.git
cd gradient-style
git checkout 9141540c1d046133d8db6522652b6549dd5494b1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
