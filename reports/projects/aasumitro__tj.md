# aasumitro/tj

The scan reported 14 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [aasumitro/tj](https://github.com/aasumitro/tj) |
| Commit | [`130174d`](https://github.com/aasumitro/tj/tree/130174d1935acbffca29403ca1fb93d5186f8ae9) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 177 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 316 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 14 | Code Assist found that the code breaks the rule |
| Passed | 274 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **316** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aasumitro__tj.csv](aasumitro__tj.csv).

## Findings

### 1. Warning: `TQ-FORM-014`, 14 places

| | |
|---|---|
| Rule | `TQ-FORM-014` ([source](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31)) |
| Severity | Warning |
| Library | `@tanstack/react-form` 1.28.3 |
| Review | Not reviewed |

**Problem.** useStore is a deprecated alias re-exported from @tanstack/react-store; the React guide tells you to replace it with useSelector.

**Fix.** Import useSelector instead: useSelector(form.store, selector) or useSelector(field.store, selector).

<details>
<summary>All 14 places</summary>

- [web/src/features/account/components/account-detail.tsx:57](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/features/account/components/account-detail.tsx#L57)
- [web/src/features/account/components/new-account.tsx:27](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/features/account/components/new-account.tsx#L27)
- [web/src/features/trade/components/creator/hook.ts:176](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/features/trade/components/creator/hook.ts#L176)
- [web/src/features/trade/components/creator/hook.ts:177](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/features/trade/components/creator/hook.ts#L177)
- [web/src/features/trade/components/creator/review.tsx:15](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/features/trade/components/creator/review.tsx#L15)
- [web/src/features/trade/components/form-action.tsx:33](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/features/trade/components/form-action.tsx#L33)
- [web/src/features/trade/components/form-action.tsx:34](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/features/trade/components/form-action.tsx#L34)
- [web/src/features/trade/components/form-action.tsx:98](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/features/trade/components/form-action.tsx#L98)
- [web/src/features/trade/components/form-action.tsx:99](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/features/trade/components/form-action.tsx#L99)
- [web/src/features/trade/components/update/hook.ts:177](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/features/trade/components/update/hook.ts#L177)
- [web/src/features/trade/components/update/hook.ts:178](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/features/trade/components/update/hook.ts#L178)
- [web/src/features/transaction/components/creator/index.tsx:24](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/features/transaction/components/creator/index.tsx#L24)
- [web/src/features/transaction/components/update/hook.ts:101](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/features/transaction/components/update/hook.ts#L101)
- [web/src/features/transaction/components/update/index.tsx:31](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/features/transaction/components/update/index.tsx#L31)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 21 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [web/src/components/ui/date-range-picker.tsx:95](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/components/ui/date-range-picker.tsx#L95) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [web/src/components/ui/date-range-picker.tsx:96](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/components/ui/date-range-picker.tsx#L96) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [web/src/components/ui/date-range-picker.tsx:99](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/components/ui/date-range-picker.tsx#L99) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [web/src/components/ui/date-time-picker.tsx:74](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/components/ui/date-time-picker.tsx#L74) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-015` | [web/src/features/notification/index.tsx:57](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/features/notification/index.tsx#L57) | Unresolved argument of date-fns#formatDistanceToNow |
| 6 | `TQ-QUERY-006` | [web/src/lib/api/query.ts:33](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/lib/api/query.ts#L33) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 7 | `TQ-QUERY-006` | [web/src/lib/api/query.ts:43](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/lib/api/query.ts#L43) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 8 | `TQ-QUERY-012` | [web/src/lib/api/query.ts:33](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/lib/api/query.ts#L33) | Cannot verify @tanstack/react-query#useQuery enabled |
| 9 | `TQ-QUERY-014` | [web/src/lib/api/query.ts:33](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/lib/api/query.ts#L33) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 10 | `TQ-QUERY-014` | [web/src/lib/api/query.ts:43](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/lib/api/query.ts#L43) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 11 | `TQ-QUERY-015` | [web/src/lib/api/action.ts:60](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/lib/api/action.ts#L60) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 12 | `TQ-QUERY-015` | [web/src/lib/api/action.ts:72](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/lib/api/action.ts#L72) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 13 | `TQ-QUERY-015` | [web/src/lib/api/action.ts:104](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/lib/api/action.ts#L104) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 14 | `TQ-QUERY-015` | [web/src/lib/api/query.ts:33](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/lib/api/query.ts#L33) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 15 | `TQ-QUERY-015` | [web/src/lib/api/query.ts:43](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/lib/api/query.ts#L43) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 16 | `TQ-QUERY-016` | [web/src/lib/api/query.ts:33](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/lib/api/query.ts#L33) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 17 | `TQ-QUERY-016` | [web/src/lib/api/query.ts:43](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/lib/api/query.ts#L43) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 18 | `TQ-QUERY-017` | [web/src/lib/api/query.ts:33](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/lib/api/query.ts#L33) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 19 | `TQ-QUERY-017` | [web/src/lib/api/query.ts:43](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/lib/api/query.ts#L43) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |
| 20 | `TQ-QUERY-019` | [web/src/lib/api/query.ts:33](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/lib/api/query.ts#L33) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 21 | `ZOD-027` | [web/src/features/trade/components/form-schema.ts:69](https://github.com/aasumitro/tj/blob/130174d1935acbffca29403ca1fb93d5186f8ae9/web/src/features/trade/components/form-schema.ts#L69) | Unresolved argument of zod#object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.4 | 0 | 141 | 0 | 0 |
| `zod` | 4.3.6 | 0 | 72 | 1 | 0 |
| `@tanstack/react-form` | 1.28.3 | 14 | 38 | 0 | 0 |
| `@tanstack/react-query` | 5.90.21 | 0 | 8 | 15 | 0 |
| `zustand` | 5.0.11 | 0 | 8 | 0 | 0 |
| `axios` | 1.13.6 | 0 | 6 | 0 | 1 |
| `@vitejs/plugin-react` | 5.1.4 | 0 | 0 | 0 | 6 |
| `date-fns` | 4.1.0 | 0 | 0 | 5 | 0 |
| `react-dom` | 19.2.4 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **14** | **274** | **21** | **7** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 4 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 4 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 33 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 20 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 86 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 19 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 19 | 0 | 0 |
| [`TQ-FORM-014`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/docs/framework/react/guides/reactivity.md#L31-L31) | 14 | 0 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 4 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 5 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 12 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 10 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 45 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 4 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.1.4 (rules cover 6.x), `vite` 7.3.1 (rules cover 8.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@tailwindcss/vite`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `cmdk`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `framer-motion`, `globals`, `lucide-react`, `radix-ui`, `react-day-picker`, `recharts`, `shadcn`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aasumitro/tj.git
cd tj
git checkout 130174d1935acbffca29403ca1fb93d5186f8ae9
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
