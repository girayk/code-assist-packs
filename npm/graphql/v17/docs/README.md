# graphql 17.1.0 — code-assist pack

`npm/graphql/v17` — deterministic contracts and best practices for **graphql-js v17.1.0**
(`graphql`), pinned to `graphql/graphql-js@a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6`.

> This is **v17**, not v16. Every rule below was verified against the pinned source tree
> (including every TypeScript overload) — v16 behaviours such as the positional
> `GraphQLError` constructor, `formatError()`, `graphql/subscription` and
> `assertValidExecutionArguments()` are gone.

## Contents

| File | What it gives you |
| --- | --- |
| `pack.json` | 1 manifest declaration + 27 selectors = **28 rules** (13 blocking, 15 advisory) and **34 best practices** across 7 topics |
| `docs/evidence.md` | one row per rule id: status (Blocking / Document), why it is safe, source + test permalinks |
| `docs/sdk-contracts.md` | 60-row engine-independent inventory of the v17 API contracts (including the ones deliberately left advisory or unencoded) |

## Rule table

`kind` is the selector kind (`manifest`, `import`, `call`, `new`, `check`); `blocking` marks
rules that ship without `advisory: true`.

| ID | kind | blocking | contract |
| --- | --- | --- | --- |
| GRAPHQL-001 | manifest (`engines.node`) | no | Consumer `engines.node` must intersect `^22.0.0 \|\| ^24.0.0 \|\| >=26.0.0` |
| GRAPHQL-002 | import | yes | `graphql/subscription` (and `/index`) no longer resolves |
| GRAPHQL-003 | import | yes | `graphql/utilities/findBreakingChanges` moved to `utilities/findSchemaChanges` |
| GRAPHQL-004 | import | yes | `graphql/utilities/assertValidName` file removed |
| GRAPHQL-005 | import | yes | `graphql/execution/subscribe` folded into `execution/execute` |
| GRAPHQL-006 | import | yes | `graphql/error/formatError` and `graphql/error/printError` files removed |
| GRAPHQL-007 | call (prohibit) | yes | `formatError()` was removed |
| GRAPHQL-008 | call (prohibit) | yes | `printError()` was removed |
| GRAPHQL-009 | call (prohibit) | yes | `assertValidExecutionArguments()` was removed |
| GRAPHQL-010 | call (prohibit) | yes | `getOperationRootType()` was removed |
| GRAPHQL-011 | call (prohibit) | yes | `assertValidName()` and `isValidNameError()` were removed |
| GRAPHQL-012 | call (prohibit) | yes | `getVisitFn()` was removed (use `getEnterLeaveForKind()`) |
| GRAPHQL-013 | call (check) | yes | `createSourceEventStream()` only accepts `ValidatedSubscriptionArgs` (runtime throw + upstream test) |
| GRAPHQL-014 | new (argument) | no | `new GraphQLError(message, options)` — second argument must be an options object |
| GRAPHQL-015 | new (check) | no | `GraphQLErrorOptions.originalError` is deprecated; pass `cause` |
| GRAPHQL-016 | call (check) | no | `parse(source, { maxTokens })` — deprecated alias, use `maxLexicalTokens` |
| GRAPHQL-017 | call (check) | no | `parse(source, { noLocation })` must be a boolean (`noLocation !== true` ignores it) |
| GRAPHQL-018 | call (check) | no | `allowEmptySelectionSets` parser option is deprecated (`false` still rejects empty sets) |
| GRAPHQL-019 | call (check) | no | `allowEmptySelectionSets` validation option is deprecated |
| GRAPHQL-020 | call (argument) | no | `validate(schema, document, rules)` — the third argument must be an array |
| GRAPHQL-021 | call (check) | yes | `execute`/`executeSync`/`subscribe` args object needs `schema` and `document` |
| GRAPHQL-022 | call (check) | no | `execute`/`executeSync`/`subscribe` args object must not carry `source` |
| GRAPHQL-023 | call (check) | no | `graphql`/`graphqlSync` args object needs `schema` and `source` |
| GRAPHQL-024 | call (prohibit) | no | `valueFromAST()` deprecated — use `coerceInputLiteral()` |
| GRAPHQL-025 | call (prohibit) | no | `astFromValue()` deprecated — use `valueToLiteral()` |
| GRAPHQL-026 | call (prohibit) | no | `findBreakingChanges()`/`findDangerousChanges()` deprecated — use `findSchemaChanges()` |
| GRAPHQL-027 | new (check) | no | `GraphQLScalarType` config `serialize`/`parseValue`/`parseLiteral` deprecated |
| GRAPHQL-028 | call (requireAwait) | no | `graphql()` always returns a Promise and must be awaited or returned |

## Best practices

| Topic | Entries |
| --- | --- |
| `core` | 6 |
| `schema-design` | 5 |
| `parsing-and-validation` | 5 |
| `execution-and-resolvers` | 5 |
| `errors-and-extensions` | 4 |
| `security-and-dos` | 5 |
| `v17-migration` | 4 |
| **total** | **34** |

Ids run `GRAPHQL-BP-001` … `GRAPHQL-BP-034`, ordered `core` first and then grouped by topic.
Each entry carries `title`, `appliesTo`, `severity`, `when`, `guidance`, `avoid`, `prefer`,
a 3–4 item `checklist`, a runnable `example` (`ts` or `graphql`) and verified `source`/`sources`
links (graphql.org learn pages, pinned repo docs and pinned `src/` permalinks).

## How the rules are classified

* **Blocking** (13) — only code whose failure was reproduced with the published release:
  1. `prohibit` rules for symbols and subpaths verified absent in the pinned tree
     (GRAPHQL-002 … GRAPHQL-012) — the source is genuinely unresolvable in v17, so a hit can
     only be on dead v16 code;
  2. a runtime `throw` for every reported input: GRAPHQL-013 (with an upstream rejection test) and
     GRAPHQL-021 (missing `schema` or `document`).
* **Advisory** (15) — the `manifest.declarations` `engines.node` rule (GRAPHQL-001), which only
  compares declared ranges, and everything whose violation is a documented-type or deprecation contract
  or an input that still runs: option-object shapes and deprecations slated for v18. They are still deterministic; the
  engine reports `unknown` (never a violation) when an argument cannot be resolved statically.

## Verified engine behaviour worth knowing

* Object-shorthand values such as `parse(source, { maxTokens })` or
  `execute({ schema, source })` resolve to `unknown`, not to a violation, because the engine
  cannot prove the referenced variable is non-undefined. Literals
  (`{ maxTokens: 1000 }`, `{ source: 'query { a }' }`) do produce findings.
* Missing own keys are provable: `execute({ schema, source: '…' })` is reported by
  GRAPHQL-021 because `document` is absent from the literal.
* The manifest range check compares ranges by intersection, so a consumer range that is
  broader than the package's (for example `>=20`) stays silent, while `^18.0.0`, `20`,
  `>=20 <22` and `^25.0.0` are reported. Note that `>=26.0.0` in the package range means
  Node 25 alone is *not* covered by the pinned `package.json` even though the upgrade guide
  prose lists Node 25.
