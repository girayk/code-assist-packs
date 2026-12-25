# Martin-Bruel/nestjs-langchain

The scan reported no problems. 48 of the 240 checks stayed open.

| | |
|---|---|
| Project | [Martin-Bruel/nestjs-langchain](https://github.com/Martin-Bruel/nestjs-langchain), "AI agents for NestJS, powered by LangChain: declare agents as modules, give them your services as tools." |
| Commit | [`ff42faf`](https://github.com/Martin-Bruel/nestjs-langchain/tree/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 119 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 240 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 192 | The code follows the rule |
| Open | 48 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **240** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Martin-Bruel__nestjs-langchain.csv](Martin-Bruel__nestjs-langchain.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 15 | It is added in a way that the source does not show completely. |
| A configuration value cannot be read | 12 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 10 | Another function builds it. |
| **Total** | **48** | |

<details>
<summary>All 48 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [samples/agent/src/app.service.ts:7](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.service.ts#L7) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [samples/agent/src/app.service.ts:8](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.service.ts#L8) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [samples/agent/src/mongo/mongo.service.ts:16](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/mongo/mongo.service.ts#L16) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [samples/chat/src/app.service.ts:6](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/chat/src/app.service.ts#L6) | Unsupported or implicit key |
| 5 | `NEST-DI-009` | [samples/agent/src/mongo/mongo.service.ts:16](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/mongo/mongo.service.ts#L16) | Unsupported or implicit key |
| 6 | `NEST-MOD-001` | [samples/agent/src/app.module.ts:11](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.module.ts#L11) | Unresolved import marker |
| 7 | `NEST-MOD-001` | [samples/agent/src/app.module.ts:12](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.module.ts#L12) | Unresolved import marker |
| 8 | `NEST-MOD-001` | [samples/agent/src/app.module.ts:36](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.module.ts#L36) | Unresolved import marker |
| 9 | `NEST-MOD-001` | [samples/agent/src/mongo/mongo.module.ts:8](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/mongo/mongo.module.ts#L8) | Unresolved import marker |
| 10 | `NEST-MOD-001` | [samples/chat/src/app.module.ts:8](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/chat/src/app.module.ts#L8) | Unresolved import marker |
| 11 | `NEST-MOD-002` | [samples/agent/src/app.module.ts:11](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.module.ts#L11) | Unresolved import marker |
| 12 | `NEST-MOD-002` | [samples/agent/src/app.module.ts:12](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.module.ts#L12) | Unresolved import marker |
| 13 | `NEST-MOD-002` | [samples/agent/src/app.module.ts:36](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.module.ts#L36) | Unresolved import marker |
| 14 | `NEST-MOD-002` | [samples/agent/src/mongo/mongo.module.ts:8](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/mongo/mongo.module.ts#L8) | Unresolved import marker |
| 15 | `NEST-MOD-002` | [samples/chat/src/app.module.ts:8](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/chat/src/app.module.ts#L8) | Unresolved import marker |
| 16 | `NEST-MOD-003` | [samples/agent/src/app.module.ts:11](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.module.ts#L11) | Unresolved import marker |
| 17 | `NEST-MOD-003` | [samples/agent/src/app.module.ts:12](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.module.ts#L12) | Unresolved import marker |
| 18 | `NEST-MOD-003` | [samples/agent/src/app.module.ts:36](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.module.ts#L36) | Unresolved import marker |
| 19 | `NEST-MOD-003` | [samples/agent/src/mongo/mongo.module.ts:8](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/mongo/mongo.module.ts#L8) | Unresolved import marker |
| 20 | `NEST-MOD-003` | [samples/chat/src/app.module.ts:8](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/chat/src/app.module.ts#L8) | Unresolved import marker |
| 21 | `NEST-MOD-004` | [samples/agent/src/app.module.ts:11](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.module.ts#L11) | Unresolved collection entry |
| 22 | `NEST-MOD-004` | [samples/agent/src/app.module.ts:12](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.module.ts#L12) | Unresolved collection entry |
| 23 | `NEST-MOD-004` | [samples/agent/src/app.module.ts:36](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.module.ts#L36) | Unresolved collection entry |
| 24 | `NEST-MOD-004` | [samples/agent/src/mongo/mongo.module.ts:8](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/mongo/mongo.module.ts#L8) | Unresolved collection entry |
| 25 | `NEST-MOD-004` | [samples/chat/src/app.module.ts:8](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/chat/src/app.module.ts#L8) | Unresolved collection entry |
| 26 | `NEST-MOD-005` | [samples/agent/src/app.module.ts:11](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.module.ts#L11) | Unresolved collection entry |
| 27 | `NEST-MOD-005` | [samples/agent/src/app.module.ts:12](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.module.ts#L12) | Unresolved collection entry |
| 28 | `NEST-MOD-005` | [samples/agent/src/app.module.ts:36](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.module.ts#L36) | Unresolved collection entry |
| 29 | `NEST-MOD-005` | [samples/agent/src/mongo/mongo.module.ts:8](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/mongo/mongo.module.ts#L8) | Unresolved collection entry |
| 30 | `NEST-MOD-005` | [samples/chat/src/app.module.ts:8](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/chat/src/app.module.ts#L8) | Unresolved collection entry |
| 31 | `NEST-RESP-001` | [samples/agent/src/app.controller.ts:8](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.controller.ts#L8) | Unresolved application route settings |
| 32 | `NEST-RESP-001` | [samples/agent/src/app.controller.ts:13](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.controller.ts#L13) | Unresolved application route settings |
| 33 | `NEST-RESP-001` | [samples/chat/src/app.controller.ts:8](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/chat/src/app.controller.ts#L8) | Unresolved application route settings |
| 34 | `NEST-RESP-002` | [samples/agent/src/app.controller.ts:8](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.controller.ts#L8) | Unresolved application route settings |
| 35 | `NEST-RESP-002` | [samples/agent/src/app.controller.ts:13](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.controller.ts#L13) | Unresolved application route settings |
| 36 | `NEST-RESP-002` | [samples/chat/src/app.controller.ts:8](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/chat/src/app.controller.ts#L8) | Unresolved application route settings |
| 37 | `NEST-ROUTE-001` | [samples/agent/src/app.controller.ts:8](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.controller.ts#L8) | Unresolved application route settings |
| 38 | `NEST-ROUTE-001` | [samples/agent/src/app.controller.ts:13](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.controller.ts#L13) | Unresolved application route settings |
| 39 | `NEST-ROUTE-001` | [samples/chat/src/app.controller.ts:8](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/chat/src/app.controller.ts#L8) | Unresolved application route settings |
| 40 | `NEST-ROUTE-002` | [samples/agent/src/app.controller.ts:8](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.controller.ts#L8) | Unresolved application route settings |
| 41 | `NEST-ROUTE-002` | [samples/agent/src/app.controller.ts:13](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/app.controller.ts#L13) | Unresolved application route settings |
| 42 | `NEST-ROUTE-002` | [samples/chat/src/app.controller.ts:8](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/chat/src/app.controller.ts#L8) | Unresolved application route settings |
| 43 | `ZOD-027` | [lib/tools/tool-schema.factory.ts:141](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/lib/tools/tool-schema.factory.ts#L141) | Unresolved argument of zod#default.object |
| 44 | `ZOD-027` | [tests/e2e/run-context.spec.ts:745](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/tests/e2e/run-context.spec.ts#L745) | Unresolved argument of zod#z.object |
| 45 | `ZOD-029` | [samples/agent/src/math/math.service.ts:14](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/samples/agent/src/math/math.service.ts#L14) | Unresolved argument of zod#z.enum |
| 46 | `ZOD-056` | [lib/tools/tool-discovery.service.spec.ts:74](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/lib/tools/tool-discovery.service.spec.ts#L74) | Cannot verify zod#default.number errorMap, invalid_type_error, required_error |
| 47 | `ZOD-056` | [lib/tools/tool-discovery.service.spec.ts:193](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/lib/tools/tool-discovery.service.spec.ts#L193) | Cannot verify zod#default.date errorMap, invalid_type_error, required_error |
| 48 | `ZOD-056` | [tests/e2e/run-context.spec.ts:745](https://github.com/Martin-Bruel/nestjs-langchain/blob/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b/tests/e2e/run-context.spec.ts#L745) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 83 | 6 | 0 |
| `@nestjs/testing` | 12.3.3 | 0 | 74 | 0 | 0 |
| `@nestjs/core` | 12.4.2 | 0 | 28 | 42 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 12.0.11 | 0 | 2 | 0 | 0 |
| `@nestjs/mongoose` | 12.0.1 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.0 | 0 | 1 | 0 | 0 |
| `mongoose` | 9.12.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **192** | **48** | **0** |

<details>
<summary>Results by rule (29 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 2 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 2 | 4 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 5 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 2 | 5 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 2 | 5 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 2 | 5 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 2 | 5 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 2 | 5 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 4 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 2 | 0 | 0 |
| [`NEST-MONGOOSE-004`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 3 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 3 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 3 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 3 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 74 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 3 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 24 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 1 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 47 | 3 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `mongoose`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@commitlint/cli`, `@commitlint/config-conventional`, `@langchain/core`, `@langchain/openai`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@release-it/conventional-changelog`, `@types/express`, `@types/node`, `@vitest/coverage-v8`, `eslint-plugin-jsdoc`, `husky`, `langchain`, `lint-staged`, `oxlint`, `oxlint-tsgolint`, `prettier`, `publint`, `reflect-metadata`, `release-it`, `rimraf`, `semver`, `source-map-support`, `typescript`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Martin-Bruel/nestjs-langchain.git
cd nestjs-langchain
git checkout ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
