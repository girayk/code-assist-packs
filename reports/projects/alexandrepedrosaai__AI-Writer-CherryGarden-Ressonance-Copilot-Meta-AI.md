# alexandrepedrosaai/AI-Writer-CherryGarden-Ressonance-Copilot-Meta-AI

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [alexandrepedrosaai/AI-Writer-CherryGarden-Ressonance-Copilot-Meta-AI](https://github.com/alexandrepedrosaai/AI-Writer-CherryGarden-Ressonance-Copilot-Meta-AI) |
| Commit | [`04fe931`](https://github.com/alexandrepedrosaai/AI-Writer-CherryGarden-Ressonance-Copilot-Meta-AI/tree/04fe93196ba97a0ac4997475648e065fc0c68e6e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 120 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@aws-sdk/client-s3`, `@tanstack/react-query`, `@trpc/server`, `@vitejs/plugin-react`, `axios`, `date-fns`, `drizzle-orm`, `express`, `jose`, `mysql2`, `react`, `react-dom`, `react-hook-form`, `tailwindcss`, `vite`, `vitest`, `zod`, so their rules did not run.
- **Not checked:** `root package` (pnpm-lock.yaml cannot be read).
- **No rule pack.** 63 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@builder.io/vite-plugin-jsx-loc`, `@hookform/resolvers`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@trpc/client`, `@trpc/react-query`, `@types/express`, `@types/google.maps`, `@types/node`, `@types/react`, `@types/react-dom`, `add`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `cookie`, `dotenv`, `drizzle-kit`, `embla-carousel-react`, `esbuild`, `framer-motion`, `input-otp`, `lucide-react`, `next-themes`, `pnpm`, `postcss`, `prettier`, `sonner`, `streamdown`, `superjson`, `tailwind-merge`, `tailwindcss-animate`, `tw-animate-css`, `typescript`, `vaul`, `vite-plugin-manus-runtime`, `wouter`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/alexandrepedrosaai/AI-Writer-CherryGarden-Ressonance-Copilot-Meta-AI.git
cd AI-Writer-CherryGarden-Ressonance-Copilot-Meta-AI
git checkout 04fe93196ba97a0ac4997475648e065fc0c68e6e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
