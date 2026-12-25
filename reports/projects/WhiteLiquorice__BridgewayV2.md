# WhiteLiquorice/BridgewayV2

The scan reported no problems. 14 of the 582 checks stayed open.

| | |
|---|---|
| Project | [WhiteLiquorice/BridgewayV2](https://github.com/WhiteLiquorice/BridgewayV2) |
| Commit | [`1b9b280`](https://github.com/WhiteLiquorice/BridgewayV2/tree/1b9b280621ed24352ff39dcad8dfa9d13316a079) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 347 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 582 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 80 | The code follows the rule |
| Open | 14 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 488 | The rule does not concern this place or the installed version |
| **Total** | **582** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [WhiteLiquorice__BridgewayV2.csv](WhiteLiquorice__BridgewayV2.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **14** | |

<details>
<summary>All 14 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SUPABASE-002` | [apps/Admin/src/lib/supabase.ts:4](https://github.com/WhiteLiquorice/BridgewayV2/blob/1b9b280621ed24352ff39dcad8dfa9d13316a079/apps/Admin/src/lib/supabase.ts#L4) | Unresolved argument of @supabase/supabase-js#createClient |
| 2 | `SUPABASE-002` | [apps/Booking/src/lib/supabase.ts:93](https://github.com/WhiteLiquorice/BridgewayV2/blob/1b9b280621ed24352ff39dcad8dfa9d13316a079/apps/Booking/src/lib/supabase.ts#L93) | Unresolved argument of @supabase/supabase-js#createClient |
| 3 | `SUPABASE-002` | [apps/Dashboard/scripts/onboard-client.ts:20](https://github.com/WhiteLiquorice/BridgewayV2/blob/1b9b280621ed24352ff39dcad8dfa9d13316a079/apps/Dashboard/scripts/onboard-client.ts#L20) | Unresolved argument of @supabase/supabase-js#createClient |
| 4 | `SUPABASE-002` | [apps/Dashboard/src/lib/supabase.ts:6](https://github.com/WhiteLiquorice/BridgewayV2/blob/1b9b280621ed24352ff39dcad8dfa9d13316a079/apps/Dashboard/src/lib/supabase.ts#L6) | Unresolved argument of @supabase/supabase-js#createClient |
| 5 | `SUPABASE-002` | [apps/Portal/src/lib/supabase.ts:135](https://github.com/WhiteLiquorice/BridgewayV2/blob/1b9b280621ed24352ff39dcad8dfa9d13316a079/apps/Portal/src/lib/supabase.ts#L135) | Unresolved argument of @supabase/supabase-js#createClient |
| 6 | `SUPABASE-003` | [apps/Admin/src/lib/supabase.ts:4](https://github.com/WhiteLiquorice/BridgewayV2/blob/1b9b280621ed24352ff39dcad8dfa9d13316a079/apps/Admin/src/lib/supabase.ts#L4) | Unresolved argument of @supabase/supabase-js#createClient |
| 7 | `SUPABASE-003` | [apps/Booking/src/lib/supabase.ts:93](https://github.com/WhiteLiquorice/BridgewayV2/blob/1b9b280621ed24352ff39dcad8dfa9d13316a079/apps/Booking/src/lib/supabase.ts#L93) | Unresolved argument of @supabase/supabase-js#createClient |
| 8 | `SUPABASE-003` | [apps/Dashboard/scripts/onboard-client.ts:20](https://github.com/WhiteLiquorice/BridgewayV2/blob/1b9b280621ed24352ff39dcad8dfa9d13316a079/apps/Dashboard/scripts/onboard-client.ts#L20) | Unresolved argument of @supabase/supabase-js#createClient |
| 9 | `SUPABASE-003` | [apps/Dashboard/src/lib/supabase.ts:6](https://github.com/WhiteLiquorice/BridgewayV2/blob/1b9b280621ed24352ff39dcad8dfa9d13316a079/apps/Dashboard/src/lib/supabase.ts#L6) | Unresolved argument of @supabase/supabase-js#createClient |
| 10 | `SUPABASE-003` | [apps/Portal/src/lib/supabase.ts:135](https://github.com/WhiteLiquorice/BridgewayV2/blob/1b9b280621ed24352ff39dcad8dfa9d13316a079/apps/Portal/src/lib/supabase.ts#L135) | Unresolved argument of @supabase/supabase-js#createClient |
| 11 | `TQ-QUERY-012` | [apps/Dashboard/src/pages/Appointments.tsx:34](https://github.com/WhiteLiquorice/BridgewayV2/blob/1b9b280621ed24352ff39dcad8dfa9d13316a079/apps/Dashboard/src/pages/Appointments.tsx#L34) | Cannot verify @tanstack/react-query#useQuery enabled |
| 12 | `TQ-QUERY-012` | [apps/Dashboard/src/pages/ClientDetail.tsx:35](https://github.com/WhiteLiquorice/BridgewayV2/blob/1b9b280621ed24352ff39dcad8dfa9d13316a079/apps/Dashboard/src/pages/ClientDetail.tsx#L35) | Cannot verify @tanstack/react-query#useQuery enabled |
| 13 | `TQ-QUERY-012` | [apps/Dashboard/src/pages/Clients.tsx:19](https://github.com/WhiteLiquorice/BridgewayV2/blob/1b9b280621ed24352ff39dcad8dfa9d13316a079/apps/Dashboard/src/pages/Clients.tsx#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 14 | `TQ-QUERY-012` | [apps/Dashboard/src/pages/Inventory.tsx:46](https://github.com/WhiteLiquorice/BridgewayV2/blob/1b9b280621ed24352ff39dcad8dfa9d13316a079/apps/Dashboard/src/pages/Inventory.tsx#L46) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 18.3.1, 19.2.7 | 0 | 8 | 0 | 398 |
| `@vitejs/plugin-react` | 4.7.0, 6.0.2 | 0 | 8 | 0 | 34 |
| `@tanstack/react-query` | 5.99.2 | 0 | 33 | 4 | 0 |
| `express` | 4.22.2 | 0 | 0 | 0 | 26 |
| `playwright` | 1.59.1, 1.61.0 | 0 | 24 | 0 | 0 |
| `stripe` | 12.18.0 | 0 | 0 | 0 | 16 |
| `@supabase/supabase-js` | 2.99.0, 2.99.1, 2.99.2 | 0 | 5 | 10 | 0 |
| `react-dom` | 18.3.1, 19.2.7 | 0 | 2 | 0 | 11 |
| `cors` | 2.8.6 | 0 | 0 | 0 | 2 |
| `astro` | 4.16.19 | 0 | 0 | 0 | 1 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `vite` | 5.4.21, 8.0.16 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **80** | **14** | **488** |

<details>
<summary>Results by rule (43 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 0 | 0 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 2 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 16 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 7 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 4 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 7 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 7 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 6 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 21 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 148 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 24 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4 | 0 | 205 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 6 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 0 | 5 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 0 | 0 | 1 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 0 | 1 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 0 | 1 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 0 | 1 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 9 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 3 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 5 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 5 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 4 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 5 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 5 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 5 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 7 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 5 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 7 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `astro` 4.16.19 (rules cover 7.x), `express` 4.22.2 (rules cover 5.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `stripe` 12.18.0 (rules cover 23.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 5.4.21 (rules cover 8.x).
- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `playwright`, so their rules did not run.
- **Compiled files.** 6 bundled or binary files were left out.
- **No rule pack.** 38 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/react`, `@astrojs/sitemap`, `@astrojs/tailwind`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@eslint/js`, `@google/generative-ai`, `@playwright/test`, `@sendgrid/mail`, `@slack/bolt`, `@stripe/react-stripe-js`, `@stripe/stripe-js`, `@types/cors`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `@xstate/react`, `autoprefixer`, `dotenv`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `firebase`, `firebase-admin`, `firebase-functions`, `firebase-functions-test`, `globals`, `googleapis`, `nodemon`, `postcss`, `react-router-dom`, `recharts`, `twilio`, `typescript`, `typescript-eslint`, `xstate`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/WhiteLiquorice/BridgewayV2.git
cd BridgewayV2
git checkout 1b9b280621ed24352ff39dcad8dfa9d13316a079
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
