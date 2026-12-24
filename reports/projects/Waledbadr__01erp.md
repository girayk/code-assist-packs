# Waledbadr/01erp

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Waledbadr/01erp](https://github.com/Waledbadr/01erp) |
| Commit | [`3a55feb`](https://github.com/Waledbadr/01erp/tree/3a55feb952e778d4cc741ff19e2fd0daade7806a) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 230 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@vitejs/plugin-react`, `drizzle-orm`, `express`, `pg`, `react`, `react-dom`, `tailwindcss`, `vite`, `vitest`, so their rules did not run.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@google/genai`, `@tailwindcss/vite`, `@types/express`, `@types/node`, `@types/pg`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `autoprefixer`, `dotenv`, `drizzle-kit`, `esbuild`, `jspdf`, `lucide-react`, `motion`, `qrcode`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Waledbadr/01erp.git
cd 01erp
git checkout 3a55feb952e778d4cc741ff19e2fd0daade7806a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
