# shadcn-ui/taxonomy

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [shadcn-ui/taxonomy](https://github.com/shadcn-ui/taxonomy) |
| Commit | [`298a885`](https://github.com/shadcn-ui/taxonomy/tree/298a8857c7128a0d121e7f699dfd729f23b3966d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 129 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@prisma/client`, `date-fns`, `next`, `next-auth`, `nodemailer`, `react`, `react-dom`, `react-hook-form`, `stripe`, `tailwindcss`, `zod`, so their rules did not run.
- **No rule pack.** 89 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@editorjs/code`, `@editorjs/editorjs`, `@editorjs/embed`, `@editorjs/header`, `@editorjs/inline-code`, `@editorjs/link`, `@editorjs/list`, `@editorjs/paragraph`, `@editorjs/table`, `@hookform/resolvers`, `@ianvs/prettier-plugin-sort-imports`, `@next-auth/prisma-adapter`, `@radix-ui/react-accessible-icon`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@t3-oss/env-nextjs`, `@tailwindcss/line-clamp`, `@tailwindcss/typography`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/parser`, `@vercel/analytics`, `@vercel/og`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `concurrently`, `contentlayer`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-react`, `eslint-plugin-tailwindcss`, `husky`, `lucide-react`, `mdast-util-toc`, `next-contentlayer`, `next-themes`, `postcss`, `postmark`, `prettier`, `prettier-plugin-tailwindcss`, `pretty-quick`, `prisma`, `prop-types`, `react-day-picker`, `react-editor-js`, `react-textarea-autosize`, `rehype`, `rehype-autolink-headings`, `rehype-pretty-code`, `rehype-slug`, `remark`, `remark-gfm`, `sharp`, `shiki`, `tailwind-merge`, `tailwindcss-animate`, `typescript`, `unist-util-visit`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/shadcn-ui/taxonomy.git
cd taxonomy
git checkout 298a8857c7128a0d121e7f699dfd729f23b3966d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
