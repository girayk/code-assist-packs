# React Router

The [pack](../pack.json) pins **react-router 8.5.5** at its npm provenance commit `d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d` ([package manifest](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L1-L5)). The release declares `engines.node >=22.22.0` and peers on `react`/`react-dom` >=19.2.7.

## Deterministic checks (14 rules)

**Blocking (5)**

| Rule | Contract |
| --- | --- |
| REACT-ROUTER-001 | Consumer `engines.node` must overlap the published `>=22.22.0` range. |
| REACT-ROUTER-002 | `json()` was removed from `react-router`; calling it throws. Use `data()`, a plain return value or `Response.json()`. |
| REACT-ROUTER-003 | `defer()` was removed from `react-router`; return raw promises and render them with `<Await>`. |
| REACT-ROUTER-004 | `react-router-dom` was removed in v8; import DOM APIs from `react-router/dom` and everything else from `react-router`. |
| REACT-ROUTER-005 | `createBrowserRouter` / `createHashRouter` / `createMemoryRouter` require a non-empty routes array as the first argument (upstream `createRouter` invariant). |

**Advisory (9)**

| Rule | Contract |
| --- | --- |
| REACT-ROUTER-006 | `createStaticHandler` requires a non-empty routes array. |
| REACT-ROUTER-007 | `createStaticRouter(routes, context)` needs a non-nullish `StaticHandlerContext`. |
| REACT-ROUTER-008 | `redirect` / `redirectDocument` / `replace` need a non-empty destination string. |
| REACT-ROUTER-009 | `data(value, init)` accepts only a numeric status or a `ResponseInit` object as `init`. |
| REACT-ROUTER-010 | `<RouterProvider>` requires the `router` prop. |
| REACT-ROUTER-011 | `<RouterProvider>` only consumes `router`, `flushSync`, `onError` and `useTransitions`. |
| REACT-ROUTER-012 | `createBrowserRouter`/`createHashRouter` options allow only the documented `DOMRouterOpts` keys. |
| REACT-ROUTER-013 | `createMemoryRouter` options allow only the documented `MemoryRouterOpts` keys. |
| REACT-ROUTER-014 | `useRouteLoaderData(routeId)` expects a non-empty route id. |

Each blocking rule is backed by the published `engines` field, an explicit upstream removal, or a runtime throw with a paired upstream rejection test. Everything else is advisory. See [evidence.md](evidence.md) for the per-rule proof and [sdk-contracts.md](sdk-contracts.md) for the full contract inventory.

## Best practices (33 entries, 7 topics)

`core` (4, rendered inline), `modes-and-routing` (5), `loaders-and-actions` (6), `navigation-and-pending-ui` (5), `error-boundaries` (4), `ssr-and-streaming` (4), `v8-migration` (5). Each entry carries an official-source URL, a severity, an `appliesTo` scope, a concrete `tsx`/`ts`/`json` example and an implementation checklist. Topics above the inline threshold are split into per-topic guides when the pack is rendered into a release guide.

## Scope notes

- Only the 8.5.5 documentation set is cited; the archived 6.30.6 and 7.18.8 snapshots are ignored except where the v8 upgrade guide explicitly references v7 behaviour.
- React Router has no official "framework adapter" surface beyond `react-router/dom` in this major line; there is no separate DOM package to guard.
- Engine gaps (contracts that cannot be expressed as zero-false-positive selectors) are listed at the end of [sdk-contracts.md](sdk-contracts.md).
