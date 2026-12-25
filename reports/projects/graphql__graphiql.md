# graphql/graphiql

The scan reported 4 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [graphql/graphiql](https://github.com/graphql/graphiql) |
| Commit | [`357cd83`](https://github.com/graphql/graphiql/tree/357cd83718373330df860c35ea5dce14f3927a53) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 608 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,893 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 4 | Code Assist found that the code breaks the rule |
| Passed | 2,399 | The code follows the rule |
| Open | 81 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 409 | The rule does not concern this place or the installed version |
| **Total** | **2,893** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [graphql__graphiql.csv.gz](graphql__graphiql.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `GRAPHQL-024`, 2 places

| | |
|---|---|
| Rule | `GRAPHQL-024` ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/utilities/index.ts#L67-L76)) |
| Severity | Warning |
| Library | `graphql` 17.1.0 |
| Review | Confirmed by reading the code |

**Problem.** `valueFromAST()` is deprecated in graphql 17 in favour of `coerceInputLiteral()` and is removed in v18.

**Fix.** Call `coerceInputLiteral(valueNode, type)` (after `replaceVariables()` when the literal may contain variables).

<details>
<summary>All 2 places</summary>

- [packages/graphql-language-service/src/utils/getVariablesJSONSchema.ts:297](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/utils/getVariablesJSONSchema.ts#L297)
- [packages/graphql-language-service/src/utils/getVariablesJSONSchema.ts:408](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/utils/getVariablesJSONSchema.ts#L408)

</details>

### 2. Warning: `GRAPHQL-025`, 2 places

| | |
|---|---|
| Rule | `GRAPHQL-025` ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/utilities/index.ts#L79-L89)) |
| Severity | Warning |
| Library | `graphql` 17.1.0 |
| Review | Confirmed by reading the code |

**Problem.** `astFromValue()` is deprecated in graphql 17 in favour of `valueToLiteral()` and is removed in v18.

**Fix.** Call `valueToLiteral(externalValue, type)` and pass external values rather than already-coerced internal ones.

<details>
<summary>All 2 places</summary>

- [packages/graphiql-plugin-doc-explorer/src/components/default-value.tsx:35](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphiql-plugin-doc-explorer/src/components/default-value.tsx#L35)
- [packages/graphiql-plugin-doc-explorer/src/components/default-value.tsx:40](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphiql-plugin-doc-explorer/src/components/default-value.tsx#L40)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 29 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 28 | It is added in a way that the source does not show completely. |
| The code may not run | 24 | It depends on a condition that the source does not settle. |
| **Total** | **81** | |

<details>
<summary>All 81 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-001` | [packages/graphiql-e2e/test/e2e-server.js:72](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphiql-e2e/test/e2e-server.js#L72) | A condition decides whether express#default.static runs |
| 2 | `EXPRESS-005` | [packages/graphiql-e2e/test/e2e-server.js:66](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphiql-e2e/test/e2e-server.js#L66) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [packages/graphiql-e2e/test/e2e-server.js:72](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphiql-e2e/test/e2e-server.js#L72) | A condition decides whether express#default runs |
| 4 | `EXPRESS-019` | [packages/graphiql-e2e/test/e2e-server.js:72](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphiql-e2e/test/e2e-server.js#L72) | A condition decides whether express#default.static runs |
| 5 | `EXPRESS-022` | [packages/graphiql-e2e/test/e2e-server.js:74](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphiql-e2e/test/e2e-server.js#L74) | A condition decides whether express#default runs |
| 6 | `GRAPHQL-014` | [packages/codemirror-graphql/src/\_\_tests\_\_/lint.test.ts:66](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/codemirror-graphql/src/__tests__/lint.test.ts#L66) | A condition decides whether graphql#GraphQLError runs |
| 7 | `GRAPHQL-014` | [packages/graphql-language-service/src/interface/\_\_tests\_\_/getDiagnostics.test.ts:128](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/interface/__tests__/getDiagnostics.test.ts#L128) | Unresolved argument of graphql#GraphQLError |
| 8 | `GRAPHQL-014` | [packages/graphql-language-service/src/interface/\_\_tests\_\_/getDiagnostics.test.ts:317](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/interface/__tests__/getDiagnostics.test.ts#L317) | A condition decides whether graphql#GraphQLError runs |
| 9 | `GRAPHQL-014` | [packages/graphql-language-service/src/utils/\_\_tests\_\_/validateWithCustomRules.test.ts:40](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/utils/__tests__/validateWithCustomRules.test.ts#L40) | A condition decides whether graphql#GraphQLError runs |
| 10 | `GRAPHQL-015` | [packages/codemirror-graphql/src/\_\_tests\_\_/lint.test.ts:66](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/codemirror-graphql/src/__tests__/lint.test.ts#L66) | A condition decides whether graphql#GraphQLError runs |
| 11 | `GRAPHQL-015` | [packages/graphql-language-service/src/interface/\_\_tests\_\_/getDiagnostics.test.ts:128](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/interface/__tests__/getDiagnostics.test.ts#L128) | Cannot verify graphql#GraphQLError originalError |
| 12 | `GRAPHQL-015` | [packages/graphql-language-service/src/interface/\_\_tests\_\_/getDiagnostics.test.ts:317](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/interface/__tests__/getDiagnostics.test.ts#L317) | A condition decides whether graphql#GraphQLError runs |
| 13 | `GRAPHQL-015` | [packages/graphql-language-service/src/utils/\_\_tests\_\_/validateWithCustomRules.test.ts:40](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/utils/__tests__/validateWithCustomRules.test.ts#L40) | A condition decides whether graphql#GraphQLError runs |
| 14 | `GRAPHQL-016` | [packages/codemirror-graphql/src/variables/\_\_tests\_\_/hint.test.ts:24](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/codemirror-graphql/src/variables/__tests__/hint.test.ts#L24) | A condition decides whether graphql#parse runs |
| 15 | `GRAPHQL-016` | [packages/codemirror-graphql/src/variables/\_\_tests\_\_/lint.test.ts:29](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/codemirror-graphql/src/variables/__tests__/lint.test.ts#L29) | A condition decides whether graphql#parse runs |
| 16 | `GRAPHQL-016` | [packages/graphiql-react/src/components/provider.tsx:476](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphiql-react/src/components/provider.tsx#L476) | A condition decides whether graphql#parse runs |
| 17 | `GRAPHQL-016` | [packages/graphql-language-service-server/src/GraphQLCache.ts:641](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service-server/src/GraphQLCache.ts#L641) | A condition decides whether graphql#parse runs |
| 18 | `GRAPHQL-016` | [packages/graphql-language-service-server/src/MessageProcessor.ts:1337](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service-server/src/MessageProcessor.ts#L1337) | A condition decides whether graphql#parse runs |
| 19 | `GRAPHQL-016` | [packages/graphql-language-service-server/src/\_\_tests\_\_/GraphQLCache.test.ts:147](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service-server/src/__tests__/GraphQLCache.test.ts#L147) | Cannot verify graphql#parse maxTokens |
| 20 | `GRAPHQL-016` | [packages/graphql-language-service-server/src/\_\_tests\_\_/GraphQLCache.test.ts:153](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service-server/src/__tests__/GraphQLCache.test.ts#L153) | Cannot verify graphql#parse maxTokens |
| 21 | `GRAPHQL-016` | [packages/graphql-language-service/src/interface/\_\_tests\_\_/getDefinition.test.ts:105](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/interface/__tests__/getDefinition.test.ts#L105) | Cannot verify graphql#parse maxTokens |
| 22 | `GRAPHQL-016` | [packages/graphql-language-service/src/interface/\_\_tests\_\_/getDefinition.test.ts:106](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/interface/__tests__/getDefinition.test.ts#L106) | Cannot verify graphql#parse maxTokens |
| 23 | `GRAPHQL-016` | [packages/graphql-language-service/src/interface/\_\_tests\_\_/getDiagnostics.test.ts:41](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/interface/__tests__/getDiagnostics.test.ts#L41) | Cannot verify graphql#parse maxTokens |
| 24 | `GRAPHQL-016` | [packages/graphql-language-service/src/interface/\_\_tests\_\_/getDiagnostics.test.ts:121](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/interface/__tests__/getDiagnostics.test.ts#L121) | Cannot verify graphql#parse maxTokens |
| 25 | `GRAPHQL-016` | [packages/graphql-language-service/src/parser/parseDocument.ts:12](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/parser/parseDocument.ts#L12) | Cannot verify graphql#parse maxTokens |
| 26 | `GRAPHQL-017` | [packages/codemirror-graphql/src/variables/\_\_tests\_\_/hint.test.ts:24](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/codemirror-graphql/src/variables/__tests__/hint.test.ts#L24) | A condition decides whether graphql#parse runs |
| 27 | `GRAPHQL-017` | [packages/codemirror-graphql/src/variables/\_\_tests\_\_/lint.test.ts:29](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/codemirror-graphql/src/variables/__tests__/lint.test.ts#L29) | A condition decides whether graphql#parse runs |
| 28 | `GRAPHQL-017` | [packages/graphiql-react/src/components/provider.tsx:476](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphiql-react/src/components/provider.tsx#L476) | A condition decides whether graphql#parse runs |
| 29 | `GRAPHQL-017` | [packages/graphql-language-service-server/src/GraphQLCache.ts:641](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service-server/src/GraphQLCache.ts#L641) | A condition decides whether graphql#parse runs |
| 30 | `GRAPHQL-017` | [packages/graphql-language-service-server/src/MessageProcessor.ts:1337](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service-server/src/MessageProcessor.ts#L1337) | A condition decides whether graphql#parse runs |
| 31 | `GRAPHQL-017` | [packages/graphql-language-service-server/src/\_\_tests\_\_/GraphQLCache.test.ts:147](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service-server/src/__tests__/GraphQLCache.test.ts#L147) | Cannot verify graphql#parse noLocation |
| 32 | `GRAPHQL-017` | [packages/graphql-language-service-server/src/\_\_tests\_\_/GraphQLCache.test.ts:153](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service-server/src/__tests__/GraphQLCache.test.ts#L153) | Cannot verify graphql#parse noLocation |
| 33 | `GRAPHQL-017` | [packages/graphql-language-service/src/interface/\_\_tests\_\_/getDefinition.test.ts:105](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/interface/__tests__/getDefinition.test.ts#L105) | Cannot verify graphql#parse noLocation |
| 34 | `GRAPHQL-017` | [packages/graphql-language-service/src/interface/\_\_tests\_\_/getDefinition.test.ts:106](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/interface/__tests__/getDefinition.test.ts#L106) | Cannot verify graphql#parse noLocation |
| 35 | `GRAPHQL-017` | [packages/graphql-language-service/src/interface/\_\_tests\_\_/getDiagnostics.test.ts:41](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/interface/__tests__/getDiagnostics.test.ts#L41) | Cannot verify graphql#parse noLocation |
| 36 | `GRAPHQL-017` | [packages/graphql-language-service/src/interface/\_\_tests\_\_/getDiagnostics.test.ts:121](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/interface/__tests__/getDiagnostics.test.ts#L121) | Cannot verify graphql#parse noLocation |
| 37 | `GRAPHQL-017` | [packages/graphql-language-service/src/parser/parseDocument.ts:12](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/parser/parseDocument.ts#L12) | Cannot verify graphql#parse noLocation |
| 38 | `GRAPHQL-018` | [packages/codemirror-graphql/src/variables/\_\_tests\_\_/hint.test.ts:24](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/codemirror-graphql/src/variables/__tests__/hint.test.ts#L24) | A condition decides whether graphql#parse runs |
| 39 | `GRAPHQL-018` | [packages/codemirror-graphql/src/variables/\_\_tests\_\_/lint.test.ts:29](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/codemirror-graphql/src/variables/__tests__/lint.test.ts#L29) | A condition decides whether graphql#parse runs |
| 40 | `GRAPHQL-018` | [packages/graphiql-react/src/components/provider.tsx:476](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphiql-react/src/components/provider.tsx#L476) | A condition decides whether graphql#parse runs |
| 41 | `GRAPHQL-018` | [packages/graphql-language-service-server/src/GraphQLCache.ts:641](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service-server/src/GraphQLCache.ts#L641) | A condition decides whether graphql#parse runs |
| 42 | `GRAPHQL-018` | [packages/graphql-language-service-server/src/MessageProcessor.ts:1337](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service-server/src/MessageProcessor.ts#L1337) | A condition decides whether graphql#parse runs |
| 43 | `GRAPHQL-018` | [packages/graphql-language-service-server/src/\_\_tests\_\_/GraphQLCache.test.ts:147](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service-server/src/__tests__/GraphQLCache.test.ts#L147) | Cannot verify graphql#parse allowEmptySelectionSets |
| 44 | `GRAPHQL-018` | [packages/graphql-language-service-server/src/\_\_tests\_\_/GraphQLCache.test.ts:153](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service-server/src/__tests__/GraphQLCache.test.ts#L153) | Cannot verify graphql#parse allowEmptySelectionSets |
| 45 | `GRAPHQL-018` | [packages/graphql-language-service/src/interface/\_\_tests\_\_/getDefinition.test.ts:105](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/interface/__tests__/getDefinition.test.ts#L105) | Cannot verify graphql#parse allowEmptySelectionSets |
| 46 | `GRAPHQL-018` | [packages/graphql-language-service/src/interface/\_\_tests\_\_/getDefinition.test.ts:106](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/interface/__tests__/getDefinition.test.ts#L106) | Cannot verify graphql#parse allowEmptySelectionSets |
| 47 | `GRAPHQL-018` | [packages/graphql-language-service/src/interface/\_\_tests\_\_/getDiagnostics.test.ts:41](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/interface/__tests__/getDiagnostics.test.ts#L41) | Cannot verify graphql#parse allowEmptySelectionSets |
| 48 | `GRAPHQL-018` | [packages/graphql-language-service/src/interface/\_\_tests\_\_/getDiagnostics.test.ts:121](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/interface/__tests__/getDiagnostics.test.ts#L121) | Cannot verify graphql#parse allowEmptySelectionSets |
| 49 | `GRAPHQL-018` | [packages/graphql-language-service/src/parser/parseDocument.ts:12](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/parser/parseDocument.ts#L12) | Cannot verify graphql#parse allowEmptySelectionSets |
| 50 | `GRAPHQL-020` | [packages/graphql-language-service/src/utils/validateWithCustomRules.ts:88](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphql-language-service/src/utils/validateWithCustomRules.ts#L88) | Unresolved argument of graphql#validate |
| 51 | `NEXT-ACTION-001` | [examples/monaco-graphql-nextjs/src/constants.ts:8](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L8) | Conditional module reachability |
| 52 | `NEXT-ACTION-001` | [examples/monaco-graphql-nextjs/src/constants.ts:10](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L10) | Conditional module reachability |
| 53 | `NEXT-ACTION-001` | [examples/monaco-graphql-nextjs/src/constants.ts:18](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L18) | Conditional module reachability |
| 54 | `NEXT-ACTION-001` | [examples/monaco-graphql-nextjs/src/constants.ts:45](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L45) | Conditional module reachability |
| 55 | `NEXT-ACTION-001` | [examples/monaco-graphql-nextjs/src/constants.ts:56](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L56) | Conditional module reachability |
| 56 | `NEXT-ACTION-001` | [examples/monaco-graphql-nextjs/src/constants.ts:67](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L67) | Conditional module reachability |
| 57 | `NEXT-ACTION-001` | [examples/monaco-graphql-nextjs/src/constants.ts:68](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L68) | Conditional module reachability |
| 58 | `NEXT-ACTION-001` | [examples/monaco-graphql-nextjs/src/constants.ts:69](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L69) | Conditional module reachability |
| 59 | `NEXT-ACTION-001` | [examples/monaco-graphql-nextjs/src/constants.ts:70](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L70) | Conditional module reachability |
| 60 | `NEXT-ACTION-001` | [examples/monaco-graphql-nextjs/src/constants.ts:78](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L78) | Conditional module reachability |
| 61 | `NEXT-ACTION-001` | [examples/monaco-graphql-nextjs/src/constants.ts:93](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L93) | Conditional module reachability |
| 62 | `NEXT-ACTION-001` | [examples/monaco-graphql-nextjs/src/editor.tsx:66](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/editor.tsx#L66) | Conditional module reachability |
| 63 | `NEXT-CACHE-001` | [examples/monaco-graphql-nextjs/src/constants.ts:8](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L8) | Conditional module reachability |
| 64 | `NEXT-CACHE-001` | [examples/monaco-graphql-nextjs/src/constants.ts:10](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L10) | Conditional module reachability |
| 65 | `NEXT-CACHE-001` | [examples/monaco-graphql-nextjs/src/constants.ts:18](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L18) | Conditional module reachability |
| 66 | `NEXT-CACHE-001` | [examples/monaco-graphql-nextjs/src/constants.ts:45](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L45) | Conditional module reachability |
| 67 | `NEXT-CACHE-001` | [examples/monaco-graphql-nextjs/src/constants.ts:56](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L56) | Conditional module reachability |
| 68 | `NEXT-CACHE-001` | [examples/monaco-graphql-nextjs/src/constants.ts:67](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L67) | Conditional module reachability |
| 69 | `NEXT-CACHE-001` | [examples/monaco-graphql-nextjs/src/constants.ts:68](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L68) | Conditional module reachability |
| 70 | `NEXT-CACHE-001` | [examples/monaco-graphql-nextjs/src/constants.ts:69](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L69) | Conditional module reachability |
| 71 | `NEXT-CACHE-001` | [examples/monaco-graphql-nextjs/src/constants.ts:70](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L70) | Conditional module reachability |
| 72 | `NEXT-CACHE-001` | [examples/monaco-graphql-nextjs/src/constants.ts:78](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L78) | Conditional module reachability |
| 73 | `NEXT-CACHE-001` | [examples/monaco-graphql-nextjs/src/constants.ts:93](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/constants.ts#L93) | Conditional module reachability |
| 74 | `NEXT-CACHE-001` | [examples/monaco-graphql-nextjs/src/editor.tsx:66](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/examples/monaco-graphql-nextjs/src/editor.tsx#L66) | Conditional module reachability |
| 75 | `REACT-005` | [packages/graphiql-react/src/components/provider.tsx:446](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphiql-react/src/components/provider.tsx#L446) | Unresolved argument of react#useContext |
| 76 | `REACT-013` | [packages/graphiql-react/src/hooks/use-graphiql-settings.ts:117](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphiql-react/src/hooks/use-graphiql-settings.ts#L117) | Unresolved argument of react#useSyncExternalStore |
| 77 | `REACT-018` | [packages/graphiql-react/src/utility/hooks.ts:195](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphiql-react/src/utility/hooks.ts#L195) | Unresolved argument of react#useEffect |
| 78 | `REACT-DOM-003` | [packages/graphiql/src/GraphiQL.tsx:495](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphiql/src/GraphiQL.tsx#L495) | A condition decides whether react-dom#createPortal runs |
| 79 | `ZUSTAND-006` | [packages/graphiql-plugin-collections/src/\_\_mocks\_\_/@graphiql/react.ts:71](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphiql-plugin-collections/src/__mocks__/%40graphiql/react.ts#L71) | A condition decides whether zustand/shallow#useShallow runs |
| 80 | `ZUSTAND-006` | [packages/graphiql-react/src/components/provider.tsx:457](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphiql-react/src/components/provider.tsx#L457) | Unresolved argument of zustand/shallow#useShallow |
| 81 | `ZUSTAND-006` | [packages/graphiql-react/src/utility/create-bounded-use-store.ts:7](https://github.com/graphql/graphiql/blob/357cd83718373330df860c35ea5dce14f3927a53/packages/graphiql-react/src/utility/create-bounded-use-store.ts#L7) | A condition decides whether zustand/shallow#useShallow runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 1,308 | 0 | 372 |
| `@testing-library/user-event` | 14.6.13 | 0 | 479 | 0 | 0 |
| `graphql` | 17.1.0 | 4 | 319 | 45 | 0 |
| `react` | 19.3.1 | 0 | 176 | 3 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 55 | 0 | 11 |
| `next` | 16.4.6 | 0 | 9 | 24 | 24 |
| `zustand` | 5.1.0 | 0 | 21 | 3 | 0 |
| `zod` | 4.6.7 | 0 | 21 | 0 | 0 |
| `express` | 5.3.0 | 0 | 4 | 5 | 2 |
| `react-dom` | 19.3.1 | 0 | 5 | 1 | 0 |
| `svelte` | 5.59.2 | 0 | 2 | 0 | 0 |
| `playwright` | 1.65.1 | 0 | 0 | 0 | 0 |
| `react-router` | 8.5.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.0 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.46 | 0 | 0 | 0 | 0 |
| **Total** | | **4** | **2,399** | **81** | **409** |

<details>
<summary>Results by rule (86 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 1 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 1 | 2 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 1 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 2 | 1 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 5 | 0 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 1 | 4 | 0 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 1 | 4 | 0 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 103 | 12 | 0 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 103 | 12 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 103 | 12 | 0 |
| [`GRAPHQL-019`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L36-L45) | 0 | 2 | 0 | 0 |
| [`GRAPHQL-020`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L171-L173) | 0 | 1 | 1 | 0 |
| [`GRAPHQL-024`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/utilities/index.ts#L67-L76) | 2 | 0 | 0 | 0 |
| [`GRAPHQL-025`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/utilities/index.ts#L79-L89) | 2 | 0 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 12 | 4 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 1 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 12 | 4 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 2 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 1 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 2 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 1 | 0 | 1 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 2 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 8 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 5 | 1 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 20 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 66 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 69 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 5 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 2 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 326 | 0 | 1 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 70 | 0 | 0 |
| [`TLR-003`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/config.js#L17-L24) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 327 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 70 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 1 | 0 | 326 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 25 | 0 | 45 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 74 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 17 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 327 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 70 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 34 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 9 | 0 | 0 |
| [`TLUE-006`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L55) | 0 | 2 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 25 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 9 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 94 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 75 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 8 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 7 | 0 | 0 |
| [`TLUE-020`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6) | 0 | 3 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 8 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 56 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 56 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 8 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 85 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 11 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 11 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 11 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 11 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 11 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 11 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 14 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 9 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 9 | 0 | 0 |
| [`ZUSTAND-005`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-006`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12) | 0 | 0 | 3 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `playwright`, `react-router`, `vite`, `vitest`, `vue` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `graphql`, `next`, `react`, `react-dom`, so their rules did not run.
- **No rule pack.** 168 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/compiler`, `@babel/cli`, `@babel/core`, `@babel/parser`, `@babel/plugin-transform-class-properties`, `@babel/plugin-transform-class-static-block`, `@babel/plugin-transform-nullish-coalescing-operator`, `@babel/plugin-transform-optional-chaining`, `@babel/plugin-transform-private-methods`, `@babel/preset-env`, `@babel/preset-react`, `@babel/preset-typescript`, `@babel/register`, `@babel/types`, `@changesets/changelog-github`, `@changesets/cli`, `@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/language`, `@codemirror/lint`, `@codemirror/state`, `@codemirror/theme-one-dark`, `@codemirror/view`, `@graphql-tools/code-file-loader`, `@graphql-tools/load`, `@headlessui/react`, `@lezer/common`, `@lezer/generator`, `@lezer/highlight`, `@lezer/lr`, `@marijn/buildtool`, `@n1ru4l/push-pull-async-iterable-iterator`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-tooltip`, `@radix-ui/react-visually-hidden`, `@react-router/dev`, `@react-router/fs-routes`, `@react-router/node`, `@react-router/serve`, `@rolldown/plugin-babel`, `@shikijs/langs`, `@storybook/addon-a11y`, `@storybook/addon-vitest`, `@storybook/react-vite`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/benchmark`, `@types/capitalize`, `@types/codemirror`, `@types/copy`, `@types/debounce-promise`, `@types/json-schema`, `@types/node`, `@types/parcel-env`, `@types/react`, `@types/react-dom`, `@types/set-value`, `@types/vscode`, `@types/ws`, `@types/yargs`, `@typescript/native`, `@urql/core`, `@vitest/browser-playwright`, `@vitest/web-worker`, `@vscode/test-electron`, `@vscode/vsce`, `axe-core`, `babel-loader`, `babel-plugin-macros`, `babel-plugin-react-compiler`, `babel-plugin-transform-import-meta`, `benchmark`, `capitalize`, `clsx`, `codemirror`, `codemirror6`, `concurrently`, `copy`, `copy-webpack-plugin`, `cosmiconfig-toml-loader`, `cross-env`, `cspell`, `css-loader`, `cypress`, `cypress-axe`, `cypress-each`, `cypress-real-events`, `debounce-promise`, `dotenv`, `esbuild`, `eslint-plugin-react-hooks`, `execa`, `fast-glob`, `file-loader`, `fork-ts-checker-webpack-plugin`, `framer-motion`, `get-value`, `glob`, `graphiql-code-exporter`, `graphql-config`, `graphql-helix`, `graphql-ws`, `html-webpack-plugin`, `isbot`, `isomorphic-fetch`, `js-green-licenses`, `jsdom`, `json-schema`, `jsonc-parser`, `lightningcss`, `lodash`, `lru-cache`, `markdown-it`, `meros`, `minimatch`, `monaco-editor`, `monaco-editor-webpack-plugin`, `msw`, `node-abort-controller`, `node-fetch`, `nullthrows`, `ovsx`, `oxfmt`, `oxlint`, `oxlint-plugin-eslint`, `oxlint-tsgolint`, `parcel`, `platform`, `postcss`, `prettier`, `react-compiler-runtime`, `react-hot-loader`, `regenerator-runtime`, `rimraf`, `set-value`, `source-map-js`, `start-server-and-test`, `storybook`, `style-loader`, `svelte2tsx`, `svgo`, `ts-node`, `tsup`, `turbo`, `typedoc`, `typescript`, `vite-plugin-dts`, `vite-plugin-svgr`, `vitest-canvas-mock`, `vscode-jsonrpc`, `vscode-languageclient`, `vscode-languageserver`, `vscode-languageserver-protocol`, `vscode-languageserver-types`, `vscode-oniguruma`, `vscode-textmate`, `vscode-uri`, `webpack`, `webpack-bundle-analyzer`, `webpack-cli`, `webpack-dev-server`, `webpack-manifest-plugin`, `wgutils`, `wonka`, `workbox-webpack-plugin`, `ws`, `yargs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/graphql/graphiql.git
cd graphiql
git checkout 357cd83718373330df860c35ea5dce14f3927a53
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
