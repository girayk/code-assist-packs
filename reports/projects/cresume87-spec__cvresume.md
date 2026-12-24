# cresume87-spec/cvresume

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [cresume87-spec/cvresume](https://github.com/cresume87-spec/cvresume) |
| Commit | [`a92a859`](https://github.com/cresume87-spec/cvresume/tree/a92a8597606e4459986119f922c0d5f8782f8f26) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 160 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@prisma/client`, `next`, `next-auth`, `nodemailer`, `openai`, `react`, `react-dom`, `react-hook-form`, `resend`, `tailwindcss`, `yup`, `zod`, so their rules did not run.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@next-auth/prisma-adapter`, `@react-email/components`, `@sparticuz/chromium`, `@sparticuz/chromium-min`, `@types/bcryptjs`, `@types/node`, `@types/react`, `@types/react-dom`, `autoprefixer`, `bcryptjs`, `canvas-confetti`, `docx`, `eslint`, `eslint-config-next`, `formik`, `framer-motion`, `html2canvas`, `jspdf`, `lucide-react`, `pdf-lib`, `postcss`, `prisma`, `puppeteer-core`, `react-email`, `sonner`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cresume87-spec/cvresume.git
cd cvresume
git checkout a92a8597606e4459986119f922c0d5f8782f8f26
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
