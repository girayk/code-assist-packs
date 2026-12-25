# Pbarnett/github-link-up-buddy

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Pbarnett/github-link-up-buddy](https://github.com/Pbarnett/github-link-up-buddy) |
| Commit | [`8bd0ce1`](https://github.com/Pbarnett/github-link-up-buddy/tree/8bd0ce115f783667434b6153da90c7e63af1f9ea) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 679 JavaScript and TypeScript files, not counting type declarations |

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `stripe` | 18.4.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **0** |

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `stripe` 18.4.0 (rules cover 23.x).
- **Version not found.** The lock file does not show a usable version of `@aws-sdk/client-s3`, `@supabase/supabase-js`, `@tanstack/react-query`, `@testing-library/react`, `@testing-library/user-event`, `cors`, `date-fns`, `express`, `openai`, `pg`, `playwright`, `react`, `react-dom`, `react-hook-form`, `resend`, `stripe`, `tailwindcss`, `vite`, `vitest`, `zod`, `zustand`, so their rules did not run.
- **Compiled files.** 6 bundled or binary files were left out.
- **No rule pack.** 135 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-cloudformation`, `@aws-sdk/client-cloudwatch`, `@aws-sdk/client-dynamodb`, `@aws-sdk/client-iam`, `@aws-sdk/client-kms`, `@aws-sdk/client-secrets-manager`, `@aws-sdk/client-sfn`, `@aws-sdk/client-sns`, `@aws-sdk/client-ssm`, `@aws-sdk/client-sts`, `@axe-core/playwright`, `@deno/vite-plugin`, `@duffel/api`, `@eslint/js`, `@faker-js/faker`, `@hookform/resolvers`, `@launchdarkly/node-server-sdk`, `@lhci/cli`, `@pact-foundation/pact`, `@playwright/test`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-icons`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@radix-ui/themes`, `@sentry/react`, `@storybook/react`, `@stripe/react-stripe-js`, `@stripe/stripe-js`, `@supabase/auth-helpers-react`, `@supabase/ssr`, `@tailwindcss/typography`, `@testcontainers/postgresql`, `@testing-library/jest-dom`, `@types/dompurify`, `@types/express`, `@types/k6`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/ua-parser-js`, `@types/uuid`, `@vitejs/plugin-react-swc`, `@vitest/coverage-v8`, `@vitest/ui`, `artillery`, `autoprefixer`, `aws-cdk`, `aws-cdk-lib`, `aws-sdk`, `axe-playwright`, `bootstrap`, `class-variance-authority`, `clsx`, `cmdk`, `concurrently`, `constructs`, `dompurify`, `dotenv`, `embla-carousel-react`, `esbuild`, `eslint`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint-plugin-security`, `express-prom-bundle`, `glob`, `globals`, `immer`, `input-otp`, `jsdom`, `k6`, `launchdarkly-js-client-sdk`, `launchdarkly-react-client-sdk`, `lighthouse`, `localforage`, `lodash-es`, `lovable-tagger`, `lucide-react`, `msw`, `murmurhash-js`, `next-themes`, `postcss`, `prom-client`, `react-bootstrap`, `react-day-picker`, `react-resizable-panels`, `react-router-dom`, `recharts`, `sonner`, `source-map-support`, `tailwind-merge`, `tailwindcss-animate`, `terser`, `testcontainers`, `ts-node`, `tsconfig-paths`, `tsx`, `typescript`, `typescript-eslint`, `ua-parser-js`, `uuid`, `vaul`, `vite-tsconfig-paths`, `web-vitals`, `webgl-utils`, `whatwg-fetch`, `workbox-webpack-plugin`, `zx`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Pbarnett/github-link-up-buddy.git
cd github-link-up-buddy
git checkout 8bd0ce115f783667434b6153da90c7e63af1f9ea
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
