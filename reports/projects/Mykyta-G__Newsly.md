# Mykyta-G/Newsly

The scan reported no problems. 29 of the 324 checks stayed open.

| | |
|---|---|
| Project | [Mykyta-G/Newsly](https://github.com/Mykyta-G/Newsly) |
| Commit | [`94a71b6`](https://github.com/Mykyta-G/Newsly/tree/94a71b6e371b7458e5951382ddded7af0672ffb6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 28 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 324 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 105 | The code follows the rule |
| Open | 29 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 190 | The rule does not concern this place or the installed version |
| **Total** | **324** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Mykyta-G__Newsly.csv](Mykyta-G__Newsly.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 14 | Another function builds it. |
| The call cannot be followed | 14 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **29** | |

<details>
<summary>All 29 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-HANDLER-001` | [src/app/api/auth/callback/route.ts:8](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/auth/callback/route.ts#L8) | Unresolved result flow for GET |
| 2 | `NEXT-HANDLER-001` | [src/app/api/auth/login/route.ts:5](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/auth/login/route.ts#L5) | Unresolved result flow for GET |
| 3 | `NEXT-HANDLER-001` | [src/app/api/auth/logout/route.ts:3](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/auth/logout/route.ts#L3) | Unresolved result flow for POST |
| 4 | `NEXT-HANDLER-001` | [src/app/api/cron/weekly/route.ts:13](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/cron/weekly/route.ts#L13) | Unresolved result flow for GET |
| 5 | `NEXT-HANDLER-001` | [src/app/api/draft/approve/route.ts:7](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/draft/approve/route.ts#L7) | Unresolved result flow for POST |
| 6 | `NEXT-HANDLER-001` | [src/app/api/draft/route.ts:10](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/draft/route.ts#L10) | Unresolved result flow for POST |
| 7 | `NEXT-HANDLER-001` | [src/app/api/draft/test/route.ts:6](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/draft/test/route.ts#L6) | Unresolved result flow for POST |
| 8 | `NEXT-HANDLER-001` | [src/app/api/letters/route.ts:57](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/letters/route.ts#L57) | Unresolved result flow for GET |
| 9 | `NEXT-HANDLER-001` | [src/app/api/me/route.ts:14](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/me/route.ts#L14) | Unresolved result flow for GET |
| 10 | `NEXT-HANDLER-001` | [src/app/api/me/route.ts:33](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/me/route.ts#L33) | Unresolved result flow for PATCH |
| 11 | `NEXT-HANDLER-001` | [src/app/api/me/route.ts:65](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/me/route.ts#L65) | Unresolved result flow for DELETE |
| 12 | `NEXT-HANDLER-001` | [src/app/api/repos/route.ts:5](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/repos/route.ts#L5) | Unresolved result flow for GET |
| 13 | `NEXT-HANDLER-001` | [src/app/api/unsubscribe/route.ts:4](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/unsubscribe/route.ts#L4) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [src/app/api/unsubscribe/route.ts:4](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/unsubscribe/route.ts#L4) | Unresolved result flow for POST |
| 15 | `NEXT-ISR-001` | [src/app/api/auth/callback/route.ts:8](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/auth/callback/route.ts#L8) | Unresolved invocation target |
| 16 | `NEXT-ISR-001` | [src/app/api/auth/login/route.ts:5](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/auth/login/route.ts#L5) | Unresolved invocation target |
| 17 | `NEXT-ISR-001` | [src/app/api/auth/logout/route.ts:3](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/auth/logout/route.ts#L3) | Unresolved invocation target |
| 18 | `NEXT-ISR-001` | [src/app/api/cron/weekly/route.ts:13](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/cron/weekly/route.ts#L13) | Unresolved invocation target |
| 19 | `NEXT-ISR-001` | [src/app/api/draft/approve/route.ts:7](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/draft/approve/route.ts#L7) | Unresolved invocation target |
| 20 | `NEXT-ISR-001` | [src/app/api/draft/route.ts:10](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/draft/route.ts#L10) | Unresolved invocation target |
| 21 | `NEXT-ISR-001` | [src/app/api/draft/test/route.ts:6](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/draft/test/route.ts#L6) | Unresolved invocation target |
| 22 | `NEXT-ISR-001` | [src/app/api/letters/route.ts:57](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/letters/route.ts#L57) | Unresolved invocation target |
| 23 | `NEXT-ISR-001` | [src/app/api/me/route.ts:14](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/me/route.ts#L14) | Unresolved invocation target |
| 24 | `NEXT-ISR-001` | [src/app/api/me/route.ts:33](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/me/route.ts#L33) | Unresolved invocation target |
| 25 | `NEXT-ISR-001` | [src/app/api/me/route.ts:65](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/me/route.ts#L65) | Unresolved invocation target |
| 26 | `NEXT-ISR-001` | [src/app/api/repos/route.ts:5](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/repos/route.ts#L5) | Unresolved invocation target |
| 27 | `NEXT-ISR-001` | [src/app/api/unsubscribe/route.ts:15](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/unsubscribe/route.ts#L15) | Unresolved invocation target |
| 28 | `NEXT-ISR-001` | [src/app/api/unsubscribe/route.ts:17](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/app/api/unsubscribe/route.ts#L17) | Unresolved invocation target |
| 29 | `RESEND-004` | [src/lib/email.ts:8](https://github.com/Mykyta-G/Newsly/blob/94a71b6e371b7458e5951382ddded7af0672ffb6/src/lib/email.ts#L8) | Unresolved argument of resend#Resend |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.2 | 0 | 63 | 28 | 189 |
| `zod` | 4.6.7 | 0 | 32 | 0 | 0 |
| `react` | 19.3.0 | 0 | 7 | 0 | 0 |
| `openai` | 7.34.0 | 0 | 2 | 0 | 1 |
| `resend` | 6.33.0 | 0 | 1 | 1 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **105** | **29** | **190** |

<details>
<summary>Results by rule (35 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 80 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 13 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 80 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 6 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 2 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 14 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 14 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 3 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 25 | 0 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 14 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 14 | 0 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 0 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4 | 0 | 0 |
| [`RESEND-003`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/batch/batch.ts#L15-L55) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 6 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 19 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 9 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tailwindcss/turbopack`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/blob`, `eslint`, `eslint-config-next`, `octokit`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Mykyta-G/Newsly.git
cd Newsly
git checkout 94a71b6e371b7458e5951382ddded7af0672ffb6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
