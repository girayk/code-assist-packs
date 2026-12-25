# Synapse-Club-WiDS-ACEEC/techincal_webiste-

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Synapse-Club-WiDS-ACEEC/techincal_webiste-](https://github.com/Synapse-Club-WiDS-ACEEC/techincal_webiste-) |
| Commit | [`dab9a0d`](https://github.com/Synapse-Club-WiDS-ACEEC/techincal_webiste-/tree/dab9a0d515b92ece851777437127811d30e95425) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 27 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@vitejs/plugin-react`, `express`, `pg`, `react`, `react-dom`, `tailwindcss`, `vite`, so their rules did not run.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@google/genai`, `@tailwindcss/vite`, `@types/canvas-confetti`, `@types/express`, `@types/node`, `@types/pg`, `@types/qrcode`, `autoprefixer`, `canvas-confetti`, `dotenv`, `esbuild`, `express-rate-limit`, `lucide-react`, `motion`, `qrcode`, `qrcode.react`, `recharts`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Synapse-Club-WiDS-ACEEC/techincal_webiste-.git
cd techincal_webiste-
git checkout dab9a0d515b92ece851777437127811d30e95425
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
