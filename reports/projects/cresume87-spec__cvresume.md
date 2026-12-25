# cresume87-spec/cvresume

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [cresume87-spec/cvresume](https://github.com/cresume87-spec/cvresume) |
| Commit | [`a92a859`](https://github.com/cresume87-spec/cvresume/tree/a92a8597606e4459986119f922c0d5f8782f8f26) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 160 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@prisma/client`, `next`, `next-auth`, `nodemailer`, `openai`, `react`, `react-dom`, `react-hook-form`, `resend`, `tailwindcss`, `yup`, `zod`, so their rules did not run.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@next-auth/prisma-adapter`, `@react-email/components`, `@sparticuz/chromium`, `@sparticuz/chromium-min`, `@types/bcryptjs`, `@types/node`, `@types/react`, `@types/react-dom`, `autoprefixer`, `bcryptjs`, `canvas-confetti`, `docx`, `eslint`, `eslint-config-next`, `formik`, `framer-motion`, `html2canvas`, `jspdf`, `lucide-react`, `pdf-lib`, `postcss`, `prisma`, `puppeteer-core`, `react-email`, `sonner`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cresume87-spec/cvresume.git
cd cvresume
git checkout a92a8597606e4459986119f922c0d5f8782f8f26
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
