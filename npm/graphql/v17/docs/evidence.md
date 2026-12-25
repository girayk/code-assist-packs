# Evidence ledger — graphql 17.1.0

Pin: `graphql/graphql-js@a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6`.
Every row states the decision, the reason it is safe at that strength, and the pinned
permalink(s) that prove it. `Blocking. Reproduced` = ships without `advisory: true` and the failure was run with the published release; `Document` = advisory.

Base URL for the links below:
`https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/`

## Blocking rules

| ID | Status | Why it is safe to block | Source | Test |
| --- | --- | --- | --- | --- |
| GRAPHQL-002 | Blocking. Reproduced | `src/` has no `subscription` module at all; the package `exports` map (`"./*": "./*.js"`) resolves `graphql/subscription` to a file that does not exist, so any import is dead v16 code. | `website/pages/upgrade-guides/v16-v17.mdx#L244-L252` | — |
| GRAPHQL-003 | Blocking. Reproduced | `src/utilities/` contains `findSchemaChanges.ts` only; there is no `findBreakingChanges.ts`, so the file-level specifier cannot resolve. | `website/pages/upgrade-guides/v16-v17.mdx#L1054-L1057` | — |
| GRAPHQL-004 | Blocking. Reproduced | `src/utilities/assertValidName.ts` is gone and the guide states there is no same-name replacement file. | `website/pages/upgrade-guides/v16-v17.mdx#L1058-L1061` | — |
| GRAPHQL-005 | Blocking. Reproduced | `src/execution/` has no `subscribe.ts`; the functions were folded into `execute.ts`. | `website/pages/upgrade-guides/v16-v17.mdx#L1048-L1050` | — |
| GRAPHQL-006 | Blocking. Reproduced | `src/error/index.ts` exports only `GraphQLError`, `syntaxError`, `locatedError`; no `formatError.ts` / `printError.ts` exist anywhere in `src/`. | `src/error/index.ts#L8-L18`, `website/pages/upgrade-guides/v16-v17.mdx#L862-L865` | — |
| GRAPHQL-007 | Blocking. Reproduced | The symbol is absent from `src/error/index.ts`, `src/index.ts#L486-L494` and the whole `src/` tree (grep for `formatError` returns nothing outside tests). A hit can only come from a stale v16 import. | `website/pages/upgrade-guides/v16-v17.mdx#L862-L865` | — |
| GRAPHQL-008 | Blocking. Reproduced | Same as GRAPHQL-007: `printError` no longer exists in the pinned tree. | `website/pages/upgrade-guides/v16-v17.mdx#L862-L865` | — |
| GRAPHQL-009 | Blocking. Reproduced | `assertValidExecutionArguments` was replaced by `assertValidSchema()` + `validateExecutionArgs()`; the identifier does not exist in `src/`. | `website/pages/upgrade-guides/v16-v17.mdx#L858-L860` | — |
| GRAPHQL-010 | Blocking. Reproduced | `getOperationRootType` is absent; `GraphQLSchema.getRootType` is the replacement. | `website/pages/upgrade-guides/v16-v17.mdx#L860-L860` | — |
| GRAPHQL-011 | Blocking. Reproduced | `isValidNameError` is absent from the pinned tree and the guide records that it has no direct replacement. | `website/pages/upgrade-guides/v16-v17.mdx#L857-L857` | — |
| GRAPHQL-012 | Blocking. Reproduced | `getVisitFn` is absent; `getEnterLeaveForKind` is the only visitor lookup exported from `src/language`. | `website/pages/upgrade-guides/v16-v17.mdx#L768-L775` | — |
| GRAPHQL-013 | Blocking. Reproduced | `createSourceEventStream()` throws a GraphQLError when `'operation' in validatedExecutionArgs` is false. The rule only fires when argument 0 is an object literal that provably lacks an `operation` key — exactly the condition the upstream test exercises with `{ schema, document }`, and the test asserts the identical message. | `src/execution/execute.ts#L645-L652` | `src/execution/__tests__/subscribe-test.ts#L208-L227` |
| GRAPHQL-021 | Blocking. Reproduced | `execute()` reads `schema.getDirective` and `validateExecutionArgs()` calls `assertValidSchema(schema)` and iterates `document.definitions`, so a missing, `undefined` or `null` `schema` or `document` throws before a resolver runs: `Cannot read properties of undefined (reading 'getDirective')` from `execute()`, `Expected undefined to be a GraphQL schema.` from `executeSync()` and `subscribe()`, `Cannot read properties of undefined (reading 'definitions')` for the document. Spreads, later writes and getters stay unresolved. | `src/execution/execute.ts#L725-L752`, `src/execution/execute.ts#L151-L154`, `src/type/schema.ts#L84-L89` | — |

## Advisory rules (code that still runs)

| ID | Status | Why advisory | Source | Test |
| --- | --- | --- | --- | --- |
| GRAPHQL-001 | Manifest (advisory) | The range in the rule is copied verbatim from `engines.node` in the pinned `package.json`, but the check only intersects declared ranges, which does not prove a failure. | `package.json#L28-L30` | — (manifest declaration; no runtime assertion exists) |
| GRAPHQL-014 | Document | The v17 constructor destructures the second parameter, so a positional nodes array is silently ignored — a bug, but not a throw, so it cannot meet the blocking bar. `null`, text, numbers and booleans throw a TypeError, but an array and an Error run. | `src/error/GraphQLError.ts#L161-L175` | — |
| GRAPHQL-015 | Document | `originalError` still works in v17 (deprecated, removed in v18); flagging it is migration guidance, not a failure. | `src/error/GraphQLError.ts#L49-L56` | — |
| GRAPHQL-016 | Document | `maxTokens` is a live deprecated alias; `maxLexicalTokens` is preferred. The limit still works. `since` is 17.1.0: 17.0.2 has only `maxTokens`. | `src/language/parser.ts#L103-L107` | — |
| GRAPHQL-017 | Document | `noLocation` is compared with `!== true`, so a truthy non-boolean silently keeps locations. No assertion exists, so advisory. | `src/language/parser.ts#L1861-L1867` | — |
| GRAPHQL-018 | Document | Deprecated parser option. `true` is the default and changes nothing; `false` still makes `parse()` reject an empty selection set. | `src/language/parser.ts#L142-L156` | — |
| GRAPHQL-019 | Document | Same deprecation on `ValidationOptions`. `false` still makes `validate()` report an empty selection set. | `src/validation/validate.ts#L36-L45` | — |
| GRAPHQL-020 | Document | `rules.map(...)` throws a plain `TypeError: rules.map is not a function` for a non-array, and `null` bypasses the `specifiedRules` default. An object with its own `map()` is reported too and works, so advisory. | `src/validation/validate.ts#L171-L173` | — |
| GRAPHQL-022 | Document | `ExecutionArgs` has no `source` member, so a `source` key is ignored while `document` stays `undefined`. Extra keys are never rejected, hence advisory. | `src/execution/ExecutionArgs.ts#L23-L27` | — |
| GRAPHQL-023 | Document | `GraphQLArgs` omits `document` and requires `source`; passing only a document feeds `undefined` to the parser. The call then resolves to an errors-only result, and a custom `harness.parse` works without `source`, so advisory. A missing `schema` rejects. | `src/graphql.ts#L36-L50`, `src/graphql.ts#L232-L248` | — |
| GRAPHQL-024 | Document | Deprecated but functional in v17 (removed in v18). | `src/utilities/index.ts#L67-L76` | — |
| GRAPHQL-025 | Document | Deprecated but functional in v17 (removed in v18). | `src/utilities/index.ts#L79-L89` | — |
| GRAPHQL-026 | Document | Deprecated thin filters over `findSchemaChanges()`; still exported in v17. | `src/utilities/findSchemaChanges.ts#L157-L159` | — |
| GRAPHQL-027 | Document | Legacy scalar hooks are still honoured (the constructor falls back to them), so this is a v18 preparation hint, not a v17 failure. | `src/type/definition.ts#L2315-L2332` | — |
| GRAPHQL-028 | Document | `graphql()` always returns a Promise, so a discarded call statement can never surface errors — a real bug class, but there is no runtime throw to anchor blocking status. | `src/graphql.ts#L164-L167` | — |

## Contracts deliberately left out of the rules

| Contract | Why no rule |
| --- | --- |
| `buildSchema`/`buildASTSchema` option conflicts | Verified there is no conflict: `buildASTSchema` skips SDL validation when `assumeValid` **or** `assumeValidSDL` is true (`src/utilities/buildASTSchema.ts#L63-L69`), and `buildSchema` forwards both (`#L150-L159`). Nothing to prohibit. |
| SDL/type-system validation failures | Depend on the document contents, which a call-site rule cannot see; covered by best practices instead. |
| `execute()` throwing on schemas that declare `@defer`/`@stream` | `src/execution/execute.ts#L61-L62` plus a real upstream test (`src/execution/__tests__/incremental-test.ts#L21-L54`), but whether a schema carries the directive is not statically visible at the call site. A `prohibit` on `execute` would be a massive false positive. |
| `validateSubscriptionArgs()` / `subscribe()` throwing `Expected subscription operation.` | Upstream test exists (`src/execution/__tests__/subscribe-test.ts#L229-L240`) but the operation type lives inside the parsed document, not in the call arguments. |
| `TypeInfo` `getFieldDefFn` removal | The third constructor parameter changed meaning (now `fragmentSignatures`); a v16 callback passed there fails silently rather than throwing, and there is no reliable static signal. |
| `KindEnum` / `TokenKindEnum` / `DirectiveLocationEnum` removals | Type-only aliases erased at compile time; there is no runtime symbol to prohibit. |
| `validate()` fifth `TypeInfo` argument | v17 ignores an extra fifth argument instead of throwing, so extra-argument detection would need arity analysis without a failure to point at. |
| `graphqlSync()` throwing on async resolvers | The throw depends on runtime resolver behaviour, not on syntax. |
| `getVariableValues()` / `info.variableValues` shape change | Covered by best practice `GRAPHQL-BP-032`; a rule would have to match destructuring patterns. |
| `defaultValue` config deprecation | Reachable only through nested field/argument maps whose keys are dynamic, so no dotted `fields` path can express it; covered by best practices. |
