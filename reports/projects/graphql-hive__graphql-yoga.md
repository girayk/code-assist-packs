# graphql-hive/graphql-yoga

The scan reported 4 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [graphql-hive/graphql-yoga](https://github.com/graphql-hive/graphql-yoga) |
| Commit | [`af07f8e`](https://github.com/graphql-hive/graphql-yoga/tree/af07f8e69b74f163b0fa85c9990dff41db72ef5b) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 577 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,058 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 4 | Code Assist found that the code breaks the rule |
| Passed | 685 | The code follows the rule |
| Open | 171 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 198 | The rule does not concern this place or the installed version |
| **Total** | **1,058** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [graphql-hive__graphql-yoga.csv](graphql-hive__graphql-yoga.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `GRAPHQL-015`, 3 places

| | |
|---|---|
| Rule | `GRAPHQL-015` ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56)) |
| Severity | Warning |
| Library | `graphql` 17.1.0 |
| Review | Not reviewed |

**Problem.** `GraphQLErrorOptions.originalError` is deprecated in graphql 17 in favour of the standard Error `cause` option; it is kept only as a migration bridge and is removed in v18.

**Fix.** Pass `cause` instead: new GraphQLError(message, { cause }). `error.originalError` still resolves for Error causes.

<details>
<summary>All 3 places</summary>

- [packages/graphql-yoga/\_\_tests\_\_/error-masking.spec.ts:820](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/__tests__/error-masking.spec.ts#L820)
- [packages/graphql-yoga/\_\_tests\_\_/error-masking.spec.ts:823](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/__tests__/error-masking.spec.ts#L823)
- [packages/graphql-yoga/\_\_tests\_\_/error-masking.spec.ts:862](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/__tests__/error-masking.spec.ts#L862)

</details>

### 2. Warning: `GRAPHQL-027`, 1 place

| | |
|---|---|
| Rule | `GRAPHQL-027` ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/type/definition.ts#L2315-L2332)) |
| Severity | Warning |
| Library | `graphql` 17.1.0 |
| Review | Not reviewed |

**Problem.** The GraphQLScalarType config hooks `serialize`, `parseValue` and `parseLiteral` are deprecated in graphql 17 (removed in v18) in favour of the coercion-model names.

**Fix.** Configure `coerceOutputValue`, `coerceInputValue` and `coerceInputLiteral` (plus `valueToLiteral`) on the scalar config instead.

<details>
<summary>The place</summary>

- [packages/envelop/plugins/response-cache/test/response-cache.spec.ts:4440](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/response-cache/test/response-cache.spec.ts#L4440)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 141 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| No separate reason recorded | 11 | Usually a project-wide gap, listed below, keeps these checks open. |
| An export or result cannot be read | 9 | Another function builds it. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **171** | |

The scan also recorded these project-wide gaps:

- No verified release binding for graphql (missing lock evidence for graphql)
- No verified application entry
- Cannot resolve configuration ([examples/nextjs-app/next.config.js:2](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/next.config.js#L2))
- Unsupported layout configuration

<details>
<summary>All 171 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [examples/envelop/express-graphql/index.ts:26](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/envelop/express-graphql/index.ts#L26) | Unresolved condition argument of express#default |
| 2 | `FASTIFY-004` | [examples/fastify-modules/src/app.ts:49](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/fastify-modules/src/app.ts#L49) | Cannot verify fastify#default handler |
| 3 | `GRAPHQL-013` | [packages/envelop/plugins/execute-subscription-event/src/subscribe.ts:49](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/execute-subscription-event/src/subscribe.ts#L49) | Cannot verify graphql#createSourceEventStream operation |
| 4 | `GRAPHQL-013` | [packages/envelop/plugins/execute-subscription-event/src/subscribe.ts:55](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/execute-subscription-event/src/subscribe.ts#L55) | Cannot verify graphql#createSourceEventStream operation |
| 5 | `GRAPHQL-014` | [examples/error-handling/src/yoga.ts:46](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/error-handling/src/yoga.ts#L46) | Unresolved argument of graphql#GraphQLError |
| 6 | `GRAPHQL-014` | [examples/graphql-ws/\_\_integration-tests\_\_/graphql-ws.spec.ts:355](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/graphql-ws/__integration-tests__/graphql-ws.spec.ts#L355) | Unresolved argument of graphql#GraphQLError |
| 7 | `GRAPHQL-014` | [examples/graphql-ws/src/app.ts:104](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/graphql-ws/src/app.ts#L104) | Unresolved argument of graphql#GraphQLError |
| 8 | `GRAPHQL-014` | [examples/hackernews/src/schema/base/resolvers/Mutation/postCommentOnLink.ts:14](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/hackernews/src/schema/base/resolvers/Mutation/postCommentOnLink.ts#L14) | Unresolved argument of graphql#GraphQLError |
| 9 | `GRAPHQL-014` | [examples/hackernews/src/utils.ts:12](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/hackernews/src/utils.ts#L12) | Unresolved argument of graphql#GraphQLError |
| 10 | `GRAPHQL-014` | [examples/hackernews/src/utils.ts:19](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/hackernews/src/utils.ts#L19) | Unresolved argument of graphql#GraphQLError |
| 11 | `GRAPHQL-014` | [packages/envelop/plugins/extended-validation/src/rules/one-of.ts:48](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/extended-validation/src/rules/one-of.ts#L48) | Unresolved argument of graphql#GraphQLError |
| 12 | `GRAPHQL-014` | [packages/envelop/plugins/extended-validation/src/rules/one-of.ts:117](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/extended-validation/src/rules/one-of.ts#L117) | Unresolved argument of graphql#GraphQLError |
| 13 | `GRAPHQL-014` | [packages/envelop/plugins/extended-validation/test/one-of.spec.ts:592](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/extended-validation/test/one-of.spec.ts#L592) | Unresolved argument of graphql#GraphQLError |
| 14 | `GRAPHQL-014` | [packages/envelop/plugins/extended-validation/test/one-of.spec.ts:692](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/extended-validation/test/one-of.spec.ts#L692) | Unresolved argument of graphql#GraphQLError |
| 15 | `GRAPHQL-014` | [packages/envelop/plugins/filter-operation-type/src/filter-operation-type-rule.ts:14](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/filter-operation-type/src/filter-operation-type-rule.ts#L14) | Unresolved argument of graphql#GraphQLError |
| 16 | `GRAPHQL-014` | [packages/envelop/plugins/generic-auth/tests/use-generic-auth.spec.ts:610](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/generic-auth/tests/use-generic-auth.spec.ts#L610) | Unresolved argument of graphql#GraphQLError |
| 17 | `GRAPHQL-014` | [packages/envelop/plugins/generic-auth/tests/use-generic-auth.spec.ts:824](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/generic-auth/tests/use-generic-auth.spec.ts#L824) | Unresolved argument of graphql#GraphQLError |
| 18 | `GRAPHQL-014` | [packages/envelop/plugins/generic-auth/tests/use-generic-auth.spec.ts:830](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/generic-auth/tests/use-generic-auth.spec.ts#L830) | Unresolved argument of graphql#GraphQLError |
| 19 | `GRAPHQL-014` | [packages/envelop/plugins/generic-auth/tests/use-generic-auth.spec.ts:926](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/generic-auth/tests/use-generic-auth.spec.ts#L926) | Unresolved argument of graphql#GraphQLError |
| 20 | `GRAPHQL-014` | [packages/envelop/plugins/operation-field-permissions/src/index.ts:72](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/operation-field-permissions/src/index.ts#L72) | Unresolved argument of graphql#GraphQLError |
| 21 | `GRAPHQL-014` | [packages/envelop/plugins/persisted-operations/src/plugin.ts:83](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/persisted-operations/src/plugin.ts#L83) | Unresolved argument of graphql#GraphQLError |
| 22 | `GRAPHQL-014` | [packages/envelop/plugins/resource-limitations/src/index.ts:138](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/resource-limitations/src/index.ts#L138) | Unresolved argument of graphql#GraphQLError |
| 23 | `GRAPHQL-014` | [packages/envelop/plugins/resource-limitations/src/index.ts:155](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/resource-limitations/src/index.ts#L155) | Unresolved argument of graphql#GraphQLError |
| 24 | `GRAPHQL-014` | [packages/envelop/plugins/resource-limitations/src/index.ts:176](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/resource-limitations/src/index.ts#L176) | Unresolved argument of graphql#GraphQLError |
| 25 | `GRAPHQL-014` | [packages/envelop/plugins/resource-limitations/src/index.ts:191](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/resource-limitations/src/index.ts#L191) | Unresolved argument of graphql#GraphQLError |
| 26 | `GRAPHQL-014` | [packages/envelop/plugins/resource-limitations/src/index.ts:221](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/resource-limitations/src/index.ts#L221) | Unresolved argument of graphql#GraphQLError |
| 27 | `GRAPHQL-014` | [packages/graphql-yoga/src/error.ts:97](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/error.ts#L97) | Unresolved argument of graphql#GraphQLError |
| 28 | `GRAPHQL-014` | [packages/graphql-yoga/src/error.ts:171](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/error.ts#L171) | Unresolved argument of graphql#GraphQLError |
| 29 | `GRAPHQL-014` | [packages/graphql-yoga/src/error.ts:179](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/error.ts#L179) | Unresolved argument of graphql#GraphQLError |
| 30 | `GRAPHQL-014` | [packages/graphql-yoga/src/error.ts:185](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/error.ts#L185) | Unresolved argument of graphql#GraphQLError |
| 31 | `GRAPHQL-014` | [packages/graphql-yoga/src/error.ts:194](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/error.ts#L194) | Unresolved argument of graphql#GraphQLError |
| 32 | `GRAPHQL-014` | [packages/graphql-yoga/src/error.ts:204](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/error.ts#L204) | Unresolved argument of graphql#GraphQLError |
| 33 | `GRAPHQL-014` | [packages/graphql-yoga/src/on-error.spec.ts:110](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/on-error.spec.ts#L110) | Unresolved argument of graphql#GraphQLError |
| 34 | `GRAPHQL-014` | [packages/graphql-yoga/src/plugins/request-parser/post-json.ts:22](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-parser/post-json.ts#L22) | Unresolved argument of graphql#GraphQLError |
| 35 | `GRAPHQL-014` | [packages/graphql-yoga/src/plugins/request-parser/post-json.ts:34](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-parser/post-json.ts#L34) | Unresolved argument of graphql#GraphQLError |
| 36 | `GRAPHQL-014` | [packages/graphql-yoga/src/plugins/request-parser/post-multipart.ts:67](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-parser/post-multipart.ts#L67) | Unresolved argument of graphql#GraphQLError |
| 37 | `GRAPHQL-014` | [packages/graphql-yoga/src/plugins/request-parser/post-multipart.ts:76](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-parser/post-multipart.ts#L76) | Unresolved argument of graphql#GraphQLError |
| 38 | `GRAPHQL-014` | [packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts:37](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts#L37) | Unresolved argument of graphql#GraphQLError |
| 39 | `GRAPHQL-014` | [packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts:54](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts#L54) | Unresolved argument of graphql#GraphQLError |
| 40 | `GRAPHQL-014` | [packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts:86](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts#L86) | Unresolved argument of graphql#GraphQLError |
| 41 | `GRAPHQL-014` | [packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts:101](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts#L101) | Unresolved argument of graphql#GraphQLError |
| 42 | `GRAPHQL-014` | [packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts:119](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts#L119) | Unresolved argument of graphql#GraphQLError |
| 43 | `GRAPHQL-014` | [packages/graphql-yoga/src/plugins/request-validation/use-limit-batching.ts:11](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-validation/use-limit-batching.ts#L11) | Unresolved argument of graphql#GraphQLError |
| 44 | `GRAPHQL-014` | [packages/graphql-yoga/src/plugins/request-validation/use-limit-batching.ts:21](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-validation/use-limit-batching.ts#L21) | Unresolved argument of graphql#GraphQLError |
| 45 | `GRAPHQL-014` | [packages/graphql-yoga/src/plugins/result-processor/stringify.ts:47](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/result-processor/stringify.ts#L47) | Unresolved argument of graphql#GraphQLError |
| 46 | `GRAPHQL-014` | [packages/graphql-yoga/src/utils/mask-error.ts:52](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/utils/mask-error.ts#L52) | Unresolved argument of graphql#GraphQLError |
| 47 | `GRAPHQL-014` | [packages/plugins/defer-stream/src/validations/defer-stream-directive-label.ts:25](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/defer-stream/src/validations/defer-stream-directive-label.ts#L25) | Unresolved argument of graphql#GraphQLError |
| 48 | `GRAPHQL-014` | [packages/plugins/defer-stream/src/validations/defer-stream-directive-label.ts:32](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/defer-stream/src/validations/defer-stream-directive-label.ts#L32) | Unresolved argument of graphql#GraphQLError |
| 49 | `GRAPHQL-014` | [packages/plugins/defer-stream/src/validations/defer-stream-directive-on-root-field.ts:19](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/defer-stream/src/validations/defer-stream-directive-on-root-field.ts#L19) | Unresolved argument of graphql#GraphQLError |
| 50 | `GRAPHQL-014` | [packages/plugins/defer-stream/src/validations/defer-stream-directive-on-root-field.ts:27](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/defer-stream/src/validations/defer-stream-directive-on-root-field.ts#L27) | Unresolved argument of graphql#GraphQLError |
| 51 | `GRAPHQL-014` | [packages/plugins/defer-stream/src/validations/defer-stream-directive-on-root-field.ts:37](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/defer-stream/src/validations/defer-stream-directive-on-root-field.ts#L37) | Unresolved argument of graphql#GraphQLError |
| 52 | `GRAPHQL-014` | [packages/plugins/defer-stream/src/validations/defer-stream-directive-on-root-field.ts:45](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/defer-stream/src/validations/defer-stream-directive-on-root-field.ts#L45) | Unresolved argument of graphql#GraphQLError |
| 53 | `GRAPHQL-014` | [packages/plugins/defer-stream/src/validations/stream-directive-on-list-field.ts:25](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/defer-stream/src/validations/stream-directive-on-list-field.ts#L25) | Unresolved argument of graphql#GraphQLError |
| 54 | `GRAPHQL-014` | [packages/plugins/persisted-operations/src/index.ts:196](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/persisted-operations/src/index.ts#L196) | Unresolved argument of graphql#GraphQLError |
| 55 | `GRAPHQL-014` | [packages/plugins/persisted-operations/src/index.ts:204](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/persisted-operations/src/index.ts#L204) | Unresolved argument of graphql#GraphQLError |
| 56 | `GRAPHQL-015` | [examples/error-handling/src/yoga.ts:46](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/error-handling/src/yoga.ts#L46) | Cannot verify graphql#GraphQLError originalError |
| 57 | `GRAPHQL-015` | [examples/graphql-ws/\_\_integration-tests\_\_/graphql-ws.spec.ts:355](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/graphql-ws/__integration-tests__/graphql-ws.spec.ts#L355) | Cannot verify graphql#GraphQLError originalError |
| 58 | `GRAPHQL-015` | [examples/graphql-ws/src/app.ts:104](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/graphql-ws/src/app.ts#L104) | Cannot verify graphql#GraphQLError originalError |
| 59 | `GRAPHQL-015` | [examples/hackernews/src/schema/base/resolvers/Mutation/postCommentOnLink.ts:14](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/hackernews/src/schema/base/resolvers/Mutation/postCommentOnLink.ts#L14) | Cannot verify graphql#GraphQLError originalError |
| 60 | `GRAPHQL-015` | [examples/hackernews/src/utils.ts:12](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/hackernews/src/utils.ts#L12) | Cannot verify graphql#GraphQLError originalError |
| 61 | `GRAPHQL-015` | [examples/hackernews/src/utils.ts:19](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/hackernews/src/utils.ts#L19) | Cannot verify graphql#GraphQLError originalError |
| 62 | `GRAPHQL-015` | [packages/envelop/plugins/extended-validation/src/rules/one-of.ts:48](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/extended-validation/src/rules/one-of.ts#L48) | Cannot verify graphql#GraphQLError originalError |
| 63 | `GRAPHQL-015` | [packages/envelop/plugins/extended-validation/src/rules/one-of.ts:117](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/extended-validation/src/rules/one-of.ts#L117) | Cannot verify graphql#GraphQLError originalError |
| 64 | `GRAPHQL-015` | [packages/envelop/plugins/extended-validation/test/one-of.spec.ts:592](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/extended-validation/test/one-of.spec.ts#L592) | Cannot verify graphql#GraphQLError originalError |
| 65 | `GRAPHQL-015` | [packages/envelop/plugins/extended-validation/test/one-of.spec.ts:692](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/extended-validation/test/one-of.spec.ts#L692) | Cannot verify graphql#GraphQLError originalError |
| 66 | `GRAPHQL-015` | [packages/envelop/plugins/filter-operation-type/src/filter-operation-type-rule.ts:14](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/filter-operation-type/src/filter-operation-type-rule.ts#L14) | Cannot verify graphql#GraphQLError originalError |
| 67 | `GRAPHQL-015` | [packages/envelop/plugins/generic-auth/tests/use-generic-auth.spec.ts:610](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/generic-auth/tests/use-generic-auth.spec.ts#L610) | Cannot verify graphql#GraphQLError originalError |
| 68 | `GRAPHQL-015` | [packages/envelop/plugins/generic-auth/tests/use-generic-auth.spec.ts:824](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/generic-auth/tests/use-generic-auth.spec.ts#L824) | Cannot verify graphql#GraphQLError originalError |
| 69 | `GRAPHQL-015` | [packages/envelop/plugins/generic-auth/tests/use-generic-auth.spec.ts:830](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/generic-auth/tests/use-generic-auth.spec.ts#L830) | Cannot verify graphql#GraphQLError originalError |
| 70 | `GRAPHQL-015` | [packages/envelop/plugins/generic-auth/tests/use-generic-auth.spec.ts:926](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/generic-auth/tests/use-generic-auth.spec.ts#L926) | Cannot verify graphql#GraphQLError originalError |
| 71 | `GRAPHQL-015` | [packages/envelop/plugins/operation-field-permissions/src/index.ts:72](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/operation-field-permissions/src/index.ts#L72) | Cannot verify graphql#GraphQLError originalError |
| 72 | `GRAPHQL-015` | [packages/envelop/plugins/persisted-operations/src/plugin.ts:83](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/persisted-operations/src/plugin.ts#L83) | Cannot verify graphql#GraphQLError originalError |
| 73 | `GRAPHQL-015` | [packages/envelop/plugins/resource-limitations/src/index.ts:138](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/resource-limitations/src/index.ts#L138) | Cannot verify graphql#GraphQLError originalError |
| 74 | `GRAPHQL-015` | [packages/envelop/plugins/resource-limitations/src/index.ts:155](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/resource-limitations/src/index.ts#L155) | Cannot verify graphql#GraphQLError originalError |
| 75 | `GRAPHQL-015` | [packages/envelop/plugins/resource-limitations/src/index.ts:176](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/resource-limitations/src/index.ts#L176) | Cannot verify graphql#GraphQLError originalError |
| 76 | `GRAPHQL-015` | [packages/envelop/plugins/resource-limitations/src/index.ts:191](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/resource-limitations/src/index.ts#L191) | Cannot verify graphql#GraphQLError originalError |
| 77 | `GRAPHQL-015` | [packages/envelop/plugins/resource-limitations/src/index.ts:221](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/resource-limitations/src/index.ts#L221) | Cannot verify graphql#GraphQLError originalError |
| 78 | `GRAPHQL-015` | [packages/graphql-yoga/\_\_tests\_\_/http-extensions.spec.ts:363](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/__tests__/http-extensions.spec.ts#L363) | Cannot verify graphql#GraphQLError originalError |
| 79 | `GRAPHQL-015` | [packages/graphql-yoga/src/error.ts:97](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/error.ts#L97) | Cannot verify graphql#GraphQLError originalError |
| 80 | `GRAPHQL-015` | [packages/graphql-yoga/src/error.ts:108](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/error.ts#L108) | Cannot verify graphql#GraphQLError originalError |
| 81 | `GRAPHQL-015` | [packages/graphql-yoga/src/error.ts:171](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/error.ts#L171) | Cannot verify graphql#GraphQLError originalError |
| 82 | `GRAPHQL-015` | [packages/graphql-yoga/src/error.ts:179](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/error.ts#L179) | Cannot verify graphql#GraphQLError originalError |
| 83 | `GRAPHQL-015` | [packages/graphql-yoga/src/error.ts:185](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/error.ts#L185) | Cannot verify graphql#GraphQLError originalError |
| 84 | `GRAPHQL-015` | [packages/graphql-yoga/src/error.ts:194](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/error.ts#L194) | Cannot verify graphql#GraphQLError originalError |
| 85 | `GRAPHQL-015` | [packages/graphql-yoga/src/error.ts:204](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/error.ts#L204) | Cannot verify graphql#GraphQLError originalError |
| 86 | `GRAPHQL-015` | [packages/graphql-yoga/src/on-error.spec.ts:110](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/on-error.spec.ts#L110) | Cannot verify graphql#GraphQLError originalError |
| 87 | `GRAPHQL-015` | [packages/graphql-yoga/src/plugins/request-parser/post-json.ts:22](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-parser/post-json.ts#L22) | Cannot verify graphql#GraphQLError originalError |
| 88 | `GRAPHQL-015` | [packages/graphql-yoga/src/plugins/request-parser/post-json.ts:34](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-parser/post-json.ts#L34) | Cannot verify graphql#GraphQLError originalError |
| 89 | `GRAPHQL-015` | [packages/graphql-yoga/src/plugins/request-parser/post-multipart.ts:67](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-parser/post-multipart.ts#L67) | Cannot verify graphql#GraphQLError originalError |
| 90 | `GRAPHQL-015` | [packages/graphql-yoga/src/plugins/request-parser/post-multipart.ts:76](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-parser/post-multipart.ts#L76) | Cannot verify graphql#GraphQLError originalError |
| 91 | `GRAPHQL-015` | [packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts:37](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts#L37) | Cannot verify graphql#GraphQLError originalError |
| 92 | `GRAPHQL-015` | [packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts:54](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts#L54) | Cannot verify graphql#GraphQLError originalError |
| 93 | `GRAPHQL-015` | [packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts:86](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts#L86) | Cannot verify graphql#GraphQLError originalError |
| 94 | `GRAPHQL-015` | [packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts:101](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts#L101) | Cannot verify graphql#GraphQLError originalError |
| 95 | `GRAPHQL-015` | [packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts:119](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-validation/use-check-graphql-query-params.ts#L119) | Cannot verify graphql#GraphQLError originalError |
| 96 | `GRAPHQL-015` | [packages/graphql-yoga/src/plugins/request-validation/use-limit-batching.ts:11](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-validation/use-limit-batching.ts#L11) | Cannot verify graphql#GraphQLError originalError |
| 97 | `GRAPHQL-015` | [packages/graphql-yoga/src/plugins/request-validation/use-limit-batching.ts:21](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/request-validation/use-limit-batching.ts#L21) | Cannot verify graphql#GraphQLError originalError |
| 98 | `GRAPHQL-015` | [packages/graphql-yoga/src/plugins/result-processor/stringify.ts:47](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/plugins/result-processor/stringify.ts#L47) | Cannot verify graphql#GraphQLError originalError |
| 99 | `GRAPHQL-015` | [packages/graphql-yoga/src/utils/mask-error.ts:52](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/graphql-yoga/src/utils/mask-error.ts#L52) | Cannot verify graphql#GraphQLError originalError |
| 100 | `GRAPHQL-015` | [packages/plugins/apollo-inline-trace/src/index.ts:344](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/apollo-inline-trace/src/index.ts#L344) | Cannot verify graphql#GraphQLError originalError |
| 101 | `GRAPHQL-015` | [packages/plugins/apollo-managed-federation/src/index.ts:95](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/apollo-managed-federation/src/index.ts#L95) | Cannot verify graphql#GraphQLError originalError |
| 102 | `GRAPHQL-015` | [packages/plugins/defer-stream/src/validations/defer-stream-directive-label.ts:25](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/defer-stream/src/validations/defer-stream-directive-label.ts#L25) | Cannot verify graphql#GraphQLError originalError |
| 103 | `GRAPHQL-015` | [packages/plugins/defer-stream/src/validations/defer-stream-directive-label.ts:32](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/defer-stream/src/validations/defer-stream-directive-label.ts#L32) | Cannot verify graphql#GraphQLError originalError |
| 104 | `GRAPHQL-015` | [packages/plugins/defer-stream/src/validations/defer-stream-directive-on-root-field.ts:19](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/defer-stream/src/validations/defer-stream-directive-on-root-field.ts#L19) | Cannot verify graphql#GraphQLError originalError |
| 105 | `GRAPHQL-015` | [packages/plugins/defer-stream/src/validations/defer-stream-directive-on-root-field.ts:27](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/defer-stream/src/validations/defer-stream-directive-on-root-field.ts#L27) | Cannot verify graphql#GraphQLError originalError |
| 106 | `GRAPHQL-015` | [packages/plugins/defer-stream/src/validations/defer-stream-directive-on-root-field.ts:37](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/defer-stream/src/validations/defer-stream-directive-on-root-field.ts#L37) | Cannot verify graphql#GraphQLError originalError |
| 107 | `GRAPHQL-015` | [packages/plugins/defer-stream/src/validations/defer-stream-directive-on-root-field.ts:45](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/defer-stream/src/validations/defer-stream-directive-on-root-field.ts#L45) | Cannot verify graphql#GraphQLError originalError |
| 108 | `GRAPHQL-015` | [packages/plugins/defer-stream/src/validations/stream-directive-on-list-field.ts:25](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/defer-stream/src/validations/stream-directive-on-list-field.ts#L25) | Cannot verify graphql#GraphQLError originalError |
| 109 | `GRAPHQL-015` | [packages/plugins/jwt/src/utils.ts:109](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/jwt/src/utils.ts#L109) | Cannot verify graphql#GraphQLError originalError |
| 110 | `GRAPHQL-015` | [packages/plugins/jwt/src/utils.ts:123](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/jwt/src/utils.ts#L123) | Cannot verify graphql#GraphQLError originalError |
| 111 | `GRAPHQL-015` | [packages/plugins/persisted-operations/src/index.ts:196](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/persisted-operations/src/index.ts#L196) | Cannot verify graphql#GraphQLError originalError |
| 112 | `GRAPHQL-015` | [packages/plugins/persisted-operations/src/index.ts:204](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/persisted-operations/src/index.ts#L204) | Cannot verify graphql#GraphQLError originalError |
| 113 | `GRAPHQL-016` | [packages/envelop/plugins/generic-auth/tests/auth-directives.spec.ts:1219](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/generic-auth/tests/auth-directives.spec.ts#L1219) | Cannot verify graphql#parse maxTokens |
| 114 | `GRAPHQL-016` | [packages/envelop/plugins/parser-cache/test/parser-cache.spec.ts:19](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/parser-cache/test/parser-cache.spec.ts#L19) | Cannot verify graphql#parse maxTokens |
| 115 | `GRAPHQL-016` | [packages/envelop/plugins/persisted-operations/src/plugin.ts:72](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/persisted-operations/src/plugin.ts#L72) | Cannot verify graphql#parse maxTokens |
| 116 | `GRAPHQL-017` | [packages/envelop/plugins/generic-auth/tests/auth-directives.spec.ts:1219](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/generic-auth/tests/auth-directives.spec.ts#L1219) | Cannot verify graphql#parse noLocation |
| 117 | `GRAPHQL-017` | [packages/envelop/plugins/parser-cache/test/parser-cache.spec.ts:19](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/parser-cache/test/parser-cache.spec.ts#L19) | Cannot verify graphql#parse noLocation |
| 118 | `GRAPHQL-017` | [packages/envelop/plugins/persisted-operations/src/plugin.ts:72](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/persisted-operations/src/plugin.ts#L72) | Cannot verify graphql#parse noLocation |
| 119 | `GRAPHQL-018` | [packages/envelop/plugins/generic-auth/tests/auth-directives.spec.ts:1219](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/generic-auth/tests/auth-directives.spec.ts#L1219) | Cannot verify graphql#parse allowEmptySelectionSets |
| 120 | `GRAPHQL-018` | [packages/envelop/plugins/parser-cache/test/parser-cache.spec.ts:19](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/parser-cache/test/parser-cache.spec.ts#L19) | Cannot verify graphql#parse allowEmptySelectionSets |
| 121 | `GRAPHQL-018` | [packages/envelop/plugins/persisted-operations/src/plugin.ts:72](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/persisted-operations/src/plugin.ts#L72) | Cannot verify graphql#parse allowEmptySelectionSets |
| 122 | `GRAPHQL-021` | [packages/envelop/plugins/execute-subscription-event/src/index.ts:38](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/execute-subscription-event/src/index.ts#L38) | Cannot verify graphql#execute schema, document |
| 123 | `GRAPHQL-022` | [packages/envelop/plugins/execute-subscription-event/src/index.ts:38](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/envelop/plugins/execute-subscription-event/src/index.ts#L38) | Cannot verify graphql#execute source |
| 124 | `JWT-002` | [packages/plugins/jwt/src/\_\_tests\_\_/jwt.spec.ts:909](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/jwt/src/__tests__/jwt.spec.ts#L909) | Unresolved condition argument of jsonwebtoken#default.sign |
| 125 | `JWT-003` | [packages/plugins/jwt/src/plugin.ts:300](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/jwt/src/plugin.ts#L300) | Unresolved argument of jsonwebtoken#default.verify |
| 126 | `JWT-004` | [packages/plugins/jwt/src/plugin.ts:300](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/jwt/src/plugin.ts#L300) | Unresolved condition argument of jsonwebtoken#default.verify |
| 127 | `JWT-006` | [packages/plugins/jwt/src/\_\_tests\_\_/jwt.spec.ts:909](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/jwt/src/__tests__/jwt.spec.ts#L909) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 128 | `JWT-007` | [packages/plugins/jwt/src/\_\_tests\_\_/jwt.spec.ts:909](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/jwt/src/__tests__/jwt.spec.ts#L909) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 129 | `JWT-008` | [packages/plugins/jwt/src/\_\_tests\_\_/jwt.spec.ts:909](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/jwt/src/__tests__/jwt.spec.ts#L909) | Cannot verify jsonwebtoken#default.sign algorithm |
| 130 | `JWT-009` | [packages/plugins/jwt/src/plugin.ts:300](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/jwt/src/plugin.ts#L300) | Cannot verify jsonwebtoken#default.verify algorithms |
| 131 | `JWT-010` | [packages/plugins/jwt/src/plugin.ts:300](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/jwt/src/plugin.ts#L300) | Cannot verify jsonwebtoken#default.verify nonce |
| 132 | `JWT-011` | [packages/plugins/jwt/src/\_\_tests\_\_/jwt.spec.ts:909](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/jwt/src/__tests__/jwt.spec.ts#L909) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 133 | `JWT-012` | [packages/plugins/jwt/src/\_\_tests\_\_/jwt.spec.ts:909](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/jwt/src/__tests__/jwt.spec.ts#L909) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 134 | `JWT-013` | [packages/plugins/jwt/src/plugin.ts:300](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/jwt/src/plugin.ts#L300) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 135 | `JWT-014` | [packages/plugins/jwt/src/plugin.ts:300](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/jwt/src/plugin.ts#L300) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 136 | `JWT-015` | [packages/plugins/jwt/src/\_\_tests\_\_/jwt.spec.ts:909](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/jwt/src/__tests__/jwt.spec.ts#L909) | Cannot verify jsonwebtoken#default.sign header |
| 137 | `JWT-016` | [packages/plugins/jwt/src/plugin.ts:300](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/jwt/src/plugin.ts#L300) | Cannot verify jsonwebtoken#default.verify algorithms |
| 138 | `JWT-017` | [packages/plugins/jwt/src/plugin.ts:300](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/packages/plugins/jwt/src/plugin.ts#L300) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |
| 139 | `NEST-GQL-005` | [examples/nestjs-apollo-federation-compatibility/src/app.module.ts:12](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nestjs-apollo-federation-compatibility/src/app.module.ts#L12) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 140 | `NEST-MOD-001` | [examples/nestjs-apollo-federation-compatibility/src/app.module.ts:12](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nestjs-apollo-federation-compatibility/src/app.module.ts#L12) | Unresolved import marker |
| 141 | `NEST-MOD-002` | [examples/nestjs-apollo-federation-compatibility/src/app.module.ts:12](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nestjs-apollo-federation-compatibility/src/app.module.ts#L12) | Unresolved import marker |
| 142 | `NEST-MOD-003` | [examples/nestjs-apollo-federation-compatibility/src/app.module.ts:12](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nestjs-apollo-federation-compatibility/src/app.module.ts#L12) | Unresolved import marker |
| 143 | `NEST-MOD-004` | [examples/nestjs-apollo-federation-compatibility/src/app.module.ts:12](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nestjs-apollo-federation-compatibility/src/app.module.ts#L12) | Unresolved collection entry |
| 144 | `NEST-MOD-005` | [examples/nestjs-apollo-federation-compatibility/src/app.module.ts:12](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nestjs-apollo-federation-compatibility/src/app.module.ts#L12) | Unresolved collection entry |
| 145 | `NEXT-APP-001` | [examples/nextjs-app/app/api/graphql/route.ts:1](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/app/api/graphql/route.ts#L1) | - |
| 146 | `NEXT-APP-001` | [examples/nextjs-app/app/page.tsx:1](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/app/page.tsx#L1) | - |
| 147 | `NEXT-CONFIG-001` | [examples/nextjs-app/next.config.js:1](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 148 | `NEXT-CONFIG-002` | [examples/nextjs-app/next.config.js:1](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/next.config.js#L1) | Unresolved configuration field distDir |
| 149 | `NEXT-CONFIG-003` | [examples/nextjs-app/next.config.js:1](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/next.config.js#L1) | Unresolved configuration field basePath |
| 150 | `NEXT-EXPORT-001` | [examples/nextjs-app/next.config.js:1](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/next.config.js#L1) | Unresolved configuration combination |
| 151 | `NEXT-FETCH-001` | [examples/nextjs-app/app/layout.tsx:1](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/app/layout.tsx#L1) | - |
| 152 | `NEXT-FETCH-001` | [examples/nextjs-app/app/page.tsx:1](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/app/page.tsx#L1) | - |
| 153 | `NEXT-GROUP-001` | [examples/nextjs-app/app/page.tsx:1](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/app/page.tsx#L1) | - |
| 154 | `NEXT-HANDLER-001` | [examples/nextjs-app/app/api/graphql/route.ts:32](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/app/api/graphql/route.ts#L32) | Unresolved entry GET |
| 155 | `NEXT-HANDLER-001` | [examples/nextjs-app/app/api/graphql/route.ts:32](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/app/api/graphql/route.ts#L32) | Unresolved entry POST |
| 156 | `NEXT-ISR-001` | [examples/nextjs-app/app/api/graphql/route.ts:32](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/app/api/graphql/route.ts#L32) | Unresolved entry GET |
| 157 | `NEXT-ISR-001` | [examples/nextjs-app/app/api/graphql/route.ts:32](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/app/api/graphql/route.ts#L32) | Unresolved entry POST |
| 158 | `NEXT-LAYOUT-001` | [examples/nextjs-app/app/layout.tsx:1](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/app/layout.tsx#L1) | - |
| 159 | `NEXT-LOCALE-001` | [examples/nextjs-app/next.config.js:1](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/next.config.js#L1) | Unresolved configuration combination |
| 160 | `NEXT-META-001` | [examples/nextjs-app/app/layout.tsx:6](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/app/layout.tsx#L6) | - |
| 161 | `NEXT-META-001` | [examples/nextjs-app/app/page.tsx:1](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/app/page.tsx#L1) | - |
| 162 | `NEXT-RSC-001` | [examples/nextjs-app/app/api/graphql/route.ts:2](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/app/api/graphql/route.ts#L2) | - |
| 163 | `NEXT-RSC-001` | [examples/nextjs-app/app/layout.tsx:1](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/app/layout.tsx#L1) | - |
| 164 | `NEXT-RSC-001` | [examples/nextjs-app/app/page.tsx:1](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/app/page.tsx#L1) | - |
| 165 | `NEXT-RUNTIME-002` | [examples/nextjs-app/app/api/graphql/route.ts:1](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/app/api/graphql/route.ts#L1) | Unresolved file contract |
| 166 | `NEXT-RUNTIME-002` | [examples/nextjs-app/app/layout.tsx:1](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/app/layout.tsx#L1) | Unresolved file contract |
| 167 | `NEXT-RUNTIME-002` | [examples/nextjs-app/app/page.tsx:1](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/app/page.tsx#L1) | Unresolved file contract |
| 168 | `NEXT-TARGET-001` | [examples/nextjs-app/next.config.js:1](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/next.config.js#L1) | Unresolved configuration field target |
| 169 | `NEXT-WORKSPACE-001` | [examples/nextjs-app/next.config.js:1](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-app/next.config.js#L1) | Unresolved configuration field transpilePackages |
| 170 | `NEXTAUTH-002` | [examples/nextjs-auth/pages/api/auth/\[...nextauth\].ts:14](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/nextjs-auth/pages/api/auth/%5B...nextauth%5D.ts#L14) | Cannot verify next-auth#default providers |
| 171 | `SOCKETIO-004` | [examples/envelop/graphql-socket.io/index.ts:30](https://github.com/graphql-hive/graphql-yoga/blob/af07f8e69b74f163b0fa85c9990dff41db72ef5b/examples/envelop/graphql-socket.io/index.ts#L30) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `graphql` | 16.1.0-experimental-stream-defer.6, 17.1.0 | 4 | 516 | 121 | 0 |
| `next` | 16.4.5 | 0 | 8 | 25 | 96 |
| `fastify` | 5.12.8 | 0 | 60 | 1 | 32 |
| `supertest` | 7.1.4 | 0 | 34 | 0 | 0 |
| `helmet` | 8.1.0 | 0 | 0 | 0 | 28 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 20 |
| `ioredis` | 5.8.2 | 0 | 0 | 0 | 20 |
| `jsonwebtoken` | 9.0.3 | 0 | 3 | 15 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 14 | 0 | 0 |
| `@sentry/node` | 11.8.0 | 0 | 14 | 0 | 0 |
| `@nestjs/core` | 12.0.3, 12.3.2 | 0 | 8 | 5 | 0 |
| `@nestjs/graphql` | 14.0.1 | 0 | 10 | 1 | 2 |
| `express` | 5.2.0, 5.2.1 | 0 | 6 | 1 | 0 |
| `@nestjs/testing` | 12.3.2 | 0 | 5 | 0 | 0 |
| `react` | 19.2.0 | 0 | 4 | 0 | 0 |
| `next-auth` | 4.24.15 | 0 | 1 | 1 | 0 |
| `playwright` | 1.60.0 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.0 | 0 | 1 | 0 | 0 |
| `socket.io` | 4.8.3 | 0 | 0 | 1 | 0 |
| `@nestjs/cli` | 12.0.3 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 11.2.5 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.4.0 | 0 | 0 | 0 | 0 |
| `@nestjs/websockets` | 11.1.21 | 0 | 0 | 0 | 0 |
| `@sveltejs/kit` | 2.70.4 | 0 | 0 | 0 | 0 |
| `@vitejs/plugin-react` | 5.1.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `svelte` | 5.55.7 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.8 | 0 | 0 | 0 | 0 |
| **Total** | | **4** | **685** | **171** | **198** |

<details>
<summary>Results by rule (146 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-004`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L227-L236) | 0 | 0 | 0 | 1 |
| [`APOLLO-008`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L728-L742) | 0 | 0 | 0 | 1 |
| [`APOLLO-009`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 0 | 0 | 1 |
| [`APOLLO-010`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 0 | 0 | 1 |
| [`APOLLO-011`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L706-L726) | 0 | 0 | 0 | 1 |
| [`APOLLO-012`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-013`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-014`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-015`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-016`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-017`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-018`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-019`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-020`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-021`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L319-L321) | 0 | 0 | 0 | 1 |
| [`APOLLO-022`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L346-L352) | 0 | 0 | 0 | 1 |
| [`APOLLO-023`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L432-L449) | 0 | 0 | 0 | 1 |
| [`APOLLO-024`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/standalone/index.ts#L146-L150) | 0 | 0 | 0 | 1 |
| [`APOLLO-025`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/standalone/index.ts#L51-L66) | 0 | 0 | 0 | 1 |
| [`APOLLO-029`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/standalone/index.ts#L178-L187) | 0 | 0 | 0 | 1 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`FASTIFY-004`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L224-L226) | 0 | 9 | 1 | 0 |
| [`FASTIFY-008`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L62-L66) | 0 | 0 | 0 | 1 |
| [`FASTIFY-009`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L228-L230) | 0 | 0 | 0 | 10 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 9 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 10 | 0 | 0 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 10 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 10 | 0 | 0 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 10 |
| [`FASTIFY-017`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L44-L82) | 0 | 1 | 0 | 0 |
| [`FASTIFY-018`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 0 | 0 | 1 |
| [`FASTIFY-019`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 1 | 0 | 0 |
| [`FASTIFY-020`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L667-L670) | 0 | 10 | 0 | 0 |
| [`FASTIFY-023`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L285-L294) | 0 | 10 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 55 | 0 | 0 |
| [`GRAPHQL-013`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/execute.ts#L645-L652) | 0 | 0 | 2 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 104 | 51 | 0 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 3 | 95 | 57 | 0 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 85 | 3 | 0 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 85 | 3 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 85 | 3 | 0 |
| [`GRAPHQL-019`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L36-L45) | 0 | 2 | 0 | 0 |
| [`GRAPHQL-020`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L171-L173) | 0 | 2 | 0 | 0 |
| [`GRAPHQL-021`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/execute.ts#L725-L752) | 0 | 0 | 1 | 0 |
| [`GRAPHQL-022`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/ExecutionArgs.ts#L23-L27) | 0 | 0 | 1 | 0 |
| [`GRAPHQL-027`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/type/definition.ts#L2315-L2332) | 1 | 3 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 2 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 2 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 2 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 2 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 2 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 2 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 2 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 2 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 2 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 2 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 2 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 2 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 2 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 2 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 2 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 3 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 3 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 3 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 3 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 3 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 3 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 2 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 1 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 1 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 1 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 1 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 1 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 1 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 0 |
| [`NEST-GQL-004`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115) | 0 | 10 | 0 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 1 | 2 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 5 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 2 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 5 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 24 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 2 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 5 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 24 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 3 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 3 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 3 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 3 |
| [`NEXT-EXPORT-API`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 4 |
| [`NEXT-EXPORT-SSR`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 3 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 2 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 1 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 2 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 2 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 3 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 2 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 5 | 0 | 0 |
| [`NEXT-PAGES-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103) | 0 | 3 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 3 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 3 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 7 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 3 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 3 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 2 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 2 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 2 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 2 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 2 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 2 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 2 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`SENTRY-NODE-001`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/node/package.json#L9-L11) | 0 | 1 | 0 | 0 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 7 | 0 | 0 |
| [`SENTRY-NODE-008`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/core/src/exports.ts#L190-L221) | 0 | 6 | 0 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 8 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 17 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x), `@nestjs/microservices` 11.2.5 (rules cover 12.x), `@nestjs/websockets` 11.1.21 (rules cover 12.x), `@sveltejs/kit` 2.70.4 (rules cover 3.x), `@vitejs/plugin-react` 5.1.1 (rules cover 6.x), `graphql` 16.1.0-experimental-stream-defer.6 (rules cover 17.x), `helmet` 8.1.0 (rules cover 9.x), `ioredis` 5.8.2 (rules cover 6.x), `vite` 7.3.8 (rules cover 8.x).
- **No matching code.** The rules for `@nestjs/cli`, `@nestjs/platform-fastify`, `rxjs`, `svelte` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `graphql`, so their rules did not run.
- **No rule pack.** 227 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/client`, `@apollo/datasource-rest`, `@apollo/gateway`, `@apollo/server-gateway-interface`, `@apollo/subgraph`, `@apollo/usage-reporting-protobuf`, `@apollo/utils.keyvaluecache`, `@apollo/utils.usagereporting`, `@aws-cdk/assert`, `@aws-cdk/aws-apigateway`, `@aws-cdk/aws-lambda`, `@aws-cdk/core`, `@azure/functions`, `@babel/core`, `@babel/plugin-proposal-decorators`, `@babel/plugin-transform-class-properties`, `@babel/preset-env`, `@babel/preset-typescript`, `@changesets/changelog-github`, `@changesets/cli`, `@cloudflare/workers-types`, `@eddeee888/gcg-typescript-resolver-files`, `@eggjs/tsconfig`, `@escape.tech/graphql-armor`, `@faker-js/faker`, `@google-cloud/functions-framework`, `@graphiql/plugin-explorer`, `@graphiql/toolkit`, `@graphql-codegen/cli`, `@graphql-codegen/typescript`, `@graphql-codegen/typescript-resolvers`, `@graphql-hive/logger`, `@graphql-tools/delegate`, `@graphql-tools/executor`, `@graphql-tools/executor-apollo-link`, `@graphql-tools/executor-http`, `@graphql-tools/executor-urql-exchange`, `@graphql-tools/federation`, `@graphql-tools/load-files`, `@graphql-tools/schema`, `@graphql-tools/url-loader`, `@graphql-tools/utils`, `@grpc/proto-loader`, `@hapi/hapi`, `@ianvs/prettier-plugin-sort-imports`, `@jest/globals`, `@n1ru4l/graphql-live-query`, `@n1ru4l/graphql-live-query-patch`, `@n1ru4l/graphql-live-query-patch-jsondiffpatch`, `@n1ru4l/in-memory-live-query-store`, `@n1ru4l/push-pull-async-iterable-iterator`, `@n1ru4l/socket-io-graphql-client`, `@n1ru4l/socket-io-graphql-server`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-node`, `@nestjs/platform-socket.io`, `@newrelic/test-utilities`, `@opentelemetry/api`, `@opentelemetry/context-async-hooks`, `@opentelemetry/sdk-trace-base`, `@playwright/browser-chromium`, `@pothos/core`, `@pothos/plugin-authz`, `@pothos/plugin-relay`, `@prisma/adapter-better-sqlite3`, `@pulumi/aws`, `@pulumi/azure-native`, `@pulumi/cloudflare`, `@pulumi/docker`, `@pulumi/pulumi`, `@repeaterjs/repeater`, `@sveltejs/adapter-auto`, `@sveltejs/vite-plugin-svelte`, `@swc/core`, `@theguild/eslint-config`, `@theguild/prettier-config`, `@tsconfig/strictest`, `@types/aws-lambda`, `@types/babel__core`, `@types/babel__preset-env`, `@types/bun`, `@types/common-tags`, `@types/express`, `@types/graphql-depth-limit`, `@types/html-minifier-terser`, `@types/ioredis-mock`, `@types/jest`, `@types/jsonwebtoken`, `@types/k6`, `@types/koa`, `@types/lodash.get`, `@types/ms`, `@types/newrelic`, `@types/node`, `@types/object-hash`, `@types/pem`, `@types/picomatch`, `@types/react`, `@types/react-dom`, `@types/redis-mock`, `@types/supertest`, `@types/ws`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@typescript/native-preview`, `@urql/core`, `@whatwg-node/events`, `@whatwg-node/fetch`, `@whatwg-node/promise-helpers`, `@whatwg-node/server`, `@whatwg-node/server-plugin-cookies`, `amqp-connection-manager`, `amqplib`, `apollo-server-core`, `apollo-server-errors`, `apollo-tracing`, `autoprefixer`, `aws-cdk`, `aws-cdk-lib`, `aws-sdk`, `babel-jest`, `babel-plugin-parameter-decorator`, `babel-plugin-transform-typescript-metadata`, `bob-the-bundler`, `bun`, `bun-types`, `cache-manager`, `class-transformer`, `class-validator`, `common-tags`, `concurrently`, `cross-env`, `crypto-hash`, `dataloader`, `egg`, `egg-bin`, `egg-cors`, `egg-mock`, `esbuild`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-svelte3`, `express-graphql`, `faker`, `fast-json-stable-stringify`, `fetch-multipart-graphql`, `firebase-admin`, `firebase-functions`, `firebase-functions-test`, `firebase-tools`, `globby`, `graphiql`, `graphql-16`, `graphql-depth-limit`, `graphql-helix`, `graphql-http`, `graphql-jit`, `graphql-middleware`, `graphql-modules`, `graphql-scalars`, `graphql-shield`, `graphql-sse`, `graphql-tag`, `graphql-ws`, `hot-shots`, `html-minifier-terser`, `husky`, `ioredis-mock`, `jest`, `jest-diff`, `jest-environment-miniflare`, `json-bigint-patch`, `jwks-rsa`, `kafkajs`, `koa`, `lint-staged`, `lodash.get`, `lru-cache`, `mqtt`, `ms`, `nats`, `netlify-cli`, `newrelic`, `object-hash`, `oneline`, `pem`, `picomatch`, `pino-pretty`, `postcss`, `postinstall-postinstall`, `prettier`, `prettier-plugin-pkg`, `prettier-plugin-sh`, `prettier-plugin-svelte`, `prisma`, `prom-client`, `redis-mock`, `reflect-metadata`, `rimraf`, `sentry-testkit`, `socket.io-client`, `sofa-api`, `source-map-support`, `start-server-and-test`, `subscriptions-transport-ws`, `svelte-check`, `svelte-preprocess`, `ts-jest`, `ts-loader`, `ts-morph`, `ts-node`, `ts-node-dev`, `tslib`, `tsup`, `tsx`, `type-graphql`, `typescript`, `uWebSockets.js`, `vite-plugin-monaco-editor`, `wait-on`, `webpack`, `wonka`, `worktop`, `wrangler`, `ws`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/graphql-hive/graphql-yoga.git
cd graphql-yoga
git checkout af07f8e69b74f163b0fa85c9990dff41db72ef5b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
