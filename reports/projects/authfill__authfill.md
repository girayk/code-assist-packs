# authfill/authfill

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [authfill/authfill](https://github.com/authfill/authfill) |
| Commit | [`2a6fb71`](https://github.com/authfill/authfill/tree/2a6fb715bdc1538887c5019085644f717159b4df) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 109 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@tanstack/react-form`, `@tanstack/react-query`, `@tanstack/react-router`, `@vitejs/plugin-react`, `axios`, `hono`, `react`, `react-dom`, `tailwindcss`, `vite`, `zod`, so their rules did not run.
- **No rule pack.** 56 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/workers-types`, `@crxjs/vite-plugin`, `@eslint/js`, `@lottiefiles/dotlottie-react`, `@mdx-js/rollup`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-label`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tanstack/react-router-devtools`, `@tanstack/react-start`, `@tanstack/router-plugin`, `@types/chrome`, `@types/html-to-text`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/webextension-polyfill`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `cf-imap`, `class-variance-authority`, `clsx`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `framer-motion`, `globals`, `html-to-text`, `input-otp`, `jotai`, `lucide-react`, `nanoid`, `prettier`, `prettier-plugin-organize-imports`, `prettier-plugin-tailwindcss`, `prisma-kysely`, `react-device-detect`, `react-letter`, `react-parallax-tilt`, `sonner`, `tailwind-merge`, `turbo`, `tw-animate-css`, `typescript`, `typescript-eslint`, `unenv`, `usehooks-ts`, `vite-tsconfig-paths`, `webextension-polyfill`, `wrangler`, `xml-js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/authfill/authfill.git
cd authfill
git checkout 2a6fb715bdc1538887c5019085644f717159b4df
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
