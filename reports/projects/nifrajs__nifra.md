# nifrajs/nifra

The scan reported no problems. 113 of the 773 checks stayed open.

| | |
|---|---|
| Project | [nifrajs/nifra](https://github.com/nifrajs/nifra) |
| Commit | [`8940147`](https://github.com/nifrajs/nifra/tree/89401470e8368d999ee4b3940afad0ad7201d042) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 4,141 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 773 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 622 | The code follows the rule |
| Open | 113 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 38 | The rule does not concern this place or the installed version |
| **Total** | **773** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nifrajs__nifra.csv](nifrajs__nifra.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 64 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 49 | It is added in a way that the source does not show completely. |
| **Total** | **113** | |

<details>
<summary>All 113 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-005` | [bench/http/worst-case/serve-node-fastify.ts:45](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/bench/http/worst-case/serve-node-fastify.ts#L45) | A condition decides whether fastify#default runs |
| 2 | `FASTIFY-006` | [bench/http/worst-case/serve-node-fastify.ts:45](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/bench/http/worst-case/serve-node-fastify.ts#L45) | A condition decides whether fastify#default runs |
| 3 | `FASTIFY-014` | [bench/http/worst-case/serve-node-fastify.ts:21](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/bench/http/worst-case/serve-node-fastify.ts#L21) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [bench/profiling/proto-policy-probe.ts:33](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/bench/profiling/proto-policy-probe.ts#L33) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-016` | [bench/http/worst-case/serve-node-fastify.ts:21](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/bench/http/worst-case/serve-node-fastify.ts#L21) | Cannot verify fastify#default bodyLimit |
| 6 | `FASTIFY-016` | [bench/profiling/proto-policy-probe.ts:33](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/bench/profiling/proto-policy-probe.ts#L33) | Cannot verify fastify#default bodyLimit |
| 7 | `FASTIFY-021` | [bench/http/worst-case/serve-node-fastify.ts:21](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/bench/http/worst-case/serve-node-fastify.ts#L21) | Cannot verify fastify#default schema.body |
| 8 | `GRAPHQL-014` | [packages/graphql/src/http.ts:226](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L226) | A condition decides whether graphql#GraphQLError runs |
| 9 | `GRAPHQL-014` | [packages/graphql/src/http.ts:241](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L241) | A condition decides whether graphql#GraphQLError runs |
| 10 | `GRAPHQL-014` | [packages/graphql/src/http.ts:246](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L246) | A condition decides whether graphql#GraphQLError runs |
| 11 | `GRAPHQL-014` | [packages/graphql/src/http.ts:279](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L279) | A condition decides whether graphql#GraphQLError runs |
| 12 | `GRAPHQL-014` | [packages/graphql/src/http.ts:287](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L287) | A condition decides whether graphql#GraphQLError runs |
| 13 | `GRAPHQL-014` | [packages/graphql/src/http.ts:301](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L301) | A condition decides whether graphql#GraphQLError runs |
| 14 | `GRAPHQL-014` | [packages/graphql/src/http.ts:331](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L331) | A condition decides whether graphql#GraphQLError runs |
| 15 | `GRAPHQL-014` | [packages/graphql/src/http.ts:361](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L361) | A condition decides whether graphql#GraphQLError runs |
| 16 | `GRAPHQL-014` | [packages/graphql/src/http.ts:362](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L362) | A condition decides whether graphql#GraphQLError runs |
| 17 | `GRAPHQL-014` | [packages/graphql/src/http.ts:475](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L475) | A condition decides whether graphql#GraphQLError runs |
| 18 | `GRAPHQL-014` | [packages/graphql/src/http.ts:515](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L515) | A condition decides whether graphql#GraphQLError runs |
| 19 | `GRAPHQL-014` | [packages/graphql/src/ws.ts:444](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/ws.ts#L444) | A condition decides whether graphql#GraphQLError runs |
| 20 | `GRAPHQL-015` | [packages/graphql/src/http.ts:226](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L226) | A condition decides whether graphql#GraphQLError runs |
| 21 | `GRAPHQL-015` | [packages/graphql/src/http.ts:241](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L241) | A condition decides whether graphql#GraphQLError runs |
| 22 | `GRAPHQL-015` | [packages/graphql/src/http.ts:246](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L246) | A condition decides whether graphql#GraphQLError runs |
| 23 | `GRAPHQL-015` | [packages/graphql/src/http.ts:279](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L279) | A condition decides whether graphql#GraphQLError runs |
| 24 | `GRAPHQL-015` | [packages/graphql/src/http.ts:287](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L287) | A condition decides whether graphql#GraphQLError runs |
| 25 | `GRAPHQL-015` | [packages/graphql/src/http.ts:301](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L301) | A condition decides whether graphql#GraphQLError runs |
| 26 | `GRAPHQL-015` | [packages/graphql/src/http.ts:331](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L331) | A condition decides whether graphql#GraphQLError runs |
| 27 | `GRAPHQL-015` | [packages/graphql/src/http.ts:361](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L361) | A condition decides whether graphql#GraphQLError runs |
| 28 | `GRAPHQL-015` | [packages/graphql/src/http.ts:362](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L362) | A condition decides whether graphql#GraphQLError runs |
| 29 | `GRAPHQL-015` | [packages/graphql/src/http.ts:449](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L449) | Cannot verify graphql#GraphQLError originalError |
| 30 | `GRAPHQL-015` | [packages/graphql/src/http.ts:475](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L475) | A condition decides whether graphql#GraphQLError runs |
| 31 | `GRAPHQL-015` | [packages/graphql/src/http.ts:515](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L515) | A condition decides whether graphql#GraphQLError runs |
| 32 | `GRAPHQL-015` | [packages/graphql/src/ws.ts:444](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/ws.ts#L444) | A condition decides whether graphql#GraphQLError runs |
| 33 | `GRAPHQL-020` | [packages/graphql/src/limits.ts:30](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/limits.ts#L30) | Unresolved argument of graphql#validate |
| 34 | `GRAPHQL-021` | [packages/graphql/src/http.ts:344](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/http.ts#L344) | Cannot verify graphql#execute schema, document |
| 35 | `GRAPHQL-021` | [packages/graphql/src/ws.ts:304](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/ws.ts#L304) | Cannot verify graphql#execute schema, document |
| 36 | `GRAPHQL-021` | [packages/graphql/src/ws.ts:306](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/ws.ts#L306) | Cannot verify graphql#execute schema, document |
| 37 | `GRAPHQL-021` | [packages/graphql/src/ws.ts:312](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/ws.ts#L312) | Cannot verify graphql#subscribe schema, document |
| 38 | `GRAPHQL-021` | [packages/graphql/src/ws.ts:314](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/ws.ts#L314) | Cannot verify graphql#subscribe schema, document |
| 39 | `GRAPHQL-022` | [packages/graphql/src/ws.ts:304](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/ws.ts#L304) | Cannot verify graphql#execute source |
| 40 | `GRAPHQL-022` | [packages/graphql/src/ws.ts:306](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/ws.ts#L306) | Cannot verify graphql#execute source |
| 41 | `GRAPHQL-022` | [packages/graphql/src/ws.ts:312](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/ws.ts#L312) | Cannot verify graphql#subscribe source |
| 42 | `GRAPHQL-022` | [packages/graphql/src/ws.ts:314](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/graphql/src/ws.ts#L314) | Cannot verify graphql#subscribe source |
| 43 | `REACT-001` | [packages/web-react/src/await.ts:74](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/await.ts#L74) | A condition decides whether react#createElement runs |
| 44 | `REACT-001` | [packages/web-react/src/client.ts:64](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/client.ts#L64) | Unresolved argument of react#createElement |
| 45 | `REACT-001` | [packages/web-react/src/client.ts:74](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/client.ts#L74) | A condition decides whether react#createElement runs |
| 46 | `REACT-001` | [packages/web-react/src/i18n.ts:88](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/i18n.ts#L88) | A condition decides whether react#createElement runs |
| 47 | `REACT-001` | [packages/web-react/src/keep-alive.ts:77](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/keep-alive.ts#L77) | A condition decides whether react#createElement runs |
| 48 | `REACT-001` | [packages/web-react/src/keep-alive.ts:84](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/keep-alive.ts#L84) | A condition decides whether react#createElement runs |
| 49 | `REACT-001` | [packages/web-react/src/keep-alive.ts:98](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/keep-alive.ts#L98) | A condition decides whether react#createElement runs |
| 50 | `REACT-001` | [packages/web-react/src/keep-alive.ts:127](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/keep-alive.ts#L127) | A condition decides whether react#createElement runs |
| 51 | `REACT-001` | [packages/web-react/src/ppr.ts:142](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/ppr.ts#L142) | A condition decides whether react#createElement runs |
| 52 | `REACT-001` | [packages/web-react/src/route-slot.ts:66](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/route-slot.ts#L66) | A condition decides whether react#createElement runs |
| 53 | `REACT-001` | [packages/web-react/src/slot.ts:76](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/slot.ts#L76) | A condition decides whether react#createElement runs |
| 54 | `REACT-001` | [packages/web-react/test/fixtures/server-components/Summary.component.server.tsx:35](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/test/fixtures/server-components/Summary.component.server.tsx#L35) | A condition decides whether react#createElement runs |
| 55 | `REACT-001` | [packages/web-react/test/fixtures/server-components/entry-ssr.backend.ts:119](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/test/fixtures/server-components/entry-ssr.backend.ts#L119) | Unresolved argument of react#createElement |
| 56 | `REACT-002` | [packages/web-react/src/server-components/guard.ts:154](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/server-components/guard.ts#L154) | A condition decides whether react#cloneElement runs |
| 57 | `REACT-002` | [packages/web-react/test/fixtures/server-components/Summary.component.server.tsx:65](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/test/fixtures/server-components/Summary.component.server.tsx#L65) | A condition decides whether react#default.cloneElement runs |
| 58 | `REACT-002` | [packages/web-react/test/fixtures/server-components/Summary.component.server.tsx:66](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/test/fixtures/server-components/Summary.component.server.tsx#L66) | A condition decides whether react#default.cloneElement runs |
| 59 | `REACT-003` | [packages/web-react/src/memo-chain.ts:16](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/memo-chain.ts#L16) | A condition decides whether react#memo runs |
| 60 | `REACT-005` | [packages/web-react/src/keep-alive.ts:67](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/keep-alive.ts#L67) | Unresolved argument of react#useContext |
| 61 | `REACT-013` | [packages/web-react/src/client.ts:108](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/client.ts#L108) | Unresolved argument of react#useSyncExternalStore |
| 62 | `REACT-013` | [packages/web-react/src/fetcher.ts:49](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/fetcher.ts#L49) | Unresolved argument of react#useSyncExternalStore |
| 63 | `REACT-013` | [packages/web-react/src/fetcher.ts:64](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/fetcher.ts#L64) | Unresolved argument of react#useSyncExternalStore |
| 64 | `REACT-013` | [packages/web-react/src/fn.ts:42](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/fn.ts#L42) | Unresolved argument of react#useSyncExternalStore |
| 65 | `REACT-013` | [packages/web-react/src/keep-alive.ts:161](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/keep-alive.ts#L161) | Unresolved argument of react#useSyncExternalStore |
| 66 | `REACT-013` | [packages/web-react/src/query.ts:131](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/query.ts#L131) | Unresolved argument of react#useSyncExternalStore |
| 67 | `REACT-013` | [packages/web-react/src/query.ts:205](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/query.ts#L205) | Unresolved argument of react#useSyncExternalStore |
| 68 | `REACT-013` | [packages/web-react/src/route-slot.ts:40](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/route-slot.ts#L40) | Unresolved argument of react#useSyncExternalStore |
| 69 | `REACT-014` | [packages/web-react/src/client.ts:108](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/client.ts#L108) | Unresolved argument of react#useSyncExternalStore |
| 70 | `REACT-014` | [packages/web-react/src/fetcher.ts:49](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/fetcher.ts#L49) | Unresolved argument of react#useSyncExternalStore |
| 71 | `REACT-014` | [packages/web-react/src/fetcher.ts:64](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/fetcher.ts#L64) | Unresolved argument of react#useSyncExternalStore |
| 72 | `REACT-014` | [packages/web-react/src/fn.ts:42](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/fn.ts#L42) | Unresolved argument of react#useSyncExternalStore |
| 73 | `REACT-014` | [packages/web-react/src/keep-alive.ts:161](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/keep-alive.ts#L161) | Unresolved argument of react#useSyncExternalStore |
| 74 | `REACT-014` | [packages/web-react/src/query.ts:131](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/query.ts#L131) | Unresolved argument of react#useSyncExternalStore |
| 75 | `REACT-014` | [packages/web-react/src/query.ts:205](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/query.ts#L205) | Unresolved argument of react#useSyncExternalStore |
| 76 | `REACT-014` | [packages/web-react/src/route-slot.ts:40](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/route-slot.ts#L40) | Unresolved argument of react#useSyncExternalStore |
| 77 | `REACT-DOM-002` | [packages/web-react/src/client.ts:46](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/client.ts#L46) | A condition decides whether react-dom/client#hydrateRoot runs |
| 78 | `REACT-DOM-002` | [packages/web-react/src/ppr.ts:108](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/src/ppr.ts#L108) | A condition decides whether react-dom/client#hydrateRoot runs |
| 79 | `REACT-DOM-003` | [packages/web-react/test/fixtures/server-components/frontend/Client.tsx:34](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-react/test/fixtures/server-components/frontend/Client.tsx#L34) | A condition decides whether react-dom#createPortal runs |
| 80 | `SVELTE-005` | [packages/web/test/fixtures/server-components/svelte/entry.backend.ts:115](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web/test/fixtures/server-components/svelte/entry.backend.ts#L115) | Cannot verify svelte/server#render csp.nonce |
| 81 | `SVELTE-006` | [packages/web-svelte/test/href-prop.test-d.ts:8](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-svelte/test/href-prop.test-d.ts#L8) | Cannot verify svelte#mount target, anchor, renderer |
| 82 | `SVELTE-006` | [packages/web-svelte/test/href-prop.test-d.ts:10](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-svelte/test/href-prop.test-d.ts#L10) | Cannot verify svelte#mount target, anchor, renderer |
| 83 | `SVELTE-006` | [packages/web-svelte/test/href-prop.test-d.ts:12](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-svelte/test/href-prop.test-d.ts#L12) | Cannot verify svelte#mount target, anchor, renderer |
| 84 | `SVELTE-006` | [packages/web-svelte/test/href-prop.test-d.ts:14](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-svelte/test/href-prop.test-d.ts#L14) | Cannot verify svelte#mount target, anchor, renderer |
| 85 | `SVELTE-007` | [packages/web-svelte/src/client.ts:33](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-svelte/src/client.ts#L33) | Cannot verify svelte#hydrate target |
| 86 | `SVELTE-007` | [packages/web-svelte/src/client.ts:58](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-svelte/src/client.ts#L58) | Cannot verify svelte#hydrate target |
| 87 | `SVELTE-007` | [packages/web-svelte/src/keep-alive.ts:55](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-svelte/src/keep-alive.ts#L55) | Cannot verify svelte#hydrate target |
| 88 | `SVELTE-007` | [packages/web-svelte/src/server-components/client.ts:27](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-svelte/src/server-components/client.ts#L27) | Cannot verify svelte#hydrate target |
| 89 | `SVELTE-007` | [packages/web/test/fixtures/server-components/svelte/entry.client.ts:31](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web/test/fixtures/server-components/svelte/entry.client.ts#L31) | Cannot verify svelte#hydrate target |
| 90 | `VUE-004` | [packages/web-vue/src/hole-app.ts:27](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/src/hole-app.ts#L27) | A condition decides whether vue#createSSRApp runs |
| 91 | `VUE-004` | [packages/web-vue/src/ppr.ts:72](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/src/ppr.ts#L72) | A condition decides whether vue#createSSRApp runs |
| 92 | `VUE-004` | [packages/web-vue/test/image.test.ts:10](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/test/image.test.ts#L10) | Unresolved argument of vue#createSSRApp |
| 93 | `VUE-004` | [packages/web/test/fixtures/server-components/vue/entry.backend.ts:116](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web/test/fixtures/server-components/vue/entry.backend.ts#L116) | Unresolved argument of vue#createSSRApp |
| 94 | `VUE-005` | [packages/web-vue/src/client.ts:49](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/src/client.ts#L49) | Unresolved argument of vue#createSSRApp |
| 95 | `VUE-005` | [packages/web-vue/src/client.ts:160](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/src/client.ts#L160) | Unresolved argument of vue#createSSRApp |
| 96 | `VUE-005` | [packages/web-vue/src/hole-app.ts:27](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/src/hole-app.ts#L27) | A condition decides whether vue#createSSRApp runs |
| 97 | `VUE-005` | [packages/web-vue/src/index.ts:80](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/src/index.ts#L80) | Unresolved argument of vue#createSSRApp |
| 98 | `VUE-005` | [packages/web-vue/src/keep-alive.ts:277](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/src/keep-alive.ts#L277) | Unresolved argument of vue#createSSRApp |
| 99 | `VUE-005` | [packages/web-vue/src/ppr.ts:72](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/src/ppr.ts#L72) | A condition decides whether vue#createSSRApp runs |
| 100 | `VUE-005` | [packages/web-vue/test/declared-props.test.ts:174](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/test/declared-props.test.ts#L174) | Unresolved argument of vue#createSSRApp |
| 101 | `VUE-005` | [packages/web-vue/test/image.test.ts:10](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/test/image.test.ts#L10) | Unresolved argument of vue#createSSRApp |
| 102 | `VUE-005` | [packages/web-vue/test/ppr-hole-dom.test.ts:135](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/test/ppr-hole-dom.test.ts#L135) | Unresolved argument of vue#createSSRApp |
| 103 | `VUE-005` | [packages/web-vue/test/ppr-hole-dom.test.ts:140](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/test/ppr-hole-dom.test.ts#L140) | Unresolved argument of vue#createSSRApp |
| 104 | `VUE-005` | [packages/web-vue/test/ppr-hole-dom.test.ts:280](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/test/ppr-hole-dom.test.ts#L280) | Unresolved argument of vue#createSSRApp |
| 105 | `VUE-005` | [packages/web-vue/test/ppr-hole-dom.test.ts:282](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/test/ppr-hole-dom.test.ts#L282) | Unresolved argument of vue#createSSRApp |
| 106 | `VUE-005` | [packages/web-vue/test/ppr-hole-dom.test.ts:307](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/test/ppr-hole-dom.test.ts#L307) | Unresolved argument of vue#createSSRApp |
| 107 | `VUE-005` | [packages/web-vue/test/ppr-hole-dom.test.ts:310](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/test/ppr-hole-dom.test.ts#L310) | Unresolved argument of vue#createSSRApp |
| 108 | `VUE-005` | [packages/web-vue/test/ppr-hole-dom.test.ts:334](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/test/ppr-hole-dom.test.ts#L334) | Unresolved argument of vue#createSSRApp |
| 109 | `VUE-005` | [packages/web-vue/test/ppr-hole-dom.test.ts:340](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/test/ppr-hole-dom.test.ts#L340) | Unresolved argument of vue#createSSRApp |
| 110 | `VUE-005` | [packages/web-vue/test/query.test.ts:213](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/test/query.test.ts#L213) | Unresolved argument of vue#createSSRApp |
| 111 | `VUE-005` | [packages/web/test/fixtures/server-components/vue/entry.backend.ts:116](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web/test/fixtures/server-components/vue/entry.backend.ts#L116) | Unresolved argument of vue#createSSRApp |
| 112 | `VUE-005` | [packages/web/test/fixtures/server-components/vue/entry.client.ts:31](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web/test/fixtures/server-components/vue/entry.client.ts#L31) | Unresolved argument of vue#createSSRApp |
| 113 | `VUE-006` | [packages/web-vue/src/ppr.ts:74](https://github.com/nifrajs/nifra/blob/89401470e8368d999ee4b3940afad0ad7201d042/packages/web-vue/src/ppr.ts#L74) | A condition decides whether vue#createSSRApp runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 346 | 34 | 0 |
| `vue` | 3.5.45 | 0 | 126 | 24 | 0 |
| `graphql` | 17.1.0 | 0 | 71 | 35 | 0 |
| `fastify` | 5.12.8 | 0 | 13 | 7 | 8 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 15 | 0 | 3 |
| `drizzle-orm` | 0.45.4 | 0 | 17 | 0 | 0 |
| `svelte` | 5.57.3 | 0 | 2 | 10 | 3 |
| `zod` | 4.6.7 | 0 | 14 | 0 | 0 |
| `hono` | 4.13.26 | 0 | 0 | 0 | 13 |
| `playwright` | 1.63.0, 1.65.0 | 0 | 12 | 0 | 1 |
| `elysia` | 1.4.32, 2.0.0-rc.11 | 0 | 0 | 0 | 9 |
| `react-dom` | 19.3.1 | 0 | 6 | 3 | 0 |
| `express` | 5.3.0 | 0 | 0 | 0 | 1 |
| `valibot` | 1.5.0 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **622** | **113** | **38** |

<details>
<summary>Results by rule (63 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 14 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 1 | 0 | 0 |
| [`ELYSIA-002`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/utils.ts#L1271-L1276) | 0 | 0 | 0 | 1 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 8 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 1 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 3 | 1 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 3 | 1 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 2 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 4 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 2 | 2 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 4 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 2 | 2 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 1 | 1 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 13 | 12 | 0 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 12 | 13 | 0 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 14 | 0 | 0 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 14 | 0 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 14 | 0 | 0 |
| [`GRAPHQL-019`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L36-L45) | 0 | 2 | 0 | 0 |
| [`GRAPHQL-020`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L171-L173) | 0 | 1 | 1 | 0 |
| [`GRAPHQL-021`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/execute.ts#L725-L752) | 0 | 0 | 5 | 0 |
| [`GRAPHQL-022`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/ExecutionArgs.ts#L23-L27) | 0 | 1 | 4 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`HONO-003`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/validator/validator.ts#L167-L174) | 0 | 0 | 0 | 12 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 0 | 0 | 1 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 4 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 4 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 4 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 264 | 13 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 2 | 3 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 2 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 18 | 1 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 8 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 8 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 14 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 13 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 28 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 5 | 2 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`SVELTE-005`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/server/index.js#L71-L76) | 0 | 1 | 1 | 3 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 4 | 0 |
| [`SVELTE-007`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L102-L104) | 0 | 0 | 5 | 0 |
| [`SVELTE-008`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 3 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 3 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 45 | 4 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 30 | 19 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 9 | 1 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 4 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 35 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 2 | 0 | 0 |
| [`VUE-011`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiAsyncComponent.ts#L47-L65) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 6 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `elysia` 2.0.0-rc.11 (rules cover 1.x), `hono` 4.13.26 (rules cover 5.x).
- **No matching code.** The rules for `valibot`, `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@sveltejs/kit`, `better-auth`, `next`, `nuxt`, `react`, `react-dom`, `react-router`, `svelte`, `vite`, `vue`, so their rules did not run.
- **No rule pack.** 80 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@auth/core`, `@babel/core`, `@babel/plugin-syntax-flow`, `@babel/plugin-syntax-jsx`, `@babel/plugin-syntax-typescript`, `@biomejs/biome`, `@changesets/cli`, `@cloudflare/workers-types`, `@electric-sql/pglite`, `@elysia/node`, `@elysiajs/node`, `@fastify/http-proxy`, `@hono/node-server`, `@mdx-js/mdx`, `@mdx-js/rollup`, `@morojs/engine`, `@morojs/moro`, `@opentelemetry/api`, `@opentelemetry/context-async-hooks`, `@opentelemetry/instrumentation-undici`, `@opentelemetry/sdk-trace`, `@preact/preset-vite`, `@react-router/dev`, `@react-router/node`, `@react-router/serve`, `@sinclair/typebox`, `@solidjs/compiler`, `@solidjs/router`, `@solidjs/start`, `@solidjs/vite-plugin`, `@solidjs/web`, `@stylexjs/babel-plugin`, `@stylexjs/stylex`, `@sveltejs/adapter-node`, `@sveltejs/vite-plugin-svelte`, `@types/bun`, `@types/express`, `@types/mdx`, `@types/node`, `@types/react`, `@types/react-dom`, `@upstash/context7-mcp`, `@vitejs/plugin-rsc`, `@vitejs/plugin-vue`, `@vue/compiler-sfc`, `drizzle-kit`, `exact-mirror`, `fast-check`, `fast-uri`, `graphql-ws`, `happy-dom`, `isbot`, `marked`, `mdsvex`, `memoirist`, `nitro`, `parse5`, `preact`, `preact-render-to-string`, `publint`, `react-server-dom-webpack`, `sass`, `scslre`, `sharp`, `solid-js`, `srvx`, `svelte-check`, `svelte2tsx`, `typebox`, `typescript`, `typescript5`, `typescript7`, `uWebSockets.js`, `undici`, `vue-tsc`, `web-vitals`, `wrangler`, `ws`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nifrajs/nifra.git
cd nifra
git checkout 89401470e8368d999ee4b3940afad0ad7201d042
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
