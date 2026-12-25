# luomus/lajistore

The scan reported 16 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [luomus/lajistore](https://github.com/luomus/lajistore) |
| Commit | [`b27f49b`](https://github.com/luomus/lajistore/tree/b27f49be9a6d956e292fa577b25054c76876bddc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 336 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 165 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 16 | Code Assist found that the code breaks the rule |
| Passed | 61 | The code follows the rule |
| Open | 78 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 10 | The rule does not concern this place or the installed version |
| **Total** | **165** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [luomus__lajistore.csv](luomus__lajistore.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 16 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 16 places</summary>

- [apps/store-cli/src/commands/cache.command.ts:13](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-cli/src/commands/cache.command.ts#L13)
- [apps/store-cli/src/services/laji-api.service.ts:3](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-cli/src/services/laji-api.service.ts#L3)
- [apps/store-worker/src/app/services/laji-api.service.ts:3](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/laji-api.service.ts#L3)
- [libs/store/api-core/src/lib/interceptor/content.interceptor.ts:9](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/api-core/src/lib/interceptor/content.interceptor.ts#L9)
- [libs/store/api-core/src/lib/interceptor/patch.interceptor.ts:9](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/api-core/src/lib/interceptor/patch.interceptor.ts#L9)
- [libs/store/api-core/src/lib/interceptor/timer.interceptor.ts:8](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/api-core/src/lib/interceptor/timer.interceptor.ts#L8)
- [libs/store/api-core/src/lib/interceptor/validator.interceptor.ts:8](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/api-core/src/lib/interceptor/validator.interceptor.ts#L8)
- [libs/store/api-core/src/lib/services/api-util-service.ts:3](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/api-core/src/lib/services/api-util-service.ts#L3)
- [libs/store/core/src/lib/store.service.ts:16](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/core/src/lib/store.service.ts#L16)
- [libs/store/generate/src/lib/generate/abstract-generate.service.ts:1](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/generate/src/lib/generate/abstract-generate.service.ts#L1)
- [libs/store/generate/src/lib/generate/abstract-schema-generate.service.ts:2](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/generate/src/lib/generate/abstract-schema-generate.service.ts#L2)
- [libs/store/generate/src/lib/generate/generate-interface-or-class.service.ts:8](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/generate/src/lib/generate/generate-interface-or-class.service.ts#L8)
- [libs/store/search/src/lib/store-search.service.ts:18](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/search/src/lib/store-search.service.ts#L18)
- [libs/store/shared/src/lib/services/file.service.ts:5](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/shared/src/lib/services/file.service.ts#L5)
- [libs/store/shared/src/lib/services/id.service.ts:2](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/shared/src/lib/services/id.service.ts#L2)
- [libs/store/shared/src/lib/services/json-schema.service.ts:3](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/shared/src/lib/services/json-schema.service.ts#L3)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 31 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 27 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 10 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| An export or result cannot be read | 10 | Another function builds it. |
| **Total** | **78** | |

<details>
<summary>All 78 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-AXIOS-003` | [apps/store-cli/src/services/laji-api.service.ts:25](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-cli/src/services/laji-api.service.ts#L25) | Unresolved argument of @nestjs/axios#HttpService |
| 2 | `NEST-AXIOS-003` | [apps/store-worker/src/app/services/laji-api.service.ts:34](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/laji-api.service.ts#L34) | Unresolved argument of @nestjs/axios#HttpService |
| 3 | `NEST-AXIOS-003` | [libs/laji/client/src/lib/laji-api.service.ts:69](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/laji/client/src/lib/laji-api.service.ts#L69) | Unresolved argument of @nestjs/axios#HttpService |
| 4 | `NEST-AXIOS-003` | [libs/laji/client/src/lib/laji-api.service.ts:82](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/laji/client/src/lib/laji-api.service.ts#L82) | Unresolved argument of @nestjs/axios#HttpService |
| 5 | `NEST-AXIOS-003` | [libs/laji/client/src/lib/laji-api.service.ts:94](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/laji/client/src/lib/laji-api.service.ts#L94) | Unresolved argument of @nestjs/axios#HttpService |
| 6 | `NEST-AXIOS-003` | [libs/store/shared/src/lib/services/json-schema.service.ts:183](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/shared/src/lib/services/json-schema.service.ts#L183) | Unresolved argument of @nestjs/axios#HttpService |
| 7 | `NEST-DI-006` | [apps/store-api/src/app/document/document.controller.ts:49](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/document/document.controller.ts#L49) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [apps/store-api/src/app/utility/utility.controller.ts:11](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/utility/utility.controller.ts#L11) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [apps/store-api/src/app/utility/utility.controller.ts:12](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/utility/utility.controller.ts#L12) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [apps/store-api/src/app/utility/utility.controller.ts:13](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/utility/utility.controller.ts#L13) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [apps/store-worker/src/app/controllers/warehouse.controller.ts:10](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/controllers/warehouse.controller.ts#L10) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [apps/store-worker/src/app/services/data-warehouse.service.ts:74](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/data-warehouse.service.ts#L74) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [apps/store-worker/src/app/services/data-warehouse.service.ts:75](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/data-warehouse.service.ts#L75) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [apps/store-worker/src/app/services/data-warehouse.service.ts:76](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/data-warehouse.service.ts#L76) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [apps/store-worker/src/app/services/data-warehouse.service.ts:77](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/data-warehouse.service.ts#L77) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [apps/store-worker/src/app/services/laji-api-token.service.ts:11](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/laji-api-token.service.ts#L11) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [apps/store-worker/src/app/services/laji-api-token.service.ts:13](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/laji-api-token.service.ts#L13) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [apps/store-worker/src/app/services/laji-api.service.ts:20](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/laji-api.service.ts#L20) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [apps/store-worker/src/app/services/laji-api.service.ts:21](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/laji-api.service.ts#L21) | Unsupported or implicit key |
| 20 | `NEST-DI-009` | [apps/store-worker/src/app/controllers/warehouse.controller.ts:10](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/controllers/warehouse.controller.ts#L10) | Unsupported or implicit key |
| 21 | `NEST-DI-009` | [apps/store-worker/src/app/services/data-warehouse.service.ts:74](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/data-warehouse.service.ts#L74) | Unsupported or implicit key |
| 22 | `NEST-DI-009` | [apps/store-worker/src/app/services/data-warehouse.service.ts:76](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/data-warehouse.service.ts#L76) | Unsupported or implicit key |
| 23 | `NEST-DI-009` | [apps/store-worker/src/app/services/data-warehouse.service.ts:77](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/data-warehouse.service.ts#L77) | Unsupported or implicit key |
| 24 | `NEST-DI-009` | [apps/store-worker/src/app/services/laji-api-token.service.ts:13](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/laji-api-token.service.ts#L13) | Unsupported or implicit key |
| 25 | `NEST-DI-009` | [apps/store-worker/src/app/services/laji-api.service.ts:20](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/laji-api.service.ts#L20) | Unsupported or implicit key |
| 26 | `NEST-GUARD-001` | [apps/store-api/src/app/document/document.controller.ts:46](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/document/document.controller.ts#L46) | Unresolved callable member canActivate |
| 27 | `NEST-GUARD-001` | [apps/store-api/src/app/document/document.controller.ts:63](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/document/document.controller.ts#L63) | Unresolved callable member canActivate |
| 28 | `NEST-GUARD-001` | [apps/store-api/src/app/document/document.controller.ts:180](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/document/document.controller.ts#L180) | Unresolved callable member canActivate |
| 29 | `NEST-GUARD-001` | [apps/store-api/src/app/utility/utility.controller.ts:45](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/utility/utility.controller.ts#L45) | Unresolved callable member canActivate |
| 30 | `NEST-GUARD-001` | [apps/store-api/src/app/utility/utility.controller.ts:51](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/utility/utility.controller.ts#L51) | Unresolved callable member canActivate |
| 31 | `NEST-HEALTH-006` | [libs/store/search/src/lib/store-search.service.ts:74](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/search/src/lib/store-search.service.ts#L74) | Cannot verify @nestjs/terminus#HealthIndicatorService.check status |
| 32 | `NEST-INT-001` | [apps/store-api/src/app/document/document.controller.ts:47](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/document/document.controller.ts#L47) | Unresolved callable member intercept |
| 33 | `NEST-INT-001` | [apps/store-api/src/app/document/document.controller.ts:52](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/document/document.controller.ts#L52) | Unresolved callable member intercept |
| 34 | `NEST-INT-001` | [apps/store-api/src/app/document/document.controller.ts:64](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/document/document.controller.ts#L64) | Unresolved callable member intercept |
| 35 | `NEST-INT-001` | [apps/store-api/src/app/document/document.controller.ts:76](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/document/document.controller.ts#L76) | Unresolved callable member intercept |
| 36 | `NEST-INT-001` | [apps/store-api/src/app/document/document.controller.ts:181](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/document/document.controller.ts#L181) | Unresolved callable member intercept |
| 37 | `NEST-MOD-001` | [apps/store-api/src/app/store-api.module.ts:8](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/store-api.module.ts#L8) | Unresolved import marker |
| 38 | `NEST-MOD-001` | [apps/store-api/src/app/store-api.module.ts:8](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/store-api.module.ts#L8) | Unresolved import marker |
| 39 | `NEST-MOD-001` | [apps/store-worker/src/app/store-worker.module.ts:15](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/store-worker.module.ts#L15) | Unresolved import marker |
| 40 | `NEST-MOD-001` | [apps/store-worker/src/app/store-worker.module.ts:16](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/store-worker.module.ts#L16) | Unresolved import marker |
| 41 | `NEST-MOD-001` | [apps/store-worker/src/app/store-worker.module.ts:17](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/store-worker.module.ts#L17) | Unresolved import marker |
| 42 | `NEST-MOD-002` | [apps/store-api/src/app/store-api.module.ts:8](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/store-api.module.ts#L8) | Unresolved import marker |
| 43 | `NEST-MOD-002` | [apps/store-api/src/app/store-api.module.ts:8](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/store-api.module.ts#L8) | Unresolved import marker |
| 44 | `NEST-MOD-002` | [apps/store-worker/src/app/store-worker.module.ts:15](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/store-worker.module.ts#L15) | Unresolved import marker |
| 45 | `NEST-MOD-002` | [apps/store-worker/src/app/store-worker.module.ts:16](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/store-worker.module.ts#L16) | Unresolved import marker |
| 46 | `NEST-MOD-002` | [apps/store-worker/src/app/store-worker.module.ts:17](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/store-worker.module.ts#L17) | Unresolved import marker |
| 47 | `NEST-MOD-003` | [apps/store-api/src/app/store-api.module.ts:8](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/store-api.module.ts#L8) | Unresolved import marker |
| 48 | `NEST-MOD-003` | [apps/store-api/src/app/store-api.module.ts:8](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/store-api.module.ts#L8) | Unresolved import marker |
| 49 | `NEST-MOD-003` | [apps/store-worker/src/app/store-worker.module.ts:15](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/store-worker.module.ts#L15) | Unresolved import marker |
| 50 | `NEST-MOD-003` | [apps/store-worker/src/app/store-worker.module.ts:16](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/store-worker.module.ts#L16) | Unresolved import marker |
| 51 | `NEST-MOD-003` | [apps/store-worker/src/app/store-worker.module.ts:17](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/store-worker.module.ts#L17) | Unresolved import marker |
| 52 | `NEST-MOD-004` | [apps/store-api/src/app/store-api.module.ts:8](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/store-api.module.ts#L8) | Unresolved collection entry |
| 53 | `NEST-MOD-004` | [apps/store-api/src/app/store-api.module.ts:8](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/store-api.module.ts#L8) | Unresolved collection entry |
| 54 | `NEST-MOD-004` | [apps/store-worker/src/app/store-worker.module.ts:15](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/store-worker.module.ts#L15) | Unresolved collection entry |
| 55 | `NEST-MOD-004` | [apps/store-worker/src/app/store-worker.module.ts:16](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/store-worker.module.ts#L16) | Unresolved collection entry |
| 56 | `NEST-MOD-004` | [apps/store-worker/src/app/store-worker.module.ts:17](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/store-worker.module.ts#L17) | Unresolved collection entry |
| 57 | `NEST-MOD-005` | [apps/store-api/src/app/store-api.module.ts:8](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/store-api.module.ts#L8) | Unresolved collection entry |
| 58 | `NEST-MOD-005` | [apps/store-api/src/app/store-api.module.ts:8](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/store-api.module.ts#L8) | Unresolved collection entry |
| 59 | `NEST-MOD-005` | [apps/store-worker/src/app/store-worker.module.ts:15](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/store-worker.module.ts#L15) | Unresolved collection entry |
| 60 | `NEST-MOD-005` | [apps/store-worker/src/app/store-worker.module.ts:16](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/store-worker.module.ts#L16) | Unresolved collection entry |
| 61 | `NEST-MOD-005` | [apps/store-worker/src/app/store-worker.module.ts:17](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/store-worker.module.ts#L17) | Unresolved collection entry |
| 62 | `NEST-MS-001` | [apps/store-worker/src/app/controllers/warehouse.controller.ts:12](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/controllers/warehouse.controller.ts#L12) | Unresolved participant handler ownership |
| 63 | `NEST-MS-001` | [apps/store-worker/src/app/controllers/warehouse.controller.ts:20](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/controllers/warehouse.controller.ts#L20) | Unresolved participant handler ownership |
| 64 | `NEST-TEST-001` | [apps/store-api/src/app/document/document.controller.spec.ts:12](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/document/document.controller.spec.ts#L12) | Unresolved lookup lifetime |
| 65 | `NEST-TEST-001` | [apps/store-api/src/app/document/document.controller.spec.ts:12](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-api/src/app/document/document.controller.spec.ts#L12) | Unresolved lookup lifetime |
| 66 | `RXJS-007` | [apps/store-worker/src/app/services/data-warehouse.service.ts:162](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/data-warehouse.service.ts#L162) | A condition decides whether rxjs#lastValueFrom runs |
| 67 | `RXJS-007` | [apps/store-worker/src/app/services/data-warehouse.service.ts:203](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/data-warehouse.service.ts#L203) | A condition decides whether rxjs#lastValueFrom runs |
| 68 | `RXJS-007` | [apps/store-worker/src/app/services/data-warehouse.service.ts:210](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/data-warehouse.service.ts#L210) | A condition decides whether rxjs#lastValueFrom runs |
| 69 | `RXJS-007` | [apps/store-worker/src/app/services/data-warehouse.service.ts:223](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/data-warehouse.service.ts#L223) | A condition decides whether rxjs#lastValueFrom runs |
| 70 | `RXJS-007` | [apps/store-worker/src/app/services/data-warehouse.service.ts:230](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/data-warehouse.service.ts#L230) | A condition decides whether rxjs#lastValueFrom runs |
| 71 | `RXJS-007` | [libs/store/generate/src/lib/generate/abstract-generate.service.ts:34](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/generate/src/lib/generate/abstract-generate.service.ts#L34) | A condition decides whether rxjs#lastValueFrom runs |
| 72 | `RXJS-007` | [libs/store/shared/src/lib/services/json-ld.service.ts:27](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/shared/src/lib/services/json-ld.service.ts#L27) | A condition decides whether rxjs#lastValueFrom runs |
| 73 | `RXJS-007` | [libs/store/shared/src/lib/services/json-schema.service.ts:126](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/shared/src/lib/services/json-schema.service.ts#L126) | A condition decides whether rxjs#lastValueFrom runs |
| 74 | `RXJS-008` | [libs/store/api-core/src/lib/interceptor/timer.interceptor.ts:27](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/api-core/src/lib/interceptor/timer.interceptor.ts#L27) | Unresolved argument of rxjs#throwError |
| 75 | `RXJS-008` | [libs/store/api-core/src/lib/services/api-util-service.ts:12](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/api-core/src/lib/services/api-util-service.ts#L12) | Unresolved argument of rxjs#throwError |
| 76 | `TYPEORM-011` | [apps/store-worker/src/app/services/laji-api-token.service.ts:35](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/apps/store-worker/src/app/services/laji-api-token.service.ts#L35) | Unresolved argument of typeorm#DataSource |
| 77 | `TYPEORM-011` | [libs/store/database/src/lib/document/document.repository.ts:181](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/database/src/lib/document/document.repository.ts#L181) | Unresolved argument of typeorm#DataSource |
| 78 | `TYPEORM-011` | [libs/store/database/src/lib/document/document.repository.ts:187](https://github.com/luomus/lajistore/blob/b27f49be9a6d956e292fa577b25054c76876bddc/libs/store/database/src/lib/document/document.repository.ts#L187) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.1.2 | 0 | 16 | 54 | 0 |
| `rxjs` | 7.8.2 | 16 | 39 | 10 | 0 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 8 |
| `@nestjs/testing` | 12.1.2 | 0 | 5 | 2 | 0 |
| `@nestjs/axios` | 12.0.1 | 0 | 0 | 6 | 0 |
| `@nestjs/microservices` | 12.1.2 | 0 | 0 | 2 | 2 |
| `typeorm` | 1.1.2 | 0 | 0 | 3 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 1 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 1 | 0 |
| `@nestjs/cache-manager` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/cli` | 12.0.8 | 0 | 0 | 0 | 0 |
| `@nestjs/graphql` | 14.0.3 | 0 | 0 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.2 | 0 | 0 | 0 | 0 |
| `axios` | 1.20.0 | 0 | 0 | 0 | 0 |
| `graphql` | 16.14.2 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `supertest` | 6.3.4 | 0 | 0 | 0 | 0 |
| **Total** | | **16** | **61** | **78** | **10** |

<details>
<summary>Results by rule (31 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 2 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 0 | 6 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 2 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 13 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 7 | 6 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 5 | 0 |
| [`NEST-HEALTH-006`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-indicator-session.ts#L32-L40) | 0 | 0 | 1 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 5 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 5 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 5 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 5 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 5 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 5 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 4 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 3 | 0 | 0 |
| [`NEST-MS-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/microservices/microservices-module.ts#L76-L112) | 0 | 0 | 2 | 0 |
| [`NEST-MS-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/microservices/exceptions/rpc-exceptions-handler.ts#L31-L69) | 0 | 0 | 0 | 2 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 1 | 0 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 2 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 3 | 0 | 0 |
| [`RXJS-001`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/pluck.ts#L89-L93) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 38 | 8 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 0 | 2 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 16 | 0 | 0 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 3 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `graphql` 16.14.2 (rules cover 17.x), `ioredis` 5.11.1 (rules cover 6.x), `supertest` 6.3.4 (rules cover 7.x).
- **No matching code.** The rules for `@nestjs/cache-manager`, `@nestjs/cli`, `@nestjs/graphql`, `@nestjs/typeorm`, `axios`, `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 75 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/client`, `@elastic/elasticsearch`, `@nestjs/common`, `@nestjs/elasticsearch`, `@nestjs/platform-express`, `@nestjs/schematics`, `@nx/cypress`, `@nx/eslint`, `@nx/eslint-plugin`, `@nx/jest`, `@nx/js`, `@nx/nest`, `@nx/node`, `@nx/webpack`, `@nx/workspace`, `@strest/cli`, `@types/bcrypt`, `@types/cache-manager`, `@types/express`, `@types/isomorphic-fetch`, `@types/jest`, `@types/json-schema`, `@types/jsonld`, `@types/node`, `@types/rdflib`, `@types/supertest`, `@types/uuid`, `@types/yargs`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `ajv`, `ajv-formats`, `amqp-connection-manager`, `amqplib`, `apollo-server-express`, `bcrypt`, `cache-manager`, `cypress`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-cypress`, `eslint-plugin-import`, `fast-json-patch`, `graphql-http`, `graphql-tag`, `graphql-tools`, `isomorphic-fetch`, `jest`, `jest-environment-node`, `jest-util`, `json-schema-to-typescript`, `jsonc-eslint-parser`, `jsonld`, `nest-commander`, `nx`, `openapi-to-graphql`, `openapi-types`, `ora`, `oracledb`, `prettier`, `rdflib`, `reflect-metadata`, `rimraf`, `solid-auth-cli`, `solid-auth-client`, `swagger-ui-express`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tslib`, `tslint`, `typescript`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/luomus/lajistore.git
cd lajistore
git checkout b27f49be9a6d956e292fa577b25054c76876bddc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
