# `@apollo/server` v6.0.1 — code-assist pack

Deterministic rules and reviewed best practices for **Apollo Server 6** (`@apollo/server@6.0.1`,
repo `apollographql/apollo-server`, `packages/server`). Everything in this pack is derived from the
pinned checkout and the archived official documentation; every citation is a pinned
`blob/<sha>/...#Lx-Ly` permalink or an archived docs URL.

- Rules: **30** unique ids, prefix `APOLLO-` — **7 blocking**, **23 advisory**.
- Best practices: **40** entries, prefix `APOLLO-BP-`, across the 7 required topics.
- Engine-independent contract inventory: **52** numbered rows in [`sdk-contracts.md`](sdk-contracts.md).
- Per-rule status and justification: [`evidence.md`](evidence.md).

## Rule table

| ID | Kind | Blocking | Contract |
| --- | --- | --- | --- |
| APOLLO-001 | manifest `engines.node` | no | Consumer `package.json` `engines.node` must overlap `>=22.18`, the range this release declares. |
| APOLLO-002 | `prohibit` (import) | yes | `@apollo/server/express`, `/express4`, `/express5` are not published subpaths — use `@as-integrations/express4\|5`. |
| APOLLO-003 | `prohibit` (import) | no | The v2/v3 `apollo-server*` packages are not among `@apollo/server`'s exports or dependencies; import from `@apollo/server` + `@as-integrations/*`. |
| APOLLO-004 | `checks` absent | yes | `new ApolloServer({ hideSchemaDetailsFromClientErrors })` throws; use `validationOptions: { hideSuggestions: true }`. |
| APOLLO-005 | `prohibit` (new) | yes | `new ApolloError()` — the class is no longer exported by `@apollo/server`. |
| APOLLO-006 | `prohibit` (new) | yes | The Apollo Server 3 error classes (`AuthenticationError`, `UserInputError`, `ForbiddenError`, …) are no longer exported. |
| APOLLO-007 | `prohibit` (call) | yes | `startStandaloneServer` is not exported from the package root; import it from `@apollo/server/standalone`. |
| APOLLO-008 | `checks` atLeastOnePresent | yes | At least one of `schema`, `typeDefs`, `gateway` is required; construction without one throws. |
| APOLLO-009 | `argumentContract` exclusiveTruthy | no | `schema` and `gateway` are alternatives — with both, the gateway silently wins. |
| APOLLO-010 | `argumentContract` exclusiveTruthy | no | `typeDefs` and `gateway` are alternatives — with both, the SDL is never used. |
| APOLLO-011 | `argumentContract` exclusiveTruthy | no | `schema` and `typeDefs` are alternatives — `constructSchema()` returns `schema` and ignores the SDL. |
| APOLLO-012 | `checks` absent | no | `dataSources` is not a v6 constructor option (silently ignored). |
| APOLLO-013 | `checks` absent | no | `mocks` / `mockEntireSchema` are not v6 constructor options. |
| APOLLO-014 | `checks` absent | no | `formatResponse` is not a v6 constructor option (use `willSendResponse`). |
| APOLLO-015 | `checks` absent | no | `debug` / `modules` are not v6 constructor options (use `includeStacktraceInErrorResponses` instead of `debug`). |
| APOLLO-016 | `checks` absent | no | `executor` is not a v6 constructor option. |
| APOLLO-017 | `checks` absent | no | `context` is not a v6 constructor option — pass it to the integration. |
| APOLLO-018 | `checks` absent | no | `tracing` / `engine` are not v6 constructor options. |
| APOLLO-019 | `checks` absent | no | `subscriptions` / `uploads` / `playground` are not v6 constructor options. |
| APOLLO-020 | `checks` absent | no | `status400ForVariableCoercionErrors` / `legacyExperimentalExecuteIncrementally` were removed in v6. |
| APOLLO-021 | `checks` boolean | no | `includeStacktraceInErrorResponses` must be a boolean; a string such as `"false"` is truthy and leaks stack traces. |
| APOLLO-022 | `checks` array + itemExpect | no | `csrfPrevention.requestHeaders` must be an array of non-empty header names. |
| APOLLO-023 | `checks` array + itemExpect | no | `plugins` entries must be plugin objects; a string, number or null makes `start()` throw, an array or function installs nothing. |
| APOLLO-024 | `checks` function | no | `startStandaloneServer(server, { context })` requires `context` to be a function. |
| APOLLO-025 | `checks` allowedKeys | no | `startStandaloneServer` options only read `context` and `listen`. |
| APOLLO-026 | `checks` present | yes | `ApolloServerPluginDrainHttpServer({ httpServer })` requires `httpServer`; the call throws without it. |
| APOLLO-027 | `requireAwait` (instance `start`) | no | `server.start()` is async and must be awaited before serving traffic. |
| APOLLO-028 | `requireAwait` (instance `stop`) | no | `server.stop()` is async and must be awaited in shutdown paths. |
| APOLLO-029 | `requireAwait` (call) | no | `startStandaloneServer()` resolves `{ url }` only after listening. |
| APOLLO-030 | `requireAwait` (instance `executeOperation`) | no | `server.executeOperation()` is async; the response must be awaited. |

## Best-practice topics

| Topic | Entries | Focus |
| --- | --- | --- |
| `core` | 7 | Construction, lifecycle (`start`/`stop`), standalone vs framework wiring, entry points, environment defaults, in-process testing. |
| `schema-and-resolvers` | 6 | Schema sources, resolver/context typing, GraphQL.js v17 SDL rules, `GraphQLError` codes, scalars and nullability, `rootValue`/`fieldResolver`. |
| `context-and-dataloaders` | 6 | Integration context function, authentication, per-request DataLoaders, data-source classes, no module-level request state, context failure observability. |
| `plugins-and-lifecycle` | 6 | Plugin objects vs factories, `addPlugin` timing, plugin hooks instead of `formatResponse`, disabled-plugin conflicts, serverless background start, `REQUEST_ABORTED`. |
| `caching-and-persisted-queries` | 5 | `@cacheControl` scope, default/dynamic cache hints, shared cache backends, APQ vs safelisting, document store sizing. |
| `security-and-csrf` | 5 | CSRF prevention, CORS, introspection, stack traces/suggestions, operation cost limits. |
| `v6-migration` | 5 | Node/graphql upgrade, removed constructor options, removed error classes and `gql`, Express integration packages, ESM-only tooling. |

## Files

- [`evidence.md`](evidence.md) — one row per rule id: Block / Document / Hold, the reason, and the
  pinned source plus upstream test permalinks.
- [`sdk-contracts.md`](sdk-contracts.md) — 52 numbered, engine-independent contract rows for
  `@apollo/server@6.0.1` with the detection pattern that would observe each one.

## Zero-false-positive notes

- Blocking is limited to failures that were reproduced with the published package: entry points and
  symbols that do not exist (APOLLO-002, APOLLO-005, APOLLO-006, APOLLO-007), and calls that throw at
  once (APOLLO-004, APOLLO-008, APOLLO-026). The
  manifest `engines.node` rule (APOLLO-001) only compares declared ranges, so it is advisory.
- APOLLO-003 is advisory: `apollo-server`, `apollo-server-express` and the other v2/v3 packages are
  separately published packages, so they are not "absent from the repo" in the blocking sense — the
  rule only records that `@apollo/server` 6 is a single package whose exports/dependencies do not
  include them.
- Removed constructor options that are **silently ignored** at runtime (APOLLO-012 … APOLLO-020) and
  the type/shape contracts under which the server still runs (APOLLO-009 … APOLLO-011,
  APOLLO-021 … APOLLO-025, APOLLO-027 … APOLLO-030) are advisory.
- `formatError`, `rootValue`, `validationRules`, `cache`, `introspection`, `apollo`, `parseOptions`
  and `persistedQueries` **still exist** in v6 and are deliberately not flagged as removed.
- Options that arrive through spread or a variable stay `unknown` (no finding); only values proven
  from the source text are reported.
