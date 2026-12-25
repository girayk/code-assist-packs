# 4cecoder/topster

The scan reported no problems. 10 of the 170 checks stayed open.

| | |
|---|---|
| Project | [4cecoder/topster](https://github.com/4cecoder/topster), "Stream movies and TV shows from the command line with MCP support" |
| Commit | [`aa9b0b1`](https://github.com/4cecoder/topster/tree/aa9b0b1e557489623106c00037aa292f0f7efc2b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 77 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 170 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 65 | The code follows the rule |
| Open | 10 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 95 | The rule does not concern this place or the installed version |
| **Total** | **170** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [4cecoder__topster.csv](4cecoder__topster.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 5 | Another function builds it. |
| The call cannot be followed | 5 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **10** | |

<details>
<summary>All 10 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-HANDLER-001` | [site/app/api/proxy/route.ts:3](https://github.com/4cecoder/topster/blob/aa9b0b1e557489623106c00037aa292f0f7efc2b/site/app/api/proxy/route.ts#L3) | Unresolved result flow for GET |
| 2 | `NEXT-HANDLER-001` | [site/app/api/tv/devices/route.ts:7](https://github.com/4cecoder/topster/blob/aa9b0b1e557489623106c00037aa292f0f7efc2b/site/app/api/tv/devices/route.ts#L7) | Unresolved result flow for GET |
| 3 | `NEXT-HANDLER-001` | [site/app/api/tv/devices/route.ts:16](https://github.com/4cecoder/topster/blob/aa9b0b1e557489623106c00037aa292f0f7efc2b/site/app/api/tv/devices/route.ts#L16) | Unresolved result flow for POST |
| 4 | `NEXT-HANDLER-001` | [site/app/api/tv/devices/route.ts:48](https://github.com/4cecoder/topster/blob/aa9b0b1e557489623106c00037aa292f0f7efc2b/site/app/api/tv/devices/route.ts#L48) | Unresolved result flow for DELETE |
| 5 | `NEXT-HANDLER-001` | [site/app/api/tv/heartbeat/route.ts:6](https://github.com/4cecoder/topster/blob/aa9b0b1e557489623106c00037aa292f0f7efc2b/site/app/api/tv/heartbeat/route.ts#L6) | Unresolved result flow for POST |
| 6 | `NEXT-ISR-001` | [site/app/api/proxy/route.ts:3](https://github.com/4cecoder/topster/blob/aa9b0b1e557489623106c00037aa292f0f7efc2b/site/app/api/proxy/route.ts#L3) | Unsupported invocation path |
| 7 | `NEXT-ISR-001` | [site/app/api/tv/devices/route.ts:7](https://github.com/4cecoder/topster/blob/aa9b0b1e557489623106c00037aa292f0f7efc2b/site/app/api/tv/devices/route.ts#L7) | Unresolved invocation target |
| 8 | `NEXT-ISR-001` | [site/app/api/tv/devices/route.ts:16](https://github.com/4cecoder/topster/blob/aa9b0b1e557489623106c00037aa292f0f7efc2b/site/app/api/tv/devices/route.ts#L16) | Unsupported invocation path |
| 9 | `NEXT-ISR-001` | [site/app/api/tv/devices/route.ts:48](https://github.com/4cecoder/topster/blob/aa9b0b1e557489623106c00037aa292f0f7efc2b/site/app/api/tv/devices/route.ts#L48) | Unsupported invocation path |
| 10 | `NEXT-ISR-001` | [site/app/api/tv/heartbeat/route.ts:6](https://github.com/4cecoder/topster/blob/aa9b0b1e557489623106c00037aa292f0f7efc2b/site/app/api/tv/heartbeat/route.ts#L6) | Unsupported invocation path |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.0 | 0 | 50 | 10 | 94 |
| `react` | 19.2.1, 19.2.3 | 0 | 14 | 0 | 0 |
| `drizzle-orm` | 0.45.0 | 0 | 1 | 0 | 0 |
| `elysia` | 1.4.18 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **65** | **10** | **95** |

<details>
<summary>Results by rule (29 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 1 | 0 | 0 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 10 | 0 | 24 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 7 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 34 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 8 | 0 | 2 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 0 | 4 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 3 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 5 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 5 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 10 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 5 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 4 | 0 | 4 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 5 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 8 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 4 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 6 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 7 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 34 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@elysiajs/cors`, `@modelcontextprotocol/sdk`, `@radix-ui/react-dialog`, `@radix-ui/react-select`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@tailwindcss/postcss`, `@types/bun`, `@types/crypto-js`, `@types/node`, `@types/react`, `@types/react-dom`, `canary`, `chalk`, `cheerio`, `class-variance-authority`, `clsx`, `commander`, `crypto-js`, `drizzle-kit`, `eslint`, `eslint-config-next`, `hls.js`, `ink`, `ink-big-text`, `ink-gradient`, `ink-select-input`, `ink-spinner`, `ink-text-input`, `lucide-react`, `react-devtools-core`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/4cecoder/topster.git
cd topster
git checkout aa9b0b1e557489623106c00037aa292f0f7efc2b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
