# bdougie/contributor.info

The scan reported no problems. 6 of the 77 checks stayed open.

| | |
|---|---|
| Project | [bdougie/contributor.info](https://github.com/bdougie/contributor.info) |
| Commit | [`3848095`](https://github.com/bdougie/contributor.info/tree/3848095f972b862e6d11a976e12c0291d23a2576) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,427 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 77 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 67 | The rule does not concern this place or the installed version |
| **Total** | **77** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bdougie__contributor.info.csv](bdougie__contributor.info.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SUPABASE-002` | [fly-social-cards/src/server.js:74](https://github.com/bdougie/contributor.info/blob/3848095f972b862e6d11a976e12c0291d23a2576/fly-social-cards/src/server.js#L74) | A condition decides whether @supabase/supabase-js#createClient runs |
| 2 | `SUPABASE-002` | [fly-social-cards/src/server.js:76](https://github.com/bdougie/contributor.info/blob/3848095f972b862e6d11a976e12c0291d23a2576/fly-social-cards/src/server.js#L76) | A condition decides whether @supabase/supabase-js#createClient runs |
| 3 | `SUPABASE-003` | [fly-social-cards/src/server.js:74](https://github.com/bdougie/contributor.info/blob/3848095f972b862e6d11a976e12c0291d23a2576/fly-social-cards/src/server.js#L74) | A condition decides whether @supabase/supabase-js#createClient runs |
| 4 | `SUPABASE-003` | [fly-social-cards/src/server.js:76](https://github.com/bdougie/contributor.info/blob/3848095f972b862e6d11a976e12c0291d23a2576/fly-social-cards/src/server.js#L76) | A condition decides whether @supabase/supabase-js#createClient runs |
| 5 | `SUPABASE-006` | [fly-social-cards/src/server.js:74](https://github.com/bdougie/contributor.info/blob/3848095f972b862e6d11a976e12c0291d23a2576/fly-social-cards/src/server.js#L74) | A condition decides whether @supabase/supabase-js#createClient runs |
| 6 | `SUPABASE-006` | [fly-social-cards/src/server.js:76](https://github.com/bdougie/contributor.info/blob/3848095f972b862e6d11a976e12c0291d23a2576/fly-social-cards/src/server.js#L76) | A condition decides whether @supabase/supabase-js#createClient runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 6.3.4 | 0 | 0 | 0 | 34 |
| `express` | 4.22.0 | 0 | 0 | 0 | 18 |
| `@supabase/supabase-js` | 2.90.1 | 0 | 1 | 6 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `vitest` | 1.6.1 | 0 | 0 | 0 | 6 |
| `playwright` | 1.57.0 | 0 | 3 | 0 | 0 |
| `react` | 18.3.1 | 0 | 0 | 0 | 2 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 1 |
| `vite` | 6.4.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **4** | **6** | **67** |

<details>
<summary>Results by rule (27 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 1 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 9 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 0 | 3 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 5 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 1 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 1 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 2 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 2 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 0 | 2 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 0 | 0 | 11 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 0 | 0 | 11 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 0 | 0 | 11 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 4 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `express` 4.22.0 (rules cover 5.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `supertest` 6.3.4 (rules cover 7.x), `vite` 6.4.3 (rules cover 8.x), `vitest` 1.6.1 (rules cover 5.x).
- **Version not found.** The lock file does not show a usable version of `@supabase/supabase-js`, `@tanstack/react-query`, `@tanstack/react-table`, `@testing-library/react`, `@testing-library/user-event`, `@vitejs/plugin-react`, `ai`, `date-fns`, `jsonwebtoken`, `openai`, `playwright`, `react`, `react-dom`, `react-hook-form`, `react-router`, `tailwindcss`, `vite`, `vitest`, `zod`, `zustand`, so their rules did not run.
- **No rule pack.** 126 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@actions/core`, `@actions/exec`, `@actions/github`, `@ai-sdk/openai`, `@ai-sdk/react`, `@continuedev/cli`, `@eslint/js`, `@hookform/resolvers`, `@huggingface/transformers`, `@iarna/toml`, `@iconify/json`, `@mdx-js/react`, `@netlify/functions`, `@octokit/app`, `@octokit/auth-app`, `@octokit/graphql`, `@octokit/plugin-throttling`, `@octokit/rest`, `@playwright/test`, `@polar-sh/sdk`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-tooltip`, `@react-spring/web`, `@resvg/resvg-js`, `@sentry/browser`, `@tailwindcss/typography`, `@tanstack/query-sync-storage-persister`, `@tanstack/react-query-persist-client`, `@tanstack/react-virtual`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-opener`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/dompurify`, `@types/glob`, `@types/js-yaml`, `@types/jsonwebtoken`, `@types/minimatch`, `@types/node`, `@types/papaparse`, `@types/react`, `@types/react-dom`, `@types/react-joyride`, `@unkey/api`, `@vitejs/plugin-react-swc`, `@vitest/coverage-v8`, `@vitest/ui`, `@zumer/snapdom`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `commander`, `concurrently`, `dompurify`, `dotenv`, `dub`, `embla-carousel-react`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `glob`, `globals`, `http-server`, `husky`, `inngest`, `input-otp`, `js-yaml`, `jsdom`, `lighthouse`, `lightningcss`, `lint-staged`, `lucide-react`, `marked`, `minimatch`, `msw`, `nock`, `papaparse`, `postcss`, `posthog-js`, `prettier`, `react-day-picker`, `react-helmet-async`, `react-joyride`, `react-markdown`, `react-resizable-panels`, `recharts`, `rolldown`, `rollup-plugin-visualizer`, `sharp`, `sonner`, `svg-sprite`, `svgo`, `tailwind-merge`, `tailwindcss-animate`, `tsx`, `typescript`, `typescript-eslint`, `unplugin-icons`, `uplot`, `vaul`, `vite-imagetools`, `wait-on`, `web-vitals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bdougie/contributor.info.git
cd contributor.info
git checkout 3848095f972b862e6d11a976e12c0291d23a2576
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
