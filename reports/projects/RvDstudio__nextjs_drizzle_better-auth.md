# RvDstudio/nextjs_drizzle_better-auth

The scan reported no problems. 18 of the 664 checks stayed open.

| | |
|---|---|
| Project | [RvDstudio/nextjs_drizzle_better-auth](https://github.com/RvDstudio/nextjs_drizzle_better-auth) |
| Commit | [`8604b84`](https://github.com/RvDstudio/nextjs_drizzle_better-auth/tree/8604b84eb208ececf11139f55a0c05fbeedb2fa6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 87 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 664 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 179 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 467 | The rule does not concern this place or the installed version |
| **Total** | **664** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [RvDstudio__nextjs_drizzle_better-auth.csv](RvDstudio__nextjs_drizzle_better-auth.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 10 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 2 | Another function builds it. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [src/app/dashboard/extend/page.tsx:1](https://github.com/RvDstudio/nextjs_drizzle_better-auth/blob/8604b84eb208ececf11139f55a0c05fbeedb2fa6/src/app/dashboard/extend/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [src/app/dashboard/layout.tsx:1](https://github.com/RvDstudio/nextjs_drizzle_better-auth/blob/8604b84eb208ececf11139f55a0c05fbeedb2fa6/src/app/dashboard/layout.tsx#L1) | Unsupported view flow |
| 3 | `NEXT-FETCH-001` | [src/app/dashboard/page.tsx:1](https://github.com/RvDstudio/nextjs_drizzle_better-auth/blob/8604b84eb208ececf11139f55a0c05fbeedb2fa6/src/app/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [src/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/RvDstudio/nextjs_drizzle_better-auth/blob/8604b84eb208ececf11139f55a0c05fbeedb2fa6/src/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unsupported view flow |
| 5 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:4](https://github.com/RvDstudio/nextjs_drizzle_better-auth/blob/8604b84eb208ececf11139f55a0c05fbeedb2fa6/src/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry GET |
| 6 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:4](https://github.com/RvDstudio/nextjs_drizzle_better-auth/blob/8604b84eb208ececf11139f55a0c05fbeedb2fa6/src/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry POST |
| 7 | `NEXT-IMAGE-001` | [src/components/dashboard/Sidebar.tsx:20](https://github.com/RvDstudio/nextjs_drizzle_better-auth/blob/8604b84eb208ececf11139f55a0c05fbeedb2fa6/src/components/dashboard/Sidebar.tsx#L20) | Cannot verify next/image#default width, height |
| 8 | `NEXT-IMAGE-001` | [src/components/dashboard/TopBar.tsx:76](https://github.com/RvDstudio/nextjs_drizzle_better-auth/blob/8604b84eb208ececf11139f55a0c05fbeedb2fa6/src/components/dashboard/TopBar.tsx#L76) | Cannot verify next/image#default width, height |
| 9 | `NEXT-LINK-001` | [src/components/dashboard/MenuItem.tsx:63](https://github.com/RvDstudio/nextjs_drizzle_better-auth/blob/8604b84eb208ececf11139f55a0c05fbeedb2fa6/src/components/dashboard/MenuItem.tsx#L63) | Cannot verify next/link#default href, as |
| 10 | `NEXT-LINK-001` | [src/components/docs-sidebar.tsx:76](https://github.com/RvDstudio/nextjs_drizzle_better-auth/blob/8604b84eb208ececf11139f55a0c05fbeedb2fa6/src/components/docs-sidebar.tsx#L76) | Cannot verify next/link#default href, as |
| 11 | `NEXT-RSC-001` | [src/app/dashboard/extend/page.tsx:1](https://github.com/RvDstudio/nextjs_drizzle_better-auth/blob/8604b84eb208ececf11139f55a0c05fbeedb2fa6/src/app/dashboard/extend/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-RSC-001` | [src/app/dashboard/layout.tsx:1](https://github.com/RvDstudio/nextjs_drizzle_better-auth/blob/8604b84eb208ececf11139f55a0c05fbeedb2fa6/src/app/dashboard/layout.tsx#L1) | Unsupported view flow |
| 13 | `NEXT-RSC-001` | [src/app/dashboard/page.tsx:1](https://github.com/RvDstudio/nextjs_drizzle_better-auth/blob/8604b84eb208ececf11139f55a0c05fbeedb2fa6/src/app/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-RSC-001` | [src/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/RvDstudio/nextjs_drizzle_better-auth/blob/8604b84eb208ececf11139f55a0c05fbeedb2fa6/src/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unsupported view flow |
| 15 | `NEXT-SCRIPT-001` | [src/app/dashboard/layout.tsx:1](https://github.com/RvDstudio/nextjs_drizzle_better-auth/blob/8604b84eb208ececf11139f55a0c05fbeedb2fa6/src/app/dashboard/layout.tsx#L1) | Unsupported view flow |
| 16 | `NEXT-SCRIPT-001` | [src/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/RvDstudio/nextjs_drizzle_better-auth/blob/8604b84eb208ececf11139f55a0c05fbeedb2fa6/src/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unsupported view flow |
| 17 | `RHF-001` | [src/components/ui/form.tsx:39](https://github.com/RvDstudio/nextjs_drizzle_better-auth/blob/8604b84eb208ececf11139f55a0c05fbeedb2fa6/src/components/ui/form.tsx#L39) | Cannot verify react-hook-form#Controller render |
| 18 | `RHF-010` | [src/components/ui/form.tsx:39](https://github.com/RvDstudio/nextjs_drizzle_better-auth/blob/8604b84eb208ececf11139f55a0c05fbeedb2fa6/src/components/ui/form.tsx#L39) | Cannot verify react-hook-form#Controller name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.2.5 | 0 | 83 | 16 | 455 |
| `react` | 19.1.0 | 0 | 94 | 0 | 0 |
| `drizzle-orm` | 0.41.0 | 0 | 0 | 0 | 4 |
| `zod` | 3.24.2 | 0 | 0 | 0 | 4 |
| `better-auth` | 1.2.5 | 0 | 2 | 0 | 1 |
| `resend` | 4.2.0 | 0 | 0 | 0 | 3 |
| `react-hook-form` | 7.55.0 | 0 | 0 | 2 | 0 |
| `pg` | 8.14.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.1.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **179** | **18** | **467** |

<details>
<summary>Results by rule (42 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 4 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 193 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 10 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 193 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 6 | 0 | 22 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 1 | 0 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 7 | 4 | 3 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 8 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 2 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 2 | 3 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 17 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 14 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 19 | 4 | 3 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 15 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 2 | 11 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 5 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 46 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 14 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 23 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 0 | 0 | 1 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 0 | 1 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 0 | 0 | 1 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 3 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 0.41.0 (rules cover 0.x), `resend` 4.2.0 (rules cover 6.x), `zod` 3.24.2 (rules cover 4.x).
- **No matching code.** The rules for `pg`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@babel/preset-typescript`, `@better-auth/cli`, `@eslint/eslintrc`, `@neondatabase/serverless`, `@radix-ui/react-avatar`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-scroll-area`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-config-next`, `generate`, `gsap`, `lucide-react`, `next-themes`, `nextra`, `nextra-theme-docs`, `recharts`, `remark`, `remark-html`, `sonner`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/RvDstudio/nextjs_drizzle_better-auth.git
cd nextjs_drizzle_better-auth
git checkout 8604b84eb208ececf11139f55a0c05fbeedb2fa6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
