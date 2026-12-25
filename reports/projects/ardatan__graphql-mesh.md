# ardatan/graphql-mesh

The scan reported 2 errors and 52 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [ardatan/graphql-mesh](https://github.com/ardatan/graphql-mesh) |
| Commit | [`a05eff7`](https://github.com/ardatan/graphql-mesh/tree/a05eff75bfdbff41bf7ecbe82aad49870009ad9e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,078 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7,468 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 54 | Code Assist found that the code breaks the rule |
| Passed | 5,841 | The code follows the rule |
| Open | 1,241 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 332 | The rule does not concern this place or the installed version |
| **Total** | **7,468** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ardatan__graphql-mesh.csv.gz](ardatan__graphql-mesh.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Error: `REACT-DOM-004`

| | |
|---|---|
| Rule | `REACT-DOM-004` ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315)) |
| Severity | Error |
| Library | `react-dom` 19.3.1 |
| Location | [examples/graphql-file-upload-example/frontend/src/index.tsx:7](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/examples/graphql-file-upload-example/frontend/src/index.tsx#L7) |
| Review | Confirmed by reading the code |

```ts
ReactDOM.render(
```

**Problem.** React 19 removed render from react-dom.

**Fix.** Create a root with createRoot from react-dom/client and call root.render.

**Evidence.** The installed React 19 has no `render` in `react-dom`, so the application does not start.

### 2. Error: `REACT-DOM-004`

| | |
|---|---|
| Rule | `REACT-DOM-004` ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315)) |
| Severity | Error |
| Library | `react-dom` 19.3.1 |
| Location | [examples/openapi-react-weatherbit/src/index.tsx:7](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/examples/openapi-react-weatherbit/src/index.tsx#L7) |
| Review | Confirmed by reading the code |

```ts
ReactDOM.render(
```

**Problem.** React 19 removed render from react-dom.

**Fix.** Create a root with createRoot from react-dom/client and call root.render.

**Evidence.** The installed React 19 has no `render` in `react-dom`, so the application does not start.

### 3. Warning: `GRAPHQL-027`, 41 places

| | |
|---|---|
| Rule | `GRAPHQL-027` ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/type/definition.ts#L2315-L2332)) |
| Severity | Warning |
| Library | `graphql` 17.1.0 |
| Review | Confirmed by a script: 25, Confirmed by reading the code: 16 |

**Problem.** The GraphQLScalarType config hooks `serialize`, `parseValue` and `parseLiteral` are deprecated in graphql 17 (removed in v18) in favour of the coercion-model names.

**Fix.** Configure `coerceOutputValue`, `coerceInputValue` and `coerceInputLiteral` (plus `valueToLiteral`) on the scalar config instead.

<details>
<summary>All 41 places</summary>

- [e2e/prefix-force-protected-types/services/events.ts:8](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/e2e/prefix-force-protected-types/services/events.ts#L8)
- [internal/testing/fixtures/schemas.ts:172](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/internal/testing/fixtures/schemas.ts#L172)
- [internal/testing/fixtures/schemas.ts:209](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/internal/testing/fixtures/schemas.ts#L209)
- [packages/fusion/runtime/tests/pubsub/key-inject/unkeyed.test.ts:8](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/fusion/runtime/tests/pubsub/key-inject/unkeyed.test.ts#L8)
- [packages/fusion/runtime/tests/pubsub/key-inject/unkeyed.test.ts:439](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/fusion/runtime/tests/pubsub/key-inject/unkeyed.test.ts#L439)
- [packages/fusion/runtime/tests/pubsub/key-inject/unkeyed.test.ts:564](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/fusion/runtime/tests/pubsub/key-inject/unkeyed.test.ts#L564)
- [packages/fusion/runtime/tests/pubsub/key-inject/unkeyed.test.ts:634](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/fusion/runtime/tests/pubsub/key-inject/unkeyed.test.ts#L634)
- [packages/legacy/handlers/json-schema/src/resolveScalarMap.ts:49](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/legacy/handlers/json-schema/src/resolveScalarMap.ts#L49)
- [packages/legacy/transforms/federation/src/index.ts:45](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/legacy/transforms/federation/src/index.ts#L45)
- [packages/legacy/transforms/naming-convention/test/naming-convention.spec.ts:468](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/legacy/transforms/naming-convention/test/naming-convention.spec.ts#L468)
- [packages/loaders/json-schema/src/getJSONSchemaStringFormatScalarMap.ts:39](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/loaders/json-schema/src/getJSONSchemaStringFormatScalarMap.ts#L39)
- [packages/loaders/json-schema/src/scalars.ts:11](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/loaders/json-schema/src/scalars.ts#L11)
- [packages/loaders/mongo/src/scalars.ts:76](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/loaders/mongo/src/scalars.ts#L76)
- [packages/stitch/tests/alternateStitchSchemas.test.ts:1757](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/alternateStitchSchemas.test.ts#L1757)
- [packages/stitch/tests/alternateStitchSchemas.test.ts:1772](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/alternateStitchSchemas.test.ts#L1772)
- [packages/stitch/tests/alternateStitchSchemas.test.ts:1799](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/alternateStitchSchemas.test.ts#L1799)
- [packages/stitch/tests/alternateStitchSchemas.test.ts:1820](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/alternateStitchSchemas.test.ts#L1820)
- [packages/stitch/tests/backbone/execute/resolveTo/subscription.test.ts:491](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/backbone/execute/resolveTo/subscription.test.ts#L491)
- [packages/stitch/tests/backbone/execute/resolveTo/subscription.test.ts:1441](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/backbone/execute/resolveTo/subscription.test.ts#L1441)
- [packages/stitch/tests/backbone/local-root-scalar-leaf.test.ts:21](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/backbone/local-root-scalar-leaf.test.ts#L21)
- [packages/stitch/tests/backbone/local-root-scalar-leaf.test.ts:139](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/backbone/local-root-scalar-leaf.test.ts#L139)
- [packages/stitch/tests/backbone/local-root-scalar-leaf.test.ts:195](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/backbone/local-root-scalar-leaf.test.ts#L195)
- [packages/stitch/tests/backbone/local-root-scalar-leaf.test.ts:356](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/backbone/local-root-scalar-leaf.test.ts#L356)
- [packages/stitch/tests/backbone/local-root-scalar-leaf.test.ts:445](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/backbone/local-root-scalar-leaf.test.ts#L445)
- [packages/stitch/tests/backbone/local-root-scalar-leaf.test.ts:509](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/backbone/local-root-scalar-leaf.test.ts#L509)
- [packages/stitch/tests/backbone/local-root-scalar-leaf.test.ts:584](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/backbone/local-root-scalar-leaf.test.ts#L584)
- [packages/stitch/tests/backbone/local-root-scalar-leaf.test.ts:691](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/backbone/local-root-scalar-leaf.test.ts#L691)
- [packages/stitch/tests/backbone/project/two-pass-paths.test.ts:61](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/backbone/project/two-pass-paths.test.ts#L61)
- [packages/stitch/tests/coderabbit/regressions.test.ts:869](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/coderabbit/regressions.test.ts#L869)
- [packages/stitch/tests/coderabbit/regressions.test.ts:989](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/coderabbit/regressions.test.ts#L989)
- [packages/stitch/tests/errors.test.ts:532](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/errors.test.ts#L532)
- [packages/stitch/tests/stitchSchemas.test.ts:118](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/stitchSchemas.test.ts#L118)
- [packages/stitch/tests/stitchSchemas.test.ts:440](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/stitchSchemas.test.ts#L440)
- [packages/stitch/tests/stitchSchemas.test.ts:1394](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/tests/stitchSchemas.test.ts#L1394)
- [packages/transports/common/src/ObjMap.ts:3](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/transports/common/src/ObjMap.ts#L3)
- [packages/transports/connect/src/directives/federationConnectDirectives.ts:30](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/transports/connect/src/directives/federationConnectDirectives.ts#L30)
- [packages/transports/connect/src/directives/federationConnectDirectives.ts:39](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/transports/connect/src/directives/federationConnectDirectives.ts#L39)
- [packages/transports/connect/src/directives/scalars.ts:57](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/transports/connect/src/directives/scalars.ts#L57)
- [packages/wrap/tests/coderabbit-fixes.test.ts:689](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/wrap/tests/coderabbit-fixes.test.ts#L689)
- [packages/wrap/tests/coderabbit-fixes.test.ts:852](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/wrap/tests/coderabbit-fixes.test.ts#L852)
- [packages/wrap/tests/transforms.test.ts:37](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/wrap/tests/transforms.test.ts#L37)

</details>

### 4. Warning: `GRAPHQL-025`, 6 places

| | |
|---|---|
| Rule | `GRAPHQL-025` ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/utilities/index.ts#L79-L89)) |
| Severity | Warning |
| Library | `graphql` 17.1.0 |
| Review | Confirmed by reading the code |

**Problem.** `astFromValue()` is deprecated in graphql 17 in favour of `valueToLiteral()` and is removed in v18.

**Fix.** Call `valueToLiteral(externalValue, type)` and pass external values rather than already-coerced internal ones.

<details>
<summary>All 6 places</summary>

- [packages/stitch/src/backbone/plan/variableCoercers.ts:360](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/src/backbone/plan/variableCoercers.ts#L360)
- [packages/wrap/src/transforms/MapLeafValues.ts:252](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/wrap/src/transforms/MapLeafValues.ts#L252)
- [packages/wrap/src/transforms/TransformInputObjectFields.ts:171](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/wrap/src/transforms/TransformInputObjectFields.ts#L171)
- [packages/wrap/src/transforms/TransformInputObjectFields.ts:225](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/wrap/src/transforms/TransformInputObjectFields.ts#L225)
- [packages/wrap/src/transforms/TransformInputObjectFields.ts:384](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/wrap/src/transforms/TransformInputObjectFields.ts#L384)
- [packages/wrap/tests/transformFilterInputObjectFields.test.ts:40](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/wrap/tests/transformFilterInputObjectFields.test.ts#L40)

</details>

### 5. Warning: `GRAPHQL-024`, 4 places

| | |
|---|---|
| Rule | `GRAPHQL-024` ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/utilities/index.ts#L67-L76)) |
| Severity | Warning |
| Library | `graphql` 17.1.0 |
| Review | Confirmed by reading the code |

**Problem.** `valueFromAST()` is deprecated in graphql 17 in favour of `coerceInputLiteral()` and is removed in v18.

**Fix.** Call `coerceInputLiteral(valueNode, type)` (after `replaceVariables()` when the literal may contain variables).

<details>
<summary>All 4 places</summary>

- [packages/fusion/composition/src/schema-directives.ts:516](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/fusion/composition/src/schema-directives.ts#L516)
- [packages/stitch/src/backbone/plan/variableCoercers.ts:54](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/src/backbone/plan/variableCoercers.ts#L54)
- [packages/stitch/src/backbone/plan/variableCoercers.ts:437](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/stitch/src/backbone/plan/variableCoercers.ts#L437)
- [packages/wrap/src/transforms/MapLeafValues.ts:240](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/wrap/src/transforms/MapLeafValues.ts#L240)

</details>

### 6. Warning: `GRAPHQL-015`, 1 place

| | |
|---|---|
| Rule | `GRAPHQL-015` ([source](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56)) |
| Severity | Warning |
| Library | `graphql` 17.1.0 |
| Review | Confirmed by reading the code |

**Problem.** `GraphQLErrorOptions.originalError` is deprecated in graphql 17 in favour of the standard Error `cause` option; it is kept only as a migration bridge and is removed in v18.

**Fix.** Pass `cause` instead: new GraphQLError(message, { cause }). `error.originalError` still resolves for Error causes.

<details>
<summary>The place</summary>

- [packages/executors/http/src/index.ts:897](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/packages/executors/http/src/index.ts#L897)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 844 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 332 | It is added in a way that the source does not show completely. |
| No separate reason recorded | 36 | Usually a project-wide gap, listed below, keeps these checks open. |
| A configuration value cannot be read | 14 | For example, a function builds the configuration. |
| The rendered output cannot be read | 13 | It comes from other components or from a condition. |
| An export or result cannot be read | 2 | Another function builds it. |
| **Total** | **1,241** | |

The scan also recorded these project-wide gaps:

- No verified release binding for graphql (missing lock evidence for graphql)
- No verified release binding for @apollo/server (missing lock evidence for @apollo/server)
- No verified release binding for express (missing lock evidence for express)
- No verified release binding for fastify (missing lock evidence for fastify)
- Cannot resolve configuration ([website/next.config.js:2](https://github.com/ardatan/graphql-mesh/blob/a05eff75bfdbff41bf7ecbe82aad49870009ad9e/website/next.config.js#L2))

To see all 1,241 open checks, filter [ardatan__graphql-mesh.csv.gz](ardatan__graphql-mesh.csv.gz) by the outcome `Open`.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `graphql` | 17.1.0 | 52 | 5,776 | 1,140 | 0 |
| `next` | 16.5.3 | 0 | 6 | 67 | 325 |
| `ioredis` | 6.2.0 | 0 | 1 | 30 | 0 |
| `fastify` | 5.12.10 | 0 | 12 | 0 | 6 |
| `mysql2` | 3.27.0 | 0 | 11 | 2 | 0 |
| `react` | 19.3.1 | 0 | 11 | 0 | 0 |
| `express` | 5.3.0 | 0 | 9 | 0 | 0 |
| `mongoose` | 9.13.6 | 0 | 5 | 2 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 5 | 0 | 1 |
| `pg` | 8.23.1 | 0 | 3 | 0 | 0 |
| `react-dom` | 19.3.1 | 2 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 2 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 0 | 0 | 0 |
| `@testing-library/user-event` | 14.6.15 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 0 | 0 | 0 |
| **Total** | | **54** | **5,841** | **1,241** | **332** |

<details>
<summary>Results by rule (79 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 4 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 5 | 0 | 0 |
| [`FASTIFY-004`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L224-L226) | 0 | 2 | 0 | 0 |
| [`FASTIFY-009`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L228-L230) | 0 | 0 | 0 | 2 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 2 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 2 | 0 | 0 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 2 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 2 | 0 | 0 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 2 |
| [`FASTIFY-020`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L667-L670) | 0 | 2 | 0 | 0 |
| [`FASTIFY-023`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L285-L294) | 0 | 2 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 104 | 0 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 115 | 112 | 0 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 1 | 99 | 127 | 0 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 1,585 | 78 | 0 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 1,585 | 78 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 1,585 | 78 | 0 |
| [`GRAPHQL-019`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L36-L45) | 0 | 29 | 0 | 0 |
| [`GRAPHQL-020`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/validation/validate.ts#L171-L173) | 0 | 29 | 0 | 0 |
| [`GRAPHQL-021`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/execute.ts#L725-L752) | 0 | 0 | 360 | 0 |
| [`GRAPHQL-022`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/ExecutionArgs.ts#L23-L27) | 0 | 350 | 10 | 0 |
| [`GRAPHQL-023`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L232-L248) | 0 | 0 | 291 | 0 |
| [`GRAPHQL-024`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/utilities/index.ts#L67-L76) | 4 | 0 | 0 | 0 |
| [`GRAPHQL-025`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/utilities/index.ts#L79-L89) | 6 | 0 | 0 | 0 |
| [`GRAPHQL-027`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/type/definition.ts#L2315-L2332) | 41 | 8 | 6 | 0 |
| [`GRAPHQL-028`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L164-L167) | 0 | 287 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 5 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 5 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 5 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 5 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 5 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 5 | 0 |
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 3 | 0 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 1 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 2 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 1 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 2 | 0 | 0 |
| [`MYSQL2-002`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L204-L212) | 0 | 0 | 2 | 0 |
| [`MYSQL2-003`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/connection_config.js#L239-L242) | 0 | 2 | 0 | 0 |
| [`MYSQL2-004`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 3 | 0 | 0 |
| [`MYSQL2-006`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/lib/promise/connection.js#L31) | 0 | 4 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 148 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 5 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 2 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 148 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 14 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-API`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-EXPORT-SSR`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 7 | 0 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 3 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 7 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 3 | 0 | 0 |
| [`NEXT-PAGES-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103) | 0 | 2 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 2 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 26 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 7 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 9 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 6 | 0 | 0 |
| [`REACT-DOM-004`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315) | 2 | 0 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `tailwindcss` 3.4.19 (rules cover 4.x).
- **No matching code.** The rules for `@testing-library/react`, `@testing-library/user-event`, `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@apollo/server`, `express`, `fastify`, `graphql`, so their rules did not run.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 306 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/client`, `@apollo/gateway`, `@apollo/server-gateway-interface`, `@apollo/subgraph`, `@ardatan/grpc-reflection-js`, `@ardatan/raml-1-parser`, `@as-integrations/express5`, `@as-integrations/next`, `@aws-crypto/sha256-js`, `@aws-sdk/credential-providers`, `@aws-sdk/util-format-url`, `@babel/core`, `@babel/parser`, `@babel/plugin-proposal-class-properties`, `@babel/plugin-proposal-decorators`, `@babel/plugin-proposal-explicit-resource-management`, `@babel/plugin-syntax-top-level-await`, `@babel/plugin-transform-class-properties`, `@babel/plugin-transform-class-static-block`, `@babel/preset-env`, `@babel/preset-typescript`, `@babel/types`, `@bufbuild/protobuf`, `@bufbuild/protoc-gen-es`, `@changesets/changelog-github`, `@changesets/cli`, `@cloudflare/workers-types`, `@commander-js/extra-typings`, `@connectrpc/connect`, `@connectrpc/connect-node`, `@creditkarma/thrift-client`, `@creditkarma/thrift-parser`, `@creditkarma/thrift-server-core`, `@creditkarma/thrift-server-express`, `@creditkarma/thrift-typescript`, `@dataplan/pg`, `@envelop/auth0`, `@envelop/core`, `@envelop/depth-limit`, `@envelop/extended-validation`, `@envelop/instrumentation`, `@envelop/live-query`, `@envelop/newrelic`, `@envelop/operation-field-permissions`, `@envelop/response-cache`, `@envelop/statsd`, `@eslint/eslintrc`, `@google-cloud/functions-framework`, `@graphql-codegen/cli`, `@graphql-codegen/core`, `@graphql-codegen/plugin-helpers`, `@graphql-codegen/typed-document-node`, `@graphql-codegen/typescript`, `@graphql-codegen/typescript-generic-sdk`, `@graphql-codegen/typescript-operations`, `@graphql-codegen/typescript-resolvers`, `@graphql-hive/cli`, `@graphql-hive/core`, `@graphql-hive/federation-gateway-audit`, `@graphql-hive/gateway`, `@graphql-hive/gateway-runtime`, `@graphql-hive/importer`, `@graphql-hive/logger`, `@graphql-hive/pubsub`, `@graphql-hive/router-runtime`, `@graphql-hive/signal`, `@graphql-hive/yoga`, `@graphql-inspector/core`, `@graphql-tools/code-file-loader`, `@graphql-tools/executor`, `@graphql-tools/graphql-file-loader`, `@graphql-tools/json-file-loader`, `@graphql-tools/load`, `@graphql-tools/load-files`, `@graphql-tools/merge`, `@graphql-tools/mock`, `@graphql-tools/resolvers-composition`, `@graphql-tools/schema`, `@graphql-tools/url-loader`, `@graphql-tools/utils`, `@graphql-typed-document-node/core`, `@graphql-yoga/plugin-apollo-inline-trace`, `@graphql-yoga/plugin-defer-stream`, `@graphql-yoga/plugin-persisted-operations`, `@graphql-yoga/plugin-response-cache`, `@graphql-yoga/plugin-sofa`, `@graphql-yoga/render-graphiql`, `@graphql-yoga/typed-event-target`, `@grpc/grpc-js`, `@grpc/proto-loader`, `@grpc/reflection`, `@json-schema-tools/meta-schema`, `@n1ru4l/in-memory-live-query-store`, `@nats-io/jetstream`, `@nats-io/transport-node`, `@neo4j/graphql`, `@neo4j/introspector`, `@newrelic/test-utilities`, `@opentelemetry/api`, `@playwright/test`, `@protobuf-ts/plugin`, `@protobuf-ts/runtime`, `@protobuf-ts/runtime-rpc`, `@repeaterjs/repeater`, `@sinclair/typebox`, `@smithy/protocol-http`, `@smithy/signature-v4`, `@testing-library/dom`, `@testing-library/jest-dom`, `@theguild/components`, `@theguild/federation-composition`, `@theguild/prettier-config`, `@theguild/tailwind-config`, `@tsconfig/node24`, `@tsconfig/recommended`, `@types/apollo-upload-client`, `@types/dockerode`, `@types/express`, `@types/extract-files`, `@types/faker`, `@types/http-cache-semantics`, `@types/http-string-parser`, `@types/ioredis-mock`, `@types/jest`, `@types/json-pointer`, `@types/json-schema`, `@types/lodash`, `@types/lodash.get`, `@types/lodash.kebabcase`, `@types/lodash.topath`, `@types/micromatch`, `@types/mime-types`, `@types/minimatch`, `@types/mkdirp`, `@types/newrelic`, `@types/node`, `@types/object-hash`, `@types/pg`, `@types/picomatch`, `@types/pluralize`, `@types/qs`, `@types/react`, `@types/react-dom`, `@types/rimraf`, `@types/sanitize-html`, `@types/sharp`, `@types/thrift`, `@types/to-json-schema`, `@types/unzip-stream`, `@types/wait-on`, `@types/ws`, `@types/yargs`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@typescript/native`, `@upstash/redis`, `@urql/core`, `@whatwg-node/disposablestack`, `@whatwg-node/events`, `@whatwg-node/fetch`, `@whatwg-node/promise-helpers`, `@whatwg-node/server`, `ajv`, `ajv-formats`, `apollo-server-caching`, `apollo-server-micro`, `apollo-upload-client`, `array-shuffle`, `babel-jest`, `babel-plugin-parameter-decorator`, `babel-plugin-transform-typescript-metadata`, `bob-the-bundler`, `cache-control-parser`, `camel-case`, `change-case`, `class-validator`, `commander`, `concurrently`, `cosmiconfig`, `cp-cli`, `cross-env`, `cross-inspect`, `dataloader`, `dayjs`, `delay-cli`, `dockerode`, `dotenv`, `dset`, `esbuild`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-config-standard`, `eslint-plugin-import`, `eslint-plugin-n`, `eslint-plugin-promise`, `eslint-plugin-standard`, `extract-files`, `faker`, `fast-xml-parser`, `fets`, `get-tsconfig`, `glob`, `google-protobuf`, `grafast`, `graphile-config`, `graphql-compose`, `graphql-compose-connection`, `graphql-compose-mongoose`, `graphql-compose-pagination`, `graphql-fields`, `graphql-import-node`, `graphql-jit`, `graphql-scalars`, `graphql-sse`, `graphql-tag`, `graphql-v16`, `graphql-v17`, `graphql-ws`, `graphql-yoga`, `grpc-node-server-reflection`, `hot-shots`, `http-cache-semantics`, `http-string-parser`, `husky`, `ioredis-mock`, `jest`, `jiti`, `js-yaml`, `json-bigint-patch`, `json-pointer`, `json-schema-to-typescript`, `json5`, `kill-port-process`, `lint-staged`, `localforage`, `lodash.get`, `lodash.has`, `lodash.kebabcase`, `lodash.topath`, `long`, `lower-case`, `lru-cache`, `marked`, `meros`, `micro`, `micromatch`, `mime-types`, `minimatch`, `mkdirp`, `moment`, `mongodb`, `neo4j-driver`, `newrelic`, `next-sitemap`, `nexus`, `node-gyp`, `nodemon`, `open`, `openapi-types`, `pagefind`, `param-case`, `parse-duration`, `pascal-case`, `path-browserify`, `pg-sql2`, `picomatch`, `pluralize`, `postcss`, `postcss-import`, `postcss-lightningcss`, `postgraphile`, `postgraphile-core`, `prettier`, `protobufjs`, `qs`, `react-icons`, `react-scripts`, `reflect-metadata`, `rimraf`, `sanitize-html`, `sharp`, `snake-case`, `soap`, `threads`, `thrift`, `tiny-lru`, `to-json-schema`, `ts-jest`, `ts-node`, `ts-node-dev`, `tslib`, `tsx`, `twirp-ts`, `type-graphql`, `typescript`, `unzip-stream`, `upper-case`, `url-join`, `value-or-promise`, `wait-on`, `web-vitals`, `wonka`, `wrangler`, `ws`, `yargs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ardatan/graphql-mesh.git
cd graphql-mesh
git checkout a05eff75bfdbff41bf7ecbe82aad49870009ad9e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
