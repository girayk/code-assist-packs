# HaolongChen/multi-platform-bot

The scan reported no problems. 30 of the 109 checks stayed open.

| | |
|---|---|
| Project | [HaolongChen/multi-platform-bot](https://github.com/HaolongChen/multi-platform-bot) |
| Commit | [`b2cf243`](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 33 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 109 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 79 | The code follows the rule |
| Open | 30 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **109** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [HaolongChen__multi-platform-bot.csv](HaolongChen__multi-platform-bot.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 13 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 4 | Another function builds it. |
| A configuration value cannot be read | 4 | For example, a function builds the configuration. |
| **Total** | **30** | |

<details>
<summary>All 30 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CIRC-002` | [src/platform/wechat/wechat.module.ts:10](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/platform/wechat/wechat.module.ts#L10) | Unresolved factory cycle |
| 2 | `NEST-CIRC-002` | [src/platform/wechat/wechat.module.ts:16](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/platform/wechat/wechat.module.ts#L16) | Unresolved factory cycle |
| 3 | `NEST-CIRC-003` | [src/platform/wechat/wechat.module.ts:10](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/platform/wechat/wechat.module.ts#L10) | Unresolved factory cycle |
| 4 | `NEST-CIRC-003` | [src/platform/wechat/wechat.module.ts:16](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/platform/wechat/wechat.module.ts#L16) | Unresolved factory cycle |
| 5 | `NEST-CONFIG-005` | [src/app.module.ts:11](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/app.module.ts#L11) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 6 | `NEST-DI-001` | [src/platform/wechat/wechat.module.ts:14](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/platform/wechat/wechat.module.ts#L14) | unavailable value ConfigService at src/platform/wechat/wechat.module.ts:14 |
| 7 | `NEST-DI-001` | [src/platform/wechat/wechat.module.ts:20](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/platform/wechat/wechat.module.ts#L20) | unavailable value ConfigService at src/platform/wechat/wechat.module.ts:20 |
| 8 | `NEST-DI-006` | [src/platform/wechat/wechat.adapter.ts:7](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/platform/wechat/wechat.adapter.ts#L7) | Unresolved registration path string:WECHAT_SOCKET |
| 9 | `NEST-DI-006` | [src/platform/wechat/wechat.module.ts:14](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/platform/wechat/wechat.module.ts#L14) | unavailable value ConfigService at src/platform/wechat/wechat.module.ts:14 |
| 10 | `NEST-DI-006` | [src/platform/wechat/wechat.module.ts:20](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/platform/wechat/wechat.module.ts#L20) | unavailable value ConfigService at src/platform/wechat/wechat.module.ts:20 |
| 11 | `NEST-DI-006` | [src/platform/wechat/wechat.service.ts:19](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/platform/wechat/wechat.service.ts#L19) | Unsupported or implicit key |
| 12 | `NEST-DI-009` | [src/platform/wechat/wechat.module.ts:14](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/platform/wechat/wechat.module.ts#L14) | unavailable value ConfigService at src/platform/wechat/wechat.module.ts:14 |
| 13 | `NEST-DI-009` | [src/platform/wechat/wechat.module.ts:20](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/platform/wechat/wechat.module.ts#L20) | unavailable value ConfigService at src/platform/wechat/wechat.module.ts:20 |
| 14 | `NEST-DI-009` | [src/platform/wechat/wechat.service.ts:19](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/platform/wechat/wechat.service.ts#L19) | Unsupported or implicit key |
| 15 | `NEST-MOD-001` | [src/app.module.ts:11](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/app.module.ts#L11) | Unresolved import marker |
| 16 | `NEST-MOD-001` | [src/app.module.ts:12](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/app.module.ts#L12) | Unresolved import marker |
| 17 | `NEST-MOD-002` | [src/app.module.ts:11](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/app.module.ts#L11) | Unresolved import marker |
| 18 | `NEST-MOD-002` | [src/app.module.ts:12](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/app.module.ts#L12) | Unresolved import marker |
| 19 | `NEST-MOD-003` | [src/app.module.ts:11](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/app.module.ts#L11) | Unresolved import marker |
| 20 | `NEST-MOD-003` | [src/app.module.ts:12](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/app.module.ts#L12) | Unresolved import marker |
| 21 | `NEST-MOD-004` | [src/app.module.ts:11](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/app.module.ts#L11) | Unresolved collection entry |
| 22 | `NEST-MOD-004` | [src/app.module.ts:12](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/app.module.ts#L12) | Unresolved collection entry |
| 23 | `NEST-MOD-005` | [src/app.module.ts:11](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/app.module.ts#L11) | Unresolved collection entry |
| 24 | `NEST-MOD-005` | [src/app.module.ts:12](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/app.module.ts#L12) | Unresolved collection entry |
| 25 | `NEST-RESP-001` | [src/app.controller.ts:8](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/app.controller.ts#L8) | Unresolved application route settings |
| 26 | `NEST-RESP-002` | [src/app.controller.ts:8](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/app.controller.ts#L8) | Unresolved application route settings |
| 27 | `NEST-ROUTE-001` | [src/app.controller.ts:8](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/app.controller.ts#L8) | Unresolved application route settings |
| 28 | `NEST-ROUTE-002` | [src/app.controller.ts:8](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/app.controller.ts#L8) | Unresolved application route settings |
| 29 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 30 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/HaolongChen/multi-platform-bot/blob/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.1.3 | 0 | 54 | 27 | 0 |
| `zod` | 4.6.7 | 0 | 11 | 0 | 0 |
| `supertest` | 7.3.1 | 0 | 7 | 0 | 0 |
| `@nestjs/testing` | 12.1.3 | 0 | 3 | 2 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 2 | 1 | 0 |
| `@nestjs/cli` | 12.0.8 | 0 | 1 | 0 | 0 |
| `@nestjs/event-emitter` | 12.0.1 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.4 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **79** | **30** | **0** |

<details>
<summary>Results by rule (33 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 2 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 2 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 1 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 2 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 4 | 4 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 5 | 3 | 0 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 6 | 2 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 6 | 2 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 6 | 2 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 6 | 2 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 6 | 2 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 1 | 0 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 4 | 0 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 1 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 1 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 1 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 7 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `rxjs`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@rustup/nng`, `@types/express`, `@types/google-protobuf`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `google-protobuf`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `source-map-support`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HaolongChen/multi-platform-bot.git
cd multi-platform-bot
git checkout b2cf24301f3715ee0dc2a4bbde57fa73e96a8658
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
