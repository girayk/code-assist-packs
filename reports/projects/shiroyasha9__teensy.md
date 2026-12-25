# shiroyasha9/teensy

The scan reported no problems. 21 of the 188 checks stayed open.

| | |
|---|---|
| Project | [shiroyasha9/teensy](https://github.com/shiroyasha9/teensy) |
| Commit | [`88df793`](https://github.com/shiroyasha9/teensy/tree/88df793fdb317b5a8c2f1690ee7d4ff008f158f6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 91 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 188 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 164 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **188** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [shiroyasha9__teensy.csv](shiroyasha9__teensy.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-018` | [src/actions/index.ts:51](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/src/actions/index.ts#L51) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 2 | `DRIZZLE-018` | [src/actions/index.ts:65](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/src/actions/index.ts#L65) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 3 | `DRIZZLE-018` | [src/actions/index.ts:68](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/src/actions/index.ts#L68) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 4 | `DRIZZLE-018` | [src/server/api/routers/teensyRouter.ts:41](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/src/server/api/routers/teensyRouter.ts#L41) | A condition decides whether drizzle-orm/postgres-js#drizzle runs |
| 5 | `DRIZZLE-018` | [src/server/api/routers/teensyRouter.ts:85](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/src/server/api/routers/teensyRouter.ts#L85) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 6 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 7 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/next.config.ts#L1) | Unresolved configuration field distDir |
| 8 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/next.config.ts#L1) | Unresolved configuration field basePath |
| 9 | `NEXT-EXPORT-001` | [next.config.ts:1](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/next.config.ts#L1) | Unresolved configuration combination |
| 10 | `NEXT-LINK-001` | [src/components/BlogTitleAndChangelog.tsx:27](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/src/components/BlogTitleAndChangelog.tsx#L27) | Cannot verify next/link#default href, as |
| 11 | `NEXT-LINK-001` | [src/features/header/components/nav-link.tsx:20](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/src/features/header/components/nav-link.tsx#L20) | Cannot verify next/link#default href, as |
| 12 | `NEXT-LINK-001` | [src/features/header/components/nav-menu.tsx:49](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/src/features/header/components/nav-menu.tsx#L49) | Cannot verify next/link#default href, as |
| 13 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/next.config.ts#L1) | Unresolved configuration combination |
| 14 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/next.config.ts#L1) | Unresolved configuration field target |
| 15 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 16 | `TQ-QUERY-002` | [src/trpc/react.tsx:66](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/src/trpc/react.tsx#L66) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 17 | `TRPC-009` | [src/server/api/trpc.ts:48](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/src/server/api/trpc.ts#L48) | Cannot verify @trpc/server#initTRPC.context transformer |
| 18 | `ZOD-056` | [src/env.js:16](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/src/env.js#L16) | A condition decides whether zod#z.string runs |
| 19 | `ZOD-056` | [src/env.js:17](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/src/env.js#L17) | A condition decides whether zod#z.string runs |
| 20 | `ZOD-056` | [src/env.js:23](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/src/env.js#L23) | A condition decides whether zod#z.string runs |
| 21 | `ZOD-056` | [src/env.js:23](https://github.com/shiroyasha9/teensy/blob/88df793fdb317b5a8c2f1690ee7d4ff008f158f6/src/env.js#L23) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.2.0 | 0 | 68 | 4 | 0 |
| `drizzle-orm` | 0.45.1 | 0 | 45 | 5 | 0 |
| `next` | 16.0.10 | 0 | 11 | 10 | 2 |
| `react-hook-form` | 7.68.0 | 0 | 15 | 0 | 0 |
| `react` | 19.2.3 | 0 | 11 | 0 | 0 |
| `@trpc/server` | 11.8.0 | 0 | 8 | 1 | 0 |
| `@tanstack/react-query` | 5.90.12 | 0 | 4 | 1 | 0 |
| `better-auth` | 1.4.7 | 0 | 2 | 0 | 1 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **164** | **21** | **3** |

<details>
<summary>Results by rule (46 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 8 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 9 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 15 | 0 | 0 |
| [`DRIZZLE-014`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 2 | 5 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 10 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 1 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 11 | 3 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 3 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 3 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 3 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 3 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 2 | 0 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 2 | 0 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 2 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 17 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 44 | 4 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 59 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@biomejs/biome`, `@hookform/resolvers`, `@mantine/hooks`, `@mdx-js/loader`, `@mdx-js/react`, `@next/mdx`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-icons`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-tooltip`, `@serwist/next`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@trpc/client`, `@trpc/react-query`, `@types/lodash.debounce`, `@types/mdx`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `@vercel/speed-insights`, `babel-plugin-react-compiler`, `chart.js`, `class-variance-authority`, `clsx`, `copy-to-clipboard`, `csstype`, `drizzle-kit`, `drizzle-zod`, `jotai`, `lefthook`, `lodash.debounce`, `lucide-react`, `nanoid`, `next-qrcode`, `next-themes`, `postcss`, `postgres`, `react-chartjs-2`, `react-dom-confetti`, `react-snowfall`, `server-only`, `serwist`, `sonner`, `superjson`, `tailwind-merge`, `tailwindcss-animate`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/shiroyasha9/teensy.git
cd teensy
git checkout 88df793fdb317b5a8c2f1690ee7d4ff008f158f6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
