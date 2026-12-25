# Advanced-Computer-Lab-2025/Multaqa

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Advanced-Computer-Lab-2025/Multaqa](https://github.com/Advanced-Computer-Lab-2025/Multaqa) |
| Commit | [`b6f9811`](https://github.com/Advanced-Computer-Lab-2025/Multaqa/tree/b6f9811f20bea467fe9e9fd16195af5cb687159e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,494 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@reduxjs/toolkit`, `axios`, `cookie-parser`, `cors`, `date-fns`, `express`, `jsonwebtoken`, `mongoose`, `multer`, `next`, `playwright`, `react`, `react-dom`, `redis`, `socket.io`, `stripe`, `supertest`, `tailwindcss`, `vitest`, `yup`, so their rules did not run.
- **No rule pack.** 84 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@chromatic-com/storybook`, `@cyntler/react-doc-viewer`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@emotion/react`, `@emotion/styled`, `@eslint/eslintrc`, `@google/generative-ai`, `@huggingface/inference`, `@microsoft/microsoft-graph-client`, `@mui/icons-material`, `@mui/material`, `@mui/x-date-pickers`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/addon-vitest`, `@storybook/nextjs-vite`, `@types/bcrypt`, `@types/cookie-parser`, `@types/cors`, `@types/dotenv`, `@types/express`, `@types/http-errors`, `@types/jest`, `@types/jsonwebtoken`, `@types/mongoose`, `@types/morgan`, `@types/multer`, `@types/node`, `@types/node-cron`, `@types/pdfkit`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@types/react-world-flags`, `@types/redis`, `@types/supertest`, `@vitest/browser`, `@vitest/coverage-v8`, `autoprefixer`, `bcrypt`, `cloudinary`, `dayjs`, `dotenv`, `eslint`, `eslint-config-next`, `eslint-plugin-storybook`, `exceljs`, `formik`, `framer-motion`, `googleapis`, `html2pdf.js`, `isomorphic-fetch`, `jest`, `joi`, `jspdf`, `lottie-react`, `lucide-react`, `moment`, `mongodb`, `morgan`, `multer-storage-cloudinary`, `next-intl`, `node-cron`, `node-http-exceptions`, `nodemon`, `pdfkit`, `postcss`, `qrcode`, `react-day-picker`, `react-hot-toast`, `react-icons`, `react-phone-number-input`, `react-pro-sidebar`, `react-redux`, `react-toastify`, `react-world-flags`, `recharts`, `socket.io-client`, `storybook`, `ts-jest`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Advanced-Computer-Lab-2025/Multaqa.git
cd Multaqa
git checkout b6f9811f20bea467fe9e9fd16195af5cb687159e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
