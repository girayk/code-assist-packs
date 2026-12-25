# Rules for react-router

This page shows the evidence for each of the 14 rules for `react-router`. The rules were reviewed for release 8.5.5. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 10 |
| Catches known mistakes, no decision in real code | 4 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`REACT-ROUTER-001`](#react-router-001) | Warning | Catches known mistakes, decides in real code | 36 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`REACT-ROUTER-002`](#react-router-002) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-ROUTER-003`](#react-router-003) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-ROUTER-004`](#react-router-004) | Error | Catches known mistakes, no decision in real code | 0 | 1 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-ROUTER-005`](#react-router-005) | Error | Catches known mistakes, decides in real code | 278 | 72 | 0 | 0 | 0 | 15 of 15 |
| [`REACT-ROUTER-006`](#react-router-006) | Error | Catches known mistakes, decides in real code | 26 | 13 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-ROUTER-007`](#react-router-007) | Error | Catches known mistakes, decides in real code | 2 | 6 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-ROUTER-008`](#react-router-008) | Warning | Catches known mistakes, decides in real code | 115 | 364 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-ROUTER-009`](#react-router-009) | Warning | Catches known mistakes, decides in real code | 376 | 213 | 0 | 0 | 0 | 3 of 3 |
| [`REACT-ROUTER-010`](#react-router-010) | Warning | Catches known mistakes, no decision in real code | 0 | 324 | 0 | 0 | 0 | 12 of 12 |
| [`REACT-ROUTER-011`](#react-router-011) | Warning | Catches known mistakes, decides in real code | 321 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-ROUTER-012`](#react-router-012) | Warning | Catches known mistakes, decides in real code | 45 | 5 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-ROUTER-013`](#react-router-013) | Warning | Catches known mistakes, decides in real code | 291 | 9 | 0 | 0 | 0 | 3 of 3 |
| [`REACT-ROUTER-014`](#react-router-014) | Warning | Catches known mistakes, decides in real code | 48 | 10 | 0 | 0 | 0 | 3 of 3 |

## REACT-ROUTER-001

The consumer Node.js engine declaration must overlap the >=22.22.0 range published by react-router 8.5.5. ([source](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 36 checks passed and 0 stayed open. The rule reached a decision in 31 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([benjsicam/react-nestjs-rest-microservices](https://github.com/benjsicam/react-nestjs-rest-microservices/tree/fcdd42e4a37c8c0448300b4c08c00151b19c0aeb) with release 8.5.4: 1 of 1, [graphql/graphiql](https://github.com/graphql/graphiql/tree/357cd83718373330df860c35ea5dce14f3927a53) with release 8.5.3: 1 of 1, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.5.5: 1 of 1).

## REACT-ROUTER-002

The json() utility was removed from react-router. In an ES module the import fails with "does not provide an export named 'json'"; through a namespace import or require() the call throws "json is not a function". ([source](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/CHANGELOG.md#L2364-L2365))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([benjsicam/react-nestjs-rest-microservices](https://github.com/benjsicam/react-nestjs-rest-microservices/tree/fcdd42e4a37c8c0448300b4c08c00151b19c0aeb) with release 8.5.4: 3 of 3, [graphql/graphiql](https://github.com/graphql/graphiql/tree/357cd83718373330df860c35ea5dce14f3927a53) with release 8.5.3: 3 of 3, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.5.5: 3 of 3).

## REACT-ROUTER-003

defer() was removed from react-router. In an ES module the import fails with "does not provide an export named 'defer'"; through a namespace import or require() the call throws "defer is not a function". ([source](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/CHANGELOG.md#L2136-L2137))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([benjsicam/react-nestjs-rest-microservices](https://github.com/benjsicam/react-nestjs-rest-microservices/tree/fcdd42e4a37c8c0448300b4c08c00151b19c0aeb) with release 8.5.4: 3 of 3, [graphql/graphiql](https://github.com/graphql/graphiql/tree/357cd83718373330df860c35ea5dce14f3927a53) with release 8.5.3: 3 of 3, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.5.5: 3 of 3).

## REACT-ROUTER-004

React Router v8 has no react-router-dom package. When package.json does not declare react-router-dom, the import fails with "Cannot find package 'react-router-dom'". ([source](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/docs/upgrading/v7.md#L336-L336))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 1 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([benjsicam/react-nestjs-rest-microservices](https://github.com/benjsicam/react-nestjs-rest-microservices/tree/fcdd42e4a37c8c0448300b4c08c00151b19c0aeb) with release 8.5.4: 3 of 3, [graphql/graphiql](https://github.com/graphql/graphiql/tree/357cd83718373330df860c35ea5dce14f3927a53) with release 8.5.3: 3 of 3, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.5.5: 3 of 3).

## REACT-ROUTER-005

The data router factories delegate to createRouter, which throws "You must provide a non-empty routes array to createRouter" for an empty or missing routes array. ([source](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 278 checks passed and 72 stayed open. The rule reached a decision in 27 repositories.
- **New projects:** 9 decisions, no findings.
- **Known mistakes:** 15 of 15 caught ([benjsicam/react-nestjs-rest-microservices](https://github.com/benjsicam/react-nestjs-rest-microservices/tree/fcdd42e4a37c8c0448300b4c08c00151b19c0aeb) with release 8.5.4: 5 of 5, [graphql/graphiql](https://github.com/graphql/graphiql/tree/357cd83718373330df860c35ea5dce14f3927a53) with release 8.5.3: 5 of 5, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.5.5: 5 of 5).

## REACT-ROUTER-006

createStaticHandler throws "You must provide a non-empty routes array to createStaticHandler" for an empty or missing routes array. ([source](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L4393-L4396))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 26 checks passed and 13 stayed open. The rule reached a decision in 3 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([benjsicam/react-nestjs-rest-microservices](https://github.com/benjsicam/react-nestjs-rest-microservices/tree/fcdd42e4a37c8c0448300b4c08c00151b19c0aeb) with release 8.5.4: 2 of 2, [graphql/graphiql](https://github.com/graphql/graphiql/tree/357cd83718373330df860c35ea5dce14f3927a53) with release 8.5.3: 2 of 2, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.5.5: 2 of 2).

## REACT-ROUTER-007

createStaticRouter(routes, context) reads context._match while it builds the router. Without a context it throws "Cannot read properties of undefined (reading '_match')". ([source](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/server.tsx#L364-L392))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 6 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 9 of 9 caught ([benjsicam/react-nestjs-rest-microservices](https://github.com/benjsicam/react-nestjs-rest-microservices/tree/fcdd42e4a37c8c0448300b4c08c00151b19c0aeb) with release 8.5.4: 3 of 3, [graphql/graphiql](https://github.com/graphql/graphiql/tree/357cd83718373330df860c35ea5dce14f3927a53) with release 8.5.3: 3 of 3, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.5.5: 3 of 3).

## REACT-ROUTER-008

redirect(), redirectDocument() and replace() need the destination as a string; another value throws a TypeError. An empty string redirects to the current URL, which never ends when a loader returns it. ([source](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 115 checks passed and 364 stayed open. The rule reached a decision in 17 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([benjsicam/react-nestjs-rest-microservices](https://github.com/benjsicam/react-nestjs-rest-microservices/tree/fcdd42e4a37c8c0448300b4c08c00151b19c0aeb) with release 8.5.4: 3 of 3, [graphql/graphiql](https://github.com/graphql/graphiql/tree/357cd83718373330df860c35ea5dce14f3927a53) with release 8.5.3: 3 of 3, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.5.5: 3 of 3).

## REACT-ROUTER-009

data(value, init) uses only a numeric status or a ResponseInit object as its second argument. Another value, for example the string "201", is ignored without an error and the status stays 200. ([source](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2232-L2274))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 376 checks passed and 213 stayed open. The rule reached a decision in 16 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 3 of 3 caught ([benjsicam/react-nestjs-rest-microservices](https://github.com/benjsicam/react-nestjs-rest-microservices/tree/fcdd42e4a37c8c0448300b4c08c00151b19c0aeb) with release 8.5.4: 1 of 1, [graphql/graphiql](https://github.com/graphql/graphiql/tree/357cd83718373330df860c35ea5dce14f3927a53) with release 8.5.3: 1 of 1, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.5.5: 1 of 1).

## REACT-ROUTER-010

RouterProvider reads router.state in its first render and throws "Cannot read properties of undefined (reading 'state')" without a router. StaticRouterProvider throws "You must provide `router` and `context` to &lt;StaticRouterProvider>". ([source](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 324 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([benjsicam/react-nestjs-rest-microservices](https://github.com/benjsicam/react-nestjs-rest-microservices/tree/fcdd42e4a37c8c0448300b4c08c00151b19c0aeb) with release 8.5.4: 4 of 4, [graphql/graphiql](https://github.com/graphql/graphiql/tree/357cd83718373330df860c35ea5dce14f3927a53) with release 8.5.3: 4 of 4, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.5.5: 4 of 4).

## REACT-ROUTER-011

RouterProvider only consumes the router, flushSync, onError and useTransitions props; other props are ignored. ([source](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 321 checks passed and 0 stayed open. The rule reached a decision in 31 repositories.
- **New projects:** 14 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([benjsicam/react-nestjs-rest-microservices](https://github.com/benjsicam/react-nestjs-rest-microservices/tree/fcdd42e4a37c8c0448300b4c08c00151b19c0aeb) with release 8.5.4: 2 of 2, [graphql/graphiql](https://github.com/graphql/graphiql/tree/357cd83718373330df860c35ea5dce14f3927a53) with release 8.5.3: 2 of 2, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.5.5: 2 of 2).

## REACT-ROUTER-012

DOMRouterOpts only reads basename, getContext, future, hydrationData, instrumentations, dataStrategy, patchRoutesOnNavigation and window from the second argument; other keys are silently ignored. ([source](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 45 checks passed and 5 stayed open. The rule reached a decision in 23 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([benjsicam/react-nestjs-rest-microservices](https://github.com/benjsicam/react-nestjs-rest-microservices/tree/fcdd42e4a37c8c0448300b4c08c00151b19c0aeb) with release 8.5.4: 2 of 2, [graphql/graphiql](https://github.com/graphql/graphiql/tree/357cd83718373330df860c35ea5dce14f3927a53) with release 8.5.3: 2 of 2, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.5.5: 2 of 2).

## REACT-ROUTER-013

MemoryRouterOpts only reads basename, getContext, future, hydrationData, initialEntries, initialIndex, instrumentations, dataStrategy and patchRoutesOnNavigation; browser-only keys such as window are ignored. ([source](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L97-L209))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 291 checks passed and 9 stayed open. The rule reached a decision in 20 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([benjsicam/react-nestjs-rest-microservices](https://github.com/benjsicam/react-nestjs-rest-microservices/tree/fcdd42e4a37c8c0448300b4c08c00151b19c0aeb) with release 8.5.4: 1 of 1, [graphql/graphiql](https://github.com/graphql/graphiql/tree/357cd83718373330df860c35ea5dce14f3927a53) with release 8.5.3: 1 of 1, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.5.5: 1 of 1).

## REACT-ROUTER-014

useRouteLoaderData(routeId) looks the id up in loaderData and returns undefined for an empty or unknown route id. ([source](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1674-L1679))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 48 checks passed and 10 stayed open. The rule reached a decision in 14 repositories.
- **Known mistakes:** 3 of 3 caught ([benjsicam/react-nestjs-rest-microservices](https://github.com/benjsicam/react-nestjs-rest-microservices/tree/fcdd42e4a37c8c0448300b4c08c00151b19c0aeb) with release 8.5.4: 1 of 1, [graphql/graphiql](https://github.com/graphql/graphiql/tree/357cd83718373330df860c35ea5dce14f3927a53) with release 8.5.3: 1 of 1, [amir-aghajani/amo-bot](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) with release 8.5.5: 1 of 1).

[All rules](../rules.md)
