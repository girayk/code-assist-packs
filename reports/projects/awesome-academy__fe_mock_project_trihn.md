# awesome-academy/fe_mock_project_trihn

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [awesome-academy/fe_mock_project_trihn](https://github.com/awesome-academy/fe_mock_project_trihn) |
| Commit | [`a78fad0`](https://github.com/awesome-academy/fe_mock_project_trihn/tree/a78fad0c7de1f8a4a9a31f931ebc70449e408a8b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 115 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@reduxjs/toolkit`, `axios`, `date-fns`, `i18next`, `next`, `react`, `react-dom`, `react-hook-form`, `react-i18next`, `tailwindcss`, `zod`, so their rules did not run.
- **No rule pack.** 46 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@strapi/plugin-cloud`, `@strapi/plugin-users-permissions`, `@strapi/provider-email-nodemailer`, `@strapi/strapi`, `@types/lodash`, `@types/node`, `@types/qs`, `@types/react`, `@types/react-dom`, `@types/react-redux`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `accept-language`, `autoprefixer`, `better-sqlite3`, `classnames`, `cookies-next`, `daisyui`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-prettier`, `eslint-plugin-unused-imports`, `husky`, `i18next-resources-to-backend`, `jwt-decode`, `lint-staged`, `lodash`, `lucide-react`, `postcss`, `prettier`, `qs`, `react-cookie`, `react-datepicker`, `react-redux`, `react-router-dom`, `react-toastify`, `redux`, `redux-persist`, `redux-saga`, `sass`, `styled-components`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/awesome-academy/fe_mock_project_trihn.git
cd fe_mock_project_trihn
git checkout a78fad0c7de1f8a4a9a31f931ebc70449e408a8b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
