# cacheplane/threadplane

The scan reported 6 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [cacheplane/threadplane](https://github.com/cacheplane/threadplane) |
| Commit | [`14694a0`](https://github.com/cacheplane/threadplane/tree/14694a07325c13464392176fdf592be7c85899a5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 5,170 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 14,864 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 6 | Code Assist found that the code breaks the rule |
| Passed | 6,243 | The code follows the rule |
| Open | 958 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7,657 | The rule does not concern this place or the installed version |
| **Total** | **14,864** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cacheplane__threadplane.csv.gz](cacheplane__threadplane.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `REACT-DOM-010`, 4 places

| | |
|---|---|
| Rule | `REACT-DOM-010` ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/test-utils/ReactTestUtils.js#L10-L23)) |
| Severity | Warning |
| Library | `react-dom` 19.2.4 |
| Review | Confirmed by reading the code |

**Problem.** The act export from react-dom/test-utils is deprecated.

**Fix.** Import act from react in development tests.

<details>
<summary>All 4 places</summary>

- [libs/workspace-react/src/lib/components/sidebar/language-picker.spec.tsx:74](https://github.com/cacheplane/threadplane/blob/14694a07325c13464392176fdf592be7c85899a5/libs/workspace-react/src/lib/components/sidebar/language-picker.spec.tsx#L74)
- [libs/workspace-react/src/lib/components/sidebar/language-picker.spec.tsx:90](https://github.com/cacheplane/threadplane/blob/14694a07325c13464392176fdf592be7c85899a5/libs/workspace-react/src/lib/components/sidebar/language-picker.spec.tsx#L90)
- [libs/workspace-react/src/lib/components/sidebar/language-picker.spec.tsx:103](https://github.com/cacheplane/threadplane/blob/14694a07325c13464392176fdf592be7c85899a5/libs/workspace-react/src/lib/components/sidebar/language-picker.spec.tsx#L103)
- [libs/workspace-react/src/lib/components/sidebar/language-picker.spec.tsx:113](https://github.com/cacheplane/threadplane/blob/14694a07325c13464392176fdf592be7c85899a5/libs/workspace-react/src/lib/components/sidebar/language-picker.spec.tsx#L113)

</details>

### 2. Warning: `RXJS-011`, 2 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script: 1, Confirmed by reading the code: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 2 places</summary>

- [examples/chat/angular/src/app/shell/demo-shell.component.ts:18](https://github.com/cacheplane/threadplane/blob/14694a07325c13464392176fdf592be7c85899a5/examples/chat/angular/src/app/shell/demo-shell.component.ts#L18)
- [libs/angular/chat/src/lib/routing/thread-routing.ts:4](https://github.com/cacheplane/threadplane/blob/14694a07325c13464392176fdf592be7c85899a5/libs/angular/chat/src/lib/routing/thread-routing.ts#L4)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 344 | Usually a project-wide gap, listed below, keeps these checks open. |
| The code may not run | 306 | It depends on a condition that the source does not settle. |
| A value cannot be read with certainty | 115 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 64 | For example, a function builds the configuration. |
| An export or result cannot be read | 57 | Another function builds it. |
| The rendered output cannot be read | 34 | It comes from other components or from a condition. |
| A module or registration cannot be read | 21 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 17 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **958** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([apps/website/next.config.ts:1](https://github.com/cacheplane/threadplane/blob/14694a07325c13464392176fdf592be7c85899a5/apps/website/next.config.ts#L1))
- No verified release binding for rxjs (missing lock evidence for rxjs)
- No verified release binding for zod (missing lock evidence for zod)

To see all 958 open checks, filter [cacheplane__threadplane.csv.gz](cacheplane__threadplane.csv.gz) by the outcome `Open`.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.6 | 0 | 58 | 856 | 5,662 |
| `@testing-library/react` | 16.3.2 | 0 | 4,409 | 12 | 1,416 |
| `react` | 19.2.4, 19.3.1 | 0 | 1,174 | 72 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 578 |
| `zod` | 4.6.7 | 0 | 486 | 0 | 0 |
| `react-dom` | 19.2.4, 19.3.1 | 4 | 99 | 15 | 0 |
| `rxjs` | 7.8.1, 7.8.2 | 2 | 9 | 0 | 0 |
| `resend` | 6.10.0 | 0 | 3 | 3 | 0 |
| `openai` | 7.10.0 | 0 | 4 | 0 | 0 |
| `hono` | 4.13.27 | 0 | 0 | 0 | 1 |
| `pg` | 8.23.0 | 0 | 1 | 0 | 0 |
| `@anthropic-ai/sdk` | 0.137.0 | 0 | 0 | 0 | 0 |
| `openapi-fetch` | 0.13.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.0 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 0 | 0 | 0 |
| **Total** | | **6** | **6,243** | **958** | **7,657** |

<details>
<summary>Results by rule (83 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 153 | 2,772 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 55 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 153 | 2,772 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 58 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 29 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 22 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 34 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 3 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 34 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 58 | 34 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 29 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 5 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 236 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 5 | 29 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 57 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 2 | 26 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 0 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 2 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 85 | 8 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 2 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 10 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 28 | 1 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 4 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 11 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 3 | 1 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 4 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 6 | 27 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 8 | 25 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 349 | 9 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 91 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 569 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 1 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 96 | 3 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 12 | 0 |
| [`REACT-DOM-010`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/test-utils/ReactTestUtils.js#L10-L23) | 4 | 0 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 2 | 1 | 0 |
| [`RESEND-006`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/webhooks/webhooks.ts#L130-L137) | 0 | 0 | 2 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 9 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 2 | 0 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1,389 | 3 | 12 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 32 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1,401 | 3 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 32 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 12 | 3 | 1,389 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 17 | 0 | 15 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 86 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 4 | 0 | 0 |
| [`TLR-013`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L234) | 0 | 3 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1,401 | 3 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 32 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 138 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 230 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 61 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 136 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 13 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 5 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 3 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 5 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 5 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 49 | 0 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 108 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 28 | 0 | 0 |
| [`ZOD-030`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 54 | 0 | 0 |
| [`ZOD-032`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 9 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 219 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.137.0 (rules cover 1.x), `hono` 4.13.27 (rules cover 5.x), `openapi-fetch` 0.13.8 (rules cover 0.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `rxjs`, `zod`, so their rules did not run.
- **No rule pack.** 140 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@a2ui/web_core`, `@ag-ui/client`, `@ag-ui/core`, `@ag-ui/mastra`, `@analogjs/vite-plugin-angular`, `@angular-devkit/build-angular`, `@angular-devkit/core`, `@angular-devkit/schematics`, `@angular/build`, `@angular/cdk`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/elements`, `@angular/forms`, `@angular/google-maps`, `@angular/language-service`, `@angular/platform-browser`, `@angular/router`, `@b4run/cli`, `@b4run/sdk`, `@babel/core`, `@babel/parser`, `@babel/types`, `@cacheplane/json-stream`, `@cacheplane/partial-json`, `@cacheplane/partial-markdown`, `@dawn-ai/cli`, `@dawn-ai/core`, `@dawn-ai/evals`, `@dawn-ai/langchain`, `@dawn-ai/langgraph`, `@dawn-ai/memory`, `@dawn-ai/memory-pgvector`, `@dawn-ai/postgres-storage`, `@dawn-ai/sdk`, `@dawn-ai/testing`, `@dawn-ai/workspace`, `@eslint/js`, `@jitl/quickjs-singlefile-browser-release-sync`, `@jitl/quickjs-wasmfile-release-sync`, `@json-render/core`, `@langchain/core`, `@langchain/langgraph`, `@langchain/langgraph-api`, `@langchain/langgraph-checkpoint`, `@langchain/langgraph-sdk`, `@langchain/openai`, `@langchain/typesafe`, `@mastra/core`, `@mastra/libsql`, `@mastra/memory`, `@microsoft/api-extractor`, `@microsoft/tsdoc`, `@neondatabase/serverless`, `@nx/angular`, `@nx/eslint`, `@nx/eslint-plugin`, `@nx/js`, `@nx/next`, `@nx/playwright`, `@nx/vite`, `@playwright/test`, `@radix-ui/react-slot`, `@radix-ui/react-tabs`, `@react-email/render`, `@remotion/cli`, `@resvg/resvg-js`, `@schematics/angular`, `@swc-node/register`, `@swc/cli`, `@swc/core`, `@swc/helpers`, `@tailwindcss/postcss`, `@testing-library/dom`, `@types/estree`, `@types/google.maps`, `@types/katex`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/utils`, `@upstash/ratelimit`, `@upstash/redis`, `@vitest/coverage-v8`, `a2ui-zod`, `aimock`, `ajv`, `angular-eslint`, `autoprefixer`, `class-variance-authority`, `clsx`, `dotenv`, `effect`, `esbuild`, `eslint`, `eslint-config-prettier`, `gray-matter`, `jsdom`, `jsonc-eslint-parser`, `katex`, `langsmith`, `lucide-react`, `marked`, `minimatch`, `msw`, `next-mdx-remote`, `ng-packagr`, `nx`, `openapi-typescript`, `parse5`, `postcss`, `postcss-url`, `posthog-js`, `posthog-node`, `prettier`, `puppeteer`, `quickjs-emscripten-core`, `railway`, `react-refresh`, `rehype-pretty-code`, `rehype-slug`, `remark-gfm`, `remotion`, `satori`, `semver`, `server-only`, `shiki`, `tailwind-merge`, `tslib`, `tsx`, `typedoc`, `typescript`, `typescript-eslint`, `vercel`, `verdaccio`, `ws`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cacheplane/threadplane.git
cd threadplane
git checkout 14694a07325c13464392176fdf592be7c85899a5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
