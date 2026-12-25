# Cluster-Taek/create-next-claude-app

The scan reported no problems. 29 of the 491 checks stayed open.

| | |
|---|---|
| Project | [Cluster-Taek/create-next-claude-app](https://github.com/Cluster-Taek/create-next-claude-app), "Bolierplate of Next JS" |
| Commit | [`54767b7`](https://github.com/Cluster-Taek/create-next-claude-app/tree/54767b709d83631688380b65f53ec55d95a39dfe) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 103 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 491 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 158 | The code follows the rule |
| Open | 29 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 304 | The rule does not concern this place or the installed version |
| **Total** | **491** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Cluster-Taek__create-next-claude-app.csv](Cluster-Taek__create-next-claude-app.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 9 | It comes from other components or from a condition. |
| The code may not run | 4 | It depends on a condition that the source does not settle. |
| An export or result cannot be read | 4 | Another function builds it. |
| **Total** | **29** | |

<details>
<summary>All 29 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [src/features/user-create/index.ts:2](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/src/features/user-create/index.ts#L2) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [src/features/user-create/ui/UserCreateFormModal.tsx:12](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/src/features/user-create/ui/UserCreateFormModal.tsx#L12) | Conditional module reachability |
| 3 | `NEXT-CACHE-001` | [src/features/user-create/index.ts:2](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/src/features/user-create/index.ts#L2) | Conditional module reachability |
| 4 | `NEXT-CACHE-001` | [src/features/user-create/ui/UserCreateFormModal.tsx:12](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/src/features/user-create/ui/UserCreateFormModal.tsx#L12) | Conditional module reachability |
| 5 | `NEXT-FETCH-001` | [app/(main)/page.tsx:1](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/app/%28main%29/page.tsx#L1) | Unresolved view entry |
| 6 | `NEXT-FETCH-001` | [app/login/page.tsx:1](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/app/login/page.tsx#L1) | Unresolved view entry |
| 7 | `NEXT-FETCH-001` | [app/users/page.tsx:1](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/app/users/page.tsx#L1) | Unresolved view entry |
| 8 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Unresolved entry GET |
| 9 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Unresolved entry POST |
| 10 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Unresolved entry GET |
| 11 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Unresolved entry POST |
| 12 | `NEXT-RSC-001` | [app/(main)/page.tsx:1](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/app/%28main%29/page.tsx#L1) | Unresolved view entry |
| 13 | `NEXT-RSC-001` | [app/login/page.tsx:1](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/app/login/page.tsx#L1) | Unresolved view entry |
| 14 | `NEXT-RSC-001` | [app/users/page.tsx:1](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/app/users/page.tsx#L1) | Unresolved view entry |
| 15 | `NEXT-SCRIPT-001` | [app/(main)/page.tsx:1](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/app/%28main%29/page.tsx#L1) | Unresolved view entry |
| 16 | `NEXT-SCRIPT-001` | [app/login/page.tsx:1](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/app/login/page.tsx#L1) | Unresolved view entry |
| 17 | `NEXT-SCRIPT-001` | [app/users/page.tsx:1](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/app/users/page.tsx#L1) | Unresolved view entry |
| 18 | `NEXTAUTH-002` | [app/api/auth/\[...nextauth\]/route.ts:4](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/app/api/auth/%5B...nextauth%5D/route.ts#L4) | Cannot verify next-auth/next#default providers |
| 19 | `NEXTAUTH-003` | [proxy.ts:15](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/proxy.ts#L15) | Cannot verify next-auth/jwt#getToken req |
| 20 | `TLR-005` | [src/shared/config/test/test-utils.tsx:22](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/src/shared/config/test/test-utils.tsx#L22) | Cannot verify @testing-library/react#render onUncaughtError |
| 21 | `TLR-007` | [src/shared/config/test/test-utils.tsx:22](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/src/shared/config/test/test-utils.tsx#L22) | Cannot verify @testing-library/react#render legacyRoot |
| 22 | `TLR-014` | [src/shared/config/test/test-utils.tsx:22](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/src/shared/config/test/test-utils.tsx#L22) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 23 | `TQ-QUERY-002` | [src/app/providers/QueryProvider.tsx:11](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/src/app/providers/QueryProvider.tsx#L11) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 24 | `TQ-QUERY-003` | [src/entities/user/model/useUsers.ts:12](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/src/entities/user/model/useUsers.ts#L12) | Unresolved argument of @tanstack/react-query#useSuspenseQuery |
| 25 | `TQ-QUERY-006` | [src/entities/user/model/useUsers.ts:12](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/src/entities/user/model/useUsers.ts#L12) | Cannot verify @tanstack/react-query#useSuspenseQuery queryKey |
| 26 | `TQ-QUERY-014` | [src/entities/user/model/useUsers.ts:12](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/src/entities/user/model/useUsers.ts#L12) | Cannot verify @tanstack/react-query#useSuspenseQuery onSuccess, onError, onSettled |
| 27 | `TQ-QUERY-015` | [src/entities/user/model/useUsers.ts:12](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/src/entities/user/model/useUsers.ts#L12) | Cannot verify @tanstack/react-query#useSuspenseQuery useErrorBoundary |
| 28 | `TQ-QUERY-016` | [src/entities/user/model/useUsers.ts:12](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/src/entities/user/model/useUsers.ts#L12) | Cannot verify @tanstack/react-query#useSuspenseQuery cacheTime |
| 29 | `TQ-QUERY-017` | [src/entities/user/model/useUsers.ts:12](https://github.com/Cluster-Taek/create-next-claude-app/blob/54767b709d83631688380b65f53ec55d95a39dfe/src/entities/user/model/useUsers.ts#L12) | Cannot verify @tanstack/react-query#useSuspenseQuery keepPreviousData |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.6 | 0 | 67 | 17 | 292 |
| `@testing-library/react` | 16.3.2 | 0 | 21 | 3 | 7 |
| `@tanstack/react-query` | 5.90.21 | 0 | 13 | 7 | 0 |
| `react-hook-form` | 7.71.1 | 0 | 17 | 0 | 0 |
| `react` | 19.2.4 | 0 | 15 | 0 | 0 |
| `zod` | 4.3.6 | 0 | 15 | 0 | 0 |
| `next-auth` | 4.24.13 | 0 | 4 | 2 | 0 |
| `vitest` | 4.0.18 | 0 | 0 | 0 | 5 |
| `@testing-library/user-event` | 14.6.1 | 0 | 3 | 0 | 0 |
| `zustand` | 5.0.11 | 0 | 3 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **158** | **29** | **304** |

<details>
<summary>Results by rule (74 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 2 | 131 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 4 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 2 | 131 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 10 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 3 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 3 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 2 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 2 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 5 | 0 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 5 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 42 | 3 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 6 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 3 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 3 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 7 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 3 | 0 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 2 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 2 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 2 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 2 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 2 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 3 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 6 | 0 | 1 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 6 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 6 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 6 | 1 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 1 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 1 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 4 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 5 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 9 | 0 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.0.18 (rules cover 5.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 57 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/eslintrc`, `@eslint/js`, `@feature-sliced/steiger-plugin`, `@hookform/resolvers`, `@playwright/test`, `@semantic-release/changelog`, `@semantic-release/git`, `@semantic-release/github`, `@semantic-release/npm`, `@tailwindcss/postcss`, `@tanstack/react-query-devtools`, `@testing-library/jest-dom`, `@types/fs-extra`, `@types/inquirer`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/validate-npm-package-name`, `@vitest/coverage-v8`, `@vitest/ui`, `autoprefixer`, `babel-plugin-react-compiler`, `chalk`, `commander`, `conventional-changelog-conventionalcommits`, `dayjs`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react`, `eslint-plugin-react-compiler`, `eslint-plugin-react-hooks`, `eslint-plugin-testing-library`, `execa`, `fs-extra`, `happy-dom`, `husky`, `inquirer`, `json-server`, `jwt-decode`, `lint-staged`, `motion`, `ora`, `postcss`, `prettier`, `react-icons`, `semantic-release`, `server-only`, `steiger`, `tiged`, `typescript`, `typescript-eslint`, `validate-npm-package-name`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Cluster-Taek/create-next-claude-app.git
cd create-next-claude-app
git checkout 54767b709d83631688380b65f53ec55d95a39dfe
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
