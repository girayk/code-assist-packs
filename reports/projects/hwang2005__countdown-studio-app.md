# hwang2005/countdown-studio-app

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [hwang2005/countdown-studio-app](https://github.com/hwang2005/countdown-studio-app) |
| Commit | [`7cddb57`](https://github.com/hwang2005/countdown-studio-app/tree/7cddb57696ae3e87927f264975eb83f14fe7b024) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 68 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@vitejs/plugin-react`, `express`, `nodemailer`, `pg`, `react`, `react-dom`, `tailwindcss`, `vite`, so their rules did not run.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tailwindcss/vite`, `@types/express`, `@types/node`, `@types/nodemailer`, `@types/pg`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@types/ws`, `autoprefixer`, `dotenv`, `esbuild`, `lucide-react`, `motion`, `tsx`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/hwang2005/countdown-studio-app.git
cd countdown-studio-app
git checkout 7cddb57696ae3e87927f264975eb83f14fe7b024
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
