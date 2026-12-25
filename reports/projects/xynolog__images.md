# xynolog/images

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [xynolog/images](https://github.com/xynolog/images) |
| Commit | [`be1a6d2`](https://github.com/xynolog/images/tree/be1a6d225ab6fd176613e4629abb1096d275a1b8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 141 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@testing-library/react`, `@testing-library/user-event`, `@vitejs/plugin-react`, `i18next`, `react`, `react-dom`, `react-i18next`, `react-router`, `tailwindcss`, `vite`, `vitest`, so their rules did not run.
- **No rule pack.** 42 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@codemirror/lang-json`, `@codemirror/lang-markdown`, `@codemirror/language`, `@codemirror/state`, `@codemirror/view`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@fontsource/inter`, `@fontsource/orbitron`, `@headlessui/react`, `@heroicons/react`, `@opencode-ai/models`, `@opentelemetry/api`, `@opentelemetry/core`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/resources`, `@opentelemetry/sdk-trace`, `@opentelemetry/semantic-conventions`, `@playwright/test`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `@vitest/ui`, `@xynolog/core`, `@xynolog/react-ui`, `@xynolog/sdk`, `esbuild`, `i18next-http-backend`, `jsdom`, `pdfjs-dist`, `postcss`, `prettier`, `react-markdown`, `remark-gfm`, `stylelint`, `stylelint-config-standard`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/xynolog/images.git
cd images
git checkout be1a6d225ab6fd176613e4629abb1096d275a1b8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
