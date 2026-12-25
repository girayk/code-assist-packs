# EhTagTranslation/Editor

The scan reported 7 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [EhTagTranslation/Editor](https://github.com/EhTagTranslation/Editor) |
| Commit | [`edd90f3`](https://github.com/EhTagTranslation/Editor/tree/edd90f3e7483c4d6bed4930ce181543d74b46ce4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 131 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 412 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 7 | Code Assist found that the code breaks the rule |
| Passed | 361 | The code follows the rule |
| Open | 42 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **412** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [EhTagTranslation__Editor.csv](EhTagTranslation__Editor.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 7 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script: 6, Confirmed by reading the code: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 7 places</summary>

- [src/browser/app/editor/editor.component.ts:5](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/browser/app/editor/editor.component.ts#L5)
- [src/browser/app/list/list.component.ts:5](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/browser/app/list/list.component.ts#L5)
- [src/browser/services/eh-tag-connector.service.ts:4](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/browser/services/eh-tag-connector.service.ts#L4)
- [src/browser/services/github-oauth.service.ts:6](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/browser/services/github-oauth.service.ts#L6)
- [src/browser/services/github-release.service.ts:7](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/browser/services/github-release.service.ts#L7)
- [src/server/app/etag.interceptor.ts:11](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/app/etag.interceptor.ts#L11)
- [src/server/app/logger.interceptor.ts:10](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/app/logger.interceptor.ts#L10)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 26 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 14 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 2 | Another function builds it. |
| **Total** | **42** | |

<details>
<summary>All 42 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [src/shared/ehentai/http/core.ts:13](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/shared/ehentai/http/core.ts#L13) | Cannot verify axios#default.request baseUrl, withXsrfToken |
| 2 | `AXIOS-008` | [src/shared/ehentai/http/core.ts:13](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/shared/ehentai/http/core.ts#L13) | Cannot verify axios#default.request transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterce |
| 3 | `AXIOS-011` | [src/shared/ehentai/http/core.ts:13](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/shared/ehentai/http/core.ts#L13) | Cannot verify axios#default.request validateStatus |
| 4 | `NEST-DI-006` | [src/server/app/github-identity.guard.ts:20](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/app/github-identity.guard.ts#L20) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/server/app/github-identity.guard.ts:21](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/app/github-identity.guard.ts#L21) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/server/auth/auth.controller.ts:8](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/auth/auth.controller.ts#L8) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/server/auth/auth.service.ts:12](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/auth/auth.service.ts#L12) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/server/auth/auth.service.ts:13](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/auth/auth.service.ts#L13) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/server/database/database-badge.controller.ts:12](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/database/database-badge.controller.ts#L12) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/server/database/database.controller.ts:58](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/database/database.controller.ts#L58) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/server/database/database.service.ts:26](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/database/database.service.ts#L26) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/server/database/database.service.ts:27](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/database/database.service.ts#L27) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/server/octokit/octokit.controller.ts:14](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/octokit/octokit.controller.ts#L14) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/server/octokit/octokit.service.ts:21](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/octokit/octokit.service.ts#L21) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/server/tools/tools.controller.ts:17](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/tools/tools.controller.ts#L17) | Unsupported or implicit key |
| 16 | `NEST-DI-009` | [src/server/app/github-identity.guard.ts:20](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/app/github-identity.guard.ts#L20) | Unsupported or implicit key |
| 17 | `NEST-DI-009` | [src/server/app/github-identity.guard.ts:21](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/app/github-identity.guard.ts#L21) | Unsupported or implicit key |
| 18 | `NEST-DI-009` | [src/server/auth/auth.controller.ts:8](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/auth/auth.controller.ts#L8) | Unsupported or implicit key |
| 19 | `NEST-DI-009` | [src/server/auth/auth.service.ts:13](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/auth/auth.service.ts#L13) | Unsupported or implicit key |
| 20 | `NEST-DI-009` | [src/server/database/database-badge.controller.ts:12](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/database/database-badge.controller.ts#L12) | Unsupported or implicit key |
| 21 | `NEST-DI-009` | [src/server/database/database.controller.ts:58](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/database/database.controller.ts#L58) | Unsupported or implicit key |
| 22 | `NEST-DI-009` | [src/server/database/database.service.ts:27](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/database/database.service.ts#L27) | Unsupported or implicit key |
| 23 | `NEST-DI-009` | [src/server/octokit/octokit.controller.ts:14](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/octokit/octokit.controller.ts#L14) | Unsupported or implicit key |
| 24 | `NEST-DI-009` | [src/server/tools/tools.controller.ts:17](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/tools/tools.controller.ts#L17) | Unsupported or implicit key |
| 25 | `NEST-GLOBAL-001` | [src/server/app/app.module.ts:26](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/app/app.module.ts#L26) | Unresolved shared registration |
| 26 | `NEST-GLOBAL-002` | [src/server/app/app.module.ts:26](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/app/app.module.ts#L26) | Unresolved shared registration |
| 27 | `NEST-GLOBAL-003` | [src/server/app/app.module.ts:26](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/app/app.module.ts#L26) | Unresolved shared registration |
| 28 | `NEST-MOD-001` | [src/server/app/app.module.ts:13](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/app/app.module.ts#L13) | Unresolved import marker |
| 29 | `NEST-MOD-002` | [src/server/app/app.module.ts:13](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/app/app.module.ts#L13) | Unresolved import marker |
| 30 | `NEST-MOD-003` | [src/server/app/app.module.ts:13](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/app/app.module.ts#L13) | Unresolved import marker |
| 31 | `NEST-MOD-004` | [src/server/app/app.module.ts:13](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/app/app.module.ts#L13) | Unresolved collection entry |
| 32 | `NEST-MOD-005` | [src/server/app/app.module.ts:13](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/app/app.module.ts#L13) | Unresolved collection entry |
| 33 | `NEST-VALIDATE-002` | [src/server/app/app.module.ts:17](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/app/app.module.ts#L17) | Unresolved argument of @nestjs/common#ValidationPipe |
| 34 | `RXJS-007` | [src/browser/app/editor/editor.component.ts:410](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/browser/app/editor/editor.component.ts#L410) | Unresolved argument of rxjs#lastValueFrom |
| 35 | `RXJS-007` | [src/browser/app/editor/editor.component.ts:411](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/browser/app/editor/editor.component.ts#L411) | A condition decides whether rxjs#lastValueFrom runs |
| 36 | `RXJS-007` | [src/browser/app/editor/editor.component.ts:412](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/browser/app/editor/editor.component.ts#L412) | A condition decides whether rxjs#lastValueFrom runs |
| 37 | `RXJS-008` | [src/browser/services/eh-tag-connector.service.ts:17](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/browser/services/eh-tag-connector.service.ts#L17) | A condition decides whether rxjs#throwError runs |
| 38 | `RXJS-008` | [src/browser/services/github-oauth.service.ts:81](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/browser/services/github-oauth.service.ts#L81) | A condition decides whether rxjs#throwError runs |
| 39 | `RXJS-008` | [src/server/app/etag.interceptor.ts:89](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/src/server/app/etag.interceptor.ts#L89) | A condition decides whether rxjs#throwError runs |
| 40 | `SUPERTEST-009` | [test/server/e2e.test.js:45](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/test/server/e2e.test.js#L45) | The surrounding test expects an error |
| 41 | `SUPERTEST-009` | [test/server/e2e.test.js:53](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/test/server/e2e.test.js#L53) | The surrounding test expects an error |
| 42 | `SUPERTEST-009` | [test/server/e2e.test.js:114](https://github.com/EhTagTranslation/Editor/blob/edd90f3e7483c4d6bed4930ce181543d74b46ce4/test/server/e2e.test.js#L114) | The surrounding test expects an error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 253 | 3 | 0 |
| `@nestjs/core` | 12.7.3 | 0 | 65 | 30 | 0 |
| `react` | 19.3.1 | 0 | 21 | 0 | 0 |
| `rxjs` | 7.8.2 | 7 | 5 | 6 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 6 | 0 | 1 |
| `axios` | 1.22.0 | 0 | 1 | 3 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/testing` | 12.7.3 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 0 | 1 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.7.3 | 0 | 0 | 0 | 0 |
| **Total** | | **7** | **361** | **42** | **2** |

<details>
<summary>Results by rule (49 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 1 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 5 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 12 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 3 | 9 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 7 | 1 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 7 | 1 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 7 | 1 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 7 | 1 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 7 | 1 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 2 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 4 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 3 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 9 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 11 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 4 | 3 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 3 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 7 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 39 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 118 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 39 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 56 | 3 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/platform-fastify` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 53 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@actions/core`, `@actions/exec`, `@actions/http-client`, `@commander-js/extra-typings`, `@eslint/js`, `@fastify/compress`, `@fastify/static`, `@jest/globals`, `@nestjs/common`, `@octokit/auth-app`, `@octokit/auth-oauth-app`, `@octokit/request-error`, `@octokit/rest`, `@radix-ui/react-select`, `@radix-ui/react-tooltip`, `@tanstack/react-virtual`, `@types/cli-color`, `@types/fs-extra`, `@types/jest`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/supertest`, `class-transformer`, `class-validator`, `cli-color`, `commander`, `dotenv`, `esbuild`, `escape-string-regexp`, `eslint`, `eslint-config-prettier`, `fflate`, `fs-extra`, `idb-keyval`, `jest`, `jest-to-match-shape-of`, `js-yaml`, `lazysizes`, `linkify-it`, `markdown-it`, `node-cache`, `parse5`, `prettier`, `reflect-metadata`, `rimraf`, `sass`, `simple-git`, `ts-jest`, `tslib`, `type-fest`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/EhTagTranslation/Editor.git
cd Editor
git checkout edd90f3e7483c4d6bed4930ce181543d74b46ce4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
