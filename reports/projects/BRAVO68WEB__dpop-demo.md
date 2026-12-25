# BRAVO68WEB/dpop-demo

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [BRAVO68WEB/dpop-demo](https://github.com/BRAVO68WEB/dpop-demo) |
| Commit | [`5cbd916`](https://github.com/BRAVO68WEB/dpop-demo/tree/5cbd916c9ef6f662cfb190ec2303e8efd7e3ff72) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 24 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@vitejs/plugin-react`, `jose`, `react`, `react-dom`, `vite`, `vitest`, so their rules did not run.
- **No rule pack.** 4 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/react`, `@types/react-dom`, `react-router-dom`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/BRAVO68WEB/dpop-demo.git
cd dpop-demo
git checkout 5cbd916c9ef6f662cfb190ec2303e8efd7e3ff72
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
