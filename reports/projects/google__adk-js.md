# google/adk-js

The scan reported no problems. 24 of the 1,603 checks stayed open.

| | |
|---|---|
| Project | [google/adk-js](https://github.com/google/adk-js), "Google ADK JS" |
| Commit | [`b0f884a`](https://github.com/google/adk-js/tree/b0f884a887ad674cd3d1f87afbce43e07f36b346) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,371 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,603 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,553 | The code follows the rule |
| Open | 24 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 26 | The rule does not concern this place or the installed version |
| **Total** | **1,603** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [google__adk-js.csv](google__adk-js.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 22 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **24** | |

<details>
<summary>All 24 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [dev/src/server/adk\_api\_server.ts:1016](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/dev/src/server/adk_api_server.ts#L1016) | A condition decides whether cors#default runs |
| 2 | `CORS-003` | [dev/src/server/adk\_api\_server.ts:1016](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/dev/src/server/adk_api_server.ts#L1016) | A condition decides whether cors#default runs |
| 3 | `MIKRO-008` | [core/test/sessions/database\_session\_service\_test.ts:1905](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/test/sessions/database_session_service_test.ts#L1905) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 4 | `MIKRO-008` | [core/test/sessions/database\_session\_service\_test.ts:4497](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/test/sessions/database_session_service_test.ts#L4497) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 5 | `MIKRO-008` | [core/test/sessions/db/operations\_test.ts:54](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/test/sessions/db/operations_test.ts#L54) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 6 | `MIKRO-008` | [core/test/sessions/db/operations\_test.ts:90](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/test/sessions/db/operations_test.ts#L90) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 7 | `MIKRO-008` | [core/test/sessions/db/operations\_test.ts:849](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/test/sessions/db/operations_test.ts#L849) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 8 | `MIKRO-008` | [core/test/sessions/db/operations\_test.ts:860](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/test/sessions/db/operations_test.ts#L860) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 9 | `MIKRO-008` | [core/test/sessions/db/operations\_test.ts:892](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/test/sessions/db/operations_test.ts#L892) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 10 | `MIKRO-008` | [core/test/sessions/db/operations\_test.ts:937](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/test/sessions/db/operations_test.ts#L937) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 11 | `MIKRO-008` | [core/test/sessions/db/operations\_test.ts:1012](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/test/sessions/db/operations_test.ts#L1012) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 12 | `MIKRO-008` | [core/test/sessions/db/operations\_test.ts:1053](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/test/sessions/db/operations_test.ts#L1053) | Cannot verify @mikro-orm/core#MikroORM.init driver |
| 13 | `MIKRO-009` | [core/test/sessions/database\_session\_service\_test.ts:1905](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/test/sessions/database_session_service_test.ts#L1905) | Cannot verify @mikro-orm/core#MikroORM.init dbName, clientUrl |
| 14 | `MIKRO-009` | [core/test/sessions/database\_session\_service\_test.ts:4497](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/test/sessions/database_session_service_test.ts#L4497) | Cannot verify @mikro-orm/core#MikroORM.init dbName, clientUrl |
| 15 | `MIKRO-012` | [core/test/sessions/db/operations\_test.ts:1068](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/test/sessions/db/operations_test.ts#L1068) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 16 | `MIKRO-012` | [core/test/sessions/db/operations\_test.ts:1073](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/test/sessions/db/operations_test.ts#L1073) | Cannot verify @mikro-orm/core#MikroORM fields, exclude |
| 17 | `ZOD-024` | [core/test/tools/set\_model\_response\_tool\_test.ts:61](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/test/tools/set_model_response_tool_test.ts#L61) | Unresolved argument of zod/v4#z.preprocess |
| 18 | `ZOD-026` | [core/test/tools/set\_model\_response\_tool\_test.ts:61](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/test/tools/set_model_response_tool_test.ts#L61) | Unresolved argument of zod/v4#z.preprocess |
| 19 | `ZOD-028` | [core/src/tools/google\_tool.ts:280](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/src/tools/google_tool.ts#L280) | Unresolved argument of zod/v4#z.object |
| 20 | `ZOD-028` | [core/test/workflow/hitl\_test.ts:139](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/test/workflow/hitl_test.ts#L139) | Unresolved argument of zod/v4#z.object |
| 21 | `ZOD-028` | [integrations/src/bigquery/bigquery\_tool.ts:219](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/integrations/src/bigquery/bigquery_tool.ts#L219) | Unresolved argument of zod/v4#z.object |
| 22 | `ZOD-028` | [integrations/src/bigquery/bigquery\_tool.ts:220](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/integrations/src/bigquery/bigquery_tool.ts#L220) | Unresolved argument of zod/v4#z.object |
| 23 | `ZOD-056` | [core/test/workflow/hitl\_test.ts:139](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/test/workflow/hitl_test.ts#L139) | Cannot verify zod/v4#z.string errorMap, invalid_type_error, required_error |
| 24 | `ZOD-056` | [core/test/workflow/state\_schema\_test.ts:108](https://github.com/google/adk-js/blob/b0f884a887ad674cd3d1f87afbce43e07f36b346/core/test/workflow/state_schema_test.ts#L108) | Cannot verify zod/v4#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 903 | 8 | 0 |
| `vitest` | 5.0.4 | 0 | 627 | 0 | 0 |
| `@mikro-orm/core` | 7.2.5 | 0 | 23 | 14 | 0 |
| `express` | 4.22.3 | 0 | 0 | 0 | 26 |
| `cors` | 2.8.6 | 0 | 0 | 2 | 0 |
| `@anthropic-ai/sdk` | 1.1.0 | 0 | 0 | 0 | 0 |
| `@mikro-orm/postgresql` | 7.2.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,553** | **24** | **26** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 1 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 5 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 16 |
| [`MIKRO-001`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/docs/docs/upgrading-v6-to-v7.md#L263-L272) | 0 | 10 | 0 | 0 |
| [`MIKRO-006`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/metadata/EntitySchema.ts#L97-L116) | 0 | 5 | 0 | 0 |
| [`MIKRO-008`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L556-L560) | 0 | 0 | 10 | 0 |
| [`MIKRO-009`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/utils/Configuration.ts#L563-L565) | 0 | 8 | 2 | 0 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 0 | 2 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 361 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 182 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 7 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 64 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 13 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 5 | 0 | 0 |
| [`ZOD-004`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-016`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 4 | 0 | 0 |
| [`ZOD-024`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 1 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 4 | 0 | 0 |
| [`ZOD-026`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 170 | 0 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 163 | 4 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 7 | 0 | 0 |
| [`ZOD-030`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 20 | 0 | 0 |
| [`ZOD-032`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 13 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 510 | 2 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.22.3 (rules cover 5.x).
- **No matching code.** The rules for `@anthropic-ai/sdk`, `@mikro-orm/postgresql` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 76 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@a2a-js/sdk`, `@anthropic-ai/vertex-sdk`, `@clack/prompts`, `@eslint/js`, `@google-cloud/aiplatform`, `@google-cloud/bigquery`, `@google-cloud/bigquery-storage`, `@google-cloud/bigtable`, `@google-cloud/secret-manager`, `@google-cloud/spanner`, `@google-cloud/storage`, `@google-cloud/vertexai`, `@google/genai`, `@kubernetes/client-node`, `@langchain/core`, `@mikro-orm/mariadb`, `@mikro-orm/mssql`, `@mikro-orm/mysql`, `@mikro-orm/sqlite`, `@modelcontextprotocol/sdk`, `@opentelemetry/api`, `@opentelemetry/api-logs`, `@opentelemetry/context-async-hooks`, `@opentelemetry/core`, `@opentelemetry/exporter-logs-otlp-http`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/resource-detector-gcp`, `@opentelemetry/resources`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/sdk-trace-node`, `@secretlint/secretlint-rule-pattern`, `@secretlint/secretlint-rule-preset-recommend`, `@types/adm-zip`, `@types/cors`, `@types/dockerode`, `@types/express`, `@types/lodash-es`, `@types/node`, `@types/ws`, `@vitest/coverage-v8`, `adm-zip`, `camelcase-keys`, `commander`, `concurrently`, `diff`, `dotenv`, `esbuild`, `esbuild-shim-plugin`, `eslint`, `fast-check`, `fast-glob`, `globals`, `google-auth-library`, `gts`, `http-server`, `husky`, `js-yaml`, `lint-staged`, `lodash-es`, `openapi-types`, `playwright-chromium`, `prettier`, `prettier-plugin-organize-imports`, `secretlint`, `ts-graphviz`, `tslib`, `typedoc`, `typedoc-theme-fresh`, `typescript`, `typescript-eslint`, `winston`, `ws`, `zod-to-json-schema`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/google/adk-js.git
cd adk-js
git checkout b0f884a887ad674cd3d1f87afbce43e07f36b346
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
