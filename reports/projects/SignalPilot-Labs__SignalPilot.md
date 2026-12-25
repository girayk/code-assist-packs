# SignalPilot-Labs/SignalPilot

The scan reported no problems. 4,703 of the 12,491 checks stayed open.

| | |
|---|---|
| Project | [SignalPilot-Labs/SignalPilot](https://github.com/SignalPilot-Labs/SignalPilot) |
| Commit | [`f5eee22`](https://github.com/SignalPilot-Labs/SignalPilot/tree/f5eee229fe01bac5586093e03a191bf723270bba) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,746 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 12,491 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3,240 | The code follows the rule |
| Open | 4,703 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4,548 | The rule does not concern this place or the installed version |
| **Total** | **12,491** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [SignalPilot-Labs__SignalPilot.csv.gz](SignalPilot-Labs__SignalPilot.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The code may not run | 4,656 | It depends on a condition that the source does not settle. |
| A value cannot be read with certainty | 32 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| A configuration value cannot be read | 2 | For example, a function builds the configuration. |
| An export or result cannot be read | 2 | Another function builds it. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 1 | It comes from other components or from a condition. |
| **Total** | **4,703** | |

To see all 4,703 open checks, filter [SignalPilot-Labs__SignalPilot.csv.gz](SignalPilot-Labs__SignalPilot.csv.gz) by the outcome `Open`.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.5 | 0 | 295 | 4,682 | 4,262 |
| `react` | 19.2.5, 19.2.6, 19.3.0 | 0 | 1,867 | 11 | 0 |
| `zod` | 4.4.3 | 0 | 939 | 0 | 0 |
| `vitest` | 4.1.10, 4.1.11 | 0 | 0 | 0 | 271 |
| `react-dom` | 19.2.5, 19.2.6, 19.3.0 | 0 | 100 | 1 | 0 |
| `react-hook-form` | 7.54.2 | 0 | 38 | 3 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 9 |
| `date-fns` | 4.3.0 | 0 | 1 | 6 | 0 |
| `openapi-fetch` | 0.9.7 | 0 | 0 | 0 | 5 |
| `@clerk/nextjs` | 6.39.4 | 0 | 0 | 0 | 1 |
| `tailwindcss` | 4.3.0 | 0 | 0 | 0 | 0 |
| `zustand` | 5.0.14 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **3,240** | **4,703** | **4,548** |

<details>
<summary>Results by rule (77 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CLERK-NEXT-006`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/auth.ts#L74-L81) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 4 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 1 | 0 |
| [`DATEFNS-016`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/isMatch/index.ts#L304-L310) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 2,328 | 2,029 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 50 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 2,328 | 2,029 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 70 | 0 | 28 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 14 | 0 | 35 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 41 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 2 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 2 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 48 | 19 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 49 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 20 | 0 | 35 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 51 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 47 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L314-L324) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 18 | 2 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 2 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 54 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 34 | 3 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 27 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 52 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 140 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 3 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 3 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 5 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 438 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 222 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 866 | 2 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 2 | 2 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 92 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 8 | 1 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 2 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 7 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 7 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 7 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 7 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 7 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 1 | 1 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 2 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 7 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 9 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 157 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 22 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 78 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 5 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 21 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 37 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 13 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 6 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 6 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 186 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 59 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 86 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 524 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@clerk/nextjs` 6.39.4 (rules cover 7.x), `@tanstack/react-table` 8.21.3 (rules cover 9.x), `openapi-fetch` 0.9.7 (rules cover 0.x), `vitest` 4.1.10, 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss`, `zustand` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 169 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@anywidget/types`, `@assistant-ui/react`, `@clerk/testing`, `@clerk/types`, `@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/lang-markdown`, `@codemirror/lang-python`, `@codemirror/lang-sql`, `@codemirror/language`, `@codemirror/language-data`, `@codemirror/legacy-modes`, `@codemirror/lint`, `@codemirror/merge`, `@codemirror/search`, `@codemirror/state`, `@codemirror/theme-one-dark`, `@codemirror/view`, `@dagrejs/dagre`, `@date-fns/tz`, `@dnd-kit/core`, `@dnd-kit/modifiers`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@docusaurus/core`, `@docusaurus/faster`, `@docusaurus/module-type-aliases`, `@docusaurus/plugin-client-redirects`, `@docusaurus/preset-classic`, `@docusaurus/tsconfig`, `@docusaurus/types`, `@easyops-cn/docusaurus-search-local`, `@emotion/cache`, `@emotion/react`, `@emotion/styled`, `@glideapps/glide-data-grid`, `@hookform/resolvers`, `@img-comparison-slider/react`, `@internationalized/date`, `@lezer/common`, `@lezer/highlight`, `@lezer/lr`, `@lezer/markdown`, `@lezer/python`, `@mdx-js/react`, `@modelcontextprotocol/client`, `@modelcontextprotocol/core`, `@modelcontextprotocol/ext-apps`, `@mui/material`, `@open-rpc/client-js`, `@paralleldrive/cuid2`, `@playwright/test`, `@radix-ui/colors`, `@radix-ui/react-icons`, `@radix-ui/react-use-controllable-state`, `@replit/codemirror-vim`, `@resvg/resvg-js`, `@revealjs/react`, `@streamdown/math`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@tanstack/react-virtual`, `@textea/json-viewer`, `@types/humanize-duration`, `@types/js-cookie`, `@types/lodash-es`, `@types/node`, `@types/plotly.js`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@types/react-grid-layout`, `@types/timestring`, `@uidotdev/usehooks`, `@uiw/codemirror-extensions-langs`, `@uiw/react-codemirror`, `@uwdata/flechette`, `@xterm/addon-attach`, `@xterm/addon-canvas`, `@xterm/addon-fit`, `@xterm/addon-search`, `@xterm/addon-unicode11`, `@xterm/addon-web-links`, `@xterm/xterm`, `@zed-industries/agent-client-protocol`, `ajv`, `ajv-formats`, `ansi_up`, `class-variance-authority`, `clsx`, `cmdk`, `compassql`, `cssnano`, `dequal`, `dnd-core`, `dompurify`, `echarts`, `echarts-for-react`, `esbuild`, `eslint`, `eslint-config-next`, `htm`, `html-react-parser`, `html-to-image`, `humanize-duration`, `iconify-icon`, `jotai`, `jotai-family`, `jotai-scope`, `js-cookie`, `jsdom`, `katex`, `lodash-es`, `lucide-react`, `lz-string`, `marked`, `mermaid`, `mitt`, `node-sql-parser`, `partysocket`, `path-to-regexp`, `plotly.js`, `prism-react-renderer`, `qrcode`, `radix-ui`, `raw-loader`, `react-arborist`, `react-aria`, `react-aria-components`, `react-codemirror-merge`, `react-dnd`, `react-dnd-html5-backend`, `react-dropzone`, `react-error-boundary`, `react-grid-layout`, `react-markdown`, `react-resizable`, `react-resizable-panels`, `react-responsive-carousel`, `react-use-event-hook`, `react-vega`, `react-virtuoso`, `reactflow`, `recharts`, `remark-gfm`, `reveal.js`, `rpc-anywhere`, `sql-formatter`, `streamdown`, `string-dedent`, `swiper`, `swr`, `tailwind-merge`, `tailwindcss-animate`, `thememirror`, `timestring`, `typescript`, `typescript-memoize`, `use-resize-observer`, `vega`, `vega-embed`, `vega-lite`, `vega-loader`, `vega-parser`, `vega-tooltip`, `vega-typings`, `vscode-jsonrpc`, `vscode-languageserver-protocol`, `web-vitals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/SignalPilot-Labs/SignalPilot.git
cd SignalPilot
git checkout f5eee229fe01bac5586093e03a191bf723270bba
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
