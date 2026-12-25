# kobbikobb/visioanni

The scan reported no problems. 13 of the 67 checks stayed open.

| | |
|---|---|
| Project | [kobbikobb/visioanni](https://github.com/kobbikobb/visioanni) |
| Commit | [`75c9fcd`](https://github.com/kobbikobb/visioanni/tree/75c9fcd57637b7f2256499d505251748ea3ff928) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 84 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 67 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 47 | The code follows the rule |
| Open | 13 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **67** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [kobbikobb__visioanni.csv](kobbikobb__visioanni.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **13** | |

<details>
<summary>All 13 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [frontend/src/components/form/DatePicker.tsx:40](https://github.com/kobbikobb/visioanni/blob/75c9fcd57637b7f2256499d505251748ea3ff928/frontend/src/components/form/DatePicker.tsx#L40) | A condition decides whether date-fns#format runs |
| 2 | `REACT-007` | [frontend/src/routes/\_\_root.tsx:16](https://github.com/kobbikobb/visioanni/blob/75c9fcd57637b7f2256499d505251748ea3ff928/frontend/src/routes/__root.tsx#L16) | A condition decides whether react#default.lazy runs |
| 3 | `TQ-QUERY-001` | [frontend/src/hooks/useCurrentUser.ts:11](https://github.com/kobbikobb/visioanni/blob/75c9fcd57637b7f2256499d505251748ea3ff928/frontend/src/hooks/useCurrentUser.ts#L11) | Unresolved argument of @tanstack/react-query#useQuery |
| 4 | `TQ-QUERY-002` | [frontend/src/App.tsx:18](https://github.com/kobbikobb/visioanni/blob/75c9fcd57637b7f2256499d505251748ea3ff928/frontend/src/App.tsx#L18) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 5 | `TQ-QUERY-006` | [frontend/src/hooks/useCurrentUser.ts:11](https://github.com/kobbikobb/visioanni/blob/75c9fcd57637b7f2256499d505251748ea3ff928/frontend/src/hooks/useCurrentUser.ts#L11) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 6 | `TQ-QUERY-012` | [frontend/src/hooks/useCurrentUser.ts:11](https://github.com/kobbikobb/visioanni/blob/75c9fcd57637b7f2256499d505251748ea3ff928/frontend/src/hooks/useCurrentUser.ts#L11) | Cannot verify @tanstack/react-query#useQuery enabled |
| 7 | `TQ-QUERY-014` | [frontend/src/hooks/useCurrentUser.ts:11](https://github.com/kobbikobb/visioanni/blob/75c9fcd57637b7f2256499d505251748ea3ff928/frontend/src/hooks/useCurrentUser.ts#L11) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 8 | `TQ-QUERY-015` | [frontend/src/hooks/useCurrentUser.ts:11](https://github.com/kobbikobb/visioanni/blob/75c9fcd57637b7f2256499d505251748ea3ff928/frontend/src/hooks/useCurrentUser.ts#L11) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 9 | `TQ-QUERY-016` | [frontend/src/hooks/useCurrentUser.ts:11](https://github.com/kobbikobb/visioanni/blob/75c9fcd57637b7f2256499d505251748ea3ff928/frontend/src/hooks/useCurrentUser.ts#L11) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 10 | `TQ-QUERY-017` | [frontend/src/hooks/useCurrentUser.ts:11](https://github.com/kobbikobb/visioanni/blob/75c9fcd57637b7f2256499d505251748ea3ff928/frontend/src/hooks/useCurrentUser.ts#L11) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 11 | `TQ-QUERY-019` | [frontend/src/hooks/useCurrentUser.ts:11](https://github.com/kobbikobb/visioanni/blob/75c9fcd57637b7f2256499d505251748ea3ff928/frontend/src/hooks/useCurrentUser.ts#L11) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 12 | `TQ-ROUTER-004` | [frontend/src/App.tsx:8](https://github.com/kobbikobb/visioanni/blob/75c9fcd57637b7f2256499d505251748ea3ff928/frontend/src/App.tsx#L8) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 13 | `TQ-ROUTER-005` | [frontend/src/App.tsx:19](https://github.com/kobbikobb/visioanni/blob/75c9fcd57637b7f2256499d505251748ea3ff928/frontend/src/App.tsx#L19) | Cannot verify @tanstack/react-router#RouterProvider router |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.71.10 | 0 | 34 | 9 | 0 |
| `@tanstack/react-router` | 1.115.0 | 0 | 8 | 2 | 0 |
| `@vitejs/plugin-react` | 4.3.4 | 0 | 0 | 0 | 6 |
| `@testing-library/react` | 16.3.0 | 0 | 4 | 0 | 1 |
| `date-fns` | 4.1.0 | 0 | 0 | 1 | 0 |
| `react` | 19.1.0 | 0 | 0 | 1 | 0 |
| `react-dom` | 19.1.0 | 0 | 1 | 0 | 0 |
| `react-hook-form` | 7.55.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.3 | 0 | 0 | 0 | 0 |
| `vite` | 6.2.5 | 0 | 0 | 0 | 0 |
| `zod` | 3.24.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **47** | **13** | **7** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 1 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 1 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 7 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 3 | 1 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 2 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 7 | 1 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 1 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 5 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.3.4 (rules cover 6.x), `vite` 6.2.5 (rules cover 8.x), `zod` 3.24.2 (rules cover 4.x).
- **No matching code.** The rules for `react-hook-form`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@tanstack/react-form`, `drizzle-orm`, `hono`, `react`, `zod`, so their rules did not run.
- **No rule pack.** 76 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@electric-sql/pglite`, `@eslint/js`, `@flydotio/dockerfile`, `@happy-dom/global-registrator`, `@hono/zod-validator`, `@hookform/resolvers`, `@kinde-oss/kinde-typescript-sdk`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@tailwindcss/vite`, `@tanstack/react-router-devtools`, `@tanstack/router-devtools`, `@tanstack/router-plugin`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/bun`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `drizzle-kit`, `drizzle-zod`, `embla-carousel-react`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `input-otp`, `install`, `lucide-react`, `next-themes`, `pglite`, `postcss`, `postgres`, `prettier`, `react-day-picker`, `react-resizable-panels`, `recharts`, `sonner`, `tailwind`, `tailwind-merge`, `tailwindcss-animate`, `typescript`, `typescript-eslint`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/kobbikobb/visioanni.git
cd visioanni
git checkout 75c9fcd57637b7f2256499d505251748ea3ff928
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
