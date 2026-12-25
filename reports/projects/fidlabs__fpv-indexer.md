# fidlabs/fpv-indexer

The scan reported no problems. 65 of the 513 checks stayed open.

| | |
|---|---|
| Project | [fidlabs/fpv-indexer](https://github.com/fidlabs/fpv-indexer) |
| Commit | [`4d17a23`](https://github.com/fidlabs/fpv-indexer/tree/4d17a230fc3cf918b2271a905650e32cd077866c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 51 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 513 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 446 | The code follows the rule |
| Open | 65 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **513** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [fidlabs__fpv-indexer.csv](fidlabs__fpv-indexer.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 34 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 19 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 12 | Another function builds it. |
| **Total** | **65** | |

<details>
<summary>All 65 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `KYSELY-006` | [src/services/indexer-orchestrator.service.ts:374](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/indexer-orchestrator.service.ts#L374) | A condition decides whether kysely#Kysely.transaction runs |
| 2 | `NEST-ASYNC-CONTEXT-001` | [src/services/rpc-metrics-context.service.ts:10](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/rpc-metrics-context.service.ts#L10) | Unresolved argument of node:async_hooks#AsyncLocalStorage |
| 3 | `NEST-DI-001` | [src/lib/filecoin-client.ts:122](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/lib/filecoin-client.ts#L122) | unavailable value ConfigService at src/lib/filecoin-client.ts:122 |
| 4 | `NEST-DI-001` | [src/lib/filecoin-client.ts:139](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/lib/filecoin-client.ts#L139) | unavailable value ConfigService at src/lib/filecoin-client.ts:139 |
| 5 | `NEST-DI-006` | [src/indexers/service-rewards-actor.indexer.ts:83](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/indexers/service-rewards-actor.indexer.ts#L83) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/lib/filecoin-client.ts:122](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/lib/filecoin-client.ts#L122) | unavailable value ConfigService at src/lib/filecoin-client.ts:122 |
| 7 | `NEST-DI-006` | [src/lib/filecoin-client.ts:139](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/lib/filecoin-client.ts#L139) | unavailable value ConfigService at src/lib/filecoin-client.ts:139 |
| 8 | `NEST-DI-006` | [src/services/block-number-service.ts:13](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/block-number-service.ts#L13) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/services/block-number-service.ts:15](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/block-number-service.ts#L15) | unavailable value CACHE_MANAGER at src/services/block-number-service.ts:15 |
| 10 | `NEST-DI-006` | [src/services/config-seed.service.ts:11](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/config-seed.service.ts#L11) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/services/erc-20-token-info.service.ts:20](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/erc-20-token-info.service.ts#L20) | unavailable value CACHE_MANAGER at src/services/erc-20-token-info.service.ts:20 |
| 12 | `NEST-DI-006` | [src/services/erc-20-token-info.service.ts:21](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/erc-20-token-info.service.ts#L21) | Unsupported or implicit key |
| 13 | `NEST-DI-006` | [src/services/filfox-api.service.ts:30](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/filfox-api.service.ts#L30) | unavailable value CACHE_MANAGER at src/services/filfox-api.service.ts:30 |
| 14 | `NEST-DI-006` | [src/services/filfox-api.service.ts:31](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/filfox-api.service.ts#L31) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/services/indexer-orchestrator.service.ts:32](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/indexer-orchestrator.service.ts#L32) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/services/indexer-orchestrator.service.ts:33](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/indexer-orchestrator.service.ts#L33) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/services/indexer-runner.service.ts:22](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/indexer-runner.service.ts#L22) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/services/indexer-runner.service.ts:24](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/indexer-runner.service.ts#L24) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/services/indexer-runner.service.ts:26](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/indexer-runner.service.ts#L26) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/services/payments.service.ts:22](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/payments.service.ts#L22) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/services/quarters.service.ts:24](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/quarters.service.ts#L24) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/services/volume-calculation.service.ts:16](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/volume-calculation.service.ts#L16) | Unsupported or implicit key |
| 23 | `NEST-DI-009` | [src/lib/filecoin-client.ts:122](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/lib/filecoin-client.ts#L122) | unavailable value ConfigService at src/lib/filecoin-client.ts:122 |
| 24 | `NEST-DI-009` | [src/lib/filecoin-client.ts:139](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/lib/filecoin-client.ts#L139) | unavailable value ConfigService at src/lib/filecoin-client.ts:139 |
| 25 | `NEST-DI-009` | [src/services/block-number-service.ts:13](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/block-number-service.ts#L13) | Unsupported or implicit key |
| 26 | `NEST-DI-009` | [src/services/block-number-service.ts:15](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/block-number-service.ts#L15) | unavailable value CACHE_MANAGER at src/services/block-number-service.ts:15 |
| 27 | `NEST-DI-009` | [src/services/erc-20-token-info.service.ts:20](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/erc-20-token-info.service.ts#L20) | unavailable value CACHE_MANAGER at src/services/erc-20-token-info.service.ts:20 |
| 28 | `NEST-DI-009` | [src/services/erc-20-token-info.service.ts:21](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/erc-20-token-info.service.ts#L21) | Unsupported or implicit key |
| 29 | `NEST-DI-009` | [src/services/filfox-api.service.ts:30](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/filfox-api.service.ts#L30) | unavailable value CACHE_MANAGER at src/services/filfox-api.service.ts:30 |
| 30 | `NEST-DI-009` | [src/services/filfox-api.service.ts:31](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/filfox-api.service.ts#L31) | Unsupported or implicit key |
| 31 | `NEST-DI-009` | [src/services/indexer-runner.service.ts:24](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/indexer-runner.service.ts#L24) | Unsupported or implicit key |
| 32 | `NEST-DI-009` | [src/services/indexer-runner.service.ts:26](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/services/indexer-runner.service.ts#L26) | Unsupported or implicit key |
| 33 | `NEST-INT-002` | [src/main.ts:55](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/main.ts#L55) | Unproven argument context |
| 34 | `NEST-MOD-001` | [src/app.module.ts:44](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L44) | Unresolved import marker |
| 35 | `NEST-MOD-001` | [src/app.module.ts:54](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L54) | Unresolved import marker |
| 36 | `NEST-MOD-001` | [src/app.module.ts:57](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L57) | Unresolved import marker |
| 37 | `NEST-MOD-001` | [src/app.module.ts:58](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L58) | Unresolved import marker |
| 38 | `NEST-MOD-001` | [src/app.module.ts:59](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L59) | Unresolved import marker |
| 39 | `NEST-MOD-001` | [src/app.module.ts:61](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L61) | Unresolved import marker |
| 40 | `NEST-MOD-002` | [src/app.module.ts:44](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L44) | Unresolved import marker |
| 41 | `NEST-MOD-002` | [src/app.module.ts:54](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L54) | Unresolved import marker |
| 42 | `NEST-MOD-002` | [src/app.module.ts:57](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L57) | Unresolved import marker |
| 43 | `NEST-MOD-002` | [src/app.module.ts:58](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L58) | Unresolved import marker |
| 44 | `NEST-MOD-002` | [src/app.module.ts:59](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L59) | Unresolved import marker |
| 45 | `NEST-MOD-002` | [src/app.module.ts:61](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L61) | Unresolved import marker |
| 46 | `NEST-MOD-003` | [src/app.module.ts:44](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L44) | Unresolved import marker |
| 47 | `NEST-MOD-003` | [src/app.module.ts:54](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L54) | Unresolved import marker |
| 48 | `NEST-MOD-003` | [src/app.module.ts:57](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L57) | Unresolved import marker |
| 49 | `NEST-MOD-003` | [src/app.module.ts:58](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L58) | Unresolved import marker |
| 50 | `NEST-MOD-003` | [src/app.module.ts:59](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L59) | Unresolved import marker |
| 51 | `NEST-MOD-003` | [src/app.module.ts:61](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L61) | Unresolved import marker |
| 52 | `NEST-MOD-004` | [src/app.module.ts:44](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L44) | Unresolved collection entry |
| 53 | `NEST-MOD-004` | [src/app.module.ts:54](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L54) | Unresolved collection entry |
| 54 | `NEST-MOD-004` | [src/app.module.ts:57](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L57) | Unresolved collection entry |
| 55 | `NEST-MOD-004` | [src/app.module.ts:58](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L58) | Unresolved collection entry |
| 56 | `NEST-MOD-004` | [src/app.module.ts:59](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L59) | Unresolved collection entry |
| 57 | `NEST-MOD-004` | [src/app.module.ts:61](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L61) | Unresolved collection entry |
| 58 | `NEST-MOD-005` | [src/app.module.ts:44](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L44) | Unresolved collection entry |
| 59 | `NEST-MOD-005` | [src/app.module.ts:54](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L54) | Unresolved collection entry |
| 60 | `NEST-MOD-005` | [src/app.module.ts:57](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L57) | Unresolved collection entry |
| 61 | `NEST-MOD-005` | [src/app.module.ts:58](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L58) | Unresolved collection entry |
| 62 | `NEST-MOD-005` | [src/app.module.ts:59](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L59) | Unresolved collection entry |
| 63 | `NEST-MOD-005` | [src/app.module.ts:61](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/app.module.ts#L61) | Unresolved collection entry |
| 64 | `NEST-PIPE-002` | [src/main.ts:58](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/main.ts#L58) | Unproven argument context |
| 65 | `ZOD-031` | [src/controllers/quarters.controller.ts:31](https://github.com/fidlabs/fpv-indexer/blob/4d17a230fc3cf918b2271a905650e32cd077866c/src/controllers/quarters.controller.ts#L31) | Unresolved argument of zod#default.array |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 170 | 0 | 0 |
| `@nestjs/core` | 12.5.1 | 0 | 96 | 63 | 0 |
| `zod` | 4.6.7 | 0 | 89 | 1 | 0 |
| `kysely` | 0.29.4 | 0 | 87 | 1 | 0 |
| `@nestjs/config` | 12.1.2 | 0 | 2 | 0 | 1 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.2.0 | 0 | 0 | 0 | 1 |
| `@nestjs/testing` | 12.0.1 | 0 | 1 | 0 | 0 |
| `@nestjs/axios` | 12.0.0 | 0 | 0 | 0 | 0 |
| `@nestjs/cache-manager` | 12.0.0 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.2 | 0 | 0 | 0 | 0 |
| `axios` | 1.23.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.22.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **446** | **65** | **2** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 1 | 0 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 85 | 0 | 0 |
| [`KYSELY-006`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L1056-L1081) | 0 | 1 | 1 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 1 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 2 | 0 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 2 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 6 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 2 | 2 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 23 | 18 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 31 | 10 | 0 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 6 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 6 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 6 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 6 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 6 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 18 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 6 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 2 | 0 | 0 |
| [`NEST-SERIALIZE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/serializer/standard-schema-serializer.interceptor.ts) | 0 | 2 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/standard-schema-validation.pipe.ts) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 34 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 68 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 34 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 34 | 0 | 0 |
| [`ZOD-007`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2581-L2595) | 0 | 3 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 2 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 27 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 10 | 1 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 43 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/axios`, `@nestjs/cache-manager`, `@nestjs/schedule`, `axios`, `pg`, `rxjs`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@eslint/eslintrc`, `@eslint/js`, `@nestjs/common`, `@nestjs/observe`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/express`, `@types/node`, `@types/pg`, `@types/semver`, `@types/supertest`, `bignumber.js`, `cache-manager`, `class-transformer`, `class-validator`, `dotenv`, `dotenv-cli`, `es-toolkit`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `husky`, `nestjs-pino`, `pino-http`, `pino-pretty`, `prettier`, `prisma`, `prisma-kysely`, `reflect-metadata`, `semver`, `source-map-support`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`, `viem`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/fidlabs/fpv-indexer.git
cd fpv-indexer
git checkout 4d17a230fc3cf918b2271a905650e32cd077866c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
