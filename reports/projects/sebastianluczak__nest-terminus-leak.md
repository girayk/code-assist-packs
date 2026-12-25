# sebastianluczak/nest-terminus-leak

The scan reported no problems. 21 of the 51 checks stayed open.

| | |
|---|---|
| Project | [sebastianluczak/nest-terminus-leak](https://github.com/sebastianluczak/nest-terminus-leak) |
| Commit | [`245729f`](https://github.com/sebastianluczak/nest-terminus-leak/tree/245729f0c157b590f2d2092bf72eaf050c829189) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 13 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 51 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 30 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **51** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [sebastianluczak__nest-terminus-leak.csv](sebastianluczak__nest-terminus-leak.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| A configuration value cannot be read | 8 | For example, a function builds the configuration. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 2 | Another function builds it. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [src/health/health.controller.ts:8](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/health/health.controller.ts#L8) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [src/health/health.controller.ts:9](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/health/health.controller.ts#L9) | Unsupported or implicit key |
| 3 | `NEST-HEALTH-002` | [src/health/health.controller.ts:27](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/health/health.controller.ts#L27) | Unresolved unit value |
| 4 | `NEST-HEALTH-002` | [src/health/health.controller.ts:28](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/health/health.controller.ts#L28) | Unresolved unit value |
| 5 | `NEST-MOD-001` | [src/health/health.module.ts:6](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/health/health.module.ts#L6) | Unresolved import marker |
| 6 | `NEST-MOD-002` | [src/health/health.module.ts:6](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/health/health.module.ts#L6) | Unresolved import marker |
| 7 | `NEST-MOD-003` | [src/health/health.module.ts:6](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/health/health.module.ts#L6) | Unresolved import marker |
| 8 | `NEST-MOD-004` | [src/health/health.module.ts:6](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/health/health.module.ts#L6) | Unresolved collection entry |
| 9 | `NEST-MOD-005` | [src/health/health.module.ts:6](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/health/health.module.ts#L6) | Unresolved collection entry |
| 10 | `NEST-RESP-001` | [src/app.controller.ts:8](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/app.controller.ts#L8) | Unresolved application route settings |
| 11 | `NEST-RESP-001` | [src/prometheus.controller.ts:9](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/prometheus.controller.ts#L9) | Unresolved application route settings |
| 12 | `NEST-RESP-002` | [src/app.controller.ts:8](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/app.controller.ts#L8) | Unresolved application route settings |
| 13 | `NEST-RESP-002` | [src/prometheus.controller.ts:9](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/prometheus.controller.ts#L9) | Unresolved application route settings |
| 14 | `NEST-ROUTE-001` | [src/app.controller.ts:8](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/app.controller.ts#L8) | Unresolved application route settings |
| 15 | `NEST-ROUTE-001` | [src/prometheus.controller.ts:9](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/prometheus.controller.ts#L9) | Unresolved application route settings |
| 16 | `NEST-ROUTE-002` | [src/app.controller.ts:8](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/app.controller.ts#L8) | Unresolved application route settings |
| 17 | `NEST-ROUTE-002` | [src/prometheus.controller.ts:9](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/prometheus.controller.ts#L9) | Unresolved application route settings |
| 18 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 19 | `NEST-TEST-001` | [src/app.controller.spec.ts:14](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/app.controller.spec.ts#L14) | Unresolved lookup lifetime |
| 20 | `NEST-TEST-001` | [src/health/health.controller.spec.ts:12](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/health/health.controller.spec.ts#L12) | Unresolved lookup lifetime |
| 21 | `NEST-TEST-001` | [src/health/health.controller.spec.ts:12](https://github.com/sebastianluczak/nest-terminus-leak/blob/245729f0c157b590f2d2092bf72eaf050c829189/src/health/health.controller.spec.ts#L12) | Unresolved lookup lifetime |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.0.3 | 0 | 19 | 15 | 0 |
| `@nestjs/testing` | 12.0.3 | 0 | 3 | 4 | 0 |
| `supertest` | 7.2.2 | 0 | 7 | 0 | 0 |
| `@nestjs/terminus` | 12.0.0 | 0 | 0 | 2 | 0 |
| `@nestjs/cli` | 12.0.3 | 0 | 1 | 0 | 0 |
| `@nestjs/axios` | 12.0.1 | 0 | 0 | 0 | 0 |
| `axios` | 1.20.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **30** | **21** | **0** |

<details>
<summary>Results by rule (22 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 3 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 2 | 2 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 4 | 0 | 0 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 2 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 1 | 1 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 1 | 1 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 1 | 1 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 1 | 1 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 1 | 1 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 3 | 0 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 2 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 2 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 2 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 4 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/axios`, `axios`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/mau`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `oxlint`, `oxlint-tsgolint`, `prettier`, `prom-client`, `reflect-metadata`, `source-map-support`, `typescript`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/sebastianluczak/nest-terminus-leak.git
cd nest-terminus-leak
git checkout 245729f0c157b590f2d2092bf72eaf050c829189
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
