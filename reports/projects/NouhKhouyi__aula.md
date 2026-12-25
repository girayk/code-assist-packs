# NouhKhouyi/aula

The scan reported no problems. 31 of the 565 checks stayed open.

| | |
|---|---|
| Project | [NouhKhouyi/aula](https://github.com/NouhKhouyi/aula), "A local-first agent harness for learning: probe, plan, teach and practice, with a persistent knowledge graph and an Obsidian vault." |
| Commit | [`a884906`](https://github.com/NouhKhouyi/aula/tree/a8849065ac93dd6692ab621be82f2867114bd042) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 60 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 565 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 210 | The code follows the rule |
| Open | 31 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 324 | The rule does not concern this place or the installed version |
| **Total** | **565** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [NouhKhouyi__aula.csv](NouhKhouyi__aula.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 14 | Another function builds it. |
| The call cannot be followed | 14 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **31** | |

<details>
<summary>All 31 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ANTHROPIC-002` | [src/lib/server/providers/anthropic.ts:137](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/lib/server/providers/anthropic.ts#L137) | Cannot verify @anthropic-ai/sdk#default maxRetries |
| 2 | `NEXT-HANDLER-001` | [src/app/api/graph/propositions/\[id\]/route.ts:8](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/graph/propositions/%5Bid%5D/route.ts#L8) | Unresolved result for DELETE |
| 3 | `NEXT-HANDLER-001` | [src/app/api/graph/route.ts:7](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/graph/route.ts#L7) | Unresolved result for GET |
| 4 | `NEXT-HANDLER-001` | [src/app/api/material/route.ts:8](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/material/route.ts#L8) | Unresolved result for GET |
| 5 | `NEXT-HANDLER-001` | [src/app/api/sessions/\[id\]/export/route.ts:13](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/sessions/%5Bid%5D/export/route.ts#L13) | Unresolved result for GET |
| 6 | `NEXT-HANDLER-001` | [src/app/api/sessions/\[id\]/export/route.ts:28](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/sessions/%5Bid%5D/export/route.ts#L28) | Unresolved result for POST |
| 7 | `NEXT-HANDLER-001` | [src/app/api/sessions/\[id\]/extract/route.ts:11](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/sessions/%5Bid%5D/extract/route.ts#L11) | Unresolved result for POST |
| 8 | `NEXT-HANDLER-001` | [src/app/api/sessions/\[id\]/route.ts:8](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/sessions/%5Bid%5D/route.ts#L8) | Unresolved result for GET |
| 9 | `NEXT-HANDLER-001` | [src/app/api/sessions/\[id\]/route.ts:18](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/sessions/%5Bid%5D/route.ts#L18) | Unresolved result for PATCH |
| 10 | `NEXT-HANDLER-001` | [src/app/api/sessions/\[id\]/route.ts:32](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/sessions/%5Bid%5D/route.ts#L32) | Unresolved result for DELETE |
| 11 | `NEXT-HANDLER-001` | [src/app/api/sessions/\[id\]/turn/route.ts:26](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/sessions/%5Bid%5D/turn/route.ts#L26) | Unresolved result for POST |
| 12 | `NEXT-HANDLER-001` | [src/app/api/sessions/route.ts:11](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/sessions/route.ts#L11) | Unresolved result for GET |
| 13 | `NEXT-HANDLER-001` | [src/app/api/sessions/route.ts:21](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/sessions/route.ts#L21) | Unresolved result for POST |
| 14 | `NEXT-HANDLER-001` | [src/app/api/settings/route.ts:8](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/settings/route.ts#L8) | Unresolved result for GET |
| 15 | `NEXT-HANDLER-001` | [src/app/api/settings/route.ts:37](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/settings/route.ts#L37) | Unresolved result for PUT |
| 16 | `NEXT-ISR-001` | [src/app/api/graph/propositions/\[id\]/route.ts:7](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/graph/propositions/%5Bid%5D/route.ts#L7) | Unresolved invocation target |
| 17 | `NEXT-ISR-001` | [src/app/api/graph/route.ts:6](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/graph/route.ts#L6) | Unresolved invocation target |
| 18 | `NEXT-ISR-001` | [src/app/api/material/route.ts:7](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/material/route.ts#L7) | Unresolved invocation target |
| 19 | `NEXT-ISR-001` | [src/app/api/sessions/\[id\]/export/route.ts:12](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/sessions/%5Bid%5D/export/route.ts#L12) | Unresolved invocation target |
| 20 | `NEXT-ISR-001` | [src/app/api/sessions/\[id\]/export/route.ts:27](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/sessions/%5Bid%5D/export/route.ts#L27) | Unresolved invocation target |
| 21 | `NEXT-ISR-001` | [src/app/api/sessions/\[id\]/extract/route.ts:10](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/sessions/%5Bid%5D/extract/route.ts#L10) | Unresolved invocation target |
| 22 | `NEXT-ISR-001` | [src/app/api/sessions/\[id\]/route.ts:7](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/sessions/%5Bid%5D/route.ts#L7) | Unresolved invocation target |
| 23 | `NEXT-ISR-001` | [src/app/api/sessions/\[id\]/route.ts:17](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/sessions/%5Bid%5D/route.ts#L17) | Unresolved invocation target |
| 24 | `NEXT-ISR-001` | [src/app/api/sessions/\[id\]/route.ts:31](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/sessions/%5Bid%5D/route.ts#L31) | Unresolved invocation target |
| 25 | `NEXT-ISR-001` | [src/app/api/sessions/\[id\]/turn/route.ts:25](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/sessions/%5Bid%5D/turn/route.ts#L25) | Unresolved invocation target |
| 26 | `NEXT-ISR-001` | [src/app/api/sessions/route.ts:10](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/sessions/route.ts#L10) | Unresolved invocation target |
| 27 | `NEXT-ISR-001` | [src/app/api/sessions/route.ts:20](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/sessions/route.ts#L20) | Unresolved invocation target |
| 28 | `NEXT-ISR-001` | [src/app/api/settings/route.ts:7](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/settings/route.ts#L7) | Unresolved invocation target |
| 29 | `NEXT-ISR-001` | [src/app/api/settings/route.ts:36](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/app/api/settings/route.ts#L36) | Unresolved invocation target |
| 30 | `NEXT-LINK-001` | [src/components/app-header.tsx:41](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/components/app-header.tsx#L41) | Cannot verify next/link#default href, as |
| 31 | `REACT-016` | [src/components/graph-view.tsx:107](https://github.com/NouhKhouyi/aula/blob/a8849065ac93dd6692ab621be82f2867114bd042/src/components/graph-view.tsx#L107) | Unresolved argument of react#useEffect |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.3 | 0 | 70 | 29 | 324 |
| `zod` | 4.6.7 | 0 | 80 | 0 | 0 |
| `react` | 19.3.0 | 0 | 52 | 1 | 0 |
| `openai` | 7.43.0 | 0 | 5 | 0 | 0 |
| `@anthropic-ai/sdk` | 1.3.0 | 0 | 1 | 1 | 0 |
| `vitest` | 5.0.5 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **210** | **31** | **324** |

<details>
<summary>Results by rule (45 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 1 | 0 | 0 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 137 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 13 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 137 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 10 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 5 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 3 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 14 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 14 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 8 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 5 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 34 | 0 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 14 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 14 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 4 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 0 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 2 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 10 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 25 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 21 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 6 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 10 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 41 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tailwindcss/turbopack`, `@types/d3-force`, `@types/node`, `@types/react`, `@types/react-dom`, `clsx`, `d3-force`, `eslint`, `eslint-config-next`, `katex`, `lucide-react`, `mermaid`, `prettier`, `react-markdown`, `rehype-katex`, `remark-gfm`, `remark-math`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/NouhKhouyi/aula.git
cd aula
git checkout a8849065ac93dd6692ab621be82f2867114bd042
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
