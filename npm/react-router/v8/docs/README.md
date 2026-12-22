# React Router

The [pack](../pack.json) pins **react-router 8.5.5** at its npm provenance commit `d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d` ([package manifest](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L1-L5)). The release declares `engines.node >=22.22.0` and peers on `react`/`react-dom` >=19.2.7.

## Deterministic checks (14 rules)

**Blocking (5)**

| Rule | Contract |
| --- | --- |
| REACT-ROUTER-002 | `json()` was removed from `react-router`; a named import does not link and a namespace call throws. Use `data()`, a plain return value or `Response.json()`. |
| REACT-ROUTER-003 | `defer()` was removed from `react-router`; return raw promises and render them with `<Await>` inside `<Suspense>`. |
| REACT-ROUTER-004 | `react-router-dom` was removed in v8; import `RouterProvider` and `HydratedRouter` from `react-router/dom` and everything else from `react-router`. Not checked when `package.json` declares `react-router-dom`, because version 7 still installs and works next to version 8. |
| REACT-ROUTER-005 | `createBrowserRouter` / `createHashRouter` / `createMemoryRouter` throw without a non-empty routes array (upstream `createRouter` invariant). |
| REACT-ROUTER-007 | `createStaticRouter(routes, context)` reads `context._match` and throws without a `StaticHandlerContext`. |

**Advisory (9)**

| Rule | Contract |
| --- | --- |
| REACT-ROUTER-001 | Consumer `engines.node` must overlap the published `>=22.22.0` range. |
| REACT-ROUTER-006 | `createStaticHandler` throws without a non-empty routes array. Advisory until the engine sees a list that another call fills. |
| REACT-ROUTER-008 | `redirect` / `redirectDocument` / `replace` need a destination string; other values throw. An empty string redirects to the current URL, without end from a loader. |
| REACT-ROUTER-009 | `data(value, init)` uses only a numeric status or a `ResponseInit` object as `init`; `null` means no init, other values are ignored. |
| REACT-ROUTER-010 | `<RouterProvider>` and `<StaticRouterProvider>` require the `router` prop, from `react-router` and `react-router/dom`. |
| REACT-ROUTER-011 | `<RouterProvider>` only consumes `router`, `flushSync`, `onError` and `useTransitions`. |
| REACT-ROUTER-012 | `createBrowserRouter`/`createHashRouter` options allow only the documented `DOMRouterOpts` keys. |
| REACT-ROUTER-013 | `createMemoryRouter` options allow only the documented `MemoryRouterOpts` keys. |
| REACT-ROUTER-014 | `useRouteLoaderData(routeId)` expects a non-empty route id. |

Each blocking rule was reproduced with react-router 8.5.5: the module does not load or the call throws. Everything else is advisory. See [evidence.md](evidence.md) for the per-rule proof and [sdk-contracts.md](sdk-contracts.md) for the full contract inventory.

## Best practices (33 entries, 7 topics)

`core` (4, rendered inline), `modes-and-routing` (5), `loaders-and-actions` (6), `navigation-and-pending-ui` (5), `error-boundaries` (4), `ssr-and-streaming` (4), `v8-migration` (5). Each entry carries an official-source URL, a severity, an `appliesTo` scope, a concrete `tsx`/`ts`/`json` example and an implementation checklist. Topics above the inline threshold are split into per-topic guides when the pack is rendered into a release guide.

## Scope notes

- Only the 8.5.5 documentation set is cited; the archived 6.30.6 and 7.18.8 snapshots are ignored except where the v8 upgrade guide explicitly references v7 behaviour.
- `react-router/dom` replaces the separate DOM package. The server adapters (`@react-router/node`, `serve`, `express`, `architect`, `cloudflare`) and `@react-router/dev` have no rules in this pack.
- Engine gaps (contracts that cannot be expressed as zero-false-positive selectors) are listed at the end of [sdk-contracts.md](sdk-contracts.md).
