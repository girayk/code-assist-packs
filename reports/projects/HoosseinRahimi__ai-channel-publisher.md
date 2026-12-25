# HoosseinRahimi/ai-channel-publisher

The scan reported no problems. 13 of the 357 checks stayed open.

| | |
|---|---|
| Project | [HoosseinRahimi/ai-channel-publisher](https://github.com/HoosseinRahimi/ai-channel-publisher) |
| Commit | [`9ffc10b`](https://github.com/HoosseinRahimi/ai-channel-publisher/tree/9ffc10b929b4bc08dfe0c0faa4f0bbb5815739be) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 171 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 357 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 318 | The code follows the rule |
| Open | 13 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 26 | The rule does not concern this place or the installed version |
| **Total** | **357** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [HoosseinRahimi__ai-channel-publisher.csv](HoosseinRahimi__ai-channel-publisher.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **13** | |

<details>
<summary>All 13 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-011` | [server/db.ts:13](https://github.com/HoosseinRahimi/ai-channel-publisher/blob/9ffc10b929b4bc08dfe0c0faa4f0bbb5815739be/server/db.ts#L13) | A condition decides whether drizzle-orm/mysql2#drizzle runs |
| 2 | `EXPRESS-005` | [server/\_core/index.ts:80](https://github.com/HoosseinRahimi/ai-channel-publisher/blob/9ffc10b929b4bc08dfe0c0faa4f0bbb5815739be/server/_core/index.ts#L80) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-015` | [server/\_core/index.ts:64](https://github.com/HoosseinRahimi/ai-channel-publisher/blob/9ffc10b929b4bc08dfe0c0faa4f0bbb5815739be/server/_core/index.ts#L64) | Unresolved argument of express#default |
| 4 | `EXPRESS-015` | [server/\_core/index.ts:66](https://github.com/HoosseinRahimi/ai-channel-publisher/blob/9ffc10b929b4bc08dfe0c0faa4f0bbb5815739be/server/_core/index.ts#L66) | Unresolved argument of express#default |
| 5 | `EXPRESS-015` | [server/\_core/index.ts:71](https://github.com/HoosseinRahimi/ai-channel-publisher/blob/9ffc10b929b4bc08dfe0c0faa4f0bbb5815739be/server/_core/index.ts#L71) | Unresolved argument of express#default |
| 6 | `JOSE-011` | [cloudflare/src/\_core/sdk.ts:26](https://github.com/HoosseinRahimi/ai-channel-publisher/blob/9ffc10b929b4bc08dfe0c0faa4f0bbb5815739be/cloudflare/src/_core/sdk.ts#L26) | Unresolved argument of jose#SignJWT |
| 7 | `JOSE-011` | [server/\_core/sdk.ts:29](https://github.com/HoosseinRahimi/ai-channel-publisher/blob/9ffc10b929b4bc08dfe0c0faa4f0bbb5815739be/server/_core/sdk.ts#L29) | Unresolved argument of jose#SignJWT |
| 8 | `MYSQL2-002` | [scripts/migrate.mjs:22](https://github.com/HoosseinRahimi/ai-channel-publisher/blob/9ffc10b929b4bc08dfe0c0faa4f0bbb5815739be/scripts/migrate.mjs#L22) | Cannot verify mysql2/promise#default.createConnection ssl |
| 9 | `MYSQL2-003` | [scripts/migrate.mjs:22](https://github.com/HoosseinRahimi/ai-channel-publisher/blob/9ffc10b929b4bc08dfe0c0faa4f0bbb5815739be/scripts/migrate.mjs#L22) | Cannot verify mysql2/promise#default.createConnection maxPreparedStatements |
| 10 | `RHF-001` | [client/src/components/ui/form.tsx:40](https://github.com/HoosseinRahimi/ai-channel-publisher/blob/9ffc10b929b4bc08dfe0c0faa4f0bbb5815739be/client/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 11 | `RHF-010` | [client/src/components/ui/form.tsx:40](https://github.com/HoosseinRahimi/ai-channel-publisher/blob/9ffc10b929b4bc08dfe0c0faa4f0bbb5815739be/client/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 12 | `TRPC-009` | [cloudflare/src/\_core/trpc.ts:6](https://github.com/HoosseinRahimi/ai-channel-publisher/blob/9ffc10b929b4bc08dfe0c0faa4f0bbb5815739be/cloudflare/src/_core/trpc.ts#L6) | Cannot verify @trpc/server#initTRPC.context transformer |
| 13 | `TRPC-009` | [server/\_core/trpc.ts:8](https://github.com/HoosseinRahimi/ai-channel-publisher/blob/9ffc10b929b4bc08dfe0c0faa4f0bbb5815739be/server/_core/trpc.ts#L8) | Cannot verify @trpc/server#initTRPC.context transformer |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.4.3, 4.6.7 | 0 | 154 | 0 | 0 |
| `react` | 19.2.1 | 0 | 78 | 0 | 0 |
| `drizzle-orm` | 0.44.7, 0.45.2 | 0 | 29 | 1 | 13 |
| `@trpc/server` | 11.18.0, 11.19.0 | 0 | 37 | 2 | 0 |
| `express` | 5.2.1 | 0 | 11 | 4 | 2 |
| `@vitejs/plugin-react` | 5.2.0 | 0 | 0 | 0 | 6 |
| `jose` | 6.1.0 | 0 | 4 | 2 | 0 |
| `vitest` | 3.2.7 | 0 | 0 | 0 | 5 |
| `@tanstack/react-query` | 5.90.2 | 0 | 3 | 0 | 0 |
| `mysql2` | 3.24.4 | 0 | 1 | 2 | 0 |
| `react-hook-form` | 7.64.0 | 0 | 0 | 2 | 0 |
| `react-dom` | 19.2.1 | 0 | 1 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.14 | 0 | 0 | 0 | 0 |
| `vite` | 7.1.9 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **318** | **13** | **26** |

<details>
<summary>Results by rule (48 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 13 | 0 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 12 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 1 | 1 |
| [`DRIZZLE-023`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 8 | 0 | 0 |
| [`DRIZZLE-024`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/columns/enum.ts#L110-L135) | 0 | 8 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 1 | 1 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 3 | 0 | 0 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 1 | 3 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 1 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 2 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 2 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 2 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 0 | 1 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 0 | 1 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 10 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 16 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 13 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 39 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 2 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 2 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 2 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 11 | 0 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 11 | 0 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 11 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 3 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 43 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 8 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 102 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.2.0 (rules cover 6.x), `drizzle-orm` 0.44.7 (rules cover 0.x), `vite` 7.1.9 (rules cover 8.x), `vitest` 3.2.7 (rules cover 5.x).
- **No matching code.** The rules for `date-fns`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 70 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@builder.io/vite-plugin-jsx-loc`, `@cloudflare/workers-types`, `@hookform/resolvers`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@trpc/client`, `@trpc/react-query`, `@types/express`, `@types/google.maps`, `@types/node`, `@types/node-cron`, `@types/react`, `@types/react-dom`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `cookie`, `cross-env`, `dotenv`, `drizzle-kit`, `embla-carousel-react`, `esbuild`, `framer-motion`, `input-otp`, `lucide-react`, `nanoid`, `next-themes`, `node-cron`, `postcss`, `prettier`, `react-day-picker`, `react-resizable-panels`, `recharts`, `sonner`, `superjson`, `tailwind-merge`, `tailwindcss-animate`, `tsx`, `tw-animate-css`, `typescript`, `vaul`, `wouter`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HoosseinRahimi/ai-channel-publisher.git
cd ai-channel-publisher
git checkout 9ffc10b929b4bc08dfe0c0faa4f0bbb5815739be
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
