# Ichicoro/paperlog

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Ichicoro/paperlog](https://github.com/Ichicoro/paperlog) |
| Commit | [`46ec4d8`](https://github.com/Ichicoro/paperlog/tree/46ec4d85eb06c52f4d9058702df8433b1b0e7afe) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 7 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `fastify`, `svelte`, `tailwindcss`, `vite`, so their rules did not run.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/compat`, `@eslint/js`, `@fastify/cors`, `@fastify/vite`, `@fastify/websocket`, `@fontsource/space-mono`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@types/node`, `@types/ws`, `concurrently`, `eslint`, `eslint-config-prettier`, `eslint-plugin-svelte`, `globals`, `prettier`, `prettier-plugin-svelte`, `prettier-plugin-tailwindcss`, `svelte-check`, `typescript`, `typescript-eslint`, `uuid`, `vite-plugin-singlefile`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Ichicoro/paperlog.git
cd paperlog
git checkout 46ec4d85eb06c52f4d9058702df8433b1b0e7afe
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
