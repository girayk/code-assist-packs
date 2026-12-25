# yordan-kanchelov/nestjs-axios-undici

The scan reported 8 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [yordan-kanchelov/nestjs-axios-undici](https://github.com/yordan-kanchelov/nestjs-axios-undici), "Drop-in @nestjs/axios replacement built on Undici: the same HttpModule/HttpService API and axios-compatible responses, errors and interceptors, with much lower latency." |
| Commit | [`8d4ffdf`](https://github.com/yordan-kanchelov/nestjs-axios-undici/tree/8d4ffdf843b69fdc4cebcd990995bd846827682b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 149 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 630 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 8 | Code Assist found that the code breaks the rule |
| Passed | 581 | The code follows the rule |
| Open | 33 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 8 | The rule does not concern this place or the installed version |
| **Total** | **630** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [yordan-kanchelov__nestjs-axios-undici.csv](yordan-kanchelov__nestjs-axios-undici.csv).

## Findings

### 1. Warning: `RXJS-011`, 8 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script: 7, Confirmed by reading the code: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 8 places</summary>

- [examples/interceptors.ts:12](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/examples/interceptors.ts#L12)
- [src/modules/http/services/http.service.ts:16](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/src/modules/http/services/http.service.ts#L16)
- [tests/axios-compatibility-matrix.e2e.spec.ts:27](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-compatibility-matrix.e2e.spec.ts#L27)
- [tests/axios-real-world-scenarios.e2e.spec.ts:18](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-real-world-scenarios.e2e.spec.ts#L18)
- [tests/http-module-registerasync-interceptors.e2e.spec.ts:11](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/http-module-registerasync-interceptors.e2e.spec.ts#L11)
- [tests/interceptor-axios-comparison.e2e.spec.ts:12](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/interceptor-axios-comparison.e2e.spec.ts#L12)
- [tests/nestjs-real-world.e2e.spec.ts:5](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/nestjs-real-world.e2e.spec.ts#L5)
- [tests/observable-abort.e2e.spec.ts:6](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/observable-abort.e2e.spec.ts#L6)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 32 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **33** | |

<details>
<summary>All 33 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [benchmarks/apps/mock-service/src/main.ts:18](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/benchmarks/apps/mock-service/src/main.ts#L18) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-016` | [benchmarks/apps/mock-service/src/main.ts:18](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/benchmarks/apps/mock-service/src/main.ts#L18) | Cannot verify fastify#default bodyLimit |
| 3 | `FASTIFY-021` | [benchmarks/apps/mock-service/src/main.ts:18](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/benchmarks/apps/mock-service/src/main.ts#L18) | Cannot verify fastify#default schema.body |
| 4 | `NEST-AXIOS-003` | [tests/axios-compatibility-matrix.e2e.spec.ts:537](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-compatibility-matrix.e2e.spec.ts#L537) | Unresolved argument of @nestjs/axios#HttpService |
| 5 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:84](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L84) | Unresolved argument of @nestjs/axios#HttpService |
| 6 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:108](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L108) | Unresolved argument of @nestjs/axios#HttpService |
| 7 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:128](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L128) | Unresolved argument of @nestjs/axios#HttpService |
| 8 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:149](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L149) | Unresolved argument of @nestjs/axios#HttpService |
| 9 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:173](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L173) | Unresolved argument of @nestjs/axios#HttpService |
| 10 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:192](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L192) | Unresolved argument of @nestjs/axios#HttpService |
| 11 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:209](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L209) | Unresolved argument of @nestjs/axios#HttpService |
| 12 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:226](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L226) | Unresolved argument of @nestjs/axios#HttpService |
| 13 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:258](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L258) | Unresolved argument of @nestjs/axios#HttpService |
| 14 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:278](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L278) | Unresolved argument of @nestjs/axios#HttpService |
| 15 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:299](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L299) | Unresolved argument of @nestjs/axios#HttpService |
| 16 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:333](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L333) | Unresolved argument of @nestjs/axios#HttpService |
| 17 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:363](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L363) | Unresolved argument of @nestjs/axios#HttpService |
| 18 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:391](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L391) | Unresolved argument of @nestjs/axios#HttpService |
| 19 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:419](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L419) | Unresolved argument of @nestjs/axios#HttpService |
| 20 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:437](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L437) | Unresolved argument of @nestjs/axios#HttpService |
| 21 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:465](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L465) | Unresolved argument of @nestjs/axios#HttpService |
| 22 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:484](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L484) | Unresolved argument of @nestjs/axios#HttpService |
| 23 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:511](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L511) | Unresolved argument of @nestjs/axios#HttpService |
| 24 | `NEST-AXIOS-003` | [tests/axios-full-compatibility.e2e.spec.ts:531](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/axios-full-compatibility.e2e.spec.ts#L531) | Unresolved argument of @nestjs/axios#HttpService |
| 25 | `NEST-AXIOS-003` | [tests/interceptor-axios-comparison.e2e.spec.ts:161](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/interceptor-axios-comparison.e2e.spec.ts#L161) | Unresolved argument of @nestjs/axios#HttpService |
| 26 | `NEST-AXIOS-003` | [tests/interceptor-axios-comparison.e2e.spec.ts:301](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/interceptor-axios-comparison.e2e.spec.ts#L301) | Unresolved argument of @nestjs/axios#HttpService |
| 27 | `NEST-AXIOS-003` | [tests/interceptor-axios-comparison.e2e.spec.ts:401](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/interceptor-axios-comparison.e2e.spec.ts#L401) | Unresolved argument of @nestjs/axios#HttpService |
| 28 | `NEST-AXIOS-003` | [tests/interceptor-axios-comparison.e2e.spec.ts:501](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/interceptor-axios-comparison.e2e.spec.ts#L501) | Unresolved argument of @nestjs/axios#HttpService |
| 29 | `NEST-AXIOS-003` | [tests/interceptor-axios-comparison.e2e.spec.ts:565](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/interceptor-axios-comparison.e2e.spec.ts#L565) | Unresolved argument of @nestjs/axios#HttpService |
| 30 | `NEST-AXIOS-003` | [tests/interceptor-axios-comparison.e2e.spec.ts:601](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/interceptor-axios-comparison.e2e.spec.ts#L601) | Unresolved argument of @nestjs/axios#HttpService |
| 31 | `NEST-AXIOS-003` | [tests/interceptor-axios-comparison.e2e.spec.ts:657](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/interceptor-axios-comparison.e2e.spec.ts#L657) | Unresolved argument of @nestjs/axios#HttpService |
| 32 | `NEST-AXIOS-003` | [tests/interceptor-axios-comparison.e2e.spec.ts:710](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/interceptor-axios-comparison.e2e.spec.ts#L710) | Unresolved argument of @nestjs/axios#HttpService |
| 33 | `RXJS-006` | [tests/compat/differential/harness.ts:257](https://github.com/yordan-kanchelov/nestjs-axios-undici/blob/8d4ffdf843b69fdc4cebcd990995bd846827682b/tests/compat/differential/harness.ts#L257) | A condition decides whether rxjs#firstValueFrom runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `rxjs` | 7.8.2 | 8 | 407 | 1 | 1 |
| `@nestjs/testing` | 12.1.0 | 0 | 157 | 0 | 0 |
| `@nestjs/axios` | 12.0.1, 4.0.1 | 0 | 15 | 29 | 0 |
| `@nestjs/core` | 11.2.6, 12.1.0 | 0 | 1 | 0 | 5 |
| `fastify` | 5.12.5 | 0 | 1 | 3 | 2 |
| `@nestjs/platform-fastify` | 11.2.6 | 0 | 0 | 0 | 0 |
| `axios` | 1.20.0 | 0 | 0 | 0 | 0 |
| **Total** | | **8** | **581** | **33** | **8** |

<details>
<summary>Results by rule (22 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 1 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 1 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 1 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 1 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 1 | 0 |
| [`NEST-AXIOS-001`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L33-L41) | 0 | 13 | 0 | 0 |
| [`NEST-AXIOS-002`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L50-L55) | 0 | 2 | 0 | 0 |
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 0 | 29 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 1 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 1 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 1 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 157 | 0 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 4 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 352 | 1 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 47 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 3 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 8 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/axios` 4.0.1 (rules cover 12.x), `@nestjs/core` 11.2.6 (rules cover 12.x), `@nestjs/platform-fastify` 11.2.6 (rules cover 12.x).
- **No matching code.** The rules for `axios` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@changesets/cli`, `@eslint/js`, `@microsoft/api-extractor`, `@nestjs/common`, `@nestjs/platform-express`, `@opentelemetry/api`, `@types/jest`, `@types/node`, `axios-auth-refresh`, `axios-mock-adapter`, `axios-retry`, `eslint`, `eslint-config-prettier`, `eslint-plugin-jest`, `form-data`, `globals`, `http-cookie-agent`, `jest`, `nock`, `prettier`, `reflect-metadata`, `tough-cookie`, `ts-jest`, `ts-node`, `tslib`, `typescript`, `typescript-eslint`, `undici`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/yordan-kanchelov/nestjs-axios-undici.git
cd nestjs-axios-undici
git checkout 8d4ffdf843b69fdc4cebcd990995bd846827682b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
