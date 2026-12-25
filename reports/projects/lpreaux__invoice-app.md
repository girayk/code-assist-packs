# lpreaux/invoice-app

The scan reported no problems. 18 of the 362 checks stayed open.

| | |
|---|---|
| Project | [lpreaux/invoice-app](https://github.com/lpreaux/invoice-app) |
| Commit | [`f3753c4`](https://github.com/lpreaux/invoice-app/tree/f3753c40b1e06cac06983395e6fc01fce7879465) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 31 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 362 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 51 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 293 | The rule does not concern this place or the installed version |
| **Total** | **362** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [lpreaux__invoice-app.csv](lpreaux__invoice-app.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 14 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 2 | Another function builds it. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MYSQL2-002` | [src/server/db/index.ts:17](https://github.com/lpreaux/invoice-app/blob/f3753c40b1e06cac06983395e6fc01fce7879465/src/server/db/index.ts#L17) | A condition decides whether mysql2#createPool runs |
| 2 | `MYSQL2-003` | [src/server/db/index.ts:17](https://github.com/lpreaux/invoice-app/blob/f3753c40b1e06cac06983395e6fc01fce7879465/src/server/db/index.ts#L17) | A condition decides whether mysql2#createPool runs |
| 3 | `NEXT-HANDLER-001` | [src/app/api/trpc/\[trpc\]/route.ts:19](https://github.com/lpreaux/invoice-app/blob/f3753c40b1e06cac06983395e6fc01fce7879465/src/app/api/trpc/%5Btrpc%5D/route.ts#L19) | Unresolved result for GET |
| 4 | `NEXT-HANDLER-001` | [src/app/api/trpc/\[trpc\]/route.ts:19](https://github.com/lpreaux/invoice-app/blob/f3753c40b1e06cac06983395e6fc01fce7879465/src/app/api/trpc/%5Btrpc%5D/route.ts#L19) | Unresolved result for POST |
| 5 | `TQ-QUERY-002` | [src/trpc/react.tsx:65](https://github.com/lpreaux/invoice-app/blob/f3753c40b1e06cac06983395e6fc01fce7879465/src/trpc/react.tsx#L65) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 6 | `TRPC-009` | [src/server/api/trpc.ts:41](https://github.com/lpreaux/invoice-app/blob/f3753c40b1e06cac06983395e6fc01fce7879465/src/server/api/trpc.ts#L41) | Cannot verify @trpc/server#initTRPC.context transformer |
| 7 | `TRPC-010` | [src/server/api/routers/invoices.ts:164](https://github.com/lpreaux/invoice-app/blob/f3753c40b1e06cac06983395e6fc01fce7879465/src/server/api/routers/invoices.ts#L164) | A condition decides whether @trpc/server#TRPCError runs |
| 8 | `TRPC-010` | [src/server/api/routers/invoices.ts:288](https://github.com/lpreaux/invoice-app/blob/f3753c40b1e06cac06983395e6fc01fce7879465/src/server/api/routers/invoices.ts#L288) | A condition decides whether @trpc/server#TRPCError runs |
| 9 | `TRPC-010` | [src/server/api/routers/invoices.ts:332](https://github.com/lpreaux/invoice-app/blob/f3753c40b1e06cac06983395e6fc01fce7879465/src/server/api/routers/invoices.ts#L332) | A condition decides whether @trpc/server#TRPCError runs |
| 10 | `TRPC-010` | [src/server/api/routers/invoices.ts:367](https://github.com/lpreaux/invoice-app/blob/f3753c40b1e06cac06983395e6fc01fce7879465/src/server/api/routers/invoices.ts#L367) | A condition decides whether @trpc/server#TRPCError runs |
| 11 | `TRPC-011` | [src/server/api/routers/invoices.ts:164](https://github.com/lpreaux/invoice-app/blob/f3753c40b1e06cac06983395e6fc01fce7879465/src/server/api/routers/invoices.ts#L164) | A condition decides whether @trpc/server#TRPCError runs |
| 12 | `TRPC-011` | [src/server/api/routers/invoices.ts:288](https://github.com/lpreaux/invoice-app/blob/f3753c40b1e06cac06983395e6fc01fce7879465/src/server/api/routers/invoices.ts#L288) | A condition decides whether @trpc/server#TRPCError runs |
| 13 | `TRPC-011` | [src/server/api/routers/invoices.ts:332](https://github.com/lpreaux/invoice-app/blob/f3753c40b1e06cac06983395e6fc01fce7879465/src/server/api/routers/invoices.ts#L332) | A condition decides whether @trpc/server#TRPCError runs |
| 14 | `TRPC-011` | [src/server/api/routers/invoices.ts:367](https://github.com/lpreaux/invoice-app/blob/f3753c40b1e06cac06983395e6fc01fce7879465/src/server/api/routers/invoices.ts#L367) | A condition decides whether @trpc/server#TRPCError runs |
| 15 | `TRPC-012` | [src/server/api/routers/invoices.ts:164](https://github.com/lpreaux/invoice-app/blob/f3753c40b1e06cac06983395e6fc01fce7879465/src/server/api/routers/invoices.ts#L164) | A condition decides whether @trpc/server#TRPCError runs |
| 16 | `TRPC-012` | [src/server/api/routers/invoices.ts:288](https://github.com/lpreaux/invoice-app/blob/f3753c40b1e06cac06983395e6fc01fce7879465/src/server/api/routers/invoices.ts#L288) | A condition decides whether @trpc/server#TRPCError runs |
| 17 | `TRPC-012` | [src/server/api/routers/invoices.ts:332](https://github.com/lpreaux/invoice-app/blob/f3753c40b1e06cac06983395e6fc01fce7879465/src/server/api/routers/invoices.ts#L332) | A condition decides whether @trpc/server#TRPCError runs |
| 18 | `TRPC-012` | [src/server/api/routers/invoices.ts:367](https://github.com/lpreaux/invoice-app/blob/f3753c40b1e06cac06983395e6fc01fce7879465/src/server/api/routers/invoices.ts#L367) | A condition decides whether @trpc/server#TRPCError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.25 | 0 | 27 | 2 | 222 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 71 |
| `@trpc/server` | 11.19.0 | 0 | 5 | 13 | 0 |
| `react` | 19.1.1 | 0 | 13 | 0 | 0 |
| `drizzle-orm` | 0.45.3 | 0 | 4 | 0 | 0 |
| `@tanstack/react-query` | 5.85.5 | 0 | 2 | 1 | 0 |
| `mysql2` | 3.24.4 | 0 | 0 | 2 | 0 |
| `react-dom` | 19.1.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **51** | **18** | **293** |

<details>
<summary>Results by rule (46 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-013`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/singlestore-core/columns/enum.ts#L73-L84) | 0 | 1 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 0 | 1 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 95 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 3 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 2 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 95 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 6 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 2 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 2 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 6 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 3 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 15 | 0 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 4 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 2 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 6 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 1 | 4 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 1 | 4 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 1 | 4 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 12 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 7 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 2 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 50 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@libsql/client`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-tooltip`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@trpc/client`, `@trpc/react-query`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `drizzle-kit`, `eslint`, `eslint-config-next`, `eslint-plugin-drizzle`, `lucide-react`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `server-only`, `superjson`, `tailwind-merge`, `tw-animate-css`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/lpreaux/invoice-app.git
cd invoice-app
git checkout f3753c40b1e06cac06983395e6fc01fce7879465
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
