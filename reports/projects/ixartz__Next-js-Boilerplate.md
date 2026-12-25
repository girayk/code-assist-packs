# ixartz/Next-js-Boilerplate

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [ixartz/Next-js-Boilerplate](https://github.com/ixartz/Next-js-Boilerplate) |
| Commit | [`bdb82ed`](https://github.com/ixartz/Next-js-Boilerplate/tree/bdb82ed7a8527830f67c11cd9964d57386f30d97) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 63 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@clerk/nextjs`, `@vitejs/plugin-react`, `drizzle-orm`, `next`, `pg`, `react`, `react-dom`, `react-hook-form`, `tailwindcss`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 43 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arcjet/next`, `@chromatic-com/playwright`, `@clerk/localizations`, `@commitlint/cli`, `@commitlint/config-conventional`, `@commitlint/prompt-cli`, `@commitlint/types`, `@electric-sql/pglite-socket`, `@faker-js/faker`, `@hookform/resolvers`, `@lingual/i18n-check`, `@logtape/logtape`, `@playwright/test`, `@sentry/nextjs`, `@spotlightjs/spotlight`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/addon-vitest`, `@storybook/nextjs-vite`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@types/node`, `@types/pg`, `@types/react`, `@vitest/browser`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `dotenv-cli`, `drizzle-kit`, `knip`, `lefthook`, `next-intl`, `npm-run-all`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `rimraf`, `semantic-release`, `storybook`, `translation-resilience`, `typescript`, `ultracite`, `vitest-browser-react`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ixartz/Next-js-Boilerplate.git
cd Next-js-Boilerplate
git checkout bdb82ed7a8527830f67c11cd9964d57386f30d97
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
