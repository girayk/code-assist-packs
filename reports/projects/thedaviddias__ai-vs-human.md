# thedaviddias/ai-vs-human

The scan reported no problems. 21 of the 332 checks stayed open.

| | |
|---|---|
| Project | [thedaviddias/ai-vs-human](https://github.com/thedaviddias/ai-vs-human) |
| Commit | [`eb192df`](https://github.com/thedaviddias/ai-vs-human/tree/eb192df16e465f9daf3b27c980685cacff9b0db2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 260 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 332 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 263 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 48 | The rule does not concern this place or the installed version |
| **Total** | **332** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [thedaviddias__ai-vs-human.csv](thedaviddias__ai-vs-human.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 2 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/next.config.ts#L1) | Unresolved configuration field distDir |
| 3 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/next.config.ts#L1) | Unresolved configuration field basePath |
| 4 | `NEXT-EXPORT-001` | [next.config.ts:1](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/next.config.ts#L1) | Unresolved configuration combination |
| 5 | `NEXT-IMAGE-001` | [components/cards/UserCard.tsx:118](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/components/cards/UserCard.tsx#L118) | Cannot verify next/image#default width, height |
| 6 | `NEXT-IMAGE-001` | [components/layout/UserMenu.tsx:46](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/components/layout/UserMenu.tsx#L46) | Cannot verify next/image#default width, height |
| 7 | `NEXT-IMAGE-001` | [components/pages/UserDashboardContent.tsx:1044](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/components/pages/UserDashboardContent.tsx#L1044) | Cannot verify next/image#default width, height |
| 8 | `NEXT-IMAGE-001` | [components/pages/leaderboard/DevelopersLeaderboardContent.tsx:232](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/components/pages/leaderboard/DevelopersLeaderboardContent.tsx#L232) | Cannot verify next/image#default width, height |
| 9 | `NEXT-IMAGE-001` | [components/pages/leaderboard/DevelopersLeaderboardContent.tsx:287](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/components/pages/leaderboard/DevelopersLeaderboardContent.tsx#L287) | Cannot verify next/image#default width, height |
| 10 | `NEXT-IMAGE-001` | [components/sharing/EmbedSnippet.tsx:46](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/components/sharing/EmbedSnippet.tsx#L46) | Cannot verify next/image#default width, height |
| 11 | `NEXT-LINK-001` | [app/leaderboard/page.tsx:79](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/app/leaderboard/page.tsx#L79) | Cannot verify next/link#default href, as |
| 12 | `NEXT-LINK-001` | [components/charts/StatsSummary.tsx:187](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/components/charts/StatsSummary.tsx#L187) | Cannot verify next/link#default href, as |
| 13 | `NEXT-LINK-001` | [components/layout/Breadcrumbs.tsx:46](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/components/layout/Breadcrumbs.tsx#L46) | Cannot verify next/link#default href, as |
| 14 | `NEXT-LINK-001` | [components/layout/DocsNav.tsx:30](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/components/layout/DocsNav.tsx#L30) | Cannot verify next/link#default href, as |
| 15 | `NEXT-LINK-001` | [components/layout/DocsNav.tsx:60](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/components/layout/DocsNav.tsx#L60) | Cannot verify next/link#default href, as |
| 16 | `NEXT-LINK-001` | [components/layout/LeaderboardNav.tsx:30](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/components/layout/LeaderboardNav.tsx#L30) | Cannot verify next/link#default href, as |
| 17 | `NEXT-LINK-001` | [components/layout/LeaderboardNav.tsx:60](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/components/layout/LeaderboardNav.tsx#L60) | Cannot verify next/link#default href, as |
| 18 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/next.config.ts#L1) | Unresolved configuration combination |
| 19 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/next.config.ts#L1) | Unresolved configuration field target |
| 20 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 21 | `TQ-QUERY-002` | [components/providers/TanStackQueryProvider.tsx:20](https://github.com/thedaviddias/ai-vs-human/blob/eb192df16e465f9daf3b27c980685cacff9b0db2/components/providers/TanStackQueryProvider.tsx#L20) | Cannot verify @tanstack/react-query#QueryClientProvider client |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.3 | 0 | 227 | 0 | 0 |
| `next` | 16.1.6 | 0 | 28 | 20 | 1 |
| `vitest` | 4.0.18 | 0 | 0 | 0 | 25 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 15 |
| `@vitejs/plugin-react` | 5.1.4 | 0 | 0 | 0 | 6 |
| `@tanstack/react-query` | 5.90.21 | 0 | 2 | 1 | 0 |
| `better-auth` | 1.4.19 | 0 | 2 | 0 | 1 |
| `jose` | 6.1.3 | 0 | 3 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **263** | **21** | **48** |

<details>
<summary>Results by rule (36 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 6 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 28 | 7 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 45 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 56 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 123 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 5 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 10 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 8 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 11 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 6 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `@vitejs/plugin-react` 5.1.4 (rules cover 6.x), `vite` 7.3.1 (rules cover 8.x), `vitest` 4.0.18 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@convex-dev/better-auth`, `@icons-pack/react-simple-icons`, `@mdx-js/loader`, `@mdx-js/react`, `@next/mdx`, `@sentry/nextjs`, `@tailwindcss/postcss`, `@tanstack/react-virtual`, `@tauri-apps/api`, `@tauri-apps/cli`, `@types/mdx`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `all-contributors-cli`, `autoprefixer`, `botid`, `clsx`, `concurrently`, `convex`, `html-to-image`, `lefthook`, `lucide-react`, `next-plausible`, `next-themes`, `nuqs`, `postcss`, `recharts`, `sonner`, `sugar-high`, `tailwind-merge`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/thedaviddias/ai-vs-human.git
cd ai-vs-human
git checkout eb192df16e465f9daf3b27c980685cacff9b0db2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
