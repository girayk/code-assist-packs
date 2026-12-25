# pigulla/nestjs-nats-memory

The scan reported no problems. 1 of the 41 checks stayed open.

| | |
|---|---|
| Project | [pigulla/nestjs-nats-memory](https://github.com/pigulla/nestjs-nats-memory), "In-memory drop-in replacement for the NATS transport of NestJS microservices." |
| Commit | [`523ae9f`](https://github.com/pigulla/nestjs-nats-memory/tree/523ae9f84230abbc9de97473f99de62558ac2e86) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 46 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 41 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 40 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **41** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [pigulla__nestjs-nats-memory.csv](pigulla__nestjs-nats-memory.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-LOG-001` | [test/setup.ts:3](https://github.com/pigulla/nestjs-nats-memory/blob/523ae9f84230abbc9de97473f99de62558ac2e86/test/setup.ts#L3) | Unresolved argument of @nestjs/common#Logger.overrideLogger |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 24 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 11 | 0 | 0 |
| `@nestjs/testing` | 12.7.3 | 0 | 3 | 0 | 0 |
| `@nestjs/core` | 12.2.0 | 0 | 1 | 1 | 0 |
| `vite` | 8.4.4 | 0 | 1 | 0 | 0 |
| `@nestjs/microservices` | 12.2.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **40** | **1** | **0** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-LOG-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 3 | 0 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 10 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 22 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/microservices` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@brightcove/kacl`, `@nestjs/platform-express`, `@swc/core`, `@tsconfig/node-ts`, `@tsconfig/node22`, `@types/node`, `@vitest/coverage-v8`, `cz-conventional-changelog`, `jiti`, `knip`, `lockfile-lint`, `npm-package-json-lint`, `npm-package-json-lint-config-default`, `prettier`, `sort-package-json`, `testcontainers`, `typescript`, `unplugin-swc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/pigulla/nestjs-nats-memory.git
cd nestjs-nats-memory
git checkout 523ae9f84230abbc9de97473f99de62558ac2e86
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
