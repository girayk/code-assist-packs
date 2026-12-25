# beatasavchenko/group-habit-tracker

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [beatasavchenko/group-habit-tracker](https://github.com/beatasavchenko/group-habit-tracker) |
| Commit | [`61745a7`](https://github.com/beatasavchenko/group-habit-tracker/tree/61745a78f302d2cfa87975d824aa4618575a936e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 101 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@tanstack/react-query`, `@trpc/server`, `drizzle-orm`, `mysql2`, `next`, `next-auth`, `nodemailer`, `react`, `react-dom`, `react-hook-form`, `tailwindcss`, `zod`, `zustand`, so their rules did not run.
- **No rule pack.** 57 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@auth/core`, `@eslint/eslintrc`, `@hookform/resolvers`, `@libsql/client`, `@radix-ui/react-accordion`, `@radix-ui/react-avatar`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@react-email/components`, `@react-email/tailwind`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@trpc/client`, `@trpc/react-query`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `cmdk`, `dayjs`, `drizzle-kit`, `eslint`, `eslint-config-next`, `eslint-plugin-drizzle`, `lucide-react`, `nanoid`, `next-themes`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `pusher`, `pusher-js`, `react-colorful`, `react-easy-crop`, `react-email`, `react-image-crop`, `server-only`, `sonner`, `superjson`, `tailwind-merge`, `tw-animate-css`, `typescript`, `typescript-eslint`, `unique-names-generator`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/beatasavchenko/group-habit-tracker.git
cd group-habit-tracker
git checkout 61745a78f302d2cfa87975d824aa4618575a936e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
