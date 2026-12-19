# TanStack React Router

The [pack](../pack.json) pins **@tanstack/react-router 1.171.0** at the upstream commit
`b8fbe03407df72f2c951a40b66255a47ff70635a` ([package manifest](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/package.json#L1-L4)).
The release declares `engines.node >=20.19`
([manifest](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/package.json#L93-L95))
and peers on `react`/`react-dom` >=18
([manifest](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/package.json#L124-L127)).
It depends on the workspace-pinned `@tanstack/router-core` 1.172.0, so option and throw
behaviour that lives in `packages/router-core/src` is cited there.

## Deterministic checks (21 rules)

**Blocking (5)** — each is backed by a documented required argument or a runtime throw with a
paired upstream assertion.

| Rule | Contract |
| --- | --- |
| TQ-ROUTER-001 | `createRoute` with `path` requires a `getParentRoute` function. |
| TQ-ROUTER-002 | `createRoute` with `id` requires a `getParentRoute` function. |
| TQ-ROUTER-008 | `redirect` requires an options object. |
| TQ-ROUTER-010 | `createRouter` requires an options object. |
| TQ-ROUTER-011 | `createRoute` requires an options object. |

**Advisory (16)** — documented contracts that are not enforced by a single paired rejection test.

| Rule | Contract |
| --- | --- |
| TQ-ROUTER-003 | `createRoute` should supply at most one truthy value among `id` and `path`. |
| TQ-ROUTER-004 | `createRouter` requires a `routeTree` option for a configured router. |
| TQ-ROUTER-005 | `RouterProvider`/`RouterContextProvider` expect a `router` prop. |
| TQ-ROUTER-006 | `getRouteApi` and `createLazyRoute` expect a non-empty route ID. |
| TQ-ROUTER-007 | `createLink` takes a host component argument. |
| TQ-ROUTER-009 | When supplied, `notFound` options should be an object. |
| TQ-ROUTER-012 | `createRouteMask` expects a route mask options object. |
| TQ-ROUTER-013 | `lazyRouteComponent` expects an importer callback. |
| TQ-ROUTER-014 | `retainSearchParams` takes `true` or an array of search param keys. |
| TQ-ROUTER-015 | `stripSearchParams` takes `true`, an array of keys or a defaults object. |
| TQ-ROUTER-016 | `createRouter` `defaultPreload` must be `false`, `'intent'`, `'viewport'` or `'render'`. |
| TQ-ROUTER-017 | The `Link` `preload` prop must be `false`, `'intent'`, `'viewport'` or `'render'`. |
| TQ-ROUTER-018 | `createRouter` `parseSearch` and `stringifySearch` must be functions. |
| TQ-ROUTER-019 | A route mask may only use `routeTree`, `from`, `to`, `params`, `search`, `hash`, `state` and `unmaskOnReload`. |
| TQ-ROUTER-020 | `useSearch`, `useParams`, `useLoaderData` and `useLoaderDeps` require an options object. |
| TQ-ROUTER-021 | `parseSearchWith` and `stringifySearchWith` expect a serializer function as their first argument. |

See [evidence.md](evidence.md) for the per-rule proof, synthetic examples and deferred
contracts, and [sdk-contracts.md](sdk-contracts.md) for the complete engine-independent
inventory of runtime throws, option traps and deprecations.

## Best practices (35 entries, 7 topics)

`core` (5, rendered inline), `file-based-routing` (5), `search-params-and-validation` (5),
`loaders-and-caching` (5), `code-splitting-and-preloading` (5), `navigation-and-context` (5),
`error-and-not-found` (5). Every entry carries an official documentation URL, a severity, an
`appliesTo` scope, a concrete `tsx`/`ts` example and an implementation checklist. Because the
pack exceeds the inline threshold and has more than one non-core topic, the renderer splits the
non-core topics into per-topic guides.

## Scope notes

- React only. Every citation is a React-agnostic `tanstack.com/router/latest/docs/**` page or a
  pinned `TanStack/router` blob permalink; no Solid/Vue/Angular/Svelte adapter page is cited.
- Citations stop at the React Router (TanStack) package and the `@tanstack/router-core` package
  it pins. `@tanstack/router-plugin`, `@tanstack/router-cli` and `@tanstack/react-start` are
  referenced only through documentation links; no rule targets them.
- No rule is blocking on the published `engines.node` range: the pack has no manifest
  declaration and the runtime behaviour is engine-independent. Blocking rules cover required
  call arguments only.
- Engine gaps (contracts that cannot be expressed as zero-false-positive selectors) are listed
  at the end of [sdk-contracts.md](sdk-contracts.md) and in [evidence.md](evidence.md).
