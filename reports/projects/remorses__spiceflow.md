# remorses/spiceflow

The scan reported no problems. 38 of the 660 checks stayed open.

| | |
|---|---|
| Project | [remorses/spiceflow](https://github.com/remorses/spiceflow) |
| Commit | [`3750f2d`](https://github.com/remorses/spiceflow/tree/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 332 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 660 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 495 | The code follows the rule |
| Open | 38 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 127 | The rule does not concern this place or the installed version |
| **Total** | **660** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [remorses__spiceflow.csv](remorses__spiceflow.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 21 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 7 | Another function builds it. |
| **Total** | **38** | |

<details>
<summary>All 38 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-HANDLER-001` | [example-inside-next/src/app/docs/\[\[...slug\]\]/route.ts:8](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/example-inside-next/src/app/docs/%5B%5B...slug%5D%5D/route.ts#L8) | Unresolved result for DELETE |
| 2 | `NEXT-HANDLER-001` | [example-inside-next/src/app/docs/\[\[...slug\]\]/route.ts:8](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/example-inside-next/src/app/docs/%5B%5B...slug%5D%5D/route.ts#L8) | Unresolved result for GET |
| 3 | `NEXT-HANDLER-001` | [example-inside-next/src/app/docs/\[\[...slug\]\]/route.ts:8](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/example-inside-next/src/app/docs/%5B%5B...slug%5D%5D/route.ts#L8) | Unresolved result for HEAD |
| 4 | `NEXT-HANDLER-001` | [example-inside-next/src/app/docs/\[\[...slug\]\]/route.ts:8](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/example-inside-next/src/app/docs/%5B%5B...slug%5D%5D/route.ts#L8) | Unresolved result for OPTIONS |
| 5 | `NEXT-HANDLER-001` | [example-inside-next/src/app/docs/\[\[...slug\]\]/route.ts:8](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/example-inside-next/src/app/docs/%5B%5B...slug%5D%5D/route.ts#L8) | Unresolved result for PATCH |
| 6 | `NEXT-HANDLER-001` | [example-inside-next/src/app/docs/\[\[...slug\]\]/route.ts:8](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/example-inside-next/src/app/docs/%5B%5B...slug%5D%5D/route.ts#L8) | Unresolved result for POST |
| 7 | `NEXT-HANDLER-001` | [example-inside-next/src/app/docs/\[\[...slug\]\]/route.ts:8](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/example-inside-next/src/app/docs/%5B%5B...slug%5D%5D/route.ts#L8) | Unresolved result for PUT |
| 8 | `REACT-001` | [spiceflow/src/react/components.tsx:39](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/components.tsx#L39) | A condition decides whether react#default.createElement runs |
| 9 | `REACT-001` | [spiceflow/src/react/components.tsx:48](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/components.tsx#L48) | A condition decides whether react#default.createElement runs |
| 10 | `REACT-001` | [spiceflow/src/react/federated-payload.ts:723](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/federated-payload.ts#L723) | A condition decides whether react#default.createElement runs |
| 11 | `REACT-001` | [spiceflow/src/react/head.tsx:122](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/head.tsx#L122) | A condition decides whether react#default.createElement runs |
| 12 | `REACT-001` | [spiceflow/src/spiceflow.tsx:2090](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/spiceflow.tsx#L2090) | A condition decides whether react#createElement runs |
| 13 | `REACT-001` | [spiceflow/src/spiceflow.tsx:3996](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/spiceflow.tsx#L3996) | A condition decides whether react#default.createElement runs |
| 14 | `REACT-002` | [spiceflow/src/spiceflow.tsx:4035](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/spiceflow.tsx#L4035) | A condition decides whether react#default.cloneElement runs |
| 15 | `REACT-002` | [spiceflow/src/spiceflow.tsx:4040](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/spiceflow.tsx#L4040) | A condition decides whether react#default.cloneElement runs |
| 16 | `REACT-005` | [spiceflow/src/react/router.tsx:499](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/router.tsx#L499) | Unresolved argument of react#useContext |
| 17 | `REACT-012` | [integration-tests/src/app/action-form-test.tsx:24](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/integration-tests/src/app/action-form-test.tsx#L24) | Unresolved argument of react#useActionState |
| 18 | `REACT-012` | [integration-tests/src/app/client.tsx:206](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/integration-tests/src/app/client.tsx#L206) | Unresolved argument of react#useActionState |
| 19 | `REACT-012` | [integration-tests/src/app/parse-form-data-test.tsx:30](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/integration-tests/src/app/parse-form-data-test.tsx#L30) | Unresolved argument of react#useActionState |
| 20 | `REACT-013` | [integration-tests/src/app/client.tsx:49](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/integration-tests/src/app/client.tsx#L49) | Unresolved argument of react#default.useSyncExternalStore |
| 21 | `REACT-013` | [spiceflow/src/react/progress.tsx:199](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/progress.tsx#L199) | Unresolved argument of react#useSyncExternalStore |
| 22 | `REACT-014` | [spiceflow/src/react/progress.tsx:199](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/progress.tsx#L199) | Unresolved argument of react#useSyncExternalStore |
| 23 | `REACT-DOM-001` | [example-federation/standalone/src/chat-widget.tsx:196](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/example-federation/standalone/src/chat-widget.tsx#L196) | A condition decides whether react-dom/client#createRoot runs |
| 24 | `REACT-DOM-001` | [spiceflow/src/react/entry.client.tsx:660](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/entry.client.tsx#L660) | A condition decides whether react-dom/client#default.createRoot runs |
| 25 | `REACT-DOM-001` | [spiceflow/src/react/remote-island.tsx:248](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/remote-island.tsx#L248) | A condition decides whether react-dom/client#createRoot runs |
| 26 | `REACT-DOM-001` | [spiceflow/src/react/remote-island.tsx:282](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/remote-island.tsx#L282) | A condition decides whether react-dom/client#createRoot runs |
| 27 | `REACT-DOM-002` | [spiceflow/src/react/entry.client.tsx:662](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/entry.client.tsx#L662) | A condition decides whether react-dom/client#default.hydrateRoot runs |
| 28 | `REACT-DOM-002` | [spiceflow/src/react/remote-island.tsx:243](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/remote-island.tsx#L243) | A condition decides whether react-dom/client#hydrateRoot runs |
| 29 | `REACT-DOM-002` | [spiceflow/src/react/remote-island.tsx:277](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/remote-island.tsx#L277) | A condition decides whether react-dom/client#hydrateRoot runs |
| 30 | `REACT-DOM-013` | [spiceflow/src/react/esm-island.tsx:54](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/esm-island.tsx#L54) | Unresolved argument of react-dom#prefetchDNS |
| 31 | `REACT-DOM-014` | [spiceflow/src/react/esm-island.tsx:55](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/esm-island.tsx#L55) | Unresolved argument of react-dom#preconnect |
| 32 | `REACT-DOM-015` | [spiceflow/src/react/federated-payload.ts:732](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/federated-payload.ts#L732) | A condition decides whether react-dom#default.preload runs |
| 33 | `REACT-DOM-016` | [spiceflow/src/react/federated-payload.ts:732](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/federated-payload.ts#L732) | A condition decides whether react-dom#default.preload runs |
| 34 | `REACT-DOM-018` | [spiceflow/src/react/federated-payload.ts:738](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/federated-payload.ts#L738) | A condition decides whether react-dom#default.preinit runs |
| 35 | `REACT-DOM-019` | [spiceflow/src/react/federated-payload.ts:738](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/federated-payload.ts#L738) | A condition decides whether react-dom#default.preinit runs |
| 36 | `REACT-DOM-025` | [spiceflow/src/react/federated-payload.ts:732](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/federated-payload.ts#L732) | A condition decides whether react-dom#default.preload runs |
| 37 | `REACT-DOM-026` | [spiceflow/src/react/federated-payload.ts:738](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/react/federated-payload.ts#L738) | A condition decides whether react-dom#default.preinit runs |
| 38 | `ZOD-027` | [spiceflow/src/openapi.ts:161](https://github.com/remorses/spiceflow/blob/3750f2df2a29693a92a6ac4f5819baa9ed74cd9d/spiceflow/src/openapi.ts#L161) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.76, 4.6.7 | 0 | 346 | 1 | 9 |
| `next` | 15.5.25 | 0 | 21 | 7 | 75 |
| `react` | 19.3.1 | 0 | 71 | 15 | 0 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 48 | 0 | 24 |
| `react-dom` | 19.3.1 | 0 | 1 | 15 | 0 |
| `drizzle-orm` | 1.0.0-beta.22 | 0 | 0 | 0 | 6 |
| `vite` | 8.2.2 | 0 | 6 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 6 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 4 |
| `better-auth` | 1.7.3 | 0 | 2 | 0 | 1 |
| `ai` | 4.3.19, 5.0.253 | 0 | 0 | 0 | 2 |
| `hono` | 4.13.9 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.0.6, 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **495** | **38** | **127** |

<details>
<summary>Results by rule (69 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 2 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 6 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 15 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 3 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 15 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 8 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 2 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 2 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 7 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 7 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 2 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 4 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 2 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 5 | 0 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 7 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 5 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 2 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 2 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 1 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 6 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 2 | 2 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 1 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 3 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 3 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 2 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 3 | 3 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 3 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 19 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 24 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 4 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 0 | 3 | 0 |
| [`REACT-DOM-013`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L24-L31) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-014`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L58-L75) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L89-L120) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L89-L120) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L211-L230) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-019`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L211-L230) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-022`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L58-L76) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-025`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L96-L113) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-026`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L217-L228) | 0 | 0 | 1 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 3 |
| [`VITE-003`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/config.ts#L1480-L1499) | 0 | 4 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 12 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 12 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 12 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 12 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 12 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 12 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 5 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 141 | 1 | 3 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 14 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 190 | 0 | 6 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `ai` 4.3.19, 5.0.253 (rules cover 7.x), `drizzle-orm` 1.0.0-beta.22 (rules cover 0.x), `hono` 4.13.9 (rules cover 5.x), `vitest` 4.1.11 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `next`, `react`, `react-dom`, so their rules did not run.
- **No rule pack.** 78 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/deepseek`, `@ai-sdk/fireworks`, `@ai-sdk/openai`, `@base-ui/react`, `@chakra-ui/react`, `@changesets/cli`, `@clack/prompts`, `@cloudflare/vite-plugin`, `@cloudflare/vitest-pool-workers`, `@cloudflare/workers-types`, `@fastify/deepmerge`, `@fontsource/inter`, `@holocron.so/vite`, `@hono/node-server`, `@modelcontextprotocol/sdk`, `@playwright/test`, `@radix-ui/react-icons`, `@radix-ui/react-slot`, `@tailwindcss/vite`, `@takumi-rs/image-response`, `@types/bun`, `@types/diff`, `@types/js-yaml`, `@types/lodash`, `@types/node`, `@types/ps-tree`, `@types/react`, `@types/react-dom`, `@upstash/redis`, `@vitejs/plugin-rsc`, `@xmorse/tar-parser`, `c8`, `camelcase`, `class-variance-authority`, `clsx`, `diff`, `drizzle-kit`, `esbuild`, `eslint`, `eventsource`, `eventsource-parser`, `fast-json-stable-stringify`, `fast-safe-stringify`, `formdata-node`, `goke`, `importmap-vite-plugin`, `its-fine`, `js-base64`, `js-yaml`, `json-schema-ref-resolver`, `lintcn`, `lodash`, `lucide-react`, `neostandard`, `nf3`, `openapi-types`, `partial-json`, `posthtml`, `posthtml-beautify`, `prettier`, `ps-tree`, `quicktype`, `quicktype-core`, `radix-ui`, `react-select`, `react-server-dom-webpack`, `rimraf`, `rolldown`, `semver`, `serve`, `sharp`, `string-dedent`, `superjson`, `tailwind-merge`, `tsx`, `typescript`, `vite-plugin-inspect`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/remorses/spiceflow.git
cd spiceflow
git checkout 3750f2df2a29693a92a6ac4f5819baa9ed74cd9d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
