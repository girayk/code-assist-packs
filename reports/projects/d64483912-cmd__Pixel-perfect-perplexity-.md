# d64483912-cmd/Pixel-perfect-perplexity-

The scan reported no problems. 5 of the 98 checks stayed open.

| | |
|---|---|
| Project | [d64483912-cmd/Pixel-perfect-perplexity-](https://github.com/d64483912-cmd/Pixel-perfect-perplexity-), "A clean, minimal starter template providing the perfect foundation for your next project." |
| Commit | [`562180c`](https://github.com/d64483912-cmd/Pixel-perfect-perplexity-/tree/562180c6d8942e708b4babba9cf4a7fdba33ccae) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 78 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 98 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 87 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **98** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [d64483912-cmd__Pixel-perfect-perplexity-.csv](d64483912-cmd__Pixel-perfect-perplexity-.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **5** | |

<details>
<summary>All 5 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [worker/auth.ts:18](https://github.com/d64483912-cmd/Pixel-perfect-perplexity-/blob/562180c6d8942e708b4babba9cf4a7fdba33ccae/worker/auth.ts#L18) | Cannot verify better-auth#betterAuth secret |
| 2 | `BETTER-AUTH-005` | [worker/auth.ts:18](https://github.com/d64483912-cmd/Pixel-perfect-perplexity-/blob/562180c6d8942e708b4babba9cf4a7fdba33ccae/worker/auth.ts#L18) | Cannot verify better-auth#betterAuth secrets |
| 3 | `RHF-001` | [src/components/ui/form.tsx:36](https://github.com/d64483912-cmd/Pixel-perfect-perplexity-/blob/562180c6d8942e708b4babba9cf4a7fdba33ccae/src/components/ui/form.tsx#L36) | Cannot verify react-hook-form#Controller render |
| 4 | `RHF-010` | [src/components/ui/form.tsx:36](https://github.com/d64483912-cmd/Pixel-perfect-perplexity-/blob/562180c6d8942e708b4babba9cf4a7fdba33ccae/src/components/ui/form.tsx#L36) | Cannot verify react-hook-form#Controller name |
| 5 | `TQ-QUERY-012` | [src/pages/dashboard.tsx:53](https://github.com/d64483912-cmd/Pixel-perfect-perplexity-/blob/562180c6d8942e708b4babba9cf4a7fdba33ccae/src/pages/dashboard.tsx#L53) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.0 | 0 | 56 | 0 | 0 |
| `react-hook-form` | 7.65.0 | 0 | 10 | 2 | 0 |
| `@tanstack/react-query` | 5.90.3 | 0 | 10 | 1 | 0 |
| `zod` | 4.1.12 | 0 | 9 | 0 | 0 |
| `drizzle-orm` | 0.36.4 | 0 | 0 | 0 | 4 |
| `better-auth` | 1.3.27 | 0 | 1 | 2 | 0 |
| `ai` | 5.0.70 | 0 | 0 | 0 | 2 |
| `react-dom` | 19.2.0 | 0 | 1 | 0 | 0 |
| `hono` | 4.9.12 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.14 | 0 | 0 | 0 | 0 |
| `vite` | 7.1.9 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **87** | **5** | **6** |

<details>
<summary>Results by rule (33 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 1 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 1 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 4 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 16 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 25 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 2 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 2 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 2 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 2 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 2 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ai` 5.0.70 (rules cover 7.x), `drizzle-orm` 0.36.4 (rules cover 0.x), `hono` 4.9.12 (rules cover 5.x), `vite` 7.1.9 (rules cover 8.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 46 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/anthropic`, `@ai-sdk/openai`, `@ai-sdk/openai-compatible`, `@ai-sdk/react`, `@eslint/js`, `@hono/node-server`, `@hono/zod-validator`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-progress`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-tabs`, `@runablehq/vite-editor-plugin`, `@tailwindcss/postcss`, `@tailwindcss/vite`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/node`, `@vitejs/plugin-react-swc`, `atmn`, `autoprefixer`, `autumn-js`, `class-variance-authority`, `clsx`, `drizzle-kit`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `lucide-react`, `motion`, `postcss`, `postgres`, `react-router-dom`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/d64483912-cmd/Pixel-perfect-perplexity-.git
cd Pixel-perfect-perplexity-
git checkout 562180c6d8942e708b4babba9cf4a7fdba33ccae
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
