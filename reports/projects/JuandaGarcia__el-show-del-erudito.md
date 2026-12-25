# JuandaGarcia/el-show-del-erudito

The scan reported no problems. 31 of the 183 checks stayed open.

| | |
|---|---|
| Project | [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito) |
| Commit | [`3dba747`](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 39 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 183 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 28 | The code follows the rule |
| Open | 31 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 124 | The rule does not concern this place or the installed version |
| **Total** | **183** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [JuandaGarcia__el-show-del-erudito.csv](JuandaGarcia__el-show-del-erudito.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 18 | Usually a project-wide gap, listed below, keeps these checks open. |
| A configuration value cannot be read | 10 | For example, a function builds the configuration. |
| An export or result cannot be read | 1 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **31** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.ts:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/next.config.ts#L1))

<details>
<summary>All 31 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-APP-001` | [app/api/questions/route.ts:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/app/api/questions/route.ts#L1) | - |
| 2 | `NEXT-APP-001` | [app/page.tsx:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/app/page.tsx#L1) | - |
| 3 | `NEXT-CLIENT-001` | [app/page.tsx:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/app/page.tsx#L1) | - |
| 4 | `NEXT-CLIENT-001` | [app/page.tsx:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/app/page.tsx#L1) | - |
| 5 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 6 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/next.config.ts#L1) | Unresolved configuration field distDir |
| 7 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/next.config.ts#L1) | Unresolved configuration field basePath |
| 8 | `NEXT-EXPORT-001` | [next.config.ts:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/next.config.ts#L1) | Unresolved configuration combination |
| 9 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/app/layout.tsx#L1) | - |
| 10 | `NEXT-GROUP-001` | [app/page.tsx:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/app/page.tsx#L1) | - |
| 11 | `NEXT-HANDLER-001` | [app/api/questions/route.ts:22](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/app/api/questions/route.ts#L22) | Unresolved result flow for POST |
| 12 | `NEXT-ISR-001` | [app/api/questions/route.ts:22](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/app/api/questions/route.ts#L22) | Unresolved invocation target |
| 13 | `NEXT-LAYOUT-001` | [app/layout.tsx:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/app/layout.tsx#L1) | - |
| 14 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/next.config.ts#L1) | Unresolved configuration combination |
| 15 | `NEXT-META-001` | [app/layout.tsx:9](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/app/layout.tsx#L9) | - |
| 16 | `NEXT-META-001` | [app/page.tsx:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/app/page.tsx#L1) | - |
| 17 | `NEXT-RSC-001` | [app/api/questions/route.ts:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/app/api/questions/route.ts#L1) | - |
| 18 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/app/layout.tsx#L1) | - |
| 19 | `NEXT-RSC-001` | [app/manifest.ts:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/app/manifest.ts#L1) | - |
| 20 | `NEXT-RSC-001` | [lib/generateQuestions.ts:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/lib/generateQuestions.ts#L1) | - |
| 21 | `NEXT-RSC-001` | [lib/questionStream.ts:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/lib/questionStream.ts#L1) | - |
| 22 | `NEXT-RSC-001` | [lib/rateLimit.ts:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/lib/rateLimit.ts#L1) | - |
| 23 | `NEXT-RSC-001` | [utils/constants.ts:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/utils/constants.ts#L1) | - |
| 24 | `NEXT-RSC-001` | [utils/prompts.ts:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/utils/prompts.ts#L1) | - |
| 25 | `NEXT-RSC-001` | [utils/schemas/question.ts:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/utils/schemas/question.ts#L1) | - |
| 26 | `NEXT-RUNTIME-002` | [app/api/questions/route.ts:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/app/api/questions/route.ts#L1) | Unresolved configuration field cacheComponents |
| 27 | `NEXT-RUNTIME-002` | [app/layout.tsx:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/app/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 28 | `NEXT-RUNTIME-002` | [app/page.tsx:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/app/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 29 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/next.config.ts#L1) | Unresolved configuration field target |
| 30 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 31 | `REACT-DOM-003` | [components/ui/Modal/Modal.tsx:76](https://github.com/JuandaGarcia/el-show-del-erudito/blob/3dba74721467bcadf5063348c47e649877ed4040/components/ui/Modal/Modal.tsx#L76) | A condition decides whether react-dom#createPortal runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.5 | 0 | 1 | 30 | 123 |
| `zod` | 4.6.7 | 0 | 14 | 0 | 0 |
| `react` | 19.3.1 | 0 | 7 | 0 | 0 |
| `react-hook-form` | 7.91.0 | 0 | 5 | 0 | 0 |
| `@anthropic-ai/sdk` | 1.4.0 | 0 | 1 | 0 | 1 |
| `react-dom` | 19.3.1 | 0 | 0 | 1 | 0 |
| `vitest` | 5.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **28** | **31** | **124** |

<details>
<summary>Results by rule (38 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 1 | 0 | 0 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 58 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 2 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 58 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 2 | 2 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 1 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 1 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 1 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 2 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 9 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 1 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 3 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 1 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 1 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 1 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 1 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 4 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/canvas-confetti`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `botid`, `canvas-confetti`, `clsx`, `eslint`, `eslint-config-next`, `motion-number`, `react-countdown-circle-timer`, `react-icons`, `sass`, `server-only`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/JuandaGarcia/el-show-del-erudito.git
cd el-show-del-erudito
git checkout 3dba74721467bcadf5063348c47e649877ed4040
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
