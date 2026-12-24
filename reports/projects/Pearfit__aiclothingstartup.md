# Pearfit/aiclothingstartup

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Pearfit/aiclothingstartup](https://github.com/Pearfit/aiclothingstartup) |
| Commit | [`3e56454`](https://github.com/Pearfit/aiclothingstartup/tree/3e5645404c3c0d461459681dd24188e0fa15240f) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 58 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@supabase/supabase-js`, `@vitejs/plugin-react`, `express`, `playwright`, `react`, `react-dom`, `tailwindcss`, `vite`, so their rules did not run.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@sparticuz/chromium-min`, `@tailwindcss/vite`, `@types/better-sqlite3`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `autoprefixer`, `better-sqlite3`, `cheerio`, `dotenv`, `esbuild`, `lucide-react`, `motion`, `posthog-js`, `puppeteer-core`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Pearfit/aiclothingstartup.git
cd aiclothingstartup
git checkout 3e5645404c3c0d461459681dd24188e0fa15240f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
