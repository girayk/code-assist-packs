# BoardGamesEmpire/backend

The scan reported 16 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [BoardGamesEmpire/backend](https://github.com/BoardGamesEmpire/backend) |
| Commit | [`fe7cc29`](https://github.com/BoardGamesEmpire/backend/tree/fe7cc29c390d33f63d05d68d534682d209491b43) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3,350 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 731 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 16 | Code Assist found that the code breaks the rule |
| Passed | 694 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **731** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [BoardGamesEmpire__backend.csv](BoardGamesEmpire__backend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 16 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script: 15, Confirmed by reading the code: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 16 places</summary>

- [apps/gateway-coordinator/src/app/coordinator/coordinator.controller.ts:8](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/apps/gateway-coordinator/src/app/coordinator/coordinator.controller.ts#L8)
- [libs/api/plugin/src/lib/household-plugins.controller.ts:46](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/api/plugin/src/lib/household-plugins.controller.ts#L46)
- [libs/api/plugin/src/lib/plugin-activity.controller.ts:7](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/api/plugin/src/lib/plugin-activity.controller.ts#L7)
- [libs/api/plugin/src/lib/plugin-artifacts.controller.ts:42](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/api/plugin/src/lib/plugin-artifacts.controller.ts#L42)
- [libs/api/plugin/src/lib/plugin-registries.controller.ts:12](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/api/plugin/src/lib/plugin-registries.controller.ts#L12)
- [libs/api/plugin/src/lib/plugins.controller.ts:32](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/api/plugin/src/lib/plugins.controller.ts#L32)
- [libs/api/plugin/src/lib/user-plugins.controller.ts:20](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/api/plugin/src/lib/user-plugins.controller.ts#L20)
- [libs/gateway/driver/boardgamegeek/src/lib/bgg-caller.ts:4](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/boardgamegeek/src/lib/bgg-caller.ts#L4)
- [libs/gateway/driver/boardgamegeek/src/lib/boardgamegeek.driver.spec.ts:5](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/boardgamegeek/src/lib/boardgamegeek.driver.spec.ts#L5)
- [libs/gateway/driver/boardgamegeek/src/lib/boardgamegeek.driver.ts:13](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/boardgamegeek/src/lib/boardgamegeek.driver.ts#L13)
- [libs/gateway/driver/boardgamegeek/src/lib/boardgamegeek.rate-limit.spec.ts:5](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/boardgamegeek/src/lib/boardgamegeek.rate-limit.spec.ts#L5)
- [libs/gateway/driver/boardgamegeek/src/lib/requests/game.requests.ts:3](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/boardgamegeek/src/lib/requests/game.requests.ts#L3)
- [libs/gateway/driver/igdb/src/lib/igdb-caller.ts:5](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/igdb/src/lib/igdb-caller.ts#L5)
- [libs/gateway/driver/igdb/src/lib/igdb.driver.spec.ts:5](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/igdb/src/lib/igdb.driver.spec.ts#L5)
- [libs/gateway/driver/igdb/src/lib/igdb.driver.ts:12](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/igdb/src/lib/igdb.driver.ts#L12)
- [libs/gateway/driver/igdb/src/lib/igdb.rate-limit.spec.ts:6](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/igdb/src/lib/igdb.rate-limit.spec.ts#L6)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MULTER-004` | [libs/api/plugin/src/lib/upload/plugin-artifact-upload.interceptor.ts:71](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/api/plugin/src/lib/upload/plugin-artifact-upload.interceptor.ts#L71) | Cannot verify multer#default limits.fileSize |
| 2 | `NEST-FILTER-001` | [apps/api/src/app/gateways/live/live.gateway.ts:111](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/apps/api/src/app/gateways/live/live.gateway.ts#L111) | Unproven argument context |
| 3 | `NEST-GUARD-001` | [apps/api/src/app/gateways/base/authenticated.gateway.ts:189](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/apps/api/src/app/gateways/base/authenticated.gateway.ts#L189) | Unresolved callable member canActivate |
| 4 | `NEST-PIPE-001` | [apps/api/src/app/gateways/base/authenticated.gateway.integration.spec.ts:292](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/apps/api/src/app/gateways/base/authenticated.gateway.integration.spec.ts#L292) | Unproven argument context |
| 5 | `NEST-PIPE-001` | [apps/api/src/app/gateways/game/search.gateway.ts:81](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/apps/api/src/app/gateways/game/search.gateway.ts#L81) | Unproven argument context |
| 6 | `NEST-PIPE-001` | [apps/api/src/app/gateways/game/search.gateway.ts:165](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/apps/api/src/app/gateways/game/search.gateway.ts#L165) | Unproven argument context |
| 7 | `NEST-PIPE-001` | [apps/api/src/app/gateways/live/live.gateway.ts:183](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/apps/api/src/app/gateways/live/live.gateway.ts#L183) | Unproven argument context |
| 8 | `NEST-PIPE-001` | [apps/api/src/app/gateways/live/live.gateway.ts:208](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/apps/api/src/app/gateways/live/live.gateway.ts#L208) | Unproven argument context |
| 9 | `NEST-PIPE-002` | [apps/api/src/main.ts:149](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/apps/api/src/main.ts#L149) | Unproven argument context |
| 10 | `RXJS-006` | [libs/gateway/driver/boardgamegeek/src/lib/boardgamegeek.driver.spec.ts:64](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/boardgamegeek/src/lib/boardgamegeek.driver.spec.ts#L64) | Unresolved argument of rxjs#firstValueFrom |
| 11 | `RXJS-006` | [libs/gateway/driver/igdb/src/lib/igdb.driver.spec.ts:61](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/igdb/src/lib/igdb.driver.spec.ts#L61) | Unresolved argument of rxjs#firstValueFrom |
| 12 | `RXJS-008` | [libs/gateway/driver/boardgamegeek/src/lib/bgg-caller.ts:59](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/boardgamegeek/src/lib/bgg-caller.ts#L59) | A condition decides whether rxjs#throwError runs |
| 13 | `RXJS-008` | [libs/gateway/driver/boardgamegeek/src/lib/bgg-caller.ts:66](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/boardgamegeek/src/lib/bgg-caller.ts#L66) | A condition decides whether rxjs#throwError runs |
| 14 | `RXJS-008` | [libs/gateway/driver/boardgamegeek/src/lib/boardgamegeek.driver.spec.ts:345](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/boardgamegeek/src/lib/boardgamegeek.driver.spec.ts#L345) | A condition decides whether rxjs#throwError runs |
| 15 | `RXJS-008` | [libs/gateway/driver/boardgamegeek/src/lib/boardgamegeek.driver.ts:383](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/boardgamegeek/src/lib/boardgamegeek.driver.ts#L383) | A condition decides whether rxjs#throwError runs |
| 16 | `RXJS-008` | [libs/gateway/driver/boardgamegeek/src/lib/boardgamegeek.driver.ts:423](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/boardgamegeek/src/lib/boardgamegeek.driver.ts#L423) | A condition decides whether rxjs#throwError runs |
| 17 | `RXJS-008` | [libs/gateway/driver/contract-testing/src/lib/in-memory-gateway.driver.ts:528](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/contract-testing/src/lib/in-memory-gateway.driver.ts#L528) | A condition decides whether rxjs#throwError runs |
| 18 | `RXJS-008` | [libs/gateway/driver/contract/src/lib/fetch-each-game.spec.ts:31](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/contract/src/lib/fetch-each-game.spec.ts#L31) | A condition decides whether rxjs#throwError runs |
| 19 | `RXJS-008` | [libs/gateway/driver/contract/src/lib/fetch-each-game.ts:28](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/contract/src/lib/fetch-each-game.ts#L28) | A condition decides whether rxjs#throwError runs |
| 20 | `RXJS-008` | [libs/gateway/driver/igdb/src/lib/igdb-caller.ts:157](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/igdb/src/lib/igdb-caller.ts#L157) | A condition decides whether rxjs#throwError runs |
| 21 | `RXJS-008` | [libs/gateway/driver/igdb/src/lib/igdb.driver.ts:305](https://github.com/BoardGamesEmpire/backend/blob/fe7cc29c390d33f63d05d68d534682d209491b43/libs/gateway/driver/igdb/src/lib/igdb.driver.ts#L305) | A condition decides whether rxjs#throwError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `rxjs` | 7.8.2 | 16 | 485 | 12 | 0 |
| `zod` | 4.6.7 | 0 | 182 | 0 | 0 |
| `multer` | 2.5.0 | 0 | 15 | 1 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 2 | 8 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 10 | 0 | 0 |
| `@aws-sdk/client-s3` | 3.1189.0 | 0 | 0 | 0 | 0 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/cache-manager` | 12.0.5 | 0 | 0 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 0 | 0 | 0 |
| `@nestjs/event-emitter` | 12.0.3 | 0 | 0 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 0 | 0 | 0 |
| `@nestjs/websockets` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 0 | 0 | 0 |
| `@sentry/node` | 10.78.0 | 0 | 0 | 0 | 0 |
| `better-auth` | 1.7.30 | 0 | 0 | 0 | 0 |
| `bullmq` | 6.7.14 | 0 | 0 | 0 | 0 |
| `helmet` | 8.3.1 | 0 | 0 | 0 | 0 |
| `jose` | 6.3.1 | 0 | 0 | 0 | 0 |
| `nodemailer` | 10.6.6 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `playwright` | 1.66.0 | 0 | 0 | 0 | 0 |
| `redis` | 6.4.0 | 0 | 0 | 0 | 0 |
| `socket.io` | 4.8.4 | 0 | 0 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **16** | **694** | **21** | **0** |

<details>
<summary>Results by rule (29 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 2 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 2 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 2 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 2 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 2 | 0 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 1 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-001`](https://docs.nestjs.com/pipes) | 0 | 0 | 5 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 10 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 1 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 13 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 387 | 2 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 45 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 39 | 10 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 16 | 0 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 9 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 4 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 4 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 30 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 13 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 19 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 99 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sentry/node` 10.78.0 (rules cover 11.x), `helmet` 8.3.1 (rules cover 9.x).
- **No matching code.** The rules for `@aws-sdk/client-s3`, `@nestjs/bullmq`, `@nestjs/cache-manager`, `@nestjs/config`, `@nestjs/event-emitter`, `@nestjs/jwt`, `@nestjs/microservices`, `@nestjs/schedule`, `@nestjs/swagger`, `@nestjs/terminus`, `@nestjs/throttler`, `@nestjs/websockets`, `@prisma/client`, `better-auth`, `bullmq`, `jose`, `nodemailer`, `pg`, `playwright`, `redis`, `socket.io`, `supertest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 155 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@better-auth/api-key`, `@better-auth/core`, `@better-auth/passkey`, `@better-auth/prisma-adapter`, `@bufbuild/buf`, `@bufbuild/protobuf`, `@bufbuild/protoc-gen-es`, `@casl/ability`, `@casl/prisma`, `@eslint-community/eslint-plugin-eslint-comments`, `@eslint/js`, `@grpc/grpc-js`, `@grpc/proto-loader`, `@grpc/reflection`, `@jfrazx/asarray`, `@keyv/valkey`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@nx/eslint`, `@nx/eslint-plugin`, `@nx/jest`, `@nx/js`, `@nx/nest`, `@nx/node`, `@nx/web`, `@nx/webpack`, `@nx/workspace`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/exporter-logs-otlp-grpc`, `@opentelemetry/exporter-logs-otlp-http`, `@opentelemetry/exporter-metrics-otlp-grpc`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/exporter-trace-otlp-grpc`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/resources`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace`, `@opentelemetry/semantic-conventions`, `@paralleldrive/cuid2`, `@prisma/adapter-pg`, `@prisma/get-dmmf`, `@sentry/tracing`, `@socket.io/redis-adapter`, `@socket.io/redis-streams-adapter`, `@socket.io/redis-streams-emitter`, `@status/codes`, `@status/defaults`, `@status/envirator`, `@stylistic/eslint-plugin`, `@swc-node/register`, `@swc/core`, `@swc/helpers`, `@swc/jest`, `@testcontainers/postgresql`, `@thallesp/nestjs-better-auth`, `@tus/file-store`, `@tus/server`, `@tus/utils`, `@types/compression`, `@types/hast`, `@types/jest`, `@types/luxon`, `@types/mdast`, `@types/multer`, `@types/mustache`, `@types/node`, `@types/openid`, `@types/pg`, `@types/semver`, `@types/serve-static`, `@types/supertest`, `@willsoto/nestjs-prometheus`, `ajv`, `ajv-formats`, `argon2`, `auth`, `better-call`, `bullmq-otel`, `cache-manager`, `cacheable`, `class-transformer`, `class-validator`, `compression`, `dotenv`, `entities`, `es-module-lexer`, `esbuild`, `eslint`, `eslint-config-prettier`, `eslint-plugin-perfectionist`, `eventemitter2`, `fast-xml-parser`, `foreman`, `hast-util-from-html`, `hast-util-to-mdast`, `http-terminator`, `image-size`, `iovalkey`, `iso-639-3`, `jest`, `jest-environment-node`, `jest-mock-extended`, `jest-util`, `joi`, `jsonc-eslint-parser`, `keyv`, `lodash`, `luxon`, `mdast-util-from-markdown`, `mdast-util-gfm`, `mdast-util-phrasing`, `mdast-util-to-markdown`, `meriyah`, `micromark-extension-gfm`, `mustache`, `nestjs-cls`, `nestjs-i18n`, `nestjs-pino`, `npm-check`, `nx`, `openid`, `pino-http`, `pino-opentelemetry-transport`, `pino-pretty`, `prettier`, `prettier-plugin-organize-imports`, `prisma`, `prom-client`, `reflect-metadata`, `rimraf`, `semver`, `serve-static`, `socket.io-client`, `socket.io-parser`, `socket.io-redis-adapter`, `surrogate`, `tar-stream`, `testcontainers`, `ts-jest`, `ts-node`, `ts-proto`, `tslib`, `tsx`, `typescript`, `typescript-eslint`, `undici`, `unist-util-visit`, `verdaccio`, `webpack-cli`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/BoardGamesEmpire/backend.git
cd backend
git checkout fe7cc29c390d33f63d05d68d534682d209491b43
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
