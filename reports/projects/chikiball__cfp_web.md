# chikiball/cfp_web

The scan reported no problems. 22 of the 618 checks stayed open.

| | |
|---|---|
| Project | [chikiball/cfp_web](https://github.com/chikiball/cfp_web) |
| Commit | [`b872e94`](https://github.com/chikiball/cfp_web/tree/b872e943ea8d43dd68c9afc4d1f73c514fc69899) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 68 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 618 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 206 | The code follows the rule |
| Open | 22 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 390 | The rule does not concern this place or the installed version |
| **Total** | **618** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [chikiball__cfp_web.csv](chikiball__cfp_web.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 16 | Another function builds it. |
| The rendered output cannot be read | 6 | It comes from other components or from a condition. |
| **Total** | **22** | |

<details>
<summary>All 22 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [src/app/chat/\[id\]/page.tsx:1](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/chat/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [src/app/page.tsx:1](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [src/app/portfolio/page.tsx:1](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/portfolio/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-HANDLER-001` | [src/app/api/auth/route.ts:52](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/api/auth/route.ts#L52) | Unresolved result flow for POST |
| 5 | `NEXT-HANDLER-001` | [src/app/api/auth/route.ts:107](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/api/auth/route.ts#L107) | Unresolved result flow for GET |
| 6 | `NEXT-HANDLER-001` | [src/app/api/auth/signout/route.ts:10](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/api/auth/signout/route.ts#L10) | Unresolved result flow for POST |
| 7 | `NEXT-HANDLER-001` | [src/app/api/chat/route.ts:19](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/api/chat/route.ts#L19) | Unresolved result flow for POST |
| 8 | `NEXT-HANDLER-001` | [src/app/api/conversations/\[id\]/route.ts:17](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/api/conversations/%5Bid%5D/route.ts#L17) | Unresolved result flow for GET |
| 9 | `NEXT-HANDLER-001` | [src/app/api/conversations/\[id\]/route.ts:35](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/api/conversations/%5Bid%5D/route.ts#L35) | Unresolved result flow for PATCH |
| 10 | `NEXT-HANDLER-001` | [src/app/api/conversations/\[id\]/route.ts:51](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/api/conversations/%5Bid%5D/route.ts#L51) | Unresolved result flow for DELETE |
| 11 | `NEXT-HANDLER-001` | [src/app/api/conversations/route.ts:7](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/api/conversations/route.ts#L7) | Unresolved result flow for GET |
| 12 | `NEXT-HANDLER-001` | [src/app/api/conversations/route.ts:16](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/api/conversations/route.ts#L16) | Unresolved result flow for POST |
| 13 | `NEXT-HANDLER-001` | [src/app/api/documents/\[id\]/route.ts:18](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/api/documents/%5Bid%5D/route.ts#L18) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [src/app/api/health/route.ts:18](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/api/health/route.ts#L18) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [src/app/api/holdings/route.ts:8](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/api/holdings/route.ts#L8) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [src/app/api/holdings/route.ts:21](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/api/holdings/route.ts#L21) | Unresolved result flow for PUT |
| 17 | `NEXT-HANDLER-001` | [src/app/api/profile/route.ts:8](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/api/profile/route.ts#L8) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [src/app/api/profile/route.ts:17](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/api/profile/route.ts#L17) | Unresolved result flow for PATCH |
| 19 | `NEXT-HANDLER-001` | [src/app/api/uploads/route.ts:18](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/api/uploads/route.ts#L18) | Unresolved result flow for POST |
| 20 | `NEXT-RSC-001` | [src/app/chat/\[id\]/page.tsx:1](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/chat/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-RSC-001` | [src/app/page.tsx:1](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/page.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-RSC-001` | [src/app/portfolio/page.tsx:1](https://github.com/chikiball/cfp_web/blob/b872e943ea8d43dd68c9afc4d1f73c514fc69899/src/app/portfolio/page.tsx#L1) | Unresolved nested view calls |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.23 | 0 | 72 | 22 | 378 |
| `zod` | 4.4.3 | 0 | 112 | 0 | 0 |
| `react` | 19.2.8 | 0 | 16 | 0 | 0 |
| `vitest` | 3.2.7 | 0 | 0 | 0 | 10 |
| `jose` | 6.2.9 | 0 | 3 | 0 | 0 |
| `openai` | 7.5.0 | 0 | 3 | 0 | 0 |
| `@anthropic-ai/sdk` | 0.70.1 | 0 | 0 | 0 | 2 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **206** | **22** | **390** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 1 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 152 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 15 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 152 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 12 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 3 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 4 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 16 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 16 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 8 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 6 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 35 | 3 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 16 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 16 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 5 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 11 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 8 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 3 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 26 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 12 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 65 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.70.1 (rules cover 1.x), `vitest` 3.2.7 (rules cover 5.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@tailwindcss/postcss`, `@types/node`, `@types/pdfkit`, `@types/react`, `@types/react-dom`, `bcryptjs`, `eslint`, `eslint-config-next`, `exceljs`, `google-auth-library`, `pdfkit`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/chikiball/cfp_web.git
cd cfp_web
git checkout b872e943ea8d43dd68c9afc4d1f73c514fc69899
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
