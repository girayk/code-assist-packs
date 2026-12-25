# kwy404/Raiko.js

The scan reported no problems. 2 of the 39 checks stayed open.

| | |
|---|---|
| Project | [kwy404/Raiko.js](https://github.com/kwy404/Raiko.js), "The full stack TypeScript framework: Next.js style app router, server components, typed API, WebSockets with encryption, auth, admin and email. Runs on Bun, Node, Deno, Cloudflare Workers and Vercel." |
| Commit | [`efbb18f`](https://github.com/kwy404/Raiko.js/tree/efbb18fc437339d1507356ed888c7e5d11bd627c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 107 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 39 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 7 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 30 | The rule does not concern this place or the installed version |
| **Total** | **39** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [kwy404__Raiko.js.csv](kwy404__Raiko.js.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [bench/ssr/next/app/page.js:1](https://github.com/kwy404/Raiko.js/blob/efbb18fc437339d1507356ed888c7e5d11bd627c/bench/ssr/next/app/page.js#L1) | Unresolved nested view calls |
| 2 | `NEXT-RSC-001` | [bench/ssr/next/app/page.js:1](https://github.com/kwy404/Raiko.js/blob/efbb18fc437339d1507356ed888c7e5d11bd627c/bench/ssr/next/app/page.js#L1) | Unresolved nested view calls |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.1.6 | 0 | 7 | 2 | 23 |
| `react` | 18.3.1, 19.0.0 | 0 | 0 | 0 | 6 |
| `vite` | 5.4.11 | 0 | 0 | 0 | 1 |
| `elysia` | 1.4.30 | 0 | 0 | 0 | 0 |
| `hono` | 4.13.14 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.0.0 | 0 | 0 | 0 | 0 |
| `valibot` | 1.0.0 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.13 | 0 | 0 | 0 | 0 |
| `zod` | 3.23.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **7** | **2** | **30** |

<details>
<summary>Results by rule (22 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 4 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 1 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 4 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 1 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 1 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 2 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 1 | 1 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 2 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 2 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 4 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.14 (rules cover 5.x), `react` 18.3.1 (rules cover 19.x), `vite` 5.4.11 (rules cover 8.x), `zod` 3.23.8 (rules cover 4.x).
- **No matching code.** The rules for `elysia`, `react-dom`, `valibot`, `vue` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/bun`, `@types/node`, `@types/react`, `autocannon`, `fast-check`, `glyphfox`, `marked`, `terser`, `tsup`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/kwy404/Raiko.js.git
cd Raiko.js
git checkout efbb18fc437339d1507356ed888c7e5d11bd627c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
