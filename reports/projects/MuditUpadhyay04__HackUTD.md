# MuditUpadhyay04/HackUTD

The scan reported no problems. 17 of the 1,206 checks stayed open.

| | |
|---|---|
| Project | [MuditUpadhyay04/HackUTD](https://github.com/MuditUpadhyay04/HackUTD) |
| Commit | [`179a5dc`](https://github.com/MuditUpadhyay04/HackUTD/tree/179a5dc7d9449c97c6643145ba60dce0cf6fc6cd) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 195 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,206 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 326 | The code follows the rule |
| Open | 17 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 863 | The rule does not concern this place or the installed version |
| **Total** | **1,206** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MuditUpadhyay04__HackUTD.csv](MuditUpadhyay04__HackUTD.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 5 | Another function builds it. |
| The call cannot be followed | 5 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **17** | |

<details>
<summary>All 17 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ELYSIA-002` | [apps/api/src/app.ts:98](https://github.com/MuditUpadhyay04/HackUTD/blob/179a5dc7d9449c97c6643145ba60dce0cf6fc6cd/apps/api/src/app.ts#L98) | Cannot verify elysia#sse retry |
| 2 | `ELYSIA-002` | [apps/api/src/app.ts:99](https://github.com/MuditUpadhyay04/HackUTD/blob/179a5dc7d9449c97c6643145ba60dce0cf6fc6cd/apps/api/src/app.ts#L99) | A condition decides whether elysia#sse runs |
| 3 | `NEXT-FETCH-001` | [frontend/src/app/how-it-works/page.tsx:1](https://github.com/MuditUpadhyay04/HackUTD/blob/179a5dc7d9449c97c6643145ba60dce0cf6fc6cd/frontend/src/app/how-it-works/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-HANDLER-001` | [frontend/src/app/api/backend/\[...path\]/route.ts:19](https://github.com/MuditUpadhyay04/HackUTD/blob/179a5dc7d9449c97c6643145ba60dce0cf6fc6cd/frontend/src/app/api/backend/%5B...path%5D/route.ts#L19) | Unresolved result flow for GET |
| 5 | `NEXT-HANDLER-001` | [frontend/src/app/api/backend/\[...path\]/route.ts:19](https://github.com/MuditUpadhyay04/HackUTD/blob/179a5dc7d9449c97c6643145ba60dce0cf6fc6cd/frontend/src/app/api/backend/%5B...path%5D/route.ts#L19) | Unresolved result flow for POST |
| 6 | `NEXT-HANDLER-001` | [frontend/src/app/api/demo/route.ts:21](https://github.com/MuditUpadhyay04/HackUTD/blob/179a5dc7d9449c97c6643145ba60dce0cf6fc6cd/frontend/src/app/api/demo/route.ts#L21) | Unresolved result flow for GET |
| 7 | `NEXT-HANDLER-001` | [frontend/src/app/api/demo/route.ts:21](https://github.com/MuditUpadhyay04/HackUTD/blob/179a5dc7d9449c97c6643145ba60dce0cf6fc6cd/frontend/src/app/api/demo/route.ts#L21) | Unresolved result flow for POST |
| 8 | `NEXT-HANDLER-001` | [frontend/src/app/api/ingest/route.ts:5](https://github.com/MuditUpadhyay04/HackUTD/blob/179a5dc7d9449c97c6643145ba60dce0cf6fc6cd/frontend/src/app/api/ingest/route.ts#L5) | Unresolved result flow for POST |
| 9 | `NEXT-ISR-001` | [frontend/src/app/api/backend/\[...path\]/route.ts:60](https://github.com/MuditUpadhyay04/HackUTD/blob/179a5dc7d9449c97c6643145ba60dce0cf6fc6cd/frontend/src/app/api/backend/%5B...path%5D/route.ts#L60) | Unresolved invocation target |
| 10 | `NEXT-ISR-001` | [frontend/src/app/api/backend/\[...path\]/route.ts:61](https://github.com/MuditUpadhyay04/HackUTD/blob/179a5dc7d9449c97c6643145ba60dce0cf6fc6cd/frontend/src/app/api/backend/%5B...path%5D/route.ts#L61) | Unresolved invocation target |
| 11 | `NEXT-ISR-001` | [frontend/src/app/api/demo/route.ts:42](https://github.com/MuditUpadhyay04/HackUTD/blob/179a5dc7d9449c97c6643145ba60dce0cf6fc6cd/frontend/src/app/api/demo/route.ts#L42) | Unsupported invocation path |
| 12 | `NEXT-ISR-001` | [frontend/src/app/api/demo/route.ts:43](https://github.com/MuditUpadhyay04/HackUTD/blob/179a5dc7d9449c97c6643145ba60dce0cf6fc6cd/frontend/src/app/api/demo/route.ts#L43) | Unsupported invocation path |
| 13 | `NEXT-ISR-001` | [frontend/src/app/api/ingest/route.ts:5](https://github.com/MuditUpadhyay04/HackUTD/blob/179a5dc7d9449c97c6643145ba60dce0cf6fc6cd/frontend/src/app/api/ingest/route.ts#L5) | Unsupported invocation path |
| 14 | `NEXT-LINK-001` | [frontend/src/app/how-it-works/page.tsx:43](https://github.com/MuditUpadhyay04/HackUTD/blob/179a5dc7d9449c97c6643145ba60dce0cf6fc6cd/frontend/src/app/how-it-works/page.tsx#L43) | Cannot verify next/link#default href, as |
| 15 | `NEXT-RSC-001` | [frontend/src/app/how-it-works/page.tsx:1](https://github.com/MuditUpadhyay04/HackUTD/blob/179a5dc7d9449c97c6643145ba60dce0cf6fc6cd/frontend/src/app/how-it-works/page.tsx#L1) | Unresolved nested view calls |
| 16 | `REACT-013` | [frontend/src/components/v4/pipeview/line-view.tsx:95](https://github.com/MuditUpadhyay04/HackUTD/blob/179a5dc7d9449c97c6643145ba60dce0cf6fc6cd/frontend/src/components/v4/pipeview/line-view.tsx#L95) | Unresolved argument of react#useSyncExternalStore |
| 17 | `REACT-013` | [frontend/src/lib/v4/store.tsx:217](https://github.com/MuditUpadhyay04/HackUTD/blob/179a5dc7d9449c97c6643145ba60dce0cf6fc6cd/frontend/src/lib/v4/store.tsx#L217) | Unresolved argument of react#useSyncExternalStore |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.5 | 0 | 59 | 13 | 862 |
| `react` | 19.3.0 | 0 | 262 | 2 | 0 |
| `ai` | 7.0.165 | 0 | 5 | 0 | 0 |
| `elysia` | 1.4.31 | 0 | 0 | 2 | 1 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **326** | **17** | **863** |

<details>
<summary>Results by rule (37 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-007`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/agent/agent.ts#L206-L218) | 0 | 2 | 0 | 0 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 3 | 0 | 0 |
| [`ELYSIA-002`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L1271-L1276) | 0 | 0 | 2 | 0 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 416 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 8 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 416 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 12 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 5 | 1 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 5 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 5 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 5 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 9 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 6 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 13 | 1 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 5 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 9 | 0 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 5 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 8 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 5 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 7 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 64 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 44 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 132 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/openai-compatible`, `@base-ui/react`, `@elysia/eden`, `@number-flow/react`, `@tailwindcss/turbopack`, `@types/bun`, `@types/node`, `@types/react`, `@types/react-dom`, `bun-types`, `class-variance-authority`, `cn`, `eslint`, `eslint-config-next`, `libfx`, `lucide-react`, `shadcn`, `spectrum-ts`, `tsx`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MuditUpadhyay04/HackUTD.git
cd HackUTD
git checkout 179a5dc7d9449c97c6643145ba60dce0cf6fc6cd
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
