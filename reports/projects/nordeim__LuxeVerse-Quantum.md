# nordeim/LuxeVerse-Quantum

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [nordeim/LuxeVerse-Quantum](https://github.com/nordeim/LuxeVerse-Quantum), "The future of luxury e-commerce - where shopping meets cinema" |
| Commit | [`bf0ad9c`](https://github.com/nordeim/LuxeVerse-Quantum/tree/bf0ad9cde647605f250eb516caf0373dc2c4796a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 57 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@prisma/client`, `@tanstack/react-query`, `@trpc/server`, `@vitejs/plugin-react`, `date-fns`, `next`, `next-auth`, `openai`, `react`, `react-dom`, `react-hook-form`, `resend`, `stripe`, `tailwindcss`, `vitest`, `zod`, `zustand`, so their rules did not run.
- **No rule pack.** 83 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@auth/prisma-adapter`, `@commitlint/cli`, `@commitlint/config-conventional`, `@hookform/resolvers`, `@next/bundle-analyzer`, `@playwright/test`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@stripe/react-stripe-js`, `@stripe/stripe-js`, `@t3-oss/env-nextjs`, `@tanstack/react-query-devtools`, `@trpc/client`, `@trpc/next`, `@trpc/react-query`, `@types/bcryptjs`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@upstash/redis`, `@vercel/analytics`, `@vercel/og`, `@vercel/speed-insights`, `@vitest/coverage-v8`, `@vitest/ui`, `autoprefixer`, `bcryptjs`, `class-variance-authority`, `clsx`, `cmdk`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-tailwindcss`, `framer-motion`, `husky`, `jsdom`, `lint-staged`, `lucide-react`, `nanoid`, `next-themes`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `prisma`, `react-intersection-observer`, `sharp`, `sonner`, `superjson`, `tailwind-merge`, `tailwindcss-animate`, `tsx`, `typescript`, `uploadthing`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nordeim/LuxeVerse-Quantum.git
cd LuxeVerse-Quantum
git checkout bf0ad9cde647605f250eb516caf0373dc2c4796a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
