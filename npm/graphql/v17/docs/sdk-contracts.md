# SDK contract inventory — graphql 17.1.0

Engine-independent list of the contracts a consumer of `graphql@17.1.0` depends on.
Pin: `graphql/graphql-js@a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6`; links are relative to
`https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/`.

`pattern` is the call/acquisition shape the contract applies to. `severity+why` says whether
the contract is encoded as a **blocking** rule, an **advisory** rule, or is **documented only**
(no deterministic rule possible) and why.

| N | Contract | pattern | severity+why | pinned links |
| --- | --- | --- | --- | --- |
| 1 | `engines.node` is `^22.0.0 \|\| ^24.0.0 \|\| >=26.0.0` | consumer `package.json` `engines.node` | advisory `GRAPHQL-001` — declared by the package itself; range intersection | `package.json#L28-L30`, `website/pages/upgrade-guides/v16-v17.mdx#L202-L212` |
| 2 | Public entry points: `graphql`, `graphql/language`, `graphql/type`, `graphql/execution`, `graphql/validation`, `graphql/utilities`, `graphql/error` | `import … from 'graphql/<module>'` | documented only — only file-level removals are prohibitable, and they are rows 3-7 | `src/index.ts#L1-L21` |
| 3 | `graphql/subscription` subpath removed | `import … from 'graphql/subscription'` | blocking `GRAPHQL-002` — no such file in `src/` | `website/pages/upgrade-guides/v16-v17.mdx#L244-L252` |
| 4 | `graphql/execution/subscribe` folded into `graphql/execution/execute` | `import … from 'graphql/execution/subscribe'` | blocking `GRAPHQL-005` — file absent | `website/pages/upgrade-guides/v16-v17.mdx#L1048-L1050` |
| 5 | `graphql/utilities/findBreakingChanges` moved to `graphql/utilities/findSchemaChanges` | `import … from 'graphql/utilities/findBreakingChanges'` | blocking `GRAPHQL-003` — file absent | `website/pages/upgrade-guides/v16-v17.mdx#L1054-L1057` |
| 6 | `graphql/utilities/assertValidName` file removed | `import … from 'graphql/utilities/assertValidName'` | blocking `GRAPHQL-004` — file absent | `website/pages/upgrade-guides/v16-v17.mdx#L1058-L1061` |
| 7 | `graphql/error/formatError` and `graphql/error/printError` files removed | `import … from 'graphql/error/formatError'` | blocking `GRAPHQL-006` — only three symbols are exported from the error barrel | `src/error/index.ts#L8-L18`, `website/pages/upgrade-guides/v16-v17.mdx#L862-L865` |
| 8 | `formatError()` no longer exported | `formatError(error)` | blocking `GRAPHQL-007` — symbol absent from `src/` | `website/pages/upgrade-guides/v16-v17.mdx#L862-L865` |
| 9 | `printError()` no longer exported | `printError(error)` | blocking `GRAPHQL-008` — symbol absent | `website/pages/upgrade-guides/v16-v17.mdx#L862-L865` |
| 10 | `assertValidExecutionArguments()` removed | `assertValidExecutionArguments(schema, doc, root)` | blocking `GRAPHQL-009` — symbol absent | `website/pages/upgrade-guides/v16-v17.mdx#L858-L860` |
| 11 | `getOperationRootType()` removed | `getOperationRootType(schema, operation)` | blocking `GRAPHQL-010` — symbol absent; use `schema.getRootType(operation)` | `website/pages/upgrade-guides/v16-v17.mdx#L860-L860` |
| 12 | `assertValidName()` / `isValidNameError()` removed | `assertValidName(name)`, `isValidNameError(name)` | blocking `GRAPHQL-011` — symbols absent; use `assertName()` | `website/pages/upgrade-guides/v16-v17.mdx#L857-L857` |
| 13 | `getVisitFn()` removed in favour of `getEnterLeaveForKind()` | `getVisitFn(visitor, kind, isLeaving)` | blocking `GRAPHQL-012` — symbol absent | `website/pages/upgrade-guides/v16-v17.mdx#L768-L775` |
| 14 | `KindEnum` / `TokenKindEnum` / `DirectiveLocationEnum` type aliases removed | `import type { KindEnum } from 'graphql'` | documented only — type-only, erased at compile time | `website/pages/upgrade-guides/v16-v17.mdx#L759-L766` |
| 15 | `graphql(args)` always returns a Promise | `graphql({ schema, source })` | advisory `GRAPHQL-028` — discarded promise is a bug but never throws | `src/graphql.ts#L164-L167` |
| 16 | `graphqlSync(args)` throws `GraphQL execution failed to complete synchronously.` | `graphqlSync({ schema, source })` with async resolver | documented only — depends on runtime resolver behaviour | `src/graphql.ts#L221-L230` |
| 17 | `GraphQLArgs` requires `schema` and `source`; it omits `document` | `graphql({ schema, source })` | advisory `GRAPHQL-023` — missing `source` reaches the parser as `undefined` | `src/graphql.ts#L36-L50`, `src/graphql.ts#L232-L248` |
| 18 | `graphql()` runs `validateSchema()` before parsing and returns an errors-only result | any `graphql()` call | documented only — schema state is not visible statically | `src/graphql.ts#L236-L240` |
| 19 | `parse(source, options?)` takes `string \| Source` and returns a `DocumentNode` | `parse(source, options)` | documented only — overloads accept both forms | `src/language/parser.ts#L212-L219` |
| 20 | `noLocation` is honoured only when it is exactly `true` | `parse(source, { noLocation })` | advisory `GRAPHQL-017` — truthy non-boolean silently keeps locations | `src/language/parser.ts#L1861-L1867` |
| 21 | `maxTokens` is a deprecated alias of `maxLexicalTokens` | `parse(source, { maxTokens })` | advisory `GRAPHQL-016` — alias still works, removed in v18 | `src/language/parser.ts#L103-L107`, `src/language/parser.ts#L2043-L2059` |
| 22 | `maxSourceLength` rejects oversized sources before lexing | `parse(source, { maxSourceLength })` | documented only — value depends on the input | `src/language/parser.ts#L116-L121`, `src/language/parser.ts#L388-L401` |
| 23 | `allowEmptySelectionSets` parse option is deprecated (`true` is the default; `false` still rejects empty sets) | `parse(source, { allowEmptySelectionSets })` | advisory `GRAPHQL-018` | `src/language/parser.ts#L142-L156` |
| 24 | `experimentalFragmentArguments` gates fragment variables and spread arguments | `parse(source, { experimentalFragmentArguments: true })` | documented only — opt-in proposal feature | `src/language/parser.ts#L123-L140` |
| 25 | `validate(schema, documentAST, rules = specifiedRules, options?)` returns `GraphQLError[]` | `validate(schema, document, rules, options)` | documented only — signature | `src/validation/validate.ts#L129-L141` |
| 26 | `validate()` throws `Expected … to be a GraphQL schema.` for a non-schema | `validate(undefined, document)` | documented only — no upstream rejection test for this shape | `src/validation/validate.ts#L153-L154`, `src/type/schema.ts#L84-L89` |
| 27 | The third `validate()` argument must be an array (`rules.map(...)`) | `validate(schema, document, rules)` | advisory `GRAPHQL-020` — TypeError, but an object with its own `map()` works | `src/validation/validate.ts#L171-L173` |
| 28 | `maxErrors` defaults to 100 and aborts with `Too many validation errors, error limit reached. Validation aborted.` | `validate(..., { maxErrors })` | documented only — limit is inside the options value | `src/validation/validate.ts#L55-L57`, `src/validation/validate.ts#L149-L169` |
| 29 | `hideSuggestions` strips "Did you mean" text in validation and execution | `validate(..., { hideSuggestions })`, `ExecutionArgs.hideSuggestions` | documented only | `src/validation/validate.ts#L34-L35`, `src/execution/ExecutionArgs.ts#L41-L42` |
| 30 | `allowEmptySelectionSets` validation option is deprecated (`false` still reports empty sets) | `validate(..., { allowEmptySelectionSets })` | advisory `GRAPHQL-019` | `src/validation/validate.ts#L36-L45` |
| 31 | `specifiedRules` already includes the defer/stream rules and `recommendedRules` | `validate(schema, document, rules)` | documented only — rule-set composition | `src/validation/specifiedRules.ts#L88-L131` |
| 32 | `recommendedRules` currently contains only `MaxIntrospectionDepthRule` | importing rule lists | documented only | `src/validation/specifiedRules.ts#L84-L90` |
| 33 | Custom rules `NoDeprecatedCustomRule` and `NoSchemaIntrospectionCustomRule` are opt-in | `validate(schema, document, [...specifiedRules, NoSchemaIntrospectionCustomRule])` | documented only | `src/validation/index.ts#L110-L124` |
| 34 | `buildASTSchema(documentAST, options?)` throws on invalid SDL unless `assumeValid` or `assumeValidSDL` | `buildASTSchema(document, options)` | documented only — depends on document contents; **no option conflict exists** | `src/utilities/buildASTSchema.ts#L63-L69` |
| 35 | `buildSchema(source, options?)` forwards `assumeValid`/`assumeValidSDL` and accepts `ParseOptions` | `buildSchema(sdl, { noLocation: true })` | documented only | `src/utilities/buildASTSchema.ts#L150-L159` |
| 36 | `ExecutionArgs` requires `schema` and `document`; it has no `source` member | `execute({ schema, document })` | blocking `GRAPHQL-021` — a missing `schema` or `document` always throws; advisory `GRAPHQL-022` — an extra `source` is ignored | `src/execution/ExecutionArgs.ts#L23-L27`, `src/execution/execute.ts#L725-L752` |
| 37 | `execute()` throws when the schema declares `@defer` or `@stream` | `execute({ schema, document })` on a defer/stream schema | documented only — schema contents are not statically visible | `src/execution/execute.ts#L61-L62`, `src/execution/execute.ts#L151-L154` |
| 38 | `executeSync(args)` throws `GraphQL execution failed to complete synchronously.` when the result is a promise or incremental | `executeSync({ schema, document })` | documented only — depends on resolver behaviour | `src/execution/execute.ts#L363-L372` |
| 39 | `experimentalExecuteIncrementally()` returns `ExecutionResult` or `{ initialResult, subsequentResults }` | `experimentalExecuteIncrementally({ schema, document })` | documented only | `src/execution/execute.ts#L200-L224` |
| 40 | `subscribe(args)` returns `PromiseOrValue<AsyncGenerator<ExecutionResult> \| ExecutionResult>` | `subscribe({ schema, document })` | documented only — return shape depends on the resolver | `src/execution/execute.ts#L536-L547` |
| 41 | `validateExecutionArgs(args)` returns `GraphQLError[]` or `ValidatedExecutionArgs` | `validateExecutionArgs({ schema, document })` | documented only | `src/execution/execute.ts#L725-L745` |
| 42 | `validateSubscriptionArgs(args)` throws `Expected subscription operation.` for a non-subscription operation | `validateSubscriptionArgs({ schema, document })` | documented only — operation type is inside the document | `src/execution/execute.ts#L902-L920` |
| 43 | `createSourceEventStream()` accepts only `ValidatedSubscriptionArgs`; `ExecutionArgs` throws the v17 removal error | `createSourceEventStream({ schema, document })` | **blocking** `GRAPHQL-013` — throw plus matching upstream test | `src/execution/execute.ts#L645-L652`, `src/execution/__tests__/subscribe-test.ts#L208-L227` |
| 44 | `GraphQLError(message, options)` — positional constructor removed | `new GraphQLError(message, options)` | advisory `GRAPHQL-014` — array is silently dropped, not thrown | `src/error/GraphQLError.ts#L161-L175` |
| 45 | `GraphQLErrorOptions` keys: `nodes`, `source`, `positions`, `path`, `originalError`, `cause`, `extensions` | `new GraphQLError(message, { … })` | documented only — list of allowed keys | `src/error/GraphQLError.ts#L40-L59` |
| 46 | `originalError` is deprecated in favour of `cause`; `cause` is also mirrored to `originalError` for Error causes | `new GraphQLError(message, { originalError })` | advisory `GRAPHQL-015` | `src/error/GraphQLError.ts#L49-L56`, `src/error/GraphQLError.ts#L165-L175` |
| 47 | `error.toJSON()` emits only `message`, `locations`, `path`, `extensions` | `error.toJSON()` | documented only — output shape | `src/error/GraphQLError.ts#L283-L320` |
| 48 | `valueFromAST()` deprecated in favour of `coerceInputLiteral()` | `valueFromAST(node, type)` | advisory `GRAPHQL-024` — deprecated, still works | `src/utilities/index.ts#L67-L76` |
| 49 | `astFromValue()` deprecated in favour of `valueToLiteral()` | `astFromValue(value, type)` | advisory `GRAPHQL-025` | `src/utilities/index.ts#L79-L89` |
| 50 | `findBreakingChanges()` / `findDangerousChanges()` deprecated in favour of `findSchemaChanges()` | `findBreakingChanges(oldSchema, newSchema)` | advisory `GRAPHQL-026` — both are filters over `findSchemaChanges()` | `src/utilities/findSchemaChanges.ts#L157-L159`, `src/utilities/findSchemaChanges.ts#L205-L207` |
| 51 | `GraphQLScalarType` config hooks `serialize`/`parseValue`/`parseLiteral` deprecated; prefer `coerceOutputValue`/`coerceInputValue`/`coerceInputLiteral` (+ `valueToLiteral`) | `new GraphQLScalarType({ … })` | advisory `GRAPHQL-027` — legacy hooks are still honoured | `src/type/definition.ts#L2315-L2332`, `src/type/definition.ts#L2028-L2045` |
| 52 | Argument and input-field `defaultValue` deprecated; use `default: { value }` or `default: { literal }` | `new GraphQLArgument({ defaultValue })` / `GraphQLArgumentConfig` | documented only — the common usage is nested in dynamic field maps | `src/type/definition.ts#L2968-L2978`, `src/type/definition.ts#L5164-L5175` |
| 53 | `getVariableValues()` returns `{ variableValues }`; coerced runtime values live at `variableValues.coerced` | `getVariableValues(schema, variableDefinitions, inputs)` | documented only — destructuring shape | `website/pages/upgrade-guides/v16-v17.mdx#L668-L684` |
| 54 | `info.variableValues.coerced` holds runtime values inside resolvers | `resolve(source, args, context, info)` | documented only | `website/pages/upgrade-guides/v16-v17.mdx#L683-L684` |
| 55 | Resolver args, coerced input objects and `VariableValues.coerced` are null-prototype maps | reading `args` in resolvers | documented only — runtime object shape | `website/pages/upgrade-guides/v16-v17.mdx#L686-L693` |
| 56 | `validate()` ignores an extra fifth `TypeInfo` argument | `validate(schema, doc, rules, options, typeInfo)` | documented only — extra arguments are ignored, never thrown | `website/pages/upgrade-guides/v16-v17.mdx#L817-L825` |
| 57 | `GraphQLSchema.getField(parentType, fieldName)` resolves meta-fields; `schema.getRootType(operation)` replaces `getOperationRootType()` | `schema.getField('Query', '__typename')` | documented only | `website/pages/upgrade-guides/v16-v17.mdx#L736-L743` |
| 58 | `abortSignal` is accepted by `graphql()`, `execute()`, `subscribe()`, `experimentalExecuteIncrementally()`; resolvers read `info.getAbortSignal()`; an abort during execution rejects with `AbortedGraphQLExecutionError`, an already aborted signal with its own reason | `execute({ schema, document, abortSignal })` | documented only — runtime behaviour | `website/pages/upgrade-guides/v16-v17.mdx#L497-L529` |
| 59 | Execution hooks (`hooks.asyncWorkFinished`, `info.getAsyncHelpers()`) run after tracked work settles | `execute({ …, hooks })` | documented only | `website/pages/upgrade-guides/v16-v17.mdx#L530-L543` |
| 60 | Node.js tracing channels (`graphql:parse`, `graphql:validate`, `graphql:execute`, `graphql:resolve`, `graphql:subscribe`) are published on `node:diagnostics_channel` as tracing channels (`tracingChannel(name)`) | APM subscription | documented only | `website/pages/upgrade-guides/v16-v17.mdx#L545-L561` |

## Notes on classification

* Rows flagged **blocking** are the only ones encoded without `advisory: true`: the eleven
  rules for subpaths and symbols that no longer exist in the pinned tree, and the two runtime throws (rows 36 and 43).
* Rows flagged **advisory** are deterministic but anchored on a documented type or a
  deprecation; the engine reports `unknown` rather than a violation when the argument cannot be
  resolved statically (object shorthand, spreads, opaque variables).
* Rows marked **documented only** have no deterministic call-site signal at all: they depend on
  document contents, schema contents, runtime resolver behaviour, value-level data
  (`undefined`), type-only aliases, or are pure runtime features.
