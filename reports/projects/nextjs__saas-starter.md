# nextjs/saas-starter

The scan reported no problems. 27 of the 492 checks stayed open.

| | |
|---|---|
| Project | [nextjs/saas-starter](https://github.com/nextjs/saas-starter) |
| Commit | [`6e33e58`](https://github.com/nextjs/saas-starter/tree/6e33e58b1e553a41fe22e6b941a7229a002de361) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 42 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 492 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 77 | The code follows the rule |
| Open | 27 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 388 | The rule does not concern this place or the installed version |
| **Total** | **492** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nextjs__saas-starter.csv](nextjs__saas-starter.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 13 | Another function builds it. |
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 6 | It comes from other components or from a condition. |
| **Total** | **27** | |

<details>
<summary>All 27 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-011` | [lib/auth/session.ts:26](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/lib/auth/session.ts#L26) | Unresolved argument of jose#SignJWT |
| 2 | `NEXT-ACTION-001` | [app/(login)/actions.ts:52](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/%28login%29/actions.ts#L52) | Unresolved use server contract |
| 3 | `NEXT-ACTION-001` | [app/(login)/actions.ts:109](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/%28login%29/actions.ts#L109) | Unresolved use server contract |
| 4 | `NEXT-ACTION-001` | [app/(login)/actions.ts:237](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/%28login%29/actions.ts#L237) | Unresolved use server contract |
| 5 | `NEXT-ACTION-001` | [app/(login)/actions.ts:295](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/%28login%29/actions.ts#L295) | Unresolved use server contract |
| 6 | `NEXT-ACTION-001` | [app/(login)/actions.ts:346](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/%28login%29/actions.ts#L346) | Unresolved use server contract |
| 7 | `NEXT-ACTION-001` | [app/(login)/actions.ts:365](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/%28login%29/actions.ts#L365) | Unresolved use server contract |
| 8 | `NEXT-ACTION-001` | [app/(login)/actions.ts:399](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/%28login%29/actions.ts#L399) | Unresolved use server contract |
| 9 | `NEXT-ACTION-001` | [lib/payments/actions.ts:7](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/lib/payments/actions.ts#L7) | Unresolved use server contract |
| 10 | `NEXT-ACTION-001` | [lib/payments/actions.ts:12](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/lib/payments/actions.ts#L12) | Unresolved use server contract |
| 11 | `NEXT-FETCH-001` | [app/(dashboard)/dashboard/activity/page.tsx:1](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/%28dashboard%29/dashboard/activity/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [app/(dashboard)/pricing/page.tsx:1](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/%28dashboard%29/pricing/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/layout.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-HANDLER-001` | [app/api/stripe/checkout/route.ts:9](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/api/stripe/checkout/route.ts#L9) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [app/api/stripe/webhook/route.ts:7](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/api/stripe/webhook/route.ts#L7) | Unresolved result flow for POST |
| 16 | `NEXT-HANDLER-001` | [app/api/team/route.ts:3](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/api/team/route.ts#L3) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [app/api/user/route.ts:3](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/api/user/route.ts#L3) | Unresolved result flow for GET |
| 18 | `NEXT-LINK-001` | [app/(dashboard)/dashboard/layout.tsx:52](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/%28dashboard%29/dashboard/layout.tsx#L52) | Cannot verify next/link#default href, as |
| 19 | `NEXT-RSC-001` | [app/(dashboard)/dashboard/activity/page.tsx:1](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/%28dashboard%29/dashboard/activity/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-RSC-001` | [app/(dashboard)/pricing/page.tsx:1](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/%28dashboard%29/pricing/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/layout.tsx#L1) | Unresolved nested view calls |
| 22 | `REACT-012` | [app/(dashboard)/dashboard/general/page.tsx:76](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/%28dashboard%29/dashboard/general/page.tsx#L76) | Unresolved argument of react#useActionState |
| 23 | `REACT-012` | [app/(dashboard)/dashboard/page.tsx:98](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/%28dashboard%29/dashboard/page.tsx#L98) | Unresolved argument of react#useActionState |
| 24 | `REACT-012` | [app/(dashboard)/dashboard/page.tsx:193](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/%28dashboard%29/dashboard/page.tsx#L193) | Unresolved argument of react#useActionState |
| 25 | `REACT-012` | [app/(dashboard)/dashboard/security/page.tsx:26](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/%28dashboard%29/dashboard/security/page.tsx#L26) | Unresolved argument of react#useActionState |
| 26 | `REACT-012` | [app/(dashboard)/dashboard/security/page.tsx:31](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/%28dashboard%29/dashboard/security/page.tsx#L31) | Unresolved argument of react#useActionState |
| 27 | `REACT-012` | [app/(login)/login.tsx:18](https://github.com/nextjs/saas-starter/blob/6e33e58b1e553a41fe22e6b941a7229a002de361/app/%28login%29/login.tsx#L18) | Unresolved argument of react#useActionState |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.6.0-canary.59 | 0 | 73 | 20 | 262 |
| `drizzle-orm` | 0.43.1 | 0 | 0 | 0 | 89 |
| `zod` | 3.24.4 | 0 | 0 | 0 | 21 |
| `stripe` | 18.1.0 | 0 | 0 | 0 | 16 |
| `react` | 19.1.0 | 0 | 2 | 6 | 0 |
| `jose` | 6.0.11 | 0 | 2 | 1 | 0 |
| `react-dom` | 19.1.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **77** | **27** | **388** |

<details>
<summary>Results by rule (51 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 5 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 0 | 0 | 5 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 56 |
| [`DRIZZLE-014`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 0 | 0 | 6 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 8 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 0 | 0 | 8 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 0 | 0 | 1 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 1 | 9 | 94 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 12 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 104 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 10 | 0 | 12 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 3 | 5 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 8 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 4 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 4 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 6 | 1 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 11 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 20 | 3 | 5 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 4 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 15 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 10 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 0 | 6 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 0 | 1 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 0 | 1 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 0 | 1 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 7 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 7 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 13 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 0.43.1 (rules cover 0.x), `stripe` 18.1.0 (rules cover 23.x), `zod` 3.24.4 (rules cover 4.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `autoprefixer`, `bcryptjs`, `class-variance-authority`, `clsx`, `dotenv`, `drizzle-kit`, `lucide-react`, `postcss`, `postgres`, `radix-ui`, `server-only`, `swr`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nextjs/saas-starter.git
cd saas-starter
git checkout 6e33e58b1e553a41fe22e6b941a7229a002de361
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
