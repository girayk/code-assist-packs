# RexaDB/RexaDB

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [RexaDB/RexaDB](https://github.com/RexaDB/RexaDB), "Rexa DB desktop application" |
| Commit | [`5f62c98`](https://github.com/RexaDB/RexaDB/tree/5f62c983bf9e5bac0adc5da7bd96072f9c8a895a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,316 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@supabase/supabase-js`, `cors`, `date-fns`, `drizzle-orm`, `express`, `mysql2`, `next`, `pg`, `react`, `react-dom`, `redis`, `tailwindcss`, so their rules did not run.
- **No rule pack.** 101 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@anthropic-ai/claude-agent-sdk`, `@base-ui/react`, `@clickhouse/client`, `@dagrejs/dagre`, `@dnd-kit/core`, `@dnd-kit/modifiers`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@duckdb/node-api`, `@earendil-works/pi-ai`, `@earendil-works/pi-coding-agent`, `@glideapps/glide-data-grid`, `@glideapps/glide-data-grid-cells`, `@happy-dom/global-registrator`, `@hugeicons/core-free-icons`, `@hugeicons/react`, `@libsql/client`, `@mastra/core`, `@monaco-editor/react`, `@neon/config`, `@neon/env`, `@neon/functions`, `@neon/realtime`, `@neondatabase/neon-js`, `@neondatabase/serverless`, `@noble/hashes`, `@phosphor-icons/react`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-checkbox`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@rexadbapp/data-table`, `@solar-icons/react`, `@tailwindcss/postcss`, `@tanstack/react-virtual`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-dialog`, `@tauri-apps/plugin-fs`, `@tauri-apps/plugin-process`, `@tauri-apps/plugin-shell`, `@tauri-apps/plugin-updater`, `@types/better-sqlite3`, `@types/bun`, `@types/cors`, `@types/express`, `@types/leaflet`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@xyflow/react`, `autoprefixer`, `better-drizzle`, `better-sqlite3`, `class-variance-authority`, `clsx`, `cmdk`, `concurrently`, `drizzle-kit`, `effect`, `eslint`, `eslint-config-next`, `html-to-image`, `jszip`, `leaflet`, `lucide-react`, `monaco-editor`, `monaco-vim`, `mongodb`, `mssql`, `nearley`, `next-themes`, `pgsql-ast-parser`, `postcss`, `postcss-import`, `radix-ui`, `react-day-picker`, `react-markdown`, `react-virtuoso`, `recharts`, `remark-gfm`, `server-only`, `sonner`, `sql-formatter`, `supabase-client-sdk`, `tailwind-merge`, `tw-animate-css`, `typebox`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/RexaDB/RexaDB.git
cd RexaDB
git checkout 5f62c983bf9e5bac0adc5da7bd96072f9c8a895a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
