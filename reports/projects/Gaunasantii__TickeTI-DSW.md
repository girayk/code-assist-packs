# Gaunasantii/TickeTI-DSW

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Gaunasantii/TickeTI-DSW](https://github.com/Gaunasantii/TickeTI-DSW) |
| Commit | [`8c94de4`](https://github.com/Gaunasantii/TickeTI-DSW/tree/8c94de4ff5cdf0f345a63eae095c20668d0f53d5) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 310 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@mikro-orm/core`, `@testing-library/react`, `@testing-library/user-event`, `@vitejs/plugin-react`, `cookie-parser`, `cors`, `express`, `jsonwebtoken`, `mysql2`, `react`, `react-dom`, `react-router`, `sequelize`, `tailwindcss`, `vite`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 36 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@mikro-orm/cli`, `@mikro-orm/mysql`, `@mikro-orm/seeder`, `@playwright/test`, `@testing-library/jest-dom`, `@types/bcryptjs`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/jsonwebtoken`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/swagger-jsdoc`, `@types/swagger-ui-express`, `autoprefixer`, `bcryptjs`, `cross-env`, `dotenv`, `eslint`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `jsdom`, `lucide-react`, `msw`, `node-cron`, `nodemon`, `postcss`, `sonner`, `swagger-jsdoc`, `swagger-ui-express`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Gaunasantii/TickeTI-DSW.git
cd TickeTI-DSW
git checkout 8c94de4ff5cdf0f345a63eae095c20668d0f53d5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
