# LizAinslie/waku-tanstack-poc

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [LizAinslie/waku-tanstack-poc](https://github.com/LizAinslie/waku-tanstack-poc) |
| Commit | [`5a1754e`](https://github.com/LizAinslie/waku-tanstack-poc/tree/5a1754e0e3fcb0a1bd1b9bb4677a95f660776cf6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 9 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@tanstack/react-router`, `@vitejs/plugin-react`, `hono`, `react`, `react-dom`, `vite`, so their rules did not run.
- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hono/node-server`, `@swc/core`, `@tanstack/react-cross-context`, `@tanstack/react-router-server`, `@tanstack/router-devtools`, `@types/react`, `@types/react-dom`, `react-server-dom-webpack`, `rimraf`, `typescript`, `waku`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/LizAinslie/waku-tanstack-poc.git
cd waku-tanstack-poc
git checkout 5a1754e0e3fcb0a1bd1b9bb4677a95f660776cf6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
