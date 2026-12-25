# rubenpad/magasin

The scan reported no problems. 95 of the 188 checks stayed open.

| | |
|---|---|
| Project | [rubenpad/magasin](https://github.com/rubenpad/magasin) |
| Commit | [`e91e45a`](https://github.com/rubenpad/magasin/tree/e91e45a142d102ad6e187d431cfd29f47777cf2d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 54 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 188 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 93 | The code follows the rule |
| Open | 95 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **188** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [rubenpad__magasin.csv](rubenpad__magasin.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 36 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 36 | Another function builds it. |
| A value cannot be read with certainty | 23 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **95** | |

<details>
<summary>All 95 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CONFIG-005` | [src/shared/infrastructure/configuration/configuration.module.ts:7](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/configuration.module.ts#L7) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 2 | `NEST-DI-006` | [src/find-closest-store/domain/service/findClosestStoreService.ts:34](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/find-closest-store/domain/service/findClosestStoreService.ts#L34) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [src/find-closest-store/infrastructure/adapters/out/persistence/storeRepositoryAdapter.ts:10](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/find-closest-store/infrastructure/adapters/out/persistence/storeRepositoryAdapter.ts#L10) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/find-closest-store/infrastructure/adapters/out/queue/bullStoreSearchRequestPublisher.ts:17](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/find-closest-store/infrastructure/adapters/out/queue/bullStoreSearchRequestPublisher.ts#L17) | Unsupported or implicit key |
| 5 | `NEST-DI-006` | [src/find-closest-store/infrastructure/adapters/out/queue/bullStoreSearchRequestPublisher.ts:18](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/find-closest-store/infrastructure/adapters/out/queue/bullStoreSearchRequestPublisher.ts#L18) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/shared/infrastructure/adapters/in/health/healthController.ts:7](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/adapters/in/health/healthController.ts#L7) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/shared/infrastructure/adapters/in/health/healthController.ts:8](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/adapters/in/health/healthController.ts#L8) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/shared/infrastructure/adapters/out/MetricsAdapter.ts:7](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/adapters/out/MetricsAdapter.ts#L7) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/store-search-request/infrastructure/adapters/in/storeSearchRequestListener.ts:19](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/store-search-request/infrastructure/adapters/in/storeSearchRequestListener.ts#L19) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/store-search-request/infrastructure/adapters/in/storeSearchRequestListener.ts:22](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/store-search-request/infrastructure/adapters/in/storeSearchRequestListener.ts#L22) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/store-search-request/infrastructure/adapters/out/persistence/storeSearchRequestRepositoryAdapter.ts:9](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/store-search-request/infrastructure/adapters/out/persistence/storeSearchRequestRepositoryAdapter.ts#L9) | Unsupported or implicit key |
| 12 | `NEST-DI-009` | [src/find-closest-store/domain/service/findClosestStoreService.ts:34](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/find-closest-store/domain/service/findClosestStoreService.ts#L34) | Unsupported or implicit key |
| 13 | `NEST-DI-009` | [src/find-closest-store/infrastructure/adapters/out/persistence/storeRepositoryAdapter.ts:10](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/find-closest-store/infrastructure/adapters/out/persistence/storeRepositoryAdapter.ts#L10) | Unsupported or implicit key |
| 14 | `NEST-DI-009` | [src/find-closest-store/infrastructure/adapters/out/queue/bullStoreSearchRequestPublisher.ts:17](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/find-closest-store/infrastructure/adapters/out/queue/bullStoreSearchRequestPublisher.ts#L17) | Unsupported or implicit key |
| 15 | `NEST-DI-009` | [src/find-closest-store/infrastructure/adapters/out/queue/bullStoreSearchRequestPublisher.ts:18](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/find-closest-store/infrastructure/adapters/out/queue/bullStoreSearchRequestPublisher.ts#L18) | Unsupported or implicit key |
| 16 | `NEST-DI-009` | [src/shared/infrastructure/adapters/out/MetricsAdapter.ts:7](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/adapters/out/MetricsAdapter.ts#L7) | Unsupported or implicit key |
| 17 | `NEST-DI-009` | [src/store-search-request/infrastructure/adapters/out/persistence/storeSearchRequestRepositoryAdapter.ts:9](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/store-search-request/infrastructure/adapters/out/persistence/storeSearchRequestRepositoryAdapter.ts#L9) | Unsupported or implicit key |
| 18 | `NEST-FILTER-001` | [src/find-closest-store/infrastructure/adapters/in/http/findClosestStoreController.ts:12](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/find-closest-store/infrastructure/adapters/in/http/findClosestStoreController.ts#L12) | Unproven argument context |
| 19 | `NEST-MOD-001` | [src/app.module.ts:12](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/app.module.ts#L12) | Unresolved import marker |
| 20 | `NEST-MOD-001` | [src/app.module.ts:19](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/app.module.ts#L19) | Unresolved import marker |
| 21 | `NEST-MOD-001` | [src/app.module.ts:22](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/app.module.ts#L22) | Unresolved import marker |
| 22 | `NEST-MOD-001` | [src/shared/infrastructure/configuration/configuration.module.ts:7](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/configuration.module.ts#L7) | Unresolved import marker |
| 23 | `NEST-MOD-001` | [src/shared/infrastructure/configuration/configuration.module.ts:7](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/configuration.module.ts#L7) | Unresolved import marker |
| 24 | `NEST-MOD-001` | [src/shared/infrastructure/configuration/database.module.ts:10](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/database.module.ts#L10) | Unresolved import marker |
| 25 | `NEST-MOD-001` | [src/shared/infrastructure/configuration/database.module.ts:10](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/database.module.ts#L10) | Unresolved import marker |
| 26 | `NEST-MOD-001` | [src/shared/infrastructure/queue/queue.module.ts:8](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L8) | Unresolved import marker |
| 27 | `NEST-MOD-001` | [src/shared/infrastructure/queue/queue.module.ts:8](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L8) | Unresolved import marker |
| 28 | `NEST-MOD-001` | [src/shared/infrastructure/queue/queue.module.ts:18](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L18) | Unresolved import marker |
| 29 | `NEST-MOD-001` | [src/shared/infrastructure/queue/queue.module.ts:18](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L18) | Unresolved import marker |
| 30 | `NEST-MOD-001` | [src/worker.module.ts:8](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/worker.module.ts#L8) | Unresolved import marker |
| 31 | `NEST-MOD-002` | [src/app.module.ts:12](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/app.module.ts#L12) | Unresolved import marker |
| 32 | `NEST-MOD-002` | [src/app.module.ts:19](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/app.module.ts#L19) | Unresolved import marker |
| 33 | `NEST-MOD-002` | [src/app.module.ts:22](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/app.module.ts#L22) | Unresolved import marker |
| 34 | `NEST-MOD-002` | [src/shared/infrastructure/configuration/configuration.module.ts:7](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/configuration.module.ts#L7) | Unresolved import marker |
| 35 | `NEST-MOD-002` | [src/shared/infrastructure/configuration/configuration.module.ts:7](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/configuration.module.ts#L7) | Unresolved import marker |
| 36 | `NEST-MOD-002` | [src/shared/infrastructure/configuration/database.module.ts:10](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/database.module.ts#L10) | Unresolved import marker |
| 37 | `NEST-MOD-002` | [src/shared/infrastructure/configuration/database.module.ts:10](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/database.module.ts#L10) | Unresolved import marker |
| 38 | `NEST-MOD-002` | [src/shared/infrastructure/queue/queue.module.ts:8](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L8) | Unresolved import marker |
| 39 | `NEST-MOD-002` | [src/shared/infrastructure/queue/queue.module.ts:8](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L8) | Unresolved import marker |
| 40 | `NEST-MOD-002` | [src/shared/infrastructure/queue/queue.module.ts:18](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L18) | Unresolved import marker |
| 41 | `NEST-MOD-002` | [src/shared/infrastructure/queue/queue.module.ts:18](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L18) | Unresolved import marker |
| 42 | `NEST-MOD-002` | [src/worker.module.ts:8](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/worker.module.ts#L8) | Unresolved import marker |
| 43 | `NEST-MOD-003` | [src/app.module.ts:12](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/app.module.ts#L12) | Unresolved import marker |
| 44 | `NEST-MOD-003` | [src/app.module.ts:19](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/app.module.ts#L19) | Unresolved import marker |
| 45 | `NEST-MOD-003` | [src/app.module.ts:22](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/app.module.ts#L22) | Unresolved import marker |
| 46 | `NEST-MOD-003` | [src/shared/infrastructure/configuration/configuration.module.ts:7](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/configuration.module.ts#L7) | Unresolved import marker |
| 47 | `NEST-MOD-003` | [src/shared/infrastructure/configuration/configuration.module.ts:7](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/configuration.module.ts#L7) | Unresolved import marker |
| 48 | `NEST-MOD-003` | [src/shared/infrastructure/configuration/database.module.ts:10](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/database.module.ts#L10) | Unresolved import marker |
| 49 | `NEST-MOD-003` | [src/shared/infrastructure/configuration/database.module.ts:10](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/database.module.ts#L10) | Unresolved import marker |
| 50 | `NEST-MOD-003` | [src/shared/infrastructure/queue/queue.module.ts:8](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L8) | Unresolved import marker |
| 51 | `NEST-MOD-003` | [src/shared/infrastructure/queue/queue.module.ts:8](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L8) | Unresolved import marker |
| 52 | `NEST-MOD-003` | [src/shared/infrastructure/queue/queue.module.ts:18](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L18) | Unresolved import marker |
| 53 | `NEST-MOD-003` | [src/shared/infrastructure/queue/queue.module.ts:18](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L18) | Unresolved import marker |
| 54 | `NEST-MOD-003` | [src/worker.module.ts:8](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/worker.module.ts#L8) | Unresolved import marker |
| 55 | `NEST-MOD-004` | [src/app.module.ts:12](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/app.module.ts#L12) | Unresolved collection entry |
| 56 | `NEST-MOD-004` | [src/app.module.ts:19](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/app.module.ts#L19) | Unresolved collection entry |
| 57 | `NEST-MOD-004` | [src/app.module.ts:22](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/app.module.ts#L22) | Unresolved collection entry |
| 58 | `NEST-MOD-004` | [src/shared/infrastructure/configuration/configuration.module.ts:7](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/configuration.module.ts#L7) | Unresolved collection entry |
| 59 | `NEST-MOD-004` | [src/shared/infrastructure/configuration/configuration.module.ts:7](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/configuration.module.ts#L7) | Unresolved collection entry |
| 60 | `NEST-MOD-004` | [src/shared/infrastructure/configuration/database.module.ts:10](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/database.module.ts#L10) | Unresolved collection entry |
| 61 | `NEST-MOD-004` | [src/shared/infrastructure/configuration/database.module.ts:10](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/database.module.ts#L10) | Unresolved collection entry |
| 62 | `NEST-MOD-004` | [src/shared/infrastructure/queue/queue.module.ts:8](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L8) | Unresolved collection entry |
| 63 | `NEST-MOD-004` | [src/shared/infrastructure/queue/queue.module.ts:8](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L8) | Unresolved collection entry |
| 64 | `NEST-MOD-004` | [src/shared/infrastructure/queue/queue.module.ts:18](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L18) | Unresolved collection entry |
| 65 | `NEST-MOD-004` | [src/shared/infrastructure/queue/queue.module.ts:18](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L18) | Unresolved collection entry |
| 66 | `NEST-MOD-004` | [src/worker.module.ts:8](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/worker.module.ts#L8) | Unresolved collection entry |
| 67 | `NEST-MOD-005` | [src/app.module.ts:12](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/app.module.ts#L12) | Unresolved collection entry |
| 68 | `NEST-MOD-005` | [src/app.module.ts:19](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/app.module.ts#L19) | Unresolved collection entry |
| 69 | `NEST-MOD-005` | [src/app.module.ts:22](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/app.module.ts#L22) | Unresolved collection entry |
| 70 | `NEST-MOD-005` | [src/shared/infrastructure/configuration/configuration.module.ts:7](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/configuration.module.ts#L7) | Unresolved collection entry |
| 71 | `NEST-MOD-005` | [src/shared/infrastructure/configuration/configuration.module.ts:7](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/configuration.module.ts#L7) | Unresolved collection entry |
| 72 | `NEST-MOD-005` | [src/shared/infrastructure/configuration/database.module.ts:10](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/database.module.ts#L10) | Unresolved collection entry |
| 73 | `NEST-MOD-005` | [src/shared/infrastructure/configuration/database.module.ts:10](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/database.module.ts#L10) | Unresolved collection entry |
| 74 | `NEST-MOD-005` | [src/shared/infrastructure/queue/queue.module.ts:8](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L8) | Unresolved collection entry |
| 75 | `NEST-MOD-005` | [src/shared/infrastructure/queue/queue.module.ts:8](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L8) | Unresolved collection entry |
| 76 | `NEST-MOD-005` | [src/shared/infrastructure/queue/queue.module.ts:18](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L18) | Unresolved collection entry |
| 77 | `NEST-MOD-005` | [src/shared/infrastructure/queue/queue.module.ts:18](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L18) | Unresolved collection entry |
| 78 | `NEST-MOD-005` | [src/worker.module.ts:8](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/worker.module.ts#L8) | Unresolved collection entry |
| 79 | `NEST-MOD-008` | [src/shared/infrastructure/configuration/configuration.module.ts:23](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/configuration.module.ts#L23) | Unresolved collection entry |
| 80 | `NEST-MOD-008` | [src/shared/infrastructure/configuration/configuration.module.ts:23](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/configuration.module.ts#L23) | Unresolved collection entry |
| 81 | `NEST-MOD-008` | [src/shared/infrastructure/configuration/database.module.ts:29](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/database.module.ts#L29) | Unresolved collection entry |
| 82 | `NEST-MOD-008` | [src/shared/infrastructure/configuration/database.module.ts:29](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/database.module.ts#L29) | Unresolved collection entry |
| 83 | `NEST-MOD-008` | [src/shared/infrastructure/queue/queue.module.ts:28](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L28) | Unresolved collection entry |
| 84 | `NEST-MOD-008` | [src/shared/infrastructure/queue/queue.module.ts:28](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L28) | Unresolved collection entry |
| 85 | `NEST-MOD-009` | [src/shared/infrastructure/configuration/configuration.module.ts:23](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/configuration.module.ts#L23) | Unresolved local export token |
| 86 | `NEST-MOD-009` | [src/shared/infrastructure/configuration/configuration.module.ts:23](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/configuration.module.ts#L23) | Unresolved local export token |
| 87 | `NEST-MOD-009` | [src/shared/infrastructure/configuration/database.module.ts:29](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/database.module.ts#L29) | Unresolved local export token |
| 88 | `NEST-MOD-009` | [src/shared/infrastructure/configuration/database.module.ts:29](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/database.module.ts#L29) | Unresolved local export token |
| 89 | `NEST-MOD-009` | [src/shared/infrastructure/queue/queue.module.ts:28](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L28) | Unresolved local export token |
| 90 | `NEST-MOD-009` | [src/shared/infrastructure/queue/queue.module.ts:28](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/queue/queue.module.ts#L28) | Unresolved local export token |
| 91 | `NEST-PIPE-002` | [src/main.ts:19](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/main.ts#L19) | Unproven argument context |
| 92 | `TYPEORM-011` | [src/find-closest-store/infrastructure/adapters/out/persistence/storeRepositoryAdapter.ts:18](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/find-closest-store/infrastructure/adapters/out/persistence/storeRepositoryAdapter.ts#L18) | Unresolved argument of typeorm#DataSource |
| 93 | `TYPEORM-011` | [src/store-search-request/infrastructure/adapters/out/persistence/storeSearchRequestRepositoryAdapter.ts:12](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/store-search-request/infrastructure/adapters/out/persistence/storeSearchRequestRepositoryAdapter.ts#L12) | Unresolved argument of typeorm#DataSource |
| 94 | `ZOD-027` | [src/shared/infrastructure/configuration/configuration.module.ts:9](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/configuration.module.ts#L9) | Unresolved argument of zod#default.object |
| 95 | `ZOD-056` | [src/shared/infrastructure/configuration/configuration.module.ts:16](https://github.com/rubenpad/magasin/blob/e91e45a142d102ad6e187d431cfd29f47777cf2d/src/shared/infrastructure/configuration/configuration.module.ts#L16) | Cannot verify zod#default.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.1.3 | 0 | 82 | 90 | 0 |
| `typeorm` | 1.1.2 | 0 | 2 | 2 | 0 |
| `zod` | 4.6.7 | 0 | 2 | 2 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 2 | 1 | 0 |
| `@nestjs/typeorm` | 12.0.2 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.8 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.1.3 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `@nestjs/event-emitter` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.1.3 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **93** | **95** | **0** |

<details>
<summary>Results by rule (31 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 1 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 2 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 7 | 10 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 11 | 6 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 1 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 8 | 12 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 8 | 12 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 8 | 12 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 8 | 12 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 8 | 12 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 6 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 6 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 7 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/standard-schema-validation.pipe.ts) | 0 | 2 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 2 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 1 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 1 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/event-emitter`, `@nestjs/platform-fastify`, `@nestjs/terminus` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/bull`, `@nestjs/common`, `@nestjs/observe`, `@types/jest`, `@types/luxon`, `@types/node`, `@types/pg`, `dotenv`, `husky`, `jest`, `joi`, `luxon`, `nestjs-pino`, `oxfmt`, `oxlint`, `pino-http`, `reflect-metadata`, `ts-jest`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/rubenpad/magasin.git
cd magasin
git checkout e91e45a142d102ad6e187d431cfd29f47777cf2d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
