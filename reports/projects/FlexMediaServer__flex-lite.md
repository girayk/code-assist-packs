# FlexMediaServer/flex-lite

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [FlexMediaServer/flex-lite](https://github.com/FlexMediaServer/flex-lite), "Plex middleware that connects Plex clients to Stremio providers" |
| Commit | [`de90773`](https://github.com/FlexMediaServer/flex-lite/tree/de9077374b28a2128ce492ed1f4f99788a4c62e3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 92 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 375 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 299 | The code follows the rule |
| Open | 22 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 53 | The rule does not concern this place or the installed version |
| **Total** | **375** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [FlexMediaServer__flex-lite.csv](FlexMediaServer__flex-lite.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 1 place

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by reading the code |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The place</summary>

- [src/format.interceptor.ts:3](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/format.interceptor.ts#L3)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A configuration value cannot be read | 12 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 2 | Another function builds it. |
| **Total** | **22** | |

<details>
<summary>All 22 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `KYSELY-002` | [src/utils/database.ts:23](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/utils/database.ts#L23) | Cannot verify kysely#Kysely dialect |
| 2 | `KYSELY-003` | [src/metadata/metadata.service.ts:143](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/metadata/metadata.service.ts#L143) | Unresolved argument of kysely#sql.raw |
| 3 | `KYSELY-003` | [src/metadata/metadata.service.ts:163](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/metadata/metadata.service.ts#L163) | Unresolved argument of kysely#sql.raw |
| 4 | `NEST-INT-002` | [src/main.ts:52](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/main.ts#L52) | Unproven argument context |
| 5 | `NEST-MOD-001` | [src/app.module.ts:32](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/app.module.ts#L32) | Unresolved import marker |
| 6 | `NEST-MOD-002` | [src/app.module.ts:32](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/app.module.ts#L32) | Unresolved import marker |
| 7 | `NEST-MOD-003` | [src/app.module.ts:32](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/app.module.ts#L32) | Unresolved import marker |
| 8 | `NEST-MOD-004` | [src/app.module.ts:32](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/app.module.ts#L32) | Unresolved collection entry |
| 9 | `NEST-MOD-005` | [src/app.module.ts:32](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/app.module.ts#L32) | Unresolved collection entry |
| 10 | `NEST-RESP-001` | [src/app.controller.ts:12](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/app.controller.ts#L12) | Unresolved application route settings |
| 11 | `NEST-RESP-001` | [src/app.controller.ts:25](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/app.controller.ts#L25) | Unresolved application route settings |
| 12 | `NEST-RESP-001` | [src/providers/providers.controller.ts:13](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/providers/providers.controller.ts#L13) | Unresolved application route settings |
| 13 | `NEST-RESP-002` | [src/app.controller.ts:12](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/app.controller.ts#L12) | Unresolved application route settings |
| 14 | `NEST-RESP-002` | [src/app.controller.ts:25](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/app.controller.ts#L25) | Unresolved application route settings |
| 15 | `NEST-RESP-002` | [src/providers/providers.controller.ts:13](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/providers/providers.controller.ts#L13) | Unresolved application route settings |
| 16 | `NEST-ROUTE-001` | [src/app.controller.ts:12](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/app.controller.ts#L12) | Unresolved application route settings |
| 17 | `NEST-ROUTE-001` | [src/app.controller.ts:25](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/app.controller.ts#L25) | Unresolved application route settings |
| 18 | `NEST-ROUTE-001` | [src/providers/providers.controller.ts:13](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/providers/providers.controller.ts#L13) | Unresolved application route settings |
| 19 | `NEST-ROUTE-002` | [src/app.controller.ts:12](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/app.controller.ts#L12) | Unresolved application route settings |
| 20 | `NEST-ROUTE-002` | [src/app.controller.ts:25](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/app.controller.ts#L25) | Unresolved application route settings |
| 21 | `NEST-ROUTE-002` | [src/providers/providers.controller.ts:13](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/providers/providers.controller.ts#L13) | Unresolved application route settings |
| 22 | `NEST-SCHED-001` | [src/main.ts:28](https://github.com/FlexMediaServer/flex-lite/blob/de9077374b28a2128ce492ed1f4f99788a4c62e3/src/main.ts#L28) | Unresolved named registration |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.0.2 | 0 | 190 | 18 | 0 |
| `kysely` | 0.29.6 | 0 | 102 | 3 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 52 |
| `axios` | 1.20.0 | 0 | 3 | 0 | 1 |
| `@nestjs/websockets` | 12.1.2 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 12.0.1 | 0 | 1 | 0 | 0 |
| `@nestjs/schedule` | 12.0.2 | 0 | 0 | 1 | 0 |
| `rxjs` | 7.8.2 | 1 | 0 | 0 | 0 |
| `@nestjs/testing` | 12.0.2 | 0 | 0 | 0 | 0 |
| `express` | 5.2.1 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 0 | 0 | 0 |
| `supertest` | 7.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **299** | **22** | **53** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 0 | 1 | 0 |
| [`KYSELY-003`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/raw-builder/sql.ts#L429-L441) | 0 | 0 | 2 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 102 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 5 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 2 | 0 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 2 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 27 | 0 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 27 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 3 | 0 | 0 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 1 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 20 | 1 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 20 | 1 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 20 | 1 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 20 | 1 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 20 | 1 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 6 | 0 | 0 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 4 | 0 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 3 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 3 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 3 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 3 | 0 |
| [`NEST-SCHED-001`](https://github.com/nestjs/schedule/blob/3c29c582c4ce17a080d0e9451f64a91c4ccb7cc1/lib/scheduler.orchestrator.ts#L133-L165) | 0 | 0 | 1 | 0 |
| [`NEST-WS-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/web-sockets-controller.ts#L116-L126) | 0 | 1 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 9 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 13 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 11 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 15 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/testing`, `express`, `pg`, `supertest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 35 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/mau`, `@nestjs/observe`, `@nestjs/platform-express`, `@nestjs/platform-ws`, `@nestjs/schematics`, `@types/better-sqlite3`, `@types/express`, `@types/fluent-ffmpeg`, `@types/langs`, `@types/node`, `@types/pg`, `@types/supertest`, `@types/ws`, `@types/xml2js`, `@vitest/coverage-v8`, `better-sqlite3`, `class-transformer`, `dotenv`, `fluent-ffmpeg`, `http-proxy-middleware`, `keyv`, `kysely-ctl`, `langs`, `ofetch`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `source-map-support`, `to-xml`, `typescript`, `vite-tsconfig-paths`, `ws`, `xml2js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/FlexMediaServer/flex-lite.git
cd flex-lite
git checkout de9077374b28a2128ce492ed1f4f99788a4c62e3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
