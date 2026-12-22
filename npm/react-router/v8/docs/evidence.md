# Release evidence for react-router 8.5.5

Pinned commit `d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d` (`packages/react-router`).

| Rule | Status | Detail |
| --- | --- | --- |
| REACT-ROUTER-001 | Manifest (advisory) | [package.json](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) publishes `engines.node: ">=22.22.0"`. The rule fires when the consumer range does not intersect it. |
| REACT-ROUTER-002 | Blocking (removal) | [CHANGELOG](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/CHANGELOG.md#L2364-L2365) records the removal of `json()`. The [public export list](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/index.ts#L90-L100) still exports `data` and `redirect` but no `json`. |
| REACT-ROUTER-003 | Blocking (removal) | [CHANGELOG](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/CHANGELOG.md#L2136-L2137) lists `defer` among the exports removed from React Router; the [export list](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/index.ts#L90-L100) contains no `defer`. |
| REACT-ROUTER-004 | Blocking (removal) | The upgrade guide states that [v8 removes the `react-router-dom` re-export package](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/docs/upgrading/v7.md#L336-L336). The repository ships no `react-router-dom` package. |
| REACT-ROUTER-005 | Blocking (throw + rejection test) | `createRouter` [invariant](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) throws `"You must provide a non-empty routes array to createRouter"`; the three factories forward their first argument to it. Paired [upstream rejection test](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/__tests__/router/router-test.ts#L92-L102). |
| REACT-ROUTER-006 | Advisory | `createStaticHandler` [invariant](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L4393-L4396) throws `"You must provide a non-empty routes array to createStaticHandler"`. The rejection test found upstream covers `createRouter`, not this helper, so the rule stays advisory. |
| REACT-ROUTER-007 | Advisory | `createStaticRouter` [signature](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/server.tsx#L364-L375) requires the `StaticHandlerContext` and later reads `context._match`. No dedicated rejection test was found. |
| REACT-ROUTER-008 | Advisory | `redirect` [implementation](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2321) validates the destination and writes it to the `Location` header; `redirectDocument` and `replace` share the `RedirectFunction` signature. |
| REACT-ROUTER-009 | Advisory | `data(value, init)` [implementation](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2269-L2274) narrows `init` with `typeof init === "number" ? { status } : init`, so only a number or an init object is meaningful. |
| REACT-ROUTER-010 | Advisory | `RouterProviderProps` [declares `router` as required](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L308) and reads `router.state` during render. |
| REACT-ROUTER-011 | Advisory | `RouterProvider` [destructures only those four props](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420); any other prop is silently ignored. |
| REACT-ROUTER-012 | Advisory | [`DOMRouterOpts`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) contains exactly `basename`, `getContext`, `future`, `hydrationData`, `instrumentations`, `dataStrategy`, `patchRoutesOnNavigation` and `window`. |
| REACT-ROUTER-013 | Advisory | [`MemoryRouterOpts`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L97-L209) contains exactly `basename`, `getContext`, `future`, `hydrationData`, `initialEntries`, `initialIndex`, `instrumentations`, `dataStrategy` and `patchRoutesOnNavigation`. |
| REACT-ROUTER-014 | Advisory | `useRouteLoaderData` [reads `data.loaderData[routeId]`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1674-L1679) and returns `undefined` for an unknown or empty id. |

## Synthetic examples

The rows below show the invalid input, a valid neighbour and an unresolved input per rule. `readX()` stands for an opaque factory whose value cannot be resolved statically.

| Rule | Invalid | Valid | Unresolved |
| --- | --- | --- | --- |
| REACT-ROUTER-001 | `"engines": { "node": "^20" }` | `"engines": { "node": ">=22.22.0" }` | `"engines": { "node": ">=22.22.0 <23" }` |
| REACT-ROUTER-002 | `json({ ok: true })` | `data({ ok: true }, 201)` | `json(readPayload())` |
| REACT-ROUTER-003 | `defer({ a: promise })` | `({ a: promise })` | `defer(readDeferred())` |
| REACT-ROUTER-004 | `import { Link } from "react-router-dom"` | `import { Link } from "react-router"` | dynamic import of a computed specifier |
| REACT-ROUTER-005 | `createBrowserRouter([])` | `createBrowserRouter([{ path: "/" }])` | `createBrowserRouter(readRoutes())` |
| REACT-ROUTER-006 | `createStaticHandler([])` | `createStaticHandler([{ path: "/" }])` | `createStaticHandler(readRoutes())` |
| REACT-ROUTER-007 | `createStaticRouter(routes, null)` | `createStaticRouter(routes, context)` | `createStaticRouter(routes, readContext())` |
| REACT-ROUTER-008 | `redirect("")` | `redirect("/login")` | `redirect(readTarget())` |
| REACT-ROUTER-009 | `data(x, "201")` | `data(x, 201)` / `data(x)` | `data(x, readInit())` |
| REACT-ROUTER-010 | `<RouterProvider />` | `<RouterProvider router={router} />` | `<RouterProvider {...spread} />` |
| REACT-ROUTER-011 | `<RouterProvider router={r} bogus={1} />` | `<RouterProvider router={r} />` | `<RouterProvider {...spread} />` |
| REACT-ROUTER-012 | `createBrowserRouter(routes, { bogus: 1 })` | `createBrowserRouter(routes, { basename: "/app" })` | `createBrowserRouter(routes, opts)` |
| REACT-ROUTER-013 | `createMemoryRouter(routes, { window })` | `createMemoryRouter(routes, { initialEntries: ["/"] })` | `createMemoryRouter(routes, opts)` |
| REACT-ROUTER-014 | `useRouteLoaderData("")` | `useRouteLoaderData("routes/teams")` | `useRouteLoaderData(readId())` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| `useLoaderData(...)` runtime argument | v8 accepts no runtime argument (`useLoaderData<T>()`); the selector language has no "argument must be absent" test for a call site. |
| `redirect("https:" + "///host")` malformed targets | Detection lives in `validateDocumentNavigationTarget`, which parses the destination; no literal prefix test can express "three or more slashes". |
| Route object shape (`path` vs `index`, `Component` vs `element`) | Requires resolving the route array elements and their relationship to the tree. |
| `middleware` / `clientMiddleware` export shape | Requires module export analysis rather than a call-site selector. |
| Loader return serializability | Requires following the returned value through user code. |

## Post-audit adjustment

- Scoped `REACT-ROUTER-011` (`allowedKeys`) to `RouterProvider` only (removing `StaticRouterProvider`, which accepts `context`, `hydrate`, and `nonce` per `packages/react-router/lib/dom/server.tsx#L107-L127`) and allowed React's `key` prop.
