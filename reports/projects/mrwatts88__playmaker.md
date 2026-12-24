# mrwatts88/playmaker

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [mrwatts88/playmaker](https://github.com/mrwatts88/playmaker) |
| Commit | [`a678a04`](https://github.com/mrwatts88/playmaker/tree/a678a04ed8fa6cb45ab075472f32130ae58756e0) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 71 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 606 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 93 | The code follows the rule |
| Open | 15 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 497 | The rule does not concern this place or the installed version |
| **Total** | **606** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mrwatts88__playmaker.csv](mrwatts88__playmaker.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `NEXT-HANDLER-001`, 1 place

| | |
|---|---|
| Rule | `NEXT-HANDLER-001` ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520)) |
| Severity | Warning, because this version of the library was not reviewed for the rule |
| Library | `next` 15.3.1 |
| Review | Not reviewed |

**Problem.** Unsupported result for GET.

**Fix.** Return a Response or NextResponse from the handler.

<details>
<summary>The place</summary>

- [app/api/contestants/\[id\]/route.ts:1](https://github.com/mrwatts88/playmaker/blob/a678a04ed8fa6cb45ab075472f32130ae58756e0/app/api/contestants/%5Bid%5D/route.ts#L1)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 15 | Another function builds it. |
| **Total** | **15** | |

<details>
<summary>All 15 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-HANDLER-001` | [app/api/contestants/\[id\]/boost/route.ts:36](https://github.com/mrwatts88/playmaker/blob/a678a04ed8fa6cb45ab075472f32130ae58756e0/app/api/contestants/%5Bid%5D/boost/route.ts#L36) | Unresolved result flow for GET |
| 2 | `NEXT-HANDLER-001` | [app/api/contestants/\[id\]/boost/route.ts:92](https://github.com/mrwatts88/playmaker/blob/a678a04ed8fa6cb45ab075472f32130ae58756e0/app/api/contestants/%5Bid%5D/boost/route.ts#L92) | Unresolved result flow for DELETE |
| 3 | `NEXT-HANDLER-001` | [app/api/contestants/\[id\]/buy-boost/route.ts:51](https://github.com/mrwatts88/playmaker/blob/a678a04ed8fa6cb45ab075472f32130ae58756e0/app/api/contestants/%5Bid%5D/buy-boost/route.ts#L51) | Unresolved result flow for POST |
| 4 | `NEXT-HANDLER-001` | [app/api/contests/\[id\]/events/route.ts:36](https://github.com/mrwatts88/playmaker/blob/a678a04ed8fa6cb45ab075472f32130ae58756e0/app/api/contests/%5Bid%5D/events/route.ts#L36) | Unresolved result flow for GET |
| 5 | `NEXT-HANDLER-001` | [app/api/contests/\[id\]/game-events/route.ts:8](https://github.com/mrwatts88/playmaker/blob/a678a04ed8fa6cb45ab075472f32130ae58756e0/app/api/contests/%5Bid%5D/game-events/route.ts#L8) | Unresolved result flow for POST |
| 6 | `NEXT-HANDLER-001` | [app/api/contests/\[id\]/game/route.ts:38](https://github.com/mrwatts88/playmaker/blob/a678a04ed8fa6cb45ab075472f32130ae58756e0/app/api/contests/%5Bid%5D/game/route.ts#L38) | Unresolved result flow for GET |
| 7 | `NEXT-HANDLER-001` | [app/api/contests/\[id\]/route.ts:31](https://github.com/mrwatts88/playmaker/blob/a678a04ed8fa6cb45ab075472f32130ae58756e0/app/api/contests/%5Bid%5D/route.ts#L31) | Unresolved result flow for GET |
| 8 | `NEXT-HANDLER-001` | [app/api/contests/\[id\]/teams/route.ts:31](https://github.com/mrwatts88/playmaker/blob/a678a04ed8fa6cb45ab075472f32130ae58756e0/app/api/contests/%5Bid%5D/teams/route.ts#L31) | Unresolved result flow for GET |
| 9 | `NEXT-HANDLER-001` | [app/api/contests/\[id\]/user/\[userId\]/route.ts:45](https://github.com/mrwatts88/playmaker/blob/a678a04ed8fa6cb45ab075472f32130ae58756e0/app/api/contests/%5Bid%5D/user/%5BuserId%5D/route.ts#L45) | Unresolved result flow for POST |
| 10 | `NEXT-HANDLER-001` | [app/api/contests/route.ts:37](https://github.com/mrwatts88/playmaker/blob/a678a04ed8fa6cb45ab075472f32130ae58756e0/app/api/contests/route.ts#L37) | Unresolved result flow for GET |
| 11 | `NEXT-HANDLER-001` | [app/api/contests/route.ts:122](https://github.com/mrwatts88/playmaker/blob/a678a04ed8fa6cb45ab075472f32130ae58756e0/app/api/contests/route.ts#L122) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [app/api/games/route.ts:20](https://github.com/mrwatts88/playmaker/blob/a678a04ed8fa6cb45ab075472f32130ae58756e0/app/api/games/route.ts#L20) | Unresolved result flow for GET |
| 13 | `NEXT-HANDLER-001` | [app/api/swagger/route.ts:5](https://github.com/mrwatts88/playmaker/blob/a678a04ed8fa6cb45ab075472f32130ae58756e0/app/api/swagger/route.ts#L5) | Unresolved result for GET |
| 14 | `NEXT-HANDLER-001` | [app/api/users/\[id\]/route.ts:27](https://github.com/mrwatts88/playmaker/blob/a678a04ed8fa6cb45ab075472f32130ae58756e0/app/api/users/%5Bid%5D/route.ts#L27) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [app/api/users/route.ts:33](https://github.com/mrwatts88/playmaker/blob/a678a04ed8fa6cb45ab075472f32130ae58756e0/app/api/users/route.ts#L33) | Unresolved result flow for POST |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.3.1 | 1 | 71 | 15 | 289 |
| `drizzle-orm` | 0.42.0 | 0 | 0 | 0 | 188 |
| `react` | 19.1.0 | 0 | 22 | 0 | 0 |
| `zod` | 3.24.3 | 0 | 0 | 0 | 20 |
| `pg` | 8.14.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.1.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.4 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **93** | **15** | **497** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 11 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 0 | 0 | 8 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 0 | 0 | 3 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 0 | 0 | 76 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 0 | 28 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 0 | 0 | 5 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 0 | 0 | 57 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 101 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 20 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 101 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 14 | 0 | 0 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 0 | 7 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 3 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 1 | 0 | 15 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 5 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 16 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 5 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 7 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 21 | 0 | 7 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 16 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 21 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 6 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 9 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 9 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 7 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 2 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 10 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 0.42.0 (rules cover 0.x), `zod` 3.24.3 (rules cover 4.x).
- **No matching code.** The rules for `pg`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `react-hook-form`, `yup`, so their rules did not run.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@hookform/resolvers`, `@jest/globals`, `@neondatabase/serverless`, `@radix-ui/react-tooltip`, `@tailwindcss/postcss`, `@types/jest`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/swagger-jsdoc`, `@types/swagger-ui-express`, `@types/swagger-ui-react`, `cookies-next`, `cross-env`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-config-next`, `jest`, `lucide-react`, `nanoid`, `postgres`, `react-icons`, `react-select`, `react-toastify`, `swagger-jsdoc`, `swagger-ui-express`, `swagger-ui-react`, `swr`, `ts-jest`, `ts-node`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mrwatts88/playmaker.git
cd playmaker
git checkout a678a04ed8fa6cb45ab075472f32130ae58756e0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
