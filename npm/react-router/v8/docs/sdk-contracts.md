# react-router 8.5.5 — SDK & API contract inventory (engine-independent)

Pinned: **react-router 8.5.5**, upstream `remix-run/react-router` @
`d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d`, package directory `packages/react-router`.

This is a complete, engine-independent inventory of the runtime throws,
argument/option traps, removed v6/v7 APIs and documented contracts of the
React Router 8 line. It is written for the engine team to implement checks in
parallel and for AI agents to avoid real bugs. No contract here was dropped
because the current AST engine cannot express it. Every permalink was verified
against the pinned checkout (path exists, anchor in range).

Severity legend: **throw** = synchronous runtime exception; **async** = surfaces
through the router's error boundary / 500 path; **removed** = the symbol no
longer exists (`TypeError: x is not a function` at use); **behavior** = silent
behaviour change; **API** = documented contract that is not enforced at runtime.

| # | Contract | Real code pattern | Severity + why | Pinned source / test |
| --- | --- | --- | --- | --- |
| 1 | Node.js engine floor | running 8.5.5 on Node 20 | manifest: `engines.node` is `>=22.22.0` (REACT-ROUTER-001, advisory) | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138 |
| 2 | `json()` removed | `json({ ok: true })` | removed: no longer exported, call throws (REACT-ROUTER-002, blocking) | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/CHANGELOG.md#L2364-L2365 |
| 3 | `defer()` removed | `defer({ a: promise })` | removed: no longer exported, call throws (REACT-ROUTER-003, blocking) | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/CHANGELOG.md#L2136-L2137 |
| 4 | `react-router-dom` package removed | `import { Link } from "react-router-dom"` | removed: the package is not published in v8; import fails to resolve (REACT-ROUTER-004, blocking) | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/docs/upgrading/v7.md#L336-L336 |
| 5 | Data router needs a routes array | `createBrowserRouter([])` | throw: `"You must provide a non-empty routes array to createRouter"` (REACT-ROUTER-005, blocking) | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067 · https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/__tests__/router/router-test.ts#L92-L102 |
| 6 | `createStaticHandler` needs a routes array | `createStaticHandler([])` | throw: `"You must provide a non-empty routes array to createStaticHandler"` (REACT-ROUTER-006, advisory) | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L4393-L4396 |
| 7 | `createStaticRouter` needs a context | `createStaticRouter(routes, null)` | throw: reads `context._match` (REACT-ROUTER-007, advisory) | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/server.tsx#L364-L375 |
| 8 | Redirect target must be a non-empty string | `redirect("")` | API: written verbatim to the `Location` header (REACT-ROUTER-008, advisory) | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2321 |
| 9 | Malformed absolute redirect targets throw | `redirect("https:" + "///example.com")` | throw: `"External navigation is not allowed"` from `validateDocumentNavigationTarget` | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/navigation.ts#L56-L75 |
| 10 | `data()` init must be a number or ResponseInit | `data(value, "201")` | behavior: a non-number init is passed through as `ResponseInit` (REACT-ROUTER-009, advisory) | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2269-L2274 |
| 11 | `<RouterProvider>` needs `router` | `<RouterProvider />` | throw in render: reads `router.state` (REACT-ROUTER-010, advisory) | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L308 |
| 12 | `<RouterProvider>` ignores unknown props | `<RouterProvider router={r} bogus={1} />` | behavior: only `router`, `flushSync`, `onError`, `useTransitions` are read (REACT-ROUTER-011, advisory) | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420 |
| 13 | `createBrowserRouter` / `createHashRouter` options | `createBrowserRouter(routes, { bogus: 1 })` | behavior: unknown `DOMRouterOpts` keys are ignored (REACT-ROUTER-012, advisory) | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622 |
| 14 | `createMemoryRouter` options | `createMemoryRouter(routes, { window })` | behavior: `MemoryRouterOpts` has no `window` key (REACT-ROUTER-013, advisory) | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L97-L209 |
| 15 | `useRouteLoaderData()` needs a route id | `useRouteLoaderData("")` | behavior: returns `undefined` for an empty or unknown id (REACT-ROUTER-014, advisory) | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1674-L1679 |
| 16 | Data hooks require a data router | `useLoaderData()` under `<BrowserRouter>` | throw: `<hook> must be used within a data router` for `useLoaderData`, `useActionData`, `useFetcher`, `useNavigation`, `useRevalidator`, `useRouteLoaderData`, `useBlocker` | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1435-L1465 |
| 17 | `useLoaderData` takes no runtime argument | `useLoaderData("routes/teams")` | behavior: the argument is ignored in v8; use `useRouteLoaderData("routes/teams")` | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1636-L1640 |
| 18 | Index routes cannot have children | `{ index: true, children: [...] }` | throw: `"Cannot specify children on an index route"` | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L1023-L1026 |
| 19 | Route ids must be globally unique | two routes with `id: "root"` | throw: `Found a route id collision on id "root"` | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L1027-L1031 |
| 20 | Optional path segments are capped | 13 `:a?` segments in one branch | throw: exceeds the limit of 12 optional segments | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L1728-L1744 |
| 21 | `to` path objects cannot mix separators | `navigate({ pathname: "/a?b=1" })` | throw: `getInvalidPathError("?")` for `?` in pathname, `#` in pathname, and `#` in search | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2126-L2141 |
| 22 | `generatePath` requires every mandatory param | `generatePath("/teams/:id")` | throw: `Missing ":id" param` | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L1659-L1663 |
| 23 | `RouterContextProvider.get` throws when unset | `context.get(userContext)` with no default | throw: `"No value found for context"` | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L242-L252 |
| 24 | Navigation to an invalid protocol throws | `navigate("javascript:alert(1)")` | throw: `"Invalid redirect location"` from the navigator | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1180-L1184 |
| 25 | Loader/action headers need a `headers` export | `data(v, { headers })` without `headers()` | behavior: headers are not sent automatically; only `Set-Cookie` survives | https://reactrouter.com/how-to/headers |
| 26 | `v8_*` future flags are opt-in on v7 | `future.v8_middleware` | API: documented migration path; the flags are required to pre-test v8 behaviour on 7.x | https://reactrouter.com/upgrading/v7 |
| 27 | `matches[i].data` is gone in v8 | `useMatches()[0].data` | behavior: read `loaderData` on `MetaArgs`, `MetaArgs.matches[i]` and `useMatches()` results | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/docs/upgrading/v7.md#L280-L286 |

## Engine gaps (provable upstream, not yet expressible as a zero-false-positive selector)

| Candidate | Why the current engine cannot express it | Upstream evidence |
| --- | --- | --- |
| `useLoaderData(...)` runtime argument | Needs an "argument must be absent" test on a call site; `checks` require at least one field. | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1636-L1640 |
| Malformed redirect destinations | The throw happens after URL parsing inside `validateDocumentNavigationTarget`; no literal-prefix test expresses "three or more slashes". | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/navigation.ts#L56-L75 |
| Route array validation (index children, id collisions, optional-segment cap) | Requires resolving the route array literal element by element and relating nested `children`. | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L1022-L1031 |
| Hooks used outside a data router | Requires knowing which provider is mounted above the component; the selector language analyses call sites, not the render tree. | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1435-L1465 |
| `headers` export coverage | Requires matching a `data(..., { headers })` call in a route module with the presence of an exported `headers` function in the same module. | https://reactrouter.com/how-to/headers |
| `to` object separator validation | The throw depends on `?`/`#` characters inside object fields; a `checks` run on string fields could express it, but the object is usually spread from variables and would go unknown. | https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2126-L2141 |
