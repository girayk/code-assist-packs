# cheriot/electron-tanstack-demo

The scan reported 5 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [cheriot/electron-tanstack-demo](https://github.com/cheriot/electron-tanstack-demo) |
| Commit | [`1925b43`](https://github.com/cheriot/electron-tanstack-demo/tree/1925b43a23bdabcec5814c9494b12c4b393c272c) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 128 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 213 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 5 | Code Assist found that the code breaks the rule |
| Passed | 177 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 19 | The rule does not concern this place or the installed version |
| **Total** | **213** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cheriot__electron-tanstack-demo.csv](cheriot__electron-tanstack-demo.csv).

## Findings

### 1. Warning: `TQ-FORM-014`, 5 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.27.7 |
| Review | Not reviewed |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>All 5 places</summary>

- [web-ui/src/components/demo.FormComponents.tsx:53](https://github.com/cheriot/electron-tanstack-demo/blob/1925b43a23bdabcec5814c9494b12c4b393c272c/web-ui/src/components/demo.FormComponents.tsx#L53)
- [web-ui/src/components/demo.FormComponents.tsx:79](https://github.com/cheriot/electron-tanstack-demo/blob/1925b43a23bdabcec5814c9494b12c4b393c272c/web-ui/src/components/demo.FormComponents.tsx#L79)
- [web-ui/src/components/demo.FormComponents.tsx:108](https://github.com/cheriot/electron-tanstack-demo/blob/1925b43a23bdabcec5814c9494b12c4b393c272c/web-ui/src/components/demo.FormComponents.tsx#L108)
- [web-ui/src/components/demo.FormComponents.tsx:138](https://github.com/cheriot/electron-tanstack-demo/blob/1925b43a23bdabcec5814c9494b12c4b393c272c/web-ui/src/components/demo.FormComponents.tsx#L138)
- [web-ui/src/components/demo.FormComponents.tsx:158](https://github.com/cheriot/electron-tanstack-demo/blob/1925b43a23bdabcec5814c9494b12c4b393c272c/web-ui/src/components/demo.FormComponents.tsx#L158)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-011` | [web-ui/src/routes/demo/table.tsx:69](https://github.com/cheriot/electron-tanstack-demo/blob/1925b43a23bdabcec5814c9494b12c4b393c272c/web-ui/src/routes/demo/table.tsx#L69) | Unresolved argument of react#default.useReducer |
| 2 | `TQ-FORM-006` | [web-ui/src/hooks/demo.form.ts:11](https://github.com/cheriot/electron-tanstack-demo/blob/1925b43a23bdabcec5814c9494b12c4b393c272c/web-ui/src/hooks/demo.form.ts#L11) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 3 | `TQ-QUERY-001` | [web-ui/src/routes/demo/orpc-todo.tsx:19](https://github.com/cheriot/electron-tanstack-demo/blob/1925b43a23bdabcec5814c9494b12c4b393c272c/web-ui/src/routes/demo/orpc-todo.tsx#L19) | Unresolved argument of @tanstack/react-query#useQuery |
| 4 | `TQ-QUERY-002` | [web-ui/src/integrations/tanstack-query/root-provider.tsx:18](https://github.com/cheriot/electron-tanstack-demo/blob/1925b43a23bdabcec5814c9494b12c4b393c272c/web-ui/src/integrations/tanstack-query/root-provider.tsx#L18) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 5 | `TQ-QUERY-006` | [web-ui/src/routes/demo/orpc-todo.tsx:19](https://github.com/cheriot/electron-tanstack-demo/blob/1925b43a23bdabcec5814c9494b12c4b393c272c/web-ui/src/routes/demo/orpc-todo.tsx#L19) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 6 | `TQ-QUERY-012` | [web-ui/src/routes/demo/orpc-todo.tsx:19](https://github.com/cheriot/electron-tanstack-demo/blob/1925b43a23bdabcec5814c9494b12c4b393c272c/web-ui/src/routes/demo/orpc-todo.tsx#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 7 | `TQ-QUERY-014` | [web-ui/src/routes/demo/orpc-todo.tsx:19](https://github.com/cheriot/electron-tanstack-demo/blob/1925b43a23bdabcec5814c9494b12c4b393c272c/web-ui/src/routes/demo/orpc-todo.tsx#L19) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 8 | `TQ-QUERY-015` | [web-ui/src/routes/demo/orpc-todo.tsx:19](https://github.com/cheriot/electron-tanstack-demo/blob/1925b43a23bdabcec5814c9494b12c4b393c272c/web-ui/src/routes/demo/orpc-todo.tsx#L19) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 9 | `TQ-QUERY-016` | [web-ui/src/routes/demo/orpc-todo.tsx:19](https://github.com/cheriot/electron-tanstack-demo/blob/1925b43a23bdabcec5814c9494b12c4b393c272c/web-ui/src/routes/demo/orpc-todo.tsx#L19) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 10 | `TQ-QUERY-017` | [web-ui/src/routes/demo/orpc-todo.tsx:19](https://github.com/cheriot/electron-tanstack-demo/blob/1925b43a23bdabcec5814c9494b12c4b393c272c/web-ui/src/routes/demo/orpc-todo.tsx#L19) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 11 | `TQ-QUERY-019` | [web-ui/src/routes/demo/orpc-todo.tsx:19](https://github.com/cheriot/electron-tanstack-demo/blob/1925b43a23bdabcec5814c9494b12c4b393c272c/web-ui/src/routes/demo/orpc-todo.tsx#L19) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 12 | `TQ-ROUTER-004` | [web-ui/src/router.tsx:26](https://github.com/cheriot/electron-tanstack-demo/blob/1925b43a23bdabcec5814c9494b12c4b393c272c/web-ui/src/router.tsx#L26) | Cannot verify @tanstack/react-router#createRouter routeTree |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.3 | 0 | 104 | 1 | 0 |
| `@tanstack/react-query` | 5.90.16 | 0 | 22 | 9 | 0 |
| `@tanstack/react-router` | 1.147.3 | 0 | 23 | 1 | 0 |
| `zod` | 4.3.4 | 0 | 20 | 0 | 0 |
| `@tanstack/react-form` | 1.27.7 | 5 | 2 | 1 | 0 |
| `@vitejs/plugin-react` | 5.1.2 | 0 | 0 | 0 | 6 |
| `ai` | 6.0.27 | 0 | 0 | 0 | 6 |
| `drizzle-orm` | 0.45.1 | 0 | 6 | 0 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 5 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 2 |
| `@testing-library/react` | 16.3.1 | 0 | 0 | 0 | 0 |
| `playwright` | 1.57.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **5** | **177** | **12** | **19** |

<details>
<summary>Results by rule (46 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 2 |
| [`AI-SDK-007`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/agent/agent.ts#L206-L218) | 0 | 0 | 0 | 2 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 0 | 0 | 2 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 12 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 16 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 20 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 49 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 5 | 0 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 4 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 2 | 1 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 2 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 4 | 1 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 1 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 19 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 2 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 9 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 10 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `@vitejs/plugin-react` 5.1.2 (rules cover 6.x), `ai` 6.0.27 (rules cover 7.x), `vite` 7.3.0 (rules cover 8.x), `vitest` 3.2.4 (rules cover 5.x).
- **No matching code.** The rules for `@testing-library/react`, `playwright`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 100 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/react`, `@electron-forge/cli`, `@electron-forge/maker-deb`, `@electron-forge/maker-rpm`, `@electron-forge/maker-squirrel`, `@electron-forge/maker-zip`, `@electron-forge/plugin-auto-unpack-natives`, `@electron-forge/plugin-fuses`, `@electron-forge/plugin-vite`, `@electron-forge/shared-types`, `@electron/fuses`, `@electron/rebuild`, `@eslint/compat`, `@eslint/eslintrc`, `@eslint/js`, `@faker-js/faker`, `@headlessui/react`, `@orpc/client`, `@orpc/json-schema`, `@orpc/openapi`, `@orpc/server`, `@orpc/tanstack-query`, `@orpc/zod`, `@playwright/test`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-progress`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tooltip`, `@radix-ui/react-use-controllable-state`, `@tailwindcss/vite`, `@tanstack/devtools-event-client`, `@tanstack/devtools-vite`, `@tanstack/eslint-config`, `@tanstack/eslint-plugin-query`, `@tanstack/match-sorter-utils`, `@tanstack/react-devtools`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/react-router-ssr-query`, `@tanstack/react-start`, `@tanstack/react-store`, `@tanstack/router-plugin`, `@tanstack/start-storage-context`, `@tanstack/store`, `@testing-library/dom`, `@types/better-sqlite3`, `@types/electron-squirrel-startup`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@xyflow/react`, `better-sqlite3`, `class-variance-authority`, `clsx`, `cmdk`, `concurrently`, `dotenv`, `drizzle-kit`, `electron`, `electron-log`, `electron-playwright-helpers`, `electron-squirrel-startup`, `embla-carousel-react`, `eslint`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-security`, `get-port`, `globals`, `jsdom`, `lucide-react`, `motion`, `nanoid`, `nitro`, `prettier`, `shiki`, `streamdown`, `tailwind-merge`, `tokenlens`, `tsx`, `tw-animate-css`, `typescript`, `typescript-eslint`, `use-stick-to-bottom`, `vite-plugin-inspect`, `vite-tsconfig-paths`, `web-vitals`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cheriot/electron-tanstack-demo.git
cd electron-tanstack-demo
git checkout 1925b43a23bdabcec5814c9494b12c4b393c272c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
