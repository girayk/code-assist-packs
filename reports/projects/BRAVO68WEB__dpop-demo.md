# BRAVO68WEB/dpop-demo

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [BRAVO68WEB/dpop-demo](https://github.com/BRAVO68WEB/dpop-demo) |
| Commit | [`5cbd916`](https://github.com/BRAVO68WEB/dpop-demo/tree/5cbd916c9ef6f662cfb190ec2303e8efd7e3ff72) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 24 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@vitejs/plugin-react`, `jose`, `react`, `react-dom`, `vite`, `vitest`, so their rules did not run.
- **No rule pack.** 4 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/react`, `@types/react-dom`, `react-router-dom`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/BRAVO68WEB/dpop-demo.git
cd dpop-demo
git checkout 5cbd916c9ef6f662cfb190ec2303e8efd7e3ff72
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
