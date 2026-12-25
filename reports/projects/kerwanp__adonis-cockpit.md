# kerwanp/adonis-cockpit

The scan reported no problems. 33 of the 121 checks stayed open.

| | |
|---|---|
| Project | [kerwanp/adonis-cockpit](https://github.com/kerwanp/adonis-cockpit) |
| Commit | [`0b6a21d`](https://github.com/kerwanp/adonis-cockpit/tree/0b6a21d7fa3065fef1b419734eff4885ba29537d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 227 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 121 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 76 | The code follows the rule |
| Open | 33 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 12 | The rule does not concern this place or the installed version |
| **Total** | **121** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [kerwanp__adonis-cockpit.csv](kerwanp__adonis-cockpit.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 26 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| **Total** | **33** | |

<details>
<summary>All 33 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [packages/react/src/components/fields/date.tsx:49](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/components/fields/date.tsx#L49) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [packages/react/src/components/ui/data-table-filter.tsx:1014](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/components/ui/data-table-filter.tsx#L1014) | A condition decides whether date-fns#format runs |
| 3 | `DATEFNS-008` | [packages/react/src/components/ui/data-table-filter.tsx:1014](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/components/ui/data-table-filter.tsx#L1014) | A condition decides whether date-fns#format runs |
| 4 | `DATEFNS-008` | [packages/react/src/components/ui/data-table-filter.tsx:1018](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/components/ui/data-table-filter.tsx#L1018) | A condition decides whether date-fns#format runs |
| 5 | `DATEFNS-008` | [packages/react/src/components/ui/data-table-filter.tsx:1018](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/components/ui/data-table-filter.tsx#L1018) | A condition decides whether date-fns#format runs |
| 6 | `DATEFNS-008` | [packages/react/src/components/ui/data-table-filter.tsx:1021](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/components/ui/data-table-filter.tsx#L1021) | Unresolved argument of date-fns#format |
| 7 | `DATEFNS-008` | [packages/react/src/components/ui/data-table-filter.tsx:1021](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/components/ui/data-table-filter.tsx#L1021) | Unresolved argument of date-fns#format |
| 8 | `DATEFNS-008` | [packages/react/src/components/ui/data-table-filter.tsx:1036](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/components/ui/data-table-filter.tsx#L1036) | A condition decides whether date-fns#format runs |
| 9 | `REACT-002` | [packages/react/src/components/ui/data-table-filter.tsx:995](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/components/ui/data-table-filter.tsx#L995) | A condition decides whether react#cloneElement runs |
| 10 | `TQ-FORM-006` | [packages/react/src/hooks/use\_resource\_form.ts:9](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/hooks/use_resource_form.ts#L9) | Cannot verify @tanstack/react-form#createFormHook fieldContext, formContext, fieldComponents, formComponents |
| 11 | `TQ-QUERY-001` | [packages/react/src/hooks/resources.ts:32](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/hooks/resources.ts#L32) | Unresolved argument of @tanstack/react-query#useQuery |
| 12 | `TQ-QUERY-001` | [packages/react/src/hooks/resources.ts:36](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/hooks/resources.ts#L36) | Unresolved argument of @tanstack/react-query#useQuery |
| 13 | `TQ-QUERY-006` | [packages/react/src/components/fields/belongs\_to/index.tsx:47](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/components/fields/belongs_to/index.tsx#L47) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 14 | `TQ-QUERY-006` | [packages/react/src/hooks/resources.ts:32](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/hooks/resources.ts#L32) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 15 | `TQ-QUERY-006` | [packages/react/src/hooks/resources.ts:36](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/hooks/resources.ts#L36) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 16 | `TQ-QUERY-012` | [packages/react/src/components/fields/belongs\_to/index.tsx:47](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/components/fields/belongs_to/index.tsx#L47) | Cannot verify @tanstack/react-query#useQuery enabled |
| 17 | `TQ-QUERY-012` | [packages/react/src/hooks/resources.ts:32](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/hooks/resources.ts#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 18 | `TQ-QUERY-012` | [packages/react/src/hooks/resources.ts:36](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/hooks/resources.ts#L36) | Cannot verify @tanstack/react-query#useQuery enabled |
| 19 | `TQ-QUERY-014` | [packages/react/src/components/fields/belongs\_to/index.tsx:47](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/components/fields/belongs_to/index.tsx#L47) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 20 | `TQ-QUERY-014` | [packages/react/src/hooks/resources.ts:32](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/hooks/resources.ts#L32) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 21 | `TQ-QUERY-014` | [packages/react/src/hooks/resources.ts:36](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/hooks/resources.ts#L36) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 22 | `TQ-QUERY-015` | [packages/react/src/components/fields/belongs\_to/index.tsx:47](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/components/fields/belongs_to/index.tsx#L47) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 23 | `TQ-QUERY-015` | [packages/react/src/hooks/resources.ts:32](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/hooks/resources.ts#L32) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 24 | `TQ-QUERY-015` | [packages/react/src/hooks/resources.ts:36](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/hooks/resources.ts#L36) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 25 | `TQ-QUERY-016` | [packages/react/src/components/fields/belongs\_to/index.tsx:47](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/components/fields/belongs_to/index.tsx#L47) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 26 | `TQ-QUERY-016` | [packages/react/src/hooks/resources.ts:32](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/hooks/resources.ts#L32) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 27 | `TQ-QUERY-016` | [packages/react/src/hooks/resources.ts:36](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/hooks/resources.ts#L36) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 28 | `TQ-QUERY-017` | [packages/react/src/components/fields/belongs\_to/index.tsx:47](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/components/fields/belongs_to/index.tsx#L47) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 29 | `TQ-QUERY-017` | [packages/react/src/hooks/resources.ts:32](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/hooks/resources.ts#L32) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 30 | `TQ-QUERY-017` | [packages/react/src/hooks/resources.ts:36](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/hooks/resources.ts#L36) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 31 | `TQ-QUERY-019` | [packages/react/src/components/fields/belongs\_to/index.tsx:47](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/components/fields/belongs_to/index.tsx#L47) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 32 | `TQ-QUERY-019` | [packages/react/src/hooks/resources.ts:32](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/hooks/resources.ts#L32) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 33 | `TQ-QUERY-019` | [packages/react/src/hooks/resources.ts:36](https://github.com/kerwanp/adonis-cockpit/blob/0b6a21d7fa3065fef1b419734eff4885ba29537d/packages/react/src/hooks/resources.ts#L36) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.1.0 | 0 | 46 | 1 | 0 |
| `@tanstack/react-query` | 5.70.0 | 0 | 22 | 23 | 0 |
| `date-fns` | 4.1.0 | 0 | 2 | 8 | 0 |
| `@tanstack/react-table` | 8.21.2 | 0 | 0 | 0 | 6 |
| `@vitejs/plugin-react` | 4.3.4 | 0 | 0 | 0 | 6 |
| `@tanstack/react-form` | 1.2.1 | 0 | 4 | 1 | 0 |
| `react-dom` | 19.1.0 | 0 | 2 | 0 | 0 |
| `tailwindcss` | 4.0.17 | 0 | 0 | 0 | 0 |
| `vite` | 5.4.17, 6.2.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **76** | **33** | **12** |

<details>
<summary>Results by rule (34 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 2 | 8 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 14 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 23 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-005`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-006`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L136-L144) | 0 | 0 | 1 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-013`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/createFormHook.tsx#L293-L301) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 4 | 2 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 2 | 3 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 3 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 3 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 3 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 3 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 3 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 2 | 3 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 2 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.2 (rules cover 9.x), `@vitejs/plugin-react` 4.3.4 (rules cover 6.x), `vite` 5.4.17, 6.2.3 (rules cover 8.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 110 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@adonisjs/assembler`, `@adonisjs/auth`, `@adonisjs/core`, `@adonisjs/cors`, `@adonisjs/eslint-config`, `@adonisjs/inertia`, `@adonisjs/lucid`, `@adonisjs/prettier-config`, `@adonisjs/session`, `@adonisjs/shield`, `@adonisjs/static`, `@adonisjs/tsconfig`, `@adonisjs/vite`, `@alpinejs/persist`, `@babel/types`, `@changesets/changelog-github`, `@changesets/cli`, `@clack/prompts`, `@dimerapp/content`, `@dimerapp/docs-theme`, `@dimerapp/edge`, `@docsearch/css`, `@docsearch/js`, `@eslint/js`, `@fortawesome/fontawesome-free`, `@inertiajs/react`, `@japa/assert`, `@japa/expect-type`, `@japa/file-system`, `@japa/plugin-adonisjs`, `@japa/runner`, `@manypkg/cli`, `@next/eslint-plugin-next`, `@poppinss/macroable`, `@radix-ui/colors`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@swc/core`, `@tailwindcss/vite`, `@tanstack/react-query-devtools`, `@types/copyfiles`, `@types/luxon`, `@types/node`, `@types/qs`, `@types/react`, `@types/react-copy-to-clipboard`, `@types/react-dom`, `@vinejs/vine`, `adonis-lucid-filter`, `alpinejs`, `automd`, `better-sqlite3`, `c8`, `class-variance-authority`, `clsx`, `cmdk`, `collect.js`, `concurrently`, `copyfiles`, `del-cli`, `edge-uikit`, `edge.js`, `eslint`, `eslint-config-prettier`, `eslint-plugin-only-warn`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-turbo`, `globals`, `globby`, `hot-hook`, `ky`, `lucide-react`, `luxon`, `magicast`, `medium-zoom`, `motion`, `pino-pretty`, `pkg-types`, `prettier`, `primeicons`, `qs`, `react-copy-to-clipboard`, `react-day-picker`, `react-error-boundary`, `reflect-metadata`, `sonner`, `tailwind-merge`, `ts-node`, `ts-node-maintained`, `turbo`, `tw-animate-css`, `type-fest`, `typescript`, `typescript-eslint`, `undici`, `unpoly`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/kerwanp/adonis-cockpit.git
cd adonis-cockpit
git checkout 0b6a21d7fa3065fef1b419734eff4885ba29537d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
