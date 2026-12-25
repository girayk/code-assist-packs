# HoangNguyen0403/agent-skills-standard

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [HoangNguyen0403/agent-skills-standard](https://github.com/HoangNguyen0403/agent-skills-standard) |
| Commit | [`8366015`](https://github.com/HoangNguyen0403/agent-skills-standard/tree/8366015d4c6f273b2e0bac900e3b714ae42c009c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 722 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,388 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 1,043 | The code follows the rule |
| Open | 39 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 305 | The rule does not concern this place or the installed version |
| **Total** | **1,388** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [HoangNguyen0403__agent-skills-standard.csv](HoangNguyen0403__agent-skills-standard.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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

- [server/src/core/interceptors/transform.interceptor.ts:8](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/core/interceptors/transform.interceptor.ts#L8)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 21 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 12 | Another function builds it. |
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **39** | |

<details>
<summary>All 39 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [server/src/core/filters/global-exception.filter.ts:25](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/core/filters/global-exception.filter.ts#L25) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [server/src/feedback/feedback.service.ts:21](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/feedback/feedback.service.ts#L21) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [server/src/health/health.controller.ts:17](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/health/health.controller.ts#L17) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [server/src/health/health.controller.ts:18](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/health/health.controller.ts#L18) | Unsupported or implicit key |
| 5 | `NEST-DI-009` | [server/src/core/filters/global-exception.filter.ts:25](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/core/filters/global-exception.filter.ts#L25) | Unsupported or implicit key |
| 6 | `NEST-GLOBAL-001` | [server/src/app.module.ts:31](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/app.module.ts#L31) | Unresolved shared registration |
| 7 | `NEST-GLOBAL-002` | [server/src/app.module.ts:31](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/app.module.ts#L31) | Unresolved shared registration |
| 8 | `NEST-GLOBAL-003` | [server/src/app.module.ts:31](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/app.module.ts#L31) | Unresolved shared registration |
| 9 | `NEST-HEALTH-002` | [server/src/health/health.controller.ts:29](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/health/health.controller.ts#L29) | Unresolved unit value |
| 10 | `NEST-MOD-001` | [server/src/app.module.ts:11](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/app.module.ts#L11) | Unresolved import marker |
| 11 | `NEST-MOD-001` | [server/src/app.module.ts:14](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/app.module.ts#L14) | Unresolved import marker |
| 12 | `NEST-MOD-001` | [server/src/core/core.module.ts:10](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/core/core.module.ts#L10) | Unresolved import marker |
| 13 | `NEST-MOD-001` | [server/src/feedback/feedback.module.ts:7](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/feedback/feedback.module.ts#L7) | Unresolved import marker |
| 14 | `NEST-MOD-001` | [server/src/health/health.module.ts:6](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/health/health.module.ts#L6) | Unresolved import marker |
| 15 | `NEST-MOD-002` | [server/src/app.module.ts:11](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/app.module.ts#L11) | Unresolved import marker |
| 16 | `NEST-MOD-002` | [server/src/app.module.ts:14](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/app.module.ts#L14) | Unresolved import marker |
| 17 | `NEST-MOD-002` | [server/src/core/core.module.ts:10](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/core/core.module.ts#L10) | Unresolved import marker |
| 18 | `NEST-MOD-002` | [server/src/feedback/feedback.module.ts:7](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/feedback/feedback.module.ts#L7) | Unresolved import marker |
| 19 | `NEST-MOD-002` | [server/src/health/health.module.ts:6](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/health/health.module.ts#L6) | Unresolved import marker |
| 20 | `NEST-MOD-003` | [server/src/app.module.ts:11](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/app.module.ts#L11) | Unresolved import marker |
| 21 | `NEST-MOD-003` | [server/src/app.module.ts:14](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/app.module.ts#L14) | Unresolved import marker |
| 22 | `NEST-MOD-003` | [server/src/core/core.module.ts:10](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/core/core.module.ts#L10) | Unresolved import marker |
| 23 | `NEST-MOD-003` | [server/src/feedback/feedback.module.ts:7](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/feedback/feedback.module.ts#L7) | Unresolved import marker |
| 24 | `NEST-MOD-003` | [server/src/health/health.module.ts:6](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/health/health.module.ts#L6) | Unresolved import marker |
| 25 | `NEST-MOD-004` | [server/src/app.module.ts:11](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/app.module.ts#L11) | Unresolved collection entry |
| 26 | `NEST-MOD-004` | [server/src/app.module.ts:14](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/app.module.ts#L14) | Unresolved collection entry |
| 27 | `NEST-MOD-004` | [server/src/core/core.module.ts:10](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/core/core.module.ts#L10) | Unresolved collection entry |
| 28 | `NEST-MOD-004` | [server/src/feedback/feedback.module.ts:7](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/feedback/feedback.module.ts#L7) | Unresolved collection entry |
| 29 | `NEST-MOD-004` | [server/src/health/health.module.ts:6](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/health/health.module.ts#L6) | Unresolved collection entry |
| 30 | `NEST-MOD-005` | [server/src/app.module.ts:11](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/app.module.ts#L11) | Unresolved collection entry |
| 31 | `NEST-MOD-005` | [server/src/app.module.ts:14](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/app.module.ts#L14) | Unresolved collection entry |
| 32 | `NEST-MOD-005` | [server/src/core/core.module.ts:10](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/core/core.module.ts#L10) | Unresolved collection entry |
| 33 | `NEST-MOD-005` | [server/src/feedback/feedback.module.ts:7](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/feedback/feedback.module.ts#L7) | Unresolved collection entry |
| 34 | `NEST-MOD-005` | [server/src/health/health.module.ts:6](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/health/health.module.ts#L6) | Unresolved collection entry |
| 35 | `NEST-OAS-006` | [server/src/main.ts:52](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/main.ts#L52) | A condition decides whether @nestjs/swagger#SwaggerModule.setup runs |
| 36 | `NEST-PIPE-002` | [server/src/main.ts:35](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/main.ts#L35) | Unproven argument context |
| 37 | `NEST-PRV-001` | [server/src/app.module.ts:31](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/server/src/app.module.ts#L31) | Unresolved registration strategy |
| 38 | `NEXT-HANDLER-001` | [evals/value-trial/fixtures/next-app/app/api/orders/route.ts:14](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/evals/value-trial/fixtures/next-app/app/api/orders/route.ts#L14) | Unresolved result for GET |
| 39 | `NEXT-HANDLER-001` | [evals/value-trial/fixtures/next-app/app/api/orders/route.ts:17](https://github.com/HoangNguyen0403/agent-skills-standard/blob/8366015d4c6f273b2e0bac900e3b714ae42c009c/evals/value-trial/fixtures/next-app/app/api/orders/route.ts#L17) | Unresolved result flow for POST |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 596 | 0 | 0 |
| `next` | 15.5.29, 16.5.2 | 0 | 49 | 2 | 200 |
| `@testing-library/react` | 16.3.3 | 0 | 136 | 0 | 43 |
| `vitest` | 3.2.7, 5.1.2 | 0 | 128 | 0 | 1 |
| `@nestjs/core` | 10.4.22, 12.7.2 | 0 | 31 | 35 | 50 |
| `@testing-library/user-event` | 14.6.15 | 0 | 46 | 0 | 0 |
| `react` | 19.3.1 | 0 | 31 | 0 | 0 |
| `helmet` | 9.0.0 | 0 | 9 | 0 | 5 |
| `supertest` | 7.3.2 | 0 | 7 | 0 | 0 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 1 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 1 | 0 |
| `@nestjs/testing` | 12.7.2 | 0 | 1 | 0 | 0 |
| `express` | 5.3.0 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 1 | 0 | 0 | 0 |
| `vite` | 6.4.6, 8.4.4 | 0 | 1 | 0 | 0 |
| **Total** | | **1** | **1,043** | **39** | **305** |

<details>
<summary>Results by rule (114 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 2 | 0 | 3 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 1 | 4 | 2 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 4 | 1 | 2 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 3 | 5 | 2 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 3 | 5 | 2 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 3 | 5 | 2 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 3 | 5 | 2 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 3 | 5 | 2 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 4 | 0 | 2 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 2 | 0 | 3 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 2 | 1 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 0 | 7 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 0 | 7 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 0 | 7 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 0 | 7 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 83 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 3 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 2 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 83 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 8 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 2 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 1 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 0 | 0 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 3 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 2 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 2 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 2 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 1 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 4 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 28 | 0 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 5 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 2 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 2 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 2 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 8 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 21 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 42 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 42 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 42 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 0 | 0 | 1 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 3 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 4 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 42 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 10 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 9 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 1 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 8 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 8 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 10 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 29 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 91 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 5 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 2 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 7 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 8 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 4 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 67 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 91 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 64 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 351 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/core` 10.4.22 (rules cover 12.x), `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `vite` 6.4.6 (rules cover 8.x), `vitest` 3.2.7 (rules cover 5.x).
- **Version not found.** The lock file does not show a usable version of `vite`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 66 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular/core`, `@axe-core/playwright`, `@eslint/eslintrc`, `@eslint/js`, `@modelcontextprotocol/client`, `@modelcontextprotocol/express`, `@modelcontextprotocol/node`, `@modelcontextprotocol/sdk`, `@modelcontextprotocol/server`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@playwright/test`, `@resvg/resvg-js`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/express`, `@types/fs-extra`, `@types/inquirer`, `@types/jest`, `@types/js-yaml`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@vitest/coverage-v8`, `@vitest/expect`, `chrome-launcher`, `class-transformer`, `class-validator`, `commander`, `cross-fetch`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `fs-extra`, `globals`, `gpt-tokenizer`, `husky`, `inquirer`, `jest`, `jiti`, `js-yaml`, `jsdom`, `lighthouse`, `minimatch`, `nestjs-pino`, `octokit`, `parse5`, `picocolors`, `pino-http`, `pino-pretty`, `prettier`, `reflect-metadata`, `serve`, `source-map-support`, `swagger-ui-express`, `ts-jest`, `ts-loader`, `tsconfig-paths`, `tslib`, `tsup`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HoangNguyen0403/agent-skills-standard.git
cd agent-skills-standard
git checkout 8366015d4c6f273b2e0bac900e3b714ae42c009c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
