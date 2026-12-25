# Ross-Lyndon-Naidoo/Izaflow

The scan reported no problems. 9 of the 330 checks stayed open.

| | |
|---|---|
| Project | [Ross-Lyndon-Naidoo/Izaflow](https://github.com/Ross-Lyndon-Naidoo/Izaflow) |
| Commit | [`a0c5523`](https://github.com/Ross-Lyndon-Naidoo/Izaflow/tree/a0c5523d2174a9558c3c54fc2bb459d149ab4389) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 351 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 330 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 308 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 13 | The rule does not concern this place or the installed version |
| **Total** | **330** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Ross-Lyndon-Naidoo__Izaflow.csv](Ross-Lyndon-Naidoo__Izaflow.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-DOM-003` | [app/src/components/reui/data-grid/data-grid-table-dnd-rows.tsx:679](https://github.com/Ross-Lyndon-Naidoo/Izaflow/blob/a0c5523d2174a9558c3c54fc2bb459d149ab4389/app/src/components/reui/data-grid/data-grid-table-dnd-rows.tsx#L679) | A condition decides whether react-dom#createPortal runs |
| 2 | `SUPABASE-002` | [app/src/utils/supabase.ts:3](https://github.com/Ross-Lyndon-Naidoo/Izaflow/blob/a0c5523d2174a9558c3c54fc2bb459d149ab4389/app/src/utils/supabase.ts#L3) | Unresolved argument of @supabase/supabase-js#createClient |
| 3 | `SUPABASE-003` | [app/src/utils/supabase.ts:3](https://github.com/Ross-Lyndon-Naidoo/Izaflow/blob/a0c5523d2174a9558c3c54fc2bb459d149ab4389/app/src/utils/supabase.ts#L3) | Unresolved argument of @supabase/supabase-js#createClient |
| 4 | `TQ-ROUTER-004` | [app/src/contexts/router-context.tsx:7](https://github.com/Ross-Lyndon-Naidoo/Izaflow/blob/a0c5523d2174a9558c3c54fc2bb459d149ab4389/app/src/contexts/router-context.tsx#L7) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 5 | `TQ-ROUTER-004` | [app/src/router.tsx:16](https://github.com/Ross-Lyndon-Naidoo/Izaflow/blob/a0c5523d2174a9558c3c54fc2bb459d149ab4389/app/src/router.tsx#L16) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 6 | `TQ-ROUTER-005` | [app/src/contexts/router-context.tsx:26](https://github.com/Ross-Lyndon-Naidoo/Izaflow/blob/a0c5523d2174a9558c3c54fc2bb459d149ab4389/app/src/contexts/router-context.tsx#L26) | Cannot verify @tanstack/react-router#RouterProvider router |
| 7 | `TQ-TABLE-002` | [app/src/components/DataTable/DataTable.tsx:58](https://github.com/Ross-Lyndon-Naidoo/Izaflow/blob/a0c5523d2174a9558c3c54fc2bb459d149ab4389/app/src/components/DataTable/DataTable.tsx#L58) | Cannot verify @tanstack/react-table#useTable features |
| 8 | `TQ-TABLE-002` | [app/src/components/data-table.tsx:375](https://github.com/Ross-Lyndon-Naidoo/Izaflow/blob/a0c5523d2174a9558c3c54fc2bb459d149ab4389/app/src/components/data-table.tsx#L375) | Cannot verify @tanstack/react-table#useTable features |
| 9 | `TQ-TABLE-002` | [app/src/components/examples/c-data-grid-23.tsx:523](https://github.com/Ross-Lyndon-Naidoo/Izaflow/blob/a0c5523d2174a9558c3c54fc2bb459d149ab4389/app/src/components/examples/c-data-grid-23.tsx#L523) | Cannot verify @tanstack/react-table#useTable features |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.8 | 0 | 180 | 0 | 0 |
| `zod` | 4.4.3 | 0 | 86 | 0 | 0 |
| `@tanstack/react-table` | 9.2.4 | 0 | 17 | 3 | 0 |
| `@tanstack/react-router` | 1.170.32 | 0 | 16 | 3 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 12 |
| `@tanstack/react-query` | 5.102.8 | 0 | 4 | 0 | 0 |
| `@supabase/supabase-js` | 2.112.4 | 0 | 1 | 2 | 0 |
| `axios` | 1.19.0 | 0 | 2 | 0 | 1 |
| `zustand` | 5.0.15 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 1 | 0 |
| `@prisma/client` | 7.10.0 | 0 | 0 | 0 | 0 |
| `@tanstack/react-form` | 1.33.5 | 0 | 0 | 0 | 0 |
| `playwright` | 1.62.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.6 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **308** | **9** | **13** |

<details>
<summary>Results by rule (40 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 20 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 25 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 30 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 99 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-005`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 8 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 2 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 2 | 0 | 0 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 3 | 0 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 3 | 0 |
| [`TQ-TABLE-004`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/createTableHook.tsx#L704-L723) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 4 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 3 | 0 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 3 | 0 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 2 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 5 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 80 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `vite` 7.3.6 (rules cover 8.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `@prisma/client`, `@tanstack/react-form`, `playwright`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 72 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@chromatic-com/storybook`, `@dnd-kit/core`, `@dnd-kit/modifiers`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@fontsource-variable/figtree`, `@hugeicons/core-free-icons`, `@hugeicons/react`, `@iconify-react/carbon`, `@iconify-react/hugeicons`, `@iconify-react/icon-park-outline`, `@iconify-react/iconoir`, `@iconify-react/lucide`, `@iconify-react/material-symbols`, `@iconify-react/mdi`, `@iconify-react/pajamas`, `@iconify-react/roentgen`, `@iconify-react/tdesign`, `@iconify-react/uil`, `@iconify/react`, `@prisma/config`, `@prisma/orm-postgres`, `@storybook/addon-mcp`, `@storybook/addon-vitest`, `@storybook/react-vite`, `@supabase/server`, `@tabler/icons-react`, `@tailwindcss/forms`, `@tailwindcss/vite`, `@tanstack/charts`, `@tanstack/devtools-vite`, `@tanstack/react-db`, `@tanstack/react-devtools`, `@tanstack/react-hotkeys`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/react-start`, `@tanstack/react-store`, `@tanstack/react-table-devtools`, `@tanstack/react-virtual`, `@tanstack/router-cli`, `@tanstack/router-plugin`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-opener`, `@types/jest`, `@types/node`, `@types/react`, `@types/react-dom`, `@uidotdev/usehooks`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `@xyflow/react`, `class-variance-authority`, `clsx`, `csv-parse`, `dotenv`, `lucide-react`, `next-themes`, `papaparse`, `prisma`, `react-grid-layout`, `react-resizable-panels`, `recharts`, `shadcn`, `shiki`, `sonner`, `storybook`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Ross-Lyndon-Naidoo/Izaflow.git
cd Izaflow
git checkout a0c5523d2174a9558c3c54fc2bb459d149ab4389
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
