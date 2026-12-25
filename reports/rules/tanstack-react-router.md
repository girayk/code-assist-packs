# Rules for @tanstack/react-router

This page shows the evidence for each of the 21 rules for `@tanstack/react-router`. The rules were reviewed for release 1.171.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 20 |
| Catches known mistakes, no decision in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`TQ-ROUTER-001`](#tq-router-001) | Error | Catches known mistakes, decides in real code | 2,086 | 246 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-ROUTER-002`](#tq-router-002) | Error | Catches known mistakes, decides in real code | 2,286 | 46 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-ROUTER-003`](#tq-router-003) | Error | Catches known mistakes, decides in real code | 2,286 | 46 | 0 | 0 | 0 | 6 of 6 |
| [`TQ-ROUTER-004`](#tq-router-004) | Warning | Catches known mistakes, no decision in real code | 0 | 1,034 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-ROUTER-005`](#tq-router-005) | Error | Catches known mistakes, decides in real code | 1 | 1,104 | 0 | 0 | 0 | 9 of 9 |
| [`TQ-ROUTER-006`](#tq-router-006) | Warning | Catches known mistakes, decides in real code | 187 | 1 | 0 | 0 | 0 | 6 of 6 |
| [`TQ-ROUTER-007`](#tq-router-007) | Warning | Catches known mistakes, decides in real code | 10 | 28 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-ROUTER-008`](#tq-router-008) | Error | Catches known mistakes, decides in real code | 564 | 344 | 0 | 0 | 0 | 6 of 6 |
| [`TQ-ROUTER-009`](#tq-router-009) | Warning | Catches known mistakes, decides in real code | 138 | 66 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-ROUTER-010`](#tq-router-010) | Error | Catches known mistakes, decides in real code | 1,028 | 6 | 0 | 0 | 0 | 6 of 6 |
| [`TQ-ROUTER-011`](#tq-router-011) | Error | Catches known mistakes, decides in real code | 2,311 | 21 | 0 | 0 | 0 | 6 of 6 |
| [`TQ-ROUTER-012`](#tq-router-012) | Warning | Catches known mistakes, decides in real code | 2 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-ROUTER-013`](#tq-router-013) | Warning | Catches known mistakes, decides in real code | 430 | 8 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-ROUTER-014`](#tq-router-014) | Warning | Catches known mistakes, decides in real code | 10 | 1 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-ROUTER-015`](#tq-router-015) | Warning | Catches known mistakes, decides in real code | 24 | 35 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-ROUTER-016`](#tq-router-016) | Warning | Catches known mistakes, decides in real code | 1,015 | 19 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-ROUTER-017`](#tq-router-017) | Warning | Catches known mistakes, decides in real code | 4,270 | 197 | 0 | 0 | 0 | 3 of 3 |
| [`TQ-ROUTER-018`](#tq-router-018) | Error | Catches known mistakes, decides in real code | 1,012 | 22 | 0 | 0 | 0 | 9 of 9 |
| [`TQ-ROUTER-019`](#tq-router-019) | Warning | Catches known mistakes, decides in real code | 2 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`TQ-ROUTER-020`](#tq-router-020) | Error | Catches known mistakes, decides in real code | 873 | 16 | 0 | 0 | 0 | 15 of 15 |
| [`TQ-ROUTER-021`](#tq-router-021) | Warning | Catches known mistakes, decides in real code | 5 | 1 | 0 | 0 | 0 | 6 of 6 |

## TQ-ROUTER-001

A createRoute call with a path requires a getParentRoute function. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L22))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2,086 checks passed and 246 stayed open. The rule reached a decision in 58 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 1 of 1, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 1 of 1, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 1 of 1).
- **Not counted:** 3 tries, because outside the rule: it only covers routes with a path. createRoute() itself works, but adding this route to a router throws, and no rule reports that.

## TQ-ROUTER-002

A createRoute call with an id requires a getParentRoute function. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouteOptionsType.md#L10-L28))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2,286 checks passed and 46 stayed open. The rule reached a decision in 58 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 1 of 1, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 1 of 1, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 1 of 1).
- **Not counted:** 3 tries, because outside the rule: it only covers routes with an id. createRoute() itself works, but adding this route to a router throws, and no rule reports that.

## TQ-ROUTER-003

createRoute() throws "Route cannot have both an 'id' and a 'path' option." when both are set. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1748-L1750))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2,286 checks passed and 46 stayed open. The rule reached a decision in 58 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 2 of 2, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 2 of 2).

## TQ-ROUTER-004

createRouter requires a routeTree option for a configured router. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 1,034 stayed open. The rule reached no decision.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 1 of 1, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 1 of 1, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 1 of 1).

## TQ-ROUTER-005

RouterProvider and RouterContextProvider read router.options while rendering and throw a TypeError without a router. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/RouterProvider.tsx#L27-L49))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 1,104 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 3 of 3, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 3 of 3, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 3 of 3).

## TQ-ROUTER-006

Route APIs and lazy route factories expect a non-empty route ID. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/getRouteApiFunction.md#L8-L16))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 187 checks passed and 1 stayed open. The rule reached a decision in 26 repositories.
- **New projects:** 46 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 2 of 2, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 2 of 2).

## TQ-ROUTER-007

createLink takes a host component argument. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/link.tsx#L810-L827))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 10 checks passed and 28 stayed open. The rule reached a decision in 7 repositories.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 1 of 1, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 1 of 1, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 1 of 1).

## TQ-ROUTER-008

redirect requires an options object. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 564 checks passed and 344 stayed open. The rule reached a decision in 89 repositories.
- **New projects:** 45 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 2 of 2, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 2 of 2).

## TQ-ROUTER-009

When supplied, notFound options should be an object. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 138 checks passed and 66 stayed open. The rule reached a decision in 35 repositories.
- **New projects:** 7 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 1 of 1, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 1 of 1, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 1 of 1).

## TQ-ROUTER-010

createRouter requires an options object. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,028 checks passed and 6 stayed open. The rule reached a decision in 143 repositories.
- **New projects:** 17 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 2 of 2, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 2 of 2).

## TQ-ROUTER-011

createRoute requires an options object for a code-based route. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteFunction.md#L6-L16))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2,311 checks passed and 21 stayed open. The rule reached a decision in 59 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 2 of 2, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 2 of 2).

## TQ-ROUTER-012

createRouteMask expects a route mask options object. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouteMaskFunction.md#L6-L16))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 1 of 1, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 1 of 1, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 1 of 1).

## TQ-ROUTER-013

lazyRouteComponent expects an importer callback. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/lazyRouteComponent.tsx#L16-L35))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 430 checks passed and 8 stayed open. The rule reached a decision in 13 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 1 of 1, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 1 of 1, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 1 of 1).

## TQ-ROUTER-014

retainSearchParams takes true or an array of search param keys. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/retainSearchParamsFunction.md#L8-L11))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 10 checks passed and 1 stayed open. The rule reached a decision in 5 repositories.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 1 of 1, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 1 of 1, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 1 of 1).

## TQ-ROUTER-015

stripSearchParams takes true, an array of keys, or a defaults object. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/stripSearchParamsFunction.md#L8-L14))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 24 checks passed and 35 stayed open. The rule reached a decision in 8 repositories.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 1 of 1, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 1 of 1, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 1 of 1).

## TQ-ROUTER-016

createRouter defaultPreload must be false, 'intent', 'viewport' or 'render'. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,015 checks passed and 19 stayed open. The rule reached a decision in 138 repositories.
- **New projects:** 17 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 1 of 1, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 1 of 1, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 1 of 1).

## TQ-ROUTER-017

The Link preload prop must be false, 'intent', 'viewport' or 'render'. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4,270 checks passed and 197 stayed open. The rule reached a decision in 114 repositories.
- **New projects:** 225 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 1 of 1, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 1 of 1, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 1 of 1).

## TQ-ROUTER-018

createRouter() calls parseSearch and stringifySearch while it reads the first location, so a value that is not a function throws a TypeError. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,012 checks passed and 22 stayed open. The rule reached a decision in 136 repositories.
- **New projects:** 16 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 3 of 3, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 3 of 3, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 3 of 3).

## TQ-ROUTER-019

A route mask may only use routeTree, from, to, params, search, hash, state, unsafeRelative and unmaskOnReload. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/route.ts#L1589-L1598))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 2 of 2, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 2 of 2).

## TQ-ROUTER-020

useSearch(), useParams(), useLoaderData() and useLoaderDeps() read their options argument and throw a TypeError without it. The hooks of a route object take no required options. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 873 checks passed and 16 stayed open. The rule reached a decision in 73 repositories.
- **New projects:** 27 decisions, no findings.
- **Known mistakes:** 15 of 15 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 5 of 5, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 5 of 5, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 5 of 5).

## TQ-ROUTER-021

parseSearchWith and stringifySearchWith expect a serializer function as their first argument. ([source](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/searchParams.ts#L16-L26))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 5 checks passed and 1 stayed open. The rule reached a decision in 2 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 6 of 6 caught ([kriasoft/react-starter-kit](https://github.com/kriasoft/react-starter-kit/tree/6993bca04a6f8a89e86f7d4f7384a99c42e745f9) with release 1.171.0: 2 of 2, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 1.97.21: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 1.171.0: 2 of 2).

[All rules](../rules.md)
