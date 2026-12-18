# Release evidence for 1.171.0

| Rule | Status | Detail |
| --- | --- | --- |
| TQ-ROUTER-001 | Document | The [route options reference](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22) explicitly requires a function returning the parent route. [Core initialization](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1800-L1813) calls it for child routes. The [upstream index route test](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/tests/route.test.tsx#L183-L205) supplies a parent and asserts the rendered index content and the inherited context. |
| TQ-ROUTER-002 | Document | The same [required parent callback](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28) covers layouts identified by `id`. The [upstream preload test](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/tests/issue-5778-router-provider-context-preload.test.tsx#L45-L105) asserts the pathless layout and its child both inherit updated context during preload. |
| TQ-ROUTER-003 | Hold | The [routing guide](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/routing/code-based-routing.md#L452-L461) illustrates a pathless layout with an id. The [core constructor](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1744-L1750) throws when both values are truthy. The [upstream preload test](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/tests/issue-5778-router-provider-context-preload.test.tsx#L45-L105) demonstrates a working id-only layout and a path-only child. A matching upstream rejection assertion was not found. |

| TQ-ROUTER-004 | Hold | The reference requires the tree and the positive test asserts the matched content and context. The exact core implementation permits a router to be constructed before a tree is assigned, so deferred setup stays advisory. [Source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) and [upstream assertion](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/tests/route.test.tsx#L196-L205). |
| TQ-ROUTER-005 | Hold | The provider declares a required router prop and supplies it to its context provider. The upstream assertion checks the rendered content and inherited context with an instance. [Source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L61-L86) and [upstream assertion](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/tests/route.test.tsx#L196-L205). |
| TQ-ROUTER-006 | Hold | The API reference requires a specific route ID. The tests confirm hook methods on the resulting object. They do not reject an empty ID at construction time. [Source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/getRouteApiFunction.md#L8-L16) and [upstream assertion](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/tests/route.test.tsx#L30-L49). |
| TQ-ROUTER-007 | Hold | The signature names the component to render. The upstream test wraps an intrinsic button and checks its disabled state. [Source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/link.tsx#L810-L827) and [upstream assertion](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/tests/link.test.tsx#L5795-L5819). |
| TQ-ROUTER-008 | Document | The reference requires the argument. The upstream test throws a configured redirect in a loader and asserts the final location after navigation. [Source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) and [upstream assertion](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/tests/redirect.test.tsx#L352-L411). |
| TQ-ROUTER-009 | Hold | Omission defaults to an empty object, and the test verifies that a parameterless call reaches the not-found status and retains the route head. [Source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) and [upstream assertion](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/tests/load.test.ts#L1571-L1594). |
| TQ-ROUTER-010 | Document | The reference explicitly requires an object. The test passes router options and verifies the rendered route and context. [Source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) and [upstream assertion](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/tests/route.test.tsx#L196-L205). |
| TQ-ROUTER-011 | Document | The reference explicitly requires the options. The upstream assertion renders an index route with an inherited context. [Source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16) and [upstream assertion](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/tests/route.test.tsx#L183-L205). |
| TQ-ROUTER-012 | Hold | The helper provides a typed mask definition. The upstream test constructs a mask and asserts the resulting rendered link behavior. [Source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteMaskFunction.md#L6-L16) and [upstream assertion](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/tests/link.test.tsx#L4084-L4108). |
| TQ-ROUTER-013 | Hold | The lazy component calls the importer during preload. The upstream test checks that preloading a valid callback loads and caches its component. [Source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/lazyRouteComponent.tsx#L16-L35) and [upstream assertion](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/tests/component-preload-retry.test.tsx#L18-L37). |

## Additional upstream evidence

- [Route tree can be installed later](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1318-L1356).
- [Lazy route ID](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createLazyRouteFunction.md#L8-L20).
- [Redirect loader assertions](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/tests/redirect.test.tsx#L386-L411).
- [File route runtime signature](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/fileRoute.ts#L39-L64).
- [File route empty-path test](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/tests/fileRoute.test.ts#L17-L25).
- [Root context factory](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRootRouteWithContextFunction.md#L8-L21).

## Synthetic examples

```ts
import { createRootRoute, createRoute } from '@tanstack/react-router'

const parent = createRootRoute()
declare function readParent(): () => typeof parent
declare function readPath(): string

createRoute({ path: 'items' })                                   // TQ-ROUTER-001 violation
createRoute({ path: 'items', getParentRoute: () => parent })     // pass
createRoute({ path: 'items', getParentRoute: readParent() })     // unknown

createRoute({ id: 'layout' })                                    // TQ-ROUTER-002 violation
createRoute({ id: 'layout', getParentRoute: () => parent })      // pass
createRoute({ id: 'layout', getParentRoute: readParent() })      // unknown

createRoute({ id: 'layout', path: 'items', getParentRoute: () => parent }) // TQ-ROUTER-003 advisory
createRoute({ path: 'list', getParentRoute: () => parent })      // pass
createRoute({ id: 'layout', path: readPath(), getParentRoute: () => parent }) // unknown
```

### Additional selector examples

The rows give a synthetic invalid input, a valid neighbor, and an unresolved input. `readOptions()` represents an opaque factory. Imports use the named public exports.

| API | Rule | Invalid | Valid | Unresolved |
| --- | --- | --- | --- | --- |
| `createRouter` | TQ-ROUTER-004 | `createRouter({})` | `createRouter({ routeTree: new RootRoute() })` | `createRouter(readOptions())` |
| `RouterProvider` | TQ-ROUTER-005 | `const view = <RouterProvider />` | `const view = <RouterProvider router={new Router({ routeTree: createRootRoute() })} />` | `const view = <RouterProvider {...readOptions()} />` |
| `getRouteApi` | TQ-ROUTER-006 | `getRouteApi('')` | `getRouteApi('/items')` | `getRouteApi(readOptions())` |
| `createLink` | TQ-ROUTER-007 | `createLink()` | `createLink('button')` | `createLink(readOptions())` |
| `redirect` | TQ-ROUTER-008 | `redirect()` | `redirect({ to: '/items' })` | `redirect(readOptions())` |
| `notFound` | TQ-ROUTER-009 | `notFound(null)` | `notFound()` | `notFound(readOptions())` |
| `createRouter` | TQ-ROUTER-010 | `createRouter([])` | `createRouter({ routeTree: new RootRoute() })` | `createRouter(readOptions())` |
| `createRoute` | TQ-ROUTER-011 | `createRoute([])` | `createRoute({ path: '/items', getParentRoute: () => createRootRoute() })` | `createRoute(readOptions())` |
| `createRouteMask` | TQ-ROUTER-012 | `createRouteMask([])` | `createRouteMask({ routeTree: createRootRoute(), from: '/', to: '/' })` | `createRouteMask(readOptions())` |
| `lazyRouteComponent` | TQ-ROUTER-013 | `lazyRouteComponent(3)` | `lazyRouteComponent(async () => ({ default: () => null }))` | `lazyRouteComponent(readOptions())` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Parent identity and route tree membership | Resolve the callback's returned route, children registrations, and the tree passed to `createRouter`. |
| File-based routes | Track generated route definitions and their ownership through the router generator's effective configuration. |
| Navigation and search parameters | Resolve the matched route, inherited path parameters and effective search validators. |
| Core-specific contracts | Bind the resolved transitive dependency of the React Router instance before enforcing behavior that depends on a particular core release. |
| File route path arguments | The runtime factory accepts an omitted or empty path. Relate a route definition to the generator's assigned path before enforcing generated file IDs. |
| Root context factories | Relate the returned factory to the root route and the router context. The first call has a type argument and the returned factory can omit route options. |
