# timredd/solid-quickstart

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [timredd/solid-quickstart](https://github.com/timredd/solid-quickstart), "A quickstart template for Solid.js" |
| Commit | [`a58ecf4`](https://github.com/timredd/solid-quickstart/tree/a58ecf4aa43531cee7a4a7c9a8006df57d4532ac) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 113 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@testing-library/user-event`, `better-auth`, `drizzle-orm`, `hono`, `tailwindcss`, `valibot`, `vitest`, so their rules did not run.
- **No rule pack.** 37 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@cloudflare/workers-types`, `@hono/valibot-validator`, `@kobalte/core`, `@kobalte/tailwindcss`, `@kobalte/utils`, `@libsql/client`, `@oslojs/crypto`, `@oslojs/encoding`, `@scalar/hono-api-reference`, `@solidjs/router`, `@solidjs/start`, `@solidjs/testing-library`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@testing-library/jest-dom`, `@types/node`, `@valibot/to-json-schema`, `autoprefixer`, `clsx`, `cva`, `dotenv`, `drizzle-kit`, `drizzle-seed`, `drizzle-valibot`, `hono-openapi`, `jsdom`, `lucide-solid`, `nanoid`, `solid-devtools`, `solid-js`, `solid-sonner`, `tailwind-merge`, `tsx`, `vinxi`, `vite-plugin-solid`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/timredd/solid-quickstart.git
cd solid-quickstart
git checkout a58ecf4aa43531cee7a4a7c9a8006df57d4532ac
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
