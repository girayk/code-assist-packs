# nirnejak/nextjs-typescript-saas

The scan reported no problems. 11 of the 70 checks stayed open.

| | |
|---|---|
| Project | [nirnejak/nextjs-typescript-saas](https://github.com/nirnejak/nextjs-typescript-saas), "Next.js SaaS starter with Better Auth, Drizzle, Polar, Resend, PostHog and Sentry" |
| Commit | [`7abdd0a`](https://github.com/nirnejak/nextjs-typescript-saas/tree/7abdd0a7dc8f9533d7946702f72d259286c957bd) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 67 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 70 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 57 | The code follows the rule |
| Open | 11 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **70** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nirnejak__nextjs-typescript-saas.csv](nirnejak__nextjs-typescript-saas.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **11** | |

<details>
<summary>All 11 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [features/auth/server.ts:18](https://github.com/nirnejak/nextjs-typescript-saas/blob/7abdd0a7dc8f9533d7946702f72d259286c957bd/features/auth/server.ts#L18) | Cannot verify better-auth#betterAuth secret |
| 2 | `DRIZZLE-009` | [utils/rate-limit.ts:23](https://github.com/nirnejak/nextjs-typescript-saas/blob/7abdd0a7dc8f9533d7946702f72d259286c957bd/utils/rate-limit.ts#L23) | Cannot verify drizzle-orm/neon-http#drizzle target, set |
| 3 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/nirnejak/nextjs-typescript-saas/blob/7abdd0a7dc8f9533d7946702f72d259286c957bd/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 4 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/nirnejak/nextjs-typescript-saas/blob/7abdd0a7dc8f9533d7946702f72d259286c957bd/next.config.ts#L1) | Unresolved configuration field distDir |
| 5 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/nirnejak/nextjs-typescript-saas/blob/7abdd0a7dc8f9533d7946702f72d259286c957bd/next.config.ts#L1) | Unresolved configuration field basePath |
| 6 | `NEXT-EXPORT-001` | [next.config.ts:1](https://github.com/nirnejak/nextjs-typescript-saas/blob/7abdd0a7dc8f9533d7946702f72d259286c957bd/next.config.ts#L1) | Unresolved configuration combination |
| 7 | `NEXT-LINK-001` | [mdx-components.tsx:42](https://github.com/nirnejak/nextjs-typescript-saas/blob/7abdd0a7dc8f9533d7946702f72d259286c957bd/mdx-components.tsx#L42) | Cannot verify next/link#default href, as |
| 8 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/nirnejak/nextjs-typescript-saas/blob/7abdd0a7dc8f9533d7946702f72d259286c957bd/next.config.ts#L1) | Unresolved configuration combination |
| 9 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/nirnejak/nextjs-typescript-saas/blob/7abdd0a7dc8f9533d7946702f72d259286c957bd/next.config.ts#L1) | Unresolved configuration field target |
| 10 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/nirnejak/nextjs-typescript-saas/blob/7abdd0a7dc8f9533d7946702f72d259286c957bd/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 11 | `RESEND-004` | [features/email/send.ts:9](https://github.com/nirnejak/nextjs-typescript-saas/blob/7abdd0a7dc8f9533d7946702f72d259286c957bd/features/email/send.ts#L9) | A condition decides whether resend#Resend runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.45.4 | 0 | 25 | 1 | 0 |
| `zod` | 4.6.7 | 0 | 21 | 0 | 0 |
| `next` | 16.5.0 | 0 | 4 | 8 | 1 |
| `react` | 19.3.1 | 0 | 6 | 0 | 0 |
| `better-auth` | 1.7.29 | 0 | 1 | 1 | 1 |
| `resend` | 6.41.0 | 0 | 0 | 1 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **57** | **11** | **2** |

<details>
<summary>Results by rule (28 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 8 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-009`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 9 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-020`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 1 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 3 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 2 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 18 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@better-auth/passkey`, `@mdx-js/loader`, `@mdx-js/react`, `@neondatabase/serverless`, `@next/mdx`, `@polar-sh/better-auth`, `@polar-sh/sdk`, `@react-email/components`, `@react-email/ui`, `@sentry/nextjs`, `@shikijs/rehype`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@types/mdx`, `@types/node`, `@types/react`, `akar-icons`, `auth`, `babel-plugin-react-compiler`, `drizzle-kit`, `husky`, `knip`, `lint-staged`, `motion`, `oxfmt`, `oxlint`, `posthog-js`, `react-email`, `server-only`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nirnejak/nextjs-typescript-saas.git
cd nextjs-typescript-saas
git checkout 7abdd0a7dc8f9533d7946702f72d259286c957bd
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
