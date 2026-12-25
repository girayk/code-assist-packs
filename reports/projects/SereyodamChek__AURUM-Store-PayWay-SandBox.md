# SereyodamChek/AURUM-Store-PayWay-SandBox

The scan reported no problems. 22 of the 244 checks stayed open.

| | |
|---|---|
| Project | [SereyodamChek/AURUM-Store-PayWay-SandBox](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox), "This is a Next.js project bootstrapped with create-next-app." |
| Commit | [`2416737`](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/tree/2416737dece88d0180059e21c363b9f76390b41a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 32 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 244 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 104 | The code follows the rule |
| Open | 22 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 118 | The rule does not concern this place or the installed version |
| **Total** | **244** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [SereyodamChek__AURUM-Store-PayWay-SandBox.csv](SereyodamChek__AURUM-Store-PayWay-SandBox.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 10 | Another function builds it. |
| The call cannot be followed | 10 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **22** | |

<details>
<summary>All 22 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-011` | [lib/db.ts:16](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/lib/db.ts#L16) | Cannot verify drizzle-orm/mysql2#drizzle mode |
| 2 | `DRIZZLE-018` | [app/api/payment/notify/route.js:39](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/payment/notify/route.js#L39) | A condition decides whether drizzle-orm/mysql2#drizzle runs |
| 3 | `NEXT-HANDLER-001` | [app/api/auth/login/route.js:8](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/auth/login/route.js#L8) | Unresolved result flow for POST |
| 4 | `NEXT-HANDLER-001` | [app/api/auth/logout/route.js:4](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/auth/logout/route.js#L4) | Unresolved result flow for POST |
| 5 | `NEXT-HANDLER-001` | [app/api/auth/register/route.js:8](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/auth/register/route.js#L8) | Unresolved result flow for POST |
| 6 | `NEXT-HANDLER-001` | [app/api/debug-env/route.js:5](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/debug-env/route.js#L5) | Unresolved result flow for GET |
| 7 | `NEXT-HANDLER-001` | [app/api/payment/create/route.js:58](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/payment/create/route.js#L58) | Unresolved result flow for POST |
| 8 | `NEXT-HANDLER-001` | [app/api/payment/notify/route.js:5](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/payment/notify/route.js#L5) | Unresolved result flow for POST |
| 9 | `NEXT-HANDLER-001` | [app/api/payment/status/route.js:7](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/payment/status/route.js#L7) | Unresolved result flow for GET |
| 10 | `NEXT-HANDLER-001` | [app/api/test/route.js:4](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/test/route.js#L4) | Unresolved result for GET |
| 11 | `NEXT-HANDLER-001` | [app/api/users/route.js:3](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/users/route.js#L3) | Unresolved result flow for GET |
| 12 | `NEXT-HANDLER-001` | [app/api/users/route.js:8](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/users/route.js#L8) | Unresolved result flow for POST |
| 13 | `NEXT-ISR-001` | [app/api/auth/login/route.js:8](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/auth/login/route.js#L8) | Unsupported invocation path |
| 14 | `NEXT-ISR-001` | [app/api/auth/logout/route.js:4](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/auth/logout/route.js#L4) | Unsupported invocation path |
| 15 | `NEXT-ISR-001` | [app/api/auth/register/route.js:8](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/auth/register/route.js#L8) | Unsupported invocation path |
| 16 | `NEXT-ISR-001` | [app/api/debug-env/route.js:5](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/debug-env/route.js#L5) | Unresolved invocation target |
| 17 | `NEXT-ISR-001` | [app/api/payment/create/route.js:58](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/payment/create/route.js#L58) | Unresolved invocation target |
| 18 | `NEXT-ISR-001` | [app/api/payment/notify/route.js:5](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/payment/notify/route.js#L5) | Unsupported invocation path |
| 19 | `NEXT-ISR-001` | [app/api/payment/status/route.js:7](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/payment/status/route.js#L7) | Unsupported invocation path |
| 20 | `NEXT-ISR-001` | [app/api/test/route.js:3](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/test/route.js#L3) | Unsupported invocation expression |
| 21 | `NEXT-ISR-001` | [app/api/users/route.js:3](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/users/route.js#L3) | Unresolved invocation target |
| 22 | `NEXT-ISR-001` | [app/api/users/route.js:8](https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox/blob/2416737dece88d0180059e21c363b9f76390b41a/app/api/users/route.js#L8) | Unresolved invocation target |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.1 | 0 | 55 | 20 | 117 |
| `drizzle-orm` | 0.45.2 | 0 | 31 | 2 | 1 |
| `react` | 19.2.4 | 0 | 14 | 0 | 0 |
| `mysql2` | 3.20.0 | 0 | 4 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **104** | **22** | **118** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-002`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-011`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql2/driver.ts#L80-L86) | 0 | 0 | 1 | 1 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 24 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 3 | 1 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 2 | 0 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 2 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 34 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 14 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 34 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 8 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 0 | 4 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 5 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 10 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 10 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 3 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 6 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 14 | 0 | 4 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 10 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 15 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 4 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 7 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `tailwindcss` 3.4.19 (rules cover 4.x).
- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `autoprefixer`, `bcrypt`, `drizzle-kit`, `eslint`, `eslint-config-next`, `postcss`, `qrcode.react`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/SereyodamChek/AURUM-Store-PayWay-SandBox.git
cd AURUM-Store-PayWay-SandBox
git checkout 2416737dece88d0180059e21c363b9f76390b41a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
