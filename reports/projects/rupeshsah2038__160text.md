# rupeshsah2038/160text

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [rupeshsah2038/160text](https://github.com/rupeshsah2038/160text) |
| Commit | [`204eebc`](https://github.com/rupeshsah2038/160text/tree/204eebc85fc01d809da3d6011bfe1c73b58e4011) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 214 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@prisma/client`, `@testing-library/react`, `date-fns`, `ioredis`, `mysql2`, `next`, `next-auth`, `nodemailer`, `react`, `react-dom`, `react-hook-form`, `zod`, so their rules did not run.
- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@bull-board/api`, `@bull-board/ui`, `@emotion/react`, `@emotion/styled`, `@hookform/resolvers`, `@mui/icons-material`, `@mui/material`, `@prisma/driver-adapter-utils`, `@sentry/nextjs`, `@testing-library/jest-dom`, `@types/bcryptjs`, `@types/bull`, `@types/jest`, `@types/jspdf`, `@types/node`, `@types/nodemailer`, `@types/papaparse`, `@types/pdfkit`, `@types/react`, `@types/react-dom`, `@types/uuid`, `bcryptjs`, `bull`, `dotenv`, `eslint`, `eslint-config-next`, `jest`, `jest-environment-jsdom`, `jspdf`, `notistack`, `papaparse`, `pdfkit`, `prisma`, `recharts`, `sharp`, `smpp`, `ts-jest`, `tsx`, `typescript`, `uuid`, `xlsx`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/rupeshsah2038/160text.git
cd 160text
git checkout 204eebc85fc01d809da3d6011bfe1c73b58e4011
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
