# ur-apps/common

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [ur-apps/common](https://github.com/ur-apps/common) |
| Commit | [`d19f19a`](https://github.com/ur-apps/common/tree/d19f19a8f26e191ebb5942f40dc3a4f21e43c97a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 133 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 167 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 135 | The code follows the rule |
| Open | 7 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 24 | The rule does not concern this place or the installed version |
| **Total** | **167** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ur-apps__common.csv](ur-apps__common.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 1 place

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The place</summary>

- [packages/nest/src/interceptors/transform.interceptor.ts:6](https://github.com/ur-apps/common/blob/d19f19a8f26e191ebb5942f40dc3a4f21e43c97a/packages/nest/src/interceptors/transform.interceptor.ts#L6)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **7** | |

<details>
<summary>All 7 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-REFLECTOR-001` | [packages/nest/src/decorators/public.decorator.ts:33](https://github.com/ur-apps/common/blob/d19f19a8f26e191ebb5942f40dc3a4f21e43c97a/packages/nest/src/decorators/public.decorator.ts#L33) | Unresolved argument of @nestjs/core#Reflector |
| 2 | `NEST-REFLECTOR-001` | [packages/nest/src/decorators/roles.decorator.ts:41](https://github.com/ur-apps/common/blob/d19f19a8f26e191ebb5942f40dc3a4f21e43c97a/packages/nest/src/decorators/roles.decorator.ts#L41) | Unresolved argument of @nestjs/core#Reflector |
| 3 | `NEST-REFLECTOR-001` | [packages/nest/src/decorators/skip-transform.decorator.ts:33](https://github.com/ur-apps/common/blob/d19f19a8f26e191ebb5942f40dc3a4f21e43c97a/packages/nest/src/decorators/skip-transform.decorator.ts#L33) | Unresolved argument of @nestjs/core#Reflector |
| 4 | `NEST-REFLECTOR-002` | [packages/nest/src/interceptors/transform.interceptor.ts:49](https://github.com/ur-apps/common/blob/d19f19a8f26e191ebb5942f40dc3a4f21e43c97a/packages/nest/src/interceptors/transform.interceptor.ts#L49) | Unresolved argument of @nestjs/core#Reflector |
| 5 | `NEST-TEST-001` | [packages/nest/src/interceptors/transform.interceptor.test.ts:115](https://github.com/ur-apps/common/blob/d19f19a8f26e191ebb5942f40dc3a4f21e43c97a/packages/nest/src/interceptors/transform.interceptor.test.ts#L115) | Unresolved lookup lifetime |
| 6 | `NEST-TEST-001` | [packages/nest/src/interceptors/transform.interceptor.test.ts:115](https://github.com/ur-apps/common/blob/d19f19a8f26e191ebb5942f40dc3a4f21e43c97a/packages/nest/src/interceptors/transform.interceptor.test.ts#L115) | Unresolved lookup lifetime |
| 7 | `RXJS-008` | [packages/nest/src/filters/service-exceptions.filter.ts:22](https://github.com/ur-apps/common/blob/d19f19a8f26e191ebb5942f40dc3a4f21e43c97a/packages/nest/src/filters/service-exceptions.filter.ts#L22) | A condition decides whether rxjs#throwError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 88 | 0 | 20 |
| `rxjs` | 7.8.2 | 1 | 19 | 1 | 0 |
| `react` | 19.3.0 | 0 | 17 | 0 | 0 |
| `@nestjs/core` | 12.1.3 | 0 | 2 | 4 | 4 |
| `@nestjs/testing` | 12.1.3 | 0 | 6 | 2 | 0 |
| `@nestjs/cli` | 12.0.8 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.4 | 0 | 1 | 0 | 0 |
| `vitest` | 5.0.4 | 0 | 1 | 0 | 0 |
| `@nestjs/microservices` | 12.1.3 | 0 | 0 | 0 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **135** | **7** | **24** |

<details>
<summary>Results by rule (25 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONTEXT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/execution-context-host.ts#L38-L55) | 0 | 0 | 0 | 4 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 3 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 6 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 6 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 9 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 17 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 1 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 11 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 16 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 11 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 16 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 11 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 7 | 0 | 9 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 11 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 16 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/microservices`, `@nestjs/swagger`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 20 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint-react/eslint-plugin`, `@eslint/js`, `@ianvs/prettier-plugin-sort-imports`, `@nestjs/schematics`, `@testing-library/dom`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `jsdom`, `lerna`, `prettier`, `simple-git-hooks`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ur-apps/common.git
cd common
git checkout d19f19a8f26e191ebb5942f40dc3a4f21e43c97a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
