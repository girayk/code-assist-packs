# kapishdima/penal

The scan reported no problems. 15 of the 1,056 checks stayed open.

| | |
|---|---|
| Project | [kapishdima/penal](https://github.com/kapishdima/penal) |
| Commit | [`4c992c2`](https://github.com/kapishdima/penal/tree/4c992c24caedf6f9b2f27195042756a89aee141b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 156 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,056 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 129 | The code follows the rule |
| Open | 15 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 912 | The rule does not concern this place or the installed version |
| **Total** | **1,056** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [kapishdima__penal.csv](kapishdima__penal.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 6 | Another function builds it. |
| The call cannot be followed | 6 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **15** | |

<details>
<summary>All 15 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/kapishdima/penal/blob/4c992c24caedf6f9b2f27195042756a89aee141b/app/layout.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-HANDLER-001` | [app/api/auth/\[...all\]/route.ts:17](https://github.com/kapishdima/penal/blob/4c992c24caedf6f9b2f27195042756a89aee141b/app/api/auth/%5B...all%5D/route.ts#L17) | Unresolved result for GET |
| 3 | `NEXT-HANDLER-001` | [app/api/auth/\[...all\]/route.ts:21](https://github.com/kapishdima/penal/blob/4c992c24caedf6f9b2f27195042756a89aee141b/app/api/auth/%5B...all%5D/route.ts#L21) | Unresolved result for POST |
| 4 | `NEXT-HANDLER-001` | [app/api/github/contributions/route.ts:29](https://github.com/kapishdima/penal/blob/4c992c24caedf6f9b2f27195042756a89aee141b/app/api/github/contributions/route.ts#L29) | Unresolved result flow for GET |
| 5 | `NEXT-HANDLER-001` | [app/api/github/notifications/route.ts:10](https://github.com/kapishdima/penal/blob/4c992c24caedf6f9b2f27195042756a89aee141b/app/api/github/notifications/route.ts#L10) | Unresolved result flow for GET |
| 6 | `NEXT-HANDLER-001` | [app/api/github/notifications/route.ts:93](https://github.com/kapishdima/penal/blob/4c992c24caedf6f9b2f27195042756a89aee141b/app/api/github/notifications/route.ts#L93) | Unresolved result flow for PATCH |
| 7 | `NEXT-HANDLER-001` | [app/api/github/public-contributions/\[username\]/route.ts:22](https://github.com/kapishdima/penal/blob/4c992c24caedf6f9b2f27195042756a89aee141b/app/api/github/public-contributions/%5Busername%5D/route.ts#L22) | Unresolved result flow for GET |
| 8 | `NEXT-ISR-001` | [app/api/auth/\[...all\]/route.ts:16](https://github.com/kapishdima/penal/blob/4c992c24caedf6f9b2f27195042756a89aee141b/app/api/auth/%5B...all%5D/route.ts#L16) | Unresolved invocation target |
| 9 | `NEXT-ISR-001` | [app/api/auth/\[...all\]/route.ts:20](https://github.com/kapishdima/penal/blob/4c992c24caedf6f9b2f27195042756a89aee141b/app/api/auth/%5B...all%5D/route.ts#L20) | Unresolved invocation target |
| 10 | `NEXT-ISR-001` | [app/api/github/contributions/route.ts:29](https://github.com/kapishdima/penal/blob/4c992c24caedf6f9b2f27195042756a89aee141b/app/api/github/contributions/route.ts#L29) | Unresolved invocation target |
| 11 | `NEXT-ISR-001` | [app/api/github/notifications/route.ts:10](https://github.com/kapishdima/penal/blob/4c992c24caedf6f9b2f27195042756a89aee141b/app/api/github/notifications/route.ts#L10) | Unresolved invocation target |
| 12 | `NEXT-ISR-001` | [app/api/github/notifications/route.ts:93](https://github.com/kapishdima/penal/blob/4c992c24caedf6f9b2f27195042756a89aee141b/app/api/github/notifications/route.ts#L93) | Unresolved invocation target |
| 13 | `NEXT-ISR-001` | [app/api/github/public-contributions/\[username\]/route.ts:22](https://github.com/kapishdima/penal/blob/4c992c24caedf6f9b2f27195042756a89aee141b/app/api/github/public-contributions/%5Busername%5D/route.ts#L22) | Unresolved invocation target |
| 14 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/kapishdima/penal/blob/4c992c24caedf6f9b2f27195042756a89aee141b/app/layout.tsx#L1) | Unresolved nested view calls |
| 15 | `REACT-022` | [hooks/use-event-listener.ts:10](https://github.com/kapishdima/penal/blob/4c992c24caedf6f9b2f27195042756a89aee141b/hooks/use-event-listener.ts#L10) | Unresolved argument of react#useEffectEvent |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.2 | 0 | 39 | 14 | 911 |
| `react` | 19.2.4 | 0 | 84 | 1 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 4 | 0 | 0 |
| `better-auth` | 1.5.6 | 0 | 2 | 0 | 1 |
| `date-fns` | 4.1.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **129** | **15** | **912** |

<details>
<summary>Results by rule (33 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 4 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 437 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 8 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 437 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 6 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 1 | 3 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 4 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 6 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 6 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 4 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 5 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 9 | 1 | 3 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 6 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 9 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 4 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 5 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 17 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 8 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 54 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `date-fns`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@biomejs/biome`, `@dnd-kit/core`, `@dnd-kit/utilities`, `@hugeicons/core-free-icons`, `@hugeicons/react`, `@neondatabase/serverless`, `@radix-ui/react-slot`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `class-variance-authority`, `clsx`, `cmdk`, `drizzle-kit`, `embla-carousel-react`, `input-otp`, `jotai`, `next-themes`, `react-day-picker`, `react-markdown`, `react-resizable-panels`, `recharts`, `shadcn`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/kapishdima/penal.git
cd penal
git checkout 4c992c24caedf6f9b2f27195042756a89aee141b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
