# espimarisa/hibiki

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [espimarisa/hibiki](https://github.com/espimarisa/hibiki), "A Discord bot with polished community and developer tools." |
| Commit | [`00aa46d`](https://github.com/espimarisa/hibiki/tree/00aa46d3bb674633d6727048cad473ac279cc7f3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 34 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `date-fns`, `drizzle-orm`, `i18next`, `pino`, `zod`, so their rules did not run.
- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@sentry/bun`, `@types/bun`, `discord.js`, `drizzle-kit`, `i18next-fs-backend`, `pino-pretty`, `pino-roll`, `postgres`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/espimarisa/hibiki.git
cd hibiki
git checkout 00aa46d3bb674633d6727048cad473ac279cc7f3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
