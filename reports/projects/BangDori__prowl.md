# BangDori/prowl

The scan reported no problems. 16 of the 457 checks stayed open.

| | |
|---|---|
| Project | [BangDori/prowl](https://github.com/BangDori/prowl), "A cat that watches your background jobs from the macOS menubar" |
| Commit | [`a36d59c`](https://github.com/BangDori/prowl/tree/a36d59c90059f3592d9a4b1e0d7dbab6a7eb6dea) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 145 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 457 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 190 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 251 | The rule does not concern this place or the installed version |
| **Total** | **457** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [BangDori__prowl.csv](BangDori__prowl.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **16** | |

<details>
<summary>All 16 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TQ-QUERY-006` | [src/renderer/components/calendar/useAgendaTasks.ts:16](https://github.com/BangDori/prowl/blob/a36d59c90059f3592d9a4b1e0d7dbab6a7eb6dea/src/renderer/components/calendar/useAgendaTasks.ts#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 2 | `TQ-QUERY-006` | [src/renderer/components/calendar/useBacklogData.ts:15](https://github.com/BangDori/prowl/blob/a36d59c90059f3592d9a4b1e0d7dbab6a7eb6dea/src/renderer/components/calendar/useBacklogData.ts#L15) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 3 | `TQ-QUERY-006` | [src/renderer/components/calendar/useCategories.ts:17](https://github.com/BangDori/prowl/blob/a36d59c90059f3592d9a4b1e0d7dbab6a7eb6dea/src/renderer/components/calendar/useCategories.ts#L17) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 4 | `TQ-QUERY-006` | [src/renderer/components/calendar/useTaskData.ts:29](https://github.com/BangDori/prowl/blob/a36d59c90059f3592d9a4b1e0d7dbab6a7eb6dea/src/renderer/components/calendar/useTaskData.ts#L29) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 5 | `TQ-QUERY-006` | [src/renderer/components/chat/useChatRooms.ts:9](https://github.com/BangDori/prowl/blob/a36d59c90059f3592d9a4b1e0d7dbab6a7eb6dea/src/renderer/components/chat/useChatRooms.ts#L9) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 6 | `TQ-QUERY-006` | [src/renderer/components/chat/useChatRooms.ts:18](https://github.com/BangDori/prowl/blob/a36d59c90059f3592d9a4b1e0d7dbab6a7eb6dea/src/renderer/components/chat/useChatRooms.ts#L18) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 7 | `TQ-QUERY-006` | [src/renderer/components/chat/useChatRooms.ts:72](https://github.com/BangDori/prowl/blob/a36d59c90059f3592d9a4b1e0d7dbab6a7eb6dea/src/renderer/components/chat/useChatRooms.ts#L72) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 8 | `TQ-QUERY-006` | [src/renderer/components/compact/useUpcomingTasks.ts:21](https://github.com/BangDori/prowl/blob/a36d59c90059f3592d9a4b1e0d7dbab6a7eb6dea/src/renderer/components/compact/useUpcomingTasks.ts#L21) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 9 | `TQ-QUERY-006` | [src/renderer/components/files/useProwlFiles.ts:8](https://github.com/BangDori/prowl/blob/a36d59c90059f3592d9a4b1e0d7dbab6a7eb6dea/src/renderer/components/files/useProwlFiles.ts#L8) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 10 | `TQ-QUERY-006` | [src/renderer/components/files/useProwlFiles.ts:16](https://github.com/BangDori/prowl/blob/a36d59c90059f3592d9a4b1e0d7dbab6a7eb6dea/src/renderer/components/files/useProwlFiles.ts#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 11 | `TQ-QUERY-006` | [src/renderer/components/sections/useMemory.ts:23](https://github.com/BangDori/prowl/blob/a36d59c90059f3592d9a4b1e0d7dbab6a7eb6dea/src/renderer/components/sections/useMemory.ts#L23) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 12 | `TQ-QUERY-006` | [src/renderer/components/sections/useSettings.ts:8](https://github.com/BangDori/prowl/blob/a36d59c90059f3592d9a4b1e0d7dbab6a7eb6dea/src/renderer/components/sections/useSettings.ts#L8) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 13 | `TQ-QUERY-006` | [src/renderer/hooks/useUpdate.ts:8](https://github.com/BangDori/prowl/blob/a36d59c90059f3592d9a4b1e0d7dbab6a7eb6dea/src/renderer/hooks/useUpdate.ts#L8) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 14 | `TQ-QUERY-012` | [src/renderer/components/chat/useChatRooms.ts:9](https://github.com/BangDori/prowl/blob/a36d59c90059f3592d9a4b1e0d7dbab6a7eb6dea/src/renderer/components/chat/useChatRooms.ts#L9) | Cannot verify @tanstack/react-query#useQuery enabled |
| 15 | `TQ-QUERY-012` | [src/renderer/components/chat/useChatRooms.ts:18](https://github.com/BangDori/prowl/blob/a36d59c90059f3592d9a4b1e0d7dbab6a7eb6dea/src/renderer/components/chat/useChatRooms.ts#L18) | Cannot verify @tanstack/react-query#useQuery enabled |
| 16 | `TQ-QUERY-012` | [src/renderer/components/files/useProwlFiles.ts:16](https://github.com/BangDori/prowl/blob/a36d59c90059f3592d9a4b1e0d7dbab6a7eb6dea/src/renderer/components/files/useProwlFiles.ts#L16) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 18.3.1 | 0 | 0 | 0 | 161 |
| `@tanstack/react-query` | 5.90.21 | 0 | 141 | 16 | 0 |
| `vitest` | 2.1.9 | 0 | 0 | 0 | 66 |
| `zod` | 4.3.6 | 0 | 49 | 0 | 0 |
| `ai` | 6.0.86 | 0 | 0 | 0 | 16 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 2 |
| `@testing-library/react` | 16.3.2 | 0 | 0 | 0 | 0 |
| `playwright` | 1.58.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `vite` | 5.4.21 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **190** | **16** | **251** |

<details>
<summary>Results by rule (31 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 0 | 0 | 16 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 1 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 46 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 16 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 97 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 0 | 1 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 38 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 13 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 10 | 3 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 38 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 13 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 23 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 6 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 35 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 2 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 16 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 33 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `ai` 6.0.86 (rules cover 7.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 5.4.21 (rules cover 8.x), `vitest` 2.1.9 (rules cover 5.x).
- **No matching code.** The rules for `@testing-library/react`, `playwright` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/openai`, `@biomejs/biome`, `@changesets/changelog-github`, `@changesets/cli`, `@playwright/test`, `@testing-library/jest-dom`, `@types/node`, `@types/plist`, `@types/react`, `@types/react-dom`, `@types/react-syntax-highlighter`, `autoprefixer`, `concurrently`, `electron`, `electron-builder`, `electron-store`, `electronmon`, `husky`, `jsdom`, `lint-staged`, `lucide-react`, `plist`, `postcss`, `react-markdown`, `react-syntax-highlighter`, `remark-breaks`, `remark-gfm`, `tsc-alias`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/BangDori/prowl.git
cd prowl
git checkout a36d59c90059f3592d9a4b1e0d7dbab6a7eb6dea
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
